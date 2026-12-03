/* Generated from discipleship/scripts/companion-sync.js. Run node discipleship/scripts/build_weekly_connection.js. */
/**
 * Growing Together companion app sync (Daily Prayers, Weekly Connection Time, Heart52).
 * Uses the same Firebase Auth session and Firestore users/{uid}/stores/{storeId}
 * documents as lesson answers in scripts/account.js.
 *
 * Runs only on Growing Together Firebase Hosting origins (and localhost with ?auth=emulator).
 * On MinistryBag standalone origins or plain localhost, it stays completely inert.
 */
(function (root) {
  'use strict';

  var FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/13.1.0/';
  var FIREBASE_CONFIG = {
    apiKey: 'AIzaSyCDQThSVqvMIItDpzZxTanKlV16s6YwmmE',
    authDomain: 'growing-together-discipleship.firebaseapp.com',
    projectId: 'growing-together-discipleship',
    storageBucket: 'growing-together-discipleship.firebasestorage.app',
    messagingSenderId: '1081223639793',
    appId: '1:1081223639793:web:1b336388cab43d9067af50'
  };
  var EMULATOR_URL = 'http://127.0.0.1:9099';
  var FIRESTORE_EMULATOR = { host: '127.0.0.1', port: 8080 };
  var LIVE_HOSTS = ['growingtogetherdiscipleship.com', 'www.growingtogetherdiscipleship.com'];
  var FIREBASE_HOST = /^growing-together-discipleship(--[a-z0-9-]+)?\.(web\.app|firebaseapp\.com)$/;
  var LOCAL_HOSTS = ['localhost', '127.0.0.1'];
  var META_KEY = 'growingTogetherCompanionSyncMeta';
  var PUSH_DELAY_MS = 1200;

  function modeFor(hostname, search) {
    var host = String(hostname || '').toLowerCase();
    if (LIVE_HOSTS.indexOf(host) !== -1) return 'live';
    if (FIREBASE_HOST.test(host)) return 'live';
    if (LOCAL_HOSTS.indexOf(host) !== -1) {
      var params = new URLSearchParams(search || '');
      if (params.get('auth') === 'emulator') return 'emulator';
    }
    return null;
  }

  function isPlainObject(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function readMeta() {
    var fallback = { version: 1, storeOwners: {}, stores: {} };
    try {
      var parsed = JSON.parse(localStorage.getItem(META_KEY) || 'null');
      if (isPlainObject(parsed)) {
        if (isPlainObject(parsed.storeOwners)) fallback.storeOwners = parsed.storeOwners;
        if (isPlainObject(parsed.stores)) fallback.stores = parsed.stores;
      }
    } catch (_) {
      // Unreadable sync timestamps never block app data.
    }
    return fallback;
  }

  function writeMeta(meta) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (_) {
      // Ignore quota errors on bookkeeping.
    }
  }

  function storeTimes(meta, storeId) {
    if (!isPlainObject(meta.stores[storeId])) meta.stores[storeId] = {};
    return meta.stores[storeId];
  }

  var firebaseReadyPromise = null;
  function loadFirebase(mode) {
    if (!firebaseReadyPromise) {
      firebaseReadyPromise = Promise.all([
        import(FIREBASE_SDK + 'firebase-app.js'),
        import(FIREBASE_SDK + 'firebase-auth.js'),
        import(FIREBASE_SDK + 'firebase-firestore.js')
      ]).then(function (mods) {
        var appMod = mods[0], authMod = mods[1], fsMod = mods[2];
        var existing = appMod.getApps && appMod.getApps();
        var app = (existing && existing.length) ? existing[0] : appMod.initializeApp(FIREBASE_CONFIG);
        var auth = authMod.getAuth(app);
        var db = fsMod.getFirestore(app);
        if (mode === 'emulator') {
          try { authMod.connectAuthEmulator(auth, EMULATOR_URL, { disableWarnings: true }); } catch (_) {}
          try { fsMod.connectFirestoreEmulator(db, FIRESTORE_EMULATOR.host, FIRESTORE_EMULATOR.port); } catch (_) {}
        }
        return { authMod: authMod, fsMod: fsMod, auth: auth, db: db };
      });
    }
    return firebaseReadyPromise;
  }

  function attach(options) {
    var storeId = options && options.storeId;
    var readLocal = options && options.readLocal;
    var applyRemote = options && options.applyRemote;
    var onState = (options && options.onState) || function () {};
    var noop = { notifyChange: function () {}, flush: function () {} };

    if (!storeId || typeof readLocal !== 'function' || typeof applyRemote !== 'function') return noop;
    var mode = modeFor(location.hostname, location.search);
    if (!mode) return noop;

    var fb = null;
    var currentUid = null;
    var unsubscribe = null;
    var applyingRemote = false;
    var known = {};
    var pending = {};
    var pushTimer = null;

    function snapshotKnown() {
      known = {};
      var local = readLocal() || {};
      Object.keys(local).forEach(function (k) {
        if (local[k] !== undefined) known[k] = JSON.stringify(local[k]);
      });
    }

    function pushEntries(entries) {
      if (!fb || !currentUid || !entries || !Object.keys(entries).length) return Promise.resolve();
      var ref = fb.fsMod.doc(fb.db, 'users', currentUid, 'stores', storeId);
      return fb.fsMod.setDoc(ref, {
        entries: entries,
        updatedAt: fb.fsMod.serverTimestamp()
      }, { merge: true }).then(function () {
        onState('synced');
      }).catch(function () {
        onState('error');
      });
    }

    function flush() {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
      }
      var batch = pending;
      pending = {};
      return pushEntries(batch);
    }

    function notifyChange() {
      if (applyingRemote) return;
      var local = readLocal() || {};
      var meta = readMeta();
      var times = storeTimes(meta, storeId);
      var now = Date.now();
      var changed = {};

      Object.keys(local).forEach(function (k) {
        if (local[k] === undefined) return;
        var json = JSON.stringify(local[k]);
        if (known[k] !== json) {
          known[k] = json;
          times[k] = now;
          changed[k] = { v: local[k], t: now };
        }
      });

      Object.keys(known).forEach(function (k) {
        if (!Object.prototype.hasOwnProperty.call(local, k) || local[k] === undefined) {
          delete known[k];
          times[k] = now;
          changed[k] = { v: null, t: now };
        }
      });

      if (!Object.keys(changed).length) return;
      writeMeta(meta);

      if (!currentUid) return;
      Object.keys(changed).forEach(function (k) { pending[k] = changed[k]; });
      if (pushTimer) clearTimeout(pushTimer);
      pushTimer = setTimeout(flush, PUSH_DELAY_MS);
    }

    function handleRemoteDoc(snap) {
      var remoteData = (snap && snap.exists()) ? snap.data() : null;
      var remoteEntries = (remoteData && isPlainObject(remoteData.entries)) ? remoteData.entries : {};
      var local = readLocal() || {};
      var meta = readMeta();
      var lastOwner = typeof meta.storeOwners[storeId] === 'string' ? meta.storeOwners[storeId] : null;
      var switchingAccount = !!(lastOwner && lastOwner !== currentUid);
      var times = switchingAccount ? {} : storeTimes(meta, storeId);
      if (switchingAccount) meta.stores[storeId] = times;

      var toApply = {};
      var toPush = {};
      var now = Date.now();

      Object.keys(remoteEntries).forEach(function (k) {
        var entry = remoteEntries[k];
        if (!isPlainObject(entry) || typeof entry.t !== 'number') return;
        var localTime = typeof times[k] === 'number' ? times[k] : 0;
        var hasLocal = Object.prototype.hasOwnProperty.call(local, k) && local[k] !== undefined;
        if (switchingAccount || !hasLocal || entry.t > localTime) {
          if (JSON.stringify(local[k]) !== JSON.stringify(entry.v)) {
            toApply[k] = entry.v;
          }
          times[k] = entry.t;
        }
      });

      if (!switchingAccount) {
        Object.keys(local).forEach(function (k) {
          if (local[k] === undefined) return;
          var remoteEntry = isPlainObject(remoteEntries[k]) ? remoteEntries[k] : null;
          var localTime = typeof times[k] === 'number' ? times[k] : 0;
          if (!remoteEntry || localTime > remoteEntry.t) {
            if (!remoteEntry || JSON.stringify(remoteEntry.v) !== JSON.stringify(local[k])) {
              var stamp = localTime || now;
              times[k] = stamp;
              toPush[k] = { v: local[k], t: stamp };
            }
          }
        });
      } else {
        Object.keys(local).forEach(function (k) {
          if (!Object.prototype.hasOwnProperty.call(remoteEntries, k)) {
            toApply[k] = null;
          }
        });
      }

      meta.storeOwners[storeId] = currentUid;
      writeMeta(meta);

      if (Object.keys(toApply).length) {
        applyingRemote = true;
        try {
          applyRemote(toApply);
        } finally {
          snapshotKnown();
          applyingRemote = false;
        }
      } else {
        snapshotKnown();
      }

      if (Object.keys(toPush).length) {
        pushEntries(toPush);
      } else {
        onState('synced');
      }
    }

    function stopListening() {
      if (unsubscribe) {
        unsubscribe();
        unsubscribe = null;
      }
      currentUid = null;
      pending = {};
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
      }
    }

    snapshotKnown();
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flush();
    });

    loadFirebase(mode).then(function (loaded) {
      fb = loaded;
      fb.authMod.onAuthStateChanged(fb.auth, function (user) {
        stopListening();
        if (!user) {
          onState('signed-out');
          return;
        }
        currentUid = user.uid;
        onState('connecting');
        var ref = fb.fsMod.doc(fb.db, 'users', currentUid, 'stores', storeId);
        unsubscribe = fb.fsMod.onSnapshot(ref, handleRemoteDoc, function () {
          onState('error');
        });
      });
    }).catch(function () {
      onState('error');
    });

    return {
      notifyChange: notifyChange,
      flush: flush
    };
  }

  root.GrowingTogetherCompanionSync = {
    attach: attach,
    modeFor: modeFor
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
