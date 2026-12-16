(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kxweb-core.js', './kotlin-kotlin-stdlib.js', './ktor-ktor-client-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kxweb-core.js'), require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-client-core.js'));
  else {
    if (typeof globalThis['kxweb-core'] === 'undefined') {
      throw new Error("Error loading module 'work.socialhub.kxweb:all'. Its dependency 'kxweb-core' was not found. Please, check whether 'kxweb-core' is loaded prior to 'work.socialhub.kxweb:all'.");
    }
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'work.socialhub.kxweb:all'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'work.socialhub.kxweb:all'.");
    }
    if (typeof globalThis['ktor-ktor-client-core'] === 'undefined') {
      throw new Error("Error loading module 'work.socialhub.kxweb:all'. Its dependency 'ktor-ktor-client-core' was not found. Please, check whether 'ktor-ktor-client-core' is loaded prior to 'work.socialhub.kxweb:all'.");
    }
    globalThis['work.socialhub.kxweb:all'] = factory(typeof globalThis['work.socialhub.kxweb:all'] === 'undefined' ? {} : globalThis['work.socialhub.kxweb:all'], globalThis['kxweb-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-client-core']);
  }
}(function (_, kotlin_work_socialhub_kxweb_core, kotlin_kotlin, kotlin_io_ktor_ktor_client_core) {
  'use strict';
  //region block: imports
  var XWebFactory$instance = kotlin_work_socialhub_kxweb_core.$_$.a;
  var protoOf = kotlin_kotlin.$_$.ac;
  var XWebConfig = kotlin_work_socialhub_kxweb_core.$_$.b;
  var VOID = kotlin_kotlin.$_$.d;
  var initMetadataForObject = kotlin_kotlin.$_$.hb;
  var defineProp = kotlin_kotlin.$_$.ta;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(KxwebFactory, 'KxwebFactory');
  //endregion
  var KxwebFactory$instance;
  function KxwebFactory$getInstance() {
    return KxwebFactory$instance;
  }
  function KxwebFactory() {
  }
  protoOf(KxwebFactory).f51 = function (config) {
    return XWebFactory$instance.instanceFromConfig(config);
  };
  protoOf(KxwebFactory).instanceFromConfig = function (config, $super) {
    config = config === VOID ? new XWebConfig() : config;
    return $super === VOID ? this.f51(config) : $super.f51.call(this, config);
  };
  protoOf(KxwebFactory).instanceFromCookies = function (authToken, csrfToken) {
    return XWebFactory$instance.instanceFromCookies(authToken, csrfToken);
  };
  protoOf(KxwebFactory).instanceFromCookieString = function (cookieString) {
    return XWebFactory$instance.instanceFromCookieString(cookieString);
  };
  protoOf(KxwebFactory).instanceFromOAuth = function (oauthToken, oauthSecret) {
    return XWebFactory$instance.instanceFromOAuth(oauthToken, oauthSecret);
  };
  protoOf(KxwebFactory).instanceFromPool = function (pool) {
    return XWebFactory$instance.instanceFromPool(pool);
  };
  protoOf(KxwebFactory).instanceFromSessions = function (sessions) {
    return XWebFactory$instance.instanceFromSessions(sessions);
  };
  protoOf(KxwebFactory).instanceFromJsonLines = function (jsonLines) {
    return XWebFactory$instance.instanceFromJsonLines(jsonLines);
  };
  //region block: init
  KxwebFactory$instance = new KxwebFactory();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var work = _.work || (_.work = {});
    var socialhub = work.socialhub || (work.socialhub = {});
    var kxweb = socialhub.kxweb || (socialhub.kxweb = {});
    defineProp(kxweb, 'KxwebFactory', KxwebFactory$getInstance, VOID, true);
  }
  $jsExportAll$(_);
  kotlin_kotlin.$jsExportAll$(_);
  kotlin_io_ktor_ktor_client_core.$jsExportAll$(_);
  kotlin_work_socialhub_kxweb_core.$jsExportAll$(_);
  //endregion
  return _;
}));

//# sourceMappingURL=kxweb-all.js.map
