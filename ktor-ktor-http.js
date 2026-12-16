(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './ktor-ktor-io.js', './ktor-ktor-utils.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-http'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-http'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-http'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'ktor-ktor-http'.");
    }
    globalThis['ktor-ktor-http'] = factory(typeof globalThis['ktor-ktor-http'] === 'undefined' ? {} : globalThis['ktor-ktor-http'], globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var shiftRightUnsigned = kotlin_kotlin.$_$.da;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var toString = kotlin_kotlin.$_$.o;
  var toString_0 = kotlin_kotlin.$_$.ec;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.k4;
  var Unit$instance = kotlin_kotlin.$_$.y2;
  var shiftLeft = kotlin_kotlin.$_$.ca;
  var protoOf = kotlin_kotlin.$_$.ac;
  var asIterable = kotlin_kotlin.$_$.gd;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cb;
  var initMetadataForClass = kotlin_kotlin.$_$.bb;
  var VOID = kotlin_kotlin.$_$.d;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.y3;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var toByte = kotlin_kotlin.$_$.cc;
  var numberToChar = kotlin_kotlin.$_$.xb;
  var Char$plus_impl_g1l7lx = kotlin_kotlin.$_$.l;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.k;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.z3;
  var charCodeAt = kotlin_kotlin.$_$.na;
  var isSurrogate = kotlin_kotlin.$_$.xd;
  var encode = kotlin_io_ktor_ktor_io.$_$.r;
  var substring = kotlin_kotlin.$_$.se;
  var takeWhile = kotlin_io_ktor_ktor_io.$_$.b1;
  var charSequenceGet = kotlin_kotlin.$_$.oa;
  var charSequenceLength = kotlin_kotlin.$_$.pa;
  var charSequenceSubSequence = kotlin_kotlin.$_$.qa;
  var decodeToString = kotlin_kotlin.$_$.ld;
  var Exception = kotlin_kotlin.$_$.yf;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.e4;
  var captureStack = kotlin_kotlin.$_$.ka;
  var Char$minus_impl_uffpsb_0 = kotlin_kotlin.$_$.j;
  var canRead = kotlin_io_ktor_ktor_io.$_$.x;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.bc;
  var Char$rangeTo_impl_xoa3kz = kotlin_kotlin.$_$.m;
  var plus = kotlin_kotlin.$_$.p7;
  var plus_0 = kotlin_kotlin.$_$.q7;
  var staticInitializationFailure = kotlin_kotlin.$_$.n9;
  var last = kotlin_kotlin.$_$.h7;
  var emptyList = kotlin_kotlin.$_$.q6;
  var equals = kotlin_kotlin.$_$.ua;
  var getStringHashCode = kotlin_kotlin.$_$.za;
  var hashCode = kotlin_kotlin.$_$.ab;
  var objectCreate = kotlin_kotlin.$_$.zb;
  var equals_0 = kotlin_kotlin.$_$.pd;
  var Collection = kotlin_kotlin.$_$.e5;
  var isInterface = kotlin_kotlin.$_$.qb;
  var isBlank = kotlin_kotlin.$_$.ud;
  var indexOf = kotlin_kotlin.$_$.td;
  var THROW_CCE = kotlin_kotlin.$_$.fg;
  var isCharSequence = kotlin_kotlin.$_$.mb;
  var trim = kotlin_kotlin.$_$.kf;
  var take = kotlin_kotlin.$_$.te;
  var substring_0 = kotlin_kotlin.$_$.re;
  var contains = kotlin_kotlin.$_$.jd;
  var initMetadataForObject = kotlin_kotlin.$_$.hb;
  var startsWith = kotlin_kotlin.$_$.me;
  var plus_1 = kotlin_kotlin.$_$.r7;
  var forName = kotlin_io_ktor_ktor_io.$_$.s;
  var IllegalArgumentException = kotlin_kotlin.$_$.zf;
  var get_name = kotlin_io_ktor_ktor_io.$_$.t;
  var setOf = kotlin_kotlin.$_$.x7;
  var first = kotlin_kotlin.$_$.qd;
  var last_0 = kotlin_kotlin.$_$.be;
  var get_lastIndex = kotlin_kotlin.$_$.zd;
  var get_lastIndex_0 = kotlin_kotlin.$_$.f7;
  var StringValuesBuilderImpl = kotlin_io_ktor_ktor_utils.$_$.x;
  var StringValues$static_init = kotlin_io_ktor_ktor_utils.$_$.d;
  var StringValues = kotlin_io_ktor_ktor_utils.$_$.a1;
  var initMetadataForInterface = kotlin_kotlin.$_$.fb;
  var listOf = kotlin_kotlin.$_$.j7;
  var StringValuesImpl$static_init = kotlin_io_ktor_ktor_utils.$_$.b;
  var StringValuesImpl = kotlin_io_ktor_ktor_utils.$_$.y;
  var emptyMap = kotlin_kotlin.$_$.r6;
  var emptySet = kotlin_kotlin.$_$.s6;
  var get = kotlin_io_ktor_ktor_utils.$_$.w;
  var forEach = kotlin_io_ktor_ktor_utils.$_$.v;
  var StringValuesSingleImpl$static_init = kotlin_io_ktor_ktor_utils.$_$.c;
  var StringValuesSingleImpl = kotlin_io_ktor_ktor_utils.$_$.z;
  var toDoubleOrNull = kotlin_kotlin.$_$.ve;
  var LazyThreadSafetyMode$NONE$getInstance = kotlin_kotlin.$_$.z1;
  var lazy = kotlin_kotlin.$_$.ch;
  var to = kotlin_kotlin.$_$.ih;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.d3;
  var asList = kotlin_kotlin.$_$.v5;
  var Char$compareTo_impl_dm7mnv = kotlin_kotlin.$_$.i;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.j4;
  var toLongOrNull = kotlin_kotlin.$_$.af;
  var listOf_0 = kotlin_kotlin.$_$.k7;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.y5;
  var mapCapacity = kotlin_kotlin.$_$.l7;
  var coerceAtLeast = kotlin_kotlin.$_$.jc;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.l3;
  var ensureNotNull = kotlin_kotlin.$_$.xg;
  var Comparable = kotlin_kotlin.$_$.sf;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.c3;
  var addAll = kotlin_kotlin.$_$.t5;
  var joinTo = kotlin_kotlin.$_$.d7;
  var toString_1 = kotlin_kotlin.$_$.hh;
  var isWhitespace = kotlin_kotlin.$_$.yd;
  var charArrayOf = kotlin_kotlin.$_$.la;
  var split = kotlin_kotlin.$_$.ie;
  var toMutableList = kotlin_kotlin.$_$.i8;
  var startsWith_0 = kotlin_kotlin.$_$.le;
  var first_0 = kotlin_kotlin.$_$.w6;
  var joinToString = kotlin_kotlin.$_$.c7;
  var toCharArray = kotlin_io_ktor_ktor_utils.$_$.f1;
  var indexOfAny = kotlin_kotlin.$_$.rd;
  var dropLast = kotlin_kotlin.$_$.o6;
  var IllegalStateException = kotlin_kotlin.$_$.ag;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.p4;
  var indexOf_0 = kotlin_kotlin.$_$.sd;
  var toInt = kotlin_kotlin.$_$.ze;
  var toLowerCasePreservingASCIIRules = kotlin_io_ktor_ktor_utils.$_$.g1;
  var isLowerCase = kotlin_io_ktor_ktor_utils.$_$.d1;
  var appendAll = kotlin_io_ktor_ktor_utils.$_$.b1;
  var startsWith_1 = kotlin_kotlin.$_$.ke;
  var lazy_0 = kotlin_kotlin.$_$.dh;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b2;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d2;
  var toSet = kotlin_kotlin.$_$.j8;
  var fromInt = kotlin_kotlin.$_$.w9;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var initMetadataForLambda = kotlin_kotlin.$_$.gb;
  var constructCallableReference = kotlin_kotlin.$_$.sa;
  var PlatformUtils$getInstance = kotlin_io_ktor_ktor_utils.$_$.a;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(AsciiBitSet$Companion);
  initMetadataForClass(AsciiBitSet, 'AsciiBitSet');
  initMetadataForClass(URLDecodeException, 'URLDecodeException', VOID, Exception);
  initMetadataForCompanion(ContentDisposition$Companion);
  initMetadataForClass(HeaderValueWithParameters, 'HeaderValueWithParameters');
  initMetadataForClass(ContentDisposition, 'ContentDisposition', VOID, HeaderValueWithParameters);
  initMetadataForCompanion(ContentType$Companion);
  initMetadataForObject(ContentType$Application, 'Application');
  initMetadataForObject(ContentType$Image, 'Image');
  initMetadataForObject(ContentType$MultiPart, 'MultiPart');
  initMetadataForObject(ContentType$Text, 'Text');
  initMetadataForObject(ContentType$Video, 'Video');
  initMetadataForClass(ContentType, 'ContentType', VOID, HeaderValueWithParameters);
  initMetadataForClass(BadContentTypeFormatException, 'BadContentTypeFormatException', VOID, Exception);
  initMetadataForCompanion(HeaderValueWithParameters$Companion);
  initMetadataForClass(HeadersBuilder, 'HeadersBuilder', HeadersBuilder, StringValuesBuilderImpl);
  initMetadataForCompanion(Headers$Companion);
  initMetadataForInterface(Headers, 'Headers', VOID, VOID, [StringValues]);
  initMetadataForClass(HeadersImpl, 'HeadersImpl', HeadersImpl, StringValuesImpl, [Headers]);
  initMetadataForObject(EmptyHeaders, 'EmptyHeaders', VOID, VOID, [Headers]);
  initMetadataForClass(HeadersSingleImpl, 'HeadersSingleImpl', VOID, StringValuesSingleImpl, [Headers]);
  initMetadataForClass(HeaderValueParam, 'HeaderValueParam');
  initMetadataForClass(HeaderValue, 'HeaderValue');
  initMetadataForObject(HttpHeaders, 'HttpHeaders');
  initMetadataForClass(UnsafeHeaderException, 'UnsafeHeaderException', VOID, IllegalArgumentException);
  initMetadataForClass(IllegalHeaderNameException, 'IllegalHeaderNameException', VOID, IllegalArgumentException);
  initMetadataForClass(IllegalHeaderValueException, 'IllegalHeaderValueException', VOID, IllegalArgumentException);
  initMetadataForCompanion(HttpMethod$Companion);
  initMetadataForClass(HttpMethod, 'HttpMethod');
  initMetadataForCompanion(HttpProtocolVersion$Companion);
  initMetadataForClass(HttpProtocolVersion, 'HttpProtocolVersion');
  initMetadataForCompanion(HttpStatusCode$Companion);
  initMetadataForClass(HttpStatusCode, 'HttpStatusCode', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Parameters$Companion);
  initMetadataForInterface(Parameters, 'Parameters', VOID, VOID, [StringValues]);
  initMetadataForObject(EmptyParameters, 'EmptyParameters', VOID, VOID, [Parameters]);
  initMetadataForClass(ParametersBuilderImpl, 'ParametersBuilderImpl', ParametersBuilderImpl, StringValuesBuilderImpl);
  initMetadataForClass(ParametersImpl, 'ParametersImpl', ParametersImpl, StringValuesImpl, [Parameters]);
  initMetadataForCompanion(URLBuilder$Companion);
  initMetadataForClass(URLBuilder, 'URLBuilder', URLBuilder);
  initMetadataForClass(URLParserException, 'URLParserException', VOID, IllegalStateException);
  initMetadataForCompanion(URLProtocol$Companion);
  initMetadataForClass(URLProtocol, 'URLProtocol');
  initMetadataForCompanion(Url$Companion);
  initMetadataForClass(Url_0, 'Url', VOID, VOID, VOID, VOID, VOID, {0: UrlSerializer$getInstance});
  initMetadataForObject(UrlSerializer, 'UrlSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(UrlDecodedParametersBuilder, 'UrlDecodedParametersBuilder');
  initMetadataForClass(OutgoingContent, 'OutgoingContent');
  initMetadataForClass(OutgoingContent$ByteArrayContent, 'ByteArrayContent', VOID, OutgoingContent);
  initMetadataForClass(ByteArrayContent, 'ByteArrayContent', VOID, OutgoingContent$ByteArrayContent);
  initMetadataForLambda(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s, CoroutineImpl, VOID, [0]);
  initMetadataForLambda(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6, CoroutineImpl, VOID, [0]);
  initMetadataForLambda(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94, CoroutineImpl, VOID, [0]);
  initMetadataForClass(PartData, 'PartData');
  initMetadataForClass(PartData$FormItem, 'FormItem', VOID, PartData);
  initMetadataForClass(PartData$FileItem, 'FileItem', VOID, PartData);
  initMetadataForClass(PartData$BinaryItem, 'BinaryItem', VOID, PartData);
  initMetadataForClass(PartData$BinaryChannelItem, 'BinaryChannelItem', VOID, PartData);
  initMetadataForInterface(MultiPartData, 'MultiPartData', VOID, VOID, VOID, [0]);
  initMetadataForObject(NullBody, 'NullBody');
  initMetadataForClass(OutgoingContent$NoContent, 'NoContent', VOID, OutgoingContent);
  initMetadataForClass(OutgoingContent$ReadChannelContent, 'ReadChannelContent', VOID, OutgoingContent);
  initMetadataForClass(OutgoingContent$WriteChannelContent, 'WriteChannelContent', VOID, OutgoingContent, VOID, [1]);
  initMetadataForClass(OutgoingContent$ProtocolUpgrade, 'ProtocolUpgrade', VOID, OutgoingContent, VOID, [4]);
  initMetadataForClass(OutgoingContent$ContentWrapper, 'ContentWrapper', VOID, OutgoingContent);
  initMetadataForClass(TextContent, 'TextContent', VOID, OutgoingContent$ByteArrayContent);
  //endregion
  var AsciiBitSet$Companion$instance;
  function AsciiBitSet$containsCode($this, code) {
    if (!((code >>> 7 | 0) === 0))
      return false;
    var bits = code < 64 ? $this.f2s_1 : $this.g2s_1;
    return (shiftRightUnsigned(bits, code) & 1n) === 1n;
  }
  function AsciiBitSet$Companion() {
  }
  protoOf(AsciiBitSet$Companion).h2s = function (chars) {
    var low = 0n;
    var high = 0n;
    var _iterator__ex2g4s = chars.t();
    while (_iterator__ex2g4s.u()) {
      var char = _iterator__ex2g4s.v().x1_1;
      // Inline function 'kotlin.code' call
      var code = Char$toInt_impl_972ymf(char);
      // Inline function 'kotlin.require' call
      if (!(code < 128)) {
        var message = "Only ASCII characters are supported, got '" + toString(char) + "' (code " + code + ')';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
      }
      if (code < 64)
        low = low | shiftLeft(1n, code);
      else
        high = high | shiftLeft(1n, code);
    }
    return new AsciiBitSet(low, high);
  };
  protoOf(AsciiBitSet$Companion).i2s = function (chars) {
    return this.h2s(asIterable(chars));
  };
  function AsciiBitSet(low, high) {
    this.f2s_1 = low;
    this.g2s_1 = high;
  }
  protoOf(AsciiBitSet).lk = function (char) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(char);
    return AsciiBitSet$containsCode(this, tmp$ret$0);
  };
  protoOf(AsciiBitSet).j2s = function (byte) {
    return AsciiBitSet$containsCode(this, byte);
  };
  protoOf(AsciiBitSet).k2s = function (other) {
    return new AsciiBitSet(this.f2s_1 | other.f2s_1, this.g2s_1 | other.g2s_1);
  };
  var CacheControl$Visibility$static_init_state;
  function get_URL_ALPHABET() {
    _init_properties_Codecs_kt__fudxxf();
    return URL_ALPHABET;
  }
  var URL_ALPHABET;
  function get_HEX_ALPHABET() {
    _init_properties_Codecs_kt__fudxxf();
    return HEX_ALPHABET;
  }
  var HEX_ALPHABET;
  function get_URL_PROTOCOL_PART() {
    _init_properties_Codecs_kt__fudxxf();
    return URL_PROTOCOL_PART;
  }
  var URL_PROTOCOL_PART;
  function get_VALID_PATH_PART() {
    _init_properties_Codecs_kt__fudxxf();
    return VALID_PATH_PART;
  }
  var VALID_PATH_PART;
  var ATTRIBUTE_CHARACTERS;
  function get_URL_PARAMETER_CHARS() {
    _init_properties_Codecs_kt__fudxxf();
    return URL_PARAMETER_CHARS;
  }
  var URL_PARAMETER_CHARS;
  function encodeURLParameter(_this__u8e3s4, spaceToPlus) {
    spaceToPlus = spaceToPlus === VOID ? false : spaceToPlus;
    _init_properties_Codecs_kt__fudxxf();
    var content = toByteArray(_this__u8e3s4, Charsets$getInstance().s2j_1);
    // Inline function 'kotlin.text.buildString' call
    var capacity = content.length;
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    var inductionVariable = 0;
    var last = content.length;
    while (inductionVariable < last) {
      var byte = content[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (get_URL_PARAMETER_CHARS().j2s(byte))
        this_0.s(numberToChar(byte));
      else {
        var tmp;
        if (spaceToPlus) {
          // Inline function 'kotlin.code' call
          var this_1 = Char$__init__impl__fq95zl(32);
          var tmp$ret$3 = Char$toInt_impl_972ymf(this_1);
          tmp = byte === toByte(tmp$ret$3);
        } else {
          tmp = false;
        }
        if (tmp)
          this_0.s(Char$__init__impl__fq95zl(43));
        else {
          appendPercentEncoded(this_0, byte);
        }
      }
    }
    return this_0.toString();
  }
  function appendPercentEncoded(_this__u8e3s4, byte) {
    _init_properties_Codecs_kt__fudxxf();
    var code = byte & 255;
    _this__u8e3s4.s(Char$__init__impl__fq95zl(37));
    _this__u8e3s4.s(hexDigitToChar(code >> 4));
    _this__u8e3s4.s(hexDigitToChar(code & 15));
  }
  function hexDigitToChar(digit) {
    _init_properties_Codecs_kt__fudxxf();
    return (0 <= digit ? digit <= 9 : false) ? Char$plus_impl_g1l7lx(Char$__init__impl__fq95zl(48), digit) : Char$minus_impl_uffpsb(Char$plus_impl_g1l7lx(Char$__init__impl__fq95zl(65), digit), 10);
  }
  function encodeURLParameterValue(_this__u8e3s4) {
    _init_properties_Codecs_kt__fudxxf();
    return encodeURLParameter(_this__u8e3s4, true);
  }
  function decodeURLPart(_this__u8e3s4, start, end, charset) {
    start = start === VOID ? 0 : start;
    end = end === VOID ? _this__u8e3s4.length : end;
    charset = charset === VOID ? Charsets$getInstance().s2j_1 : charset;
    _init_properties_Codecs_kt__fudxxf();
    return decodeScan(_this__u8e3s4, start, end, false, charset);
  }
  function encodeURLQueryComponent(_this__u8e3s4, encodeFull, spaceToPlus, charset) {
    encodeFull = encodeFull === VOID ? false : encodeFull;
    spaceToPlus = spaceToPlus === VOID ? false : spaceToPlus;
    charset = charset === VOID ? Charsets$getInstance().s2j_1 : charset;
    _init_properties_Codecs_kt__fudxxf();
    var content = toByteArray(_this__u8e3s4, charset);
    // Inline function 'kotlin.text.buildString' call
    var capacity = content.length;
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    var inductionVariable = 0;
    var last = content.length;
    while (inductionVariable < last) {
      var byte = content[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(32);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_1);
      if (byte === toByte(tmp$ret$3))
        if (spaceToPlus)
          this_0.s(Char$__init__impl__fq95zl(43));
        else
          this_0.q('%20');
      else {
        if (get_URL_ALPHABET().j2s(byte) || (!encodeFull && get_URL_PROTOCOL_PART().j2s(byte)))
          this_0.s(numberToChar(byte));
        else {
          appendPercentEncoded(this_0, byte);
        }
      }
    }
    return this_0.toString();
  }
  function decodeURLQueryComponent(_this__u8e3s4, start, end, plusIsSpace, charset) {
    start = start === VOID ? 0 : start;
    end = end === VOID ? _this__u8e3s4.length : end;
    plusIsSpace = plusIsSpace === VOID ? false : plusIsSpace;
    charset = charset === VOID ? Charsets$getInstance().s2j_1 : charset;
    _init_properties_Codecs_kt__fudxxf();
    return decodeScan(_this__u8e3s4, start, end, plusIsSpace, charset);
  }
  function encodeURLPathPart(_this__u8e3s4) {
    _init_properties_Codecs_kt__fudxxf();
    return encodeURLPath(_this__u8e3s4, true);
  }
  function encodeURLPath(_this__u8e3s4, encodeSlash, encodeEncoded) {
    encodeSlash = encodeSlash === VOID ? false : encodeSlash;
    encodeEncoded = encodeEncoded === VOID ? true : encodeEncoded;
    _init_properties_Codecs_kt__fudxxf();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    var charset = Charsets$getInstance().s2j_1;
    var index = 0;
    $l$loop_1: while (index < _this__u8e3s4.length) {
      var current = charCodeAt(_this__u8e3s4, index);
      if (!encodeSlash && current === Char$__init__impl__fq95zl(47) || get_URL_ALPHABET().lk(current) || get_VALID_PATH_PART().lk(current)) {
        this_0.s(current);
        index = index + 1 | 0;
        continue $l$loop_1;
      }
      if (!encodeEncoded && current === Char$__init__impl__fq95zl(37) && (index + 2 | 0) < _this__u8e3s4.length && get_HEX_ALPHABET().lk(charCodeAt(_this__u8e3s4, index + 1 | 0)) && get_HEX_ALPHABET().lk(charCodeAt(_this__u8e3s4, index + 2 | 0))) {
        this_0.s(current);
        this_0.s(charCodeAt(_this__u8e3s4, index + 1 | 0));
        this_0.s(charCodeAt(_this__u8e3s4, index + 2 | 0));
        index = index + 3 | 0;
        continue $l$loop_1;
      }
      // Inline function 'kotlin.code' call
      if (Char$toInt_impl_972ymf(current) < 128) {
        // Inline function 'kotlin.code' call
        var tmp$ret$4 = Char$toInt_impl_972ymf(current);
        appendPercentEncoded(this_0, toByte(tmp$ret$4));
        index = index + 1 | 0;
        continue $l$loop_1;
      }
      var symbolSize = isSurrogate(current) ? 2 : 1;
      var tmp = encode(charset.v2j(), _this__u8e3s4, index, index + symbolSize | 0);
      forEach_0(tmp, encodeURLPath$lambda(this_0));
      index = index + symbolSize | 0;
    }
    return this_0.toString();
  }
  function decodeScan(_this__u8e3s4, start, end, plusIsSpace, charset) {
    _init_properties_Codecs_kt__fudxxf();
    var inductionVariable = start;
    if (inductionVariable < end)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ch = charCodeAt(_this__u8e3s4, index);
        if (ch === Char$__init__impl__fq95zl(37) || (plusIsSpace && ch === Char$__init__impl__fq95zl(43))) {
          return decodeImpl(_this__u8e3s4, start, end, index, plusIsSpace, charset);
        }
      }
       while (inductionVariable < end);
    return start === 0 && end === _this__u8e3s4.length ? toString_0(_this__u8e3s4) : substring(_this__u8e3s4, start, end);
  }
  function forEach_0(_this__u8e3s4, block) {
    _init_properties_Codecs_kt__fudxxf();
    takeWhile(_this__u8e3s4, forEach$lambda(block));
  }
  function decodeImpl(_this__u8e3s4, start, end, prefixEnd, plusIsSpace, charset) {
    _init_properties_Codecs_kt__fudxxf();
    var length = end - start | 0;
    var sbSize = length > 255 ? length / 3 | 0 : length;
    var sb = StringBuilder$StringBuilder_init_$Create$(sbSize);
    if (prefixEnd > start) {
      sb.mc(_this__u8e3s4, start, prefixEnd);
    }
    var index = prefixEnd;
    var bytes = null;
    while (index < end) {
      var c = charSequenceGet(_this__u8e3s4, index);
      if (plusIsSpace && c === Char$__init__impl__fq95zl(43)) {
        sb.s(Char$__init__impl__fq95zl(32));
        index = index + 1 | 0;
      } else if (c === Char$__init__impl__fq95zl(37)) {
        if (bytes == null) {
          bytes = new Int8Array((end - index | 0) / 3 | 0);
        }
        var count = 0;
        while (index < end && charSequenceGet(_this__u8e3s4, index) === Char$__init__impl__fq95zl(37)) {
          if ((index + 2 | 0) >= end) {
            // Inline function 'kotlin.text.substring' call
            var startIndex = index;
            var endIndex = charSequenceLength(_this__u8e3s4);
            var tmp$ret$0 = toString_0(charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex));
            throw new URLDecodeException('Incomplete trailing HEX escape: ' + tmp$ret$0 + ', in ' + toString_0(_this__u8e3s4) + ' at ' + index);
          }
          var digit1 = charToHexDigit(charSequenceGet(_this__u8e3s4, index + 1 | 0));
          var digit2 = charToHexDigit(charSequenceGet(_this__u8e3s4, index + 2 | 0));
          if (digit1 === -1 || digit2 === -1) {
            throw new URLDecodeException('Wrong HEX escape: %' + toString(charSequenceGet(_this__u8e3s4, index + 1 | 0)) + toString(charSequenceGet(_this__u8e3s4, index + 2 | 0)) + ', in ' + toString_0(_this__u8e3s4) + ', at ' + index);
          }
          var tmp = bytes;
          var _unary__edvuaz = count;
          count = _unary__edvuaz + 1 | 0;
          tmp[_unary__edvuaz] = toByte(imul(digit1, 16) + digit2 | 0);
          index = index + 3 | 0;
        }
        sb.q(decodeToString(bytes, 0, 0 + count | 0));
      } else {
        sb.s(c);
        index = index + 1 | 0;
      }
    }
    return sb.toString();
  }
  function URLDecodeException(message) {
    Exception$Exception_init_$Init$(message, this);
    captureStack(this, URLDecodeException);
  }
  function charToHexDigit(c2) {
    _init_properties_Codecs_kt__fudxxf();
    return (Char$__init__impl__fq95zl(48) <= c2 ? c2 <= Char$__init__impl__fq95zl(57) : false) ? Char$minus_impl_uffpsb_0(c2, Char$__init__impl__fq95zl(48)) : (Char$__init__impl__fq95zl(65) <= c2 ? c2 <= Char$__init__impl__fq95zl(70) : false) ? Char$minus_impl_uffpsb_0(c2, Char$__init__impl__fq95zl(65)) + 10 | 0 : (Char$__init__impl__fq95zl(97) <= c2 ? c2 <= Char$__init__impl__fq95zl(102) : false) ? Char$minus_impl_uffpsb_0(c2, Char$__init__impl__fq95zl(97)) + 10 | 0 : -1;
  }
  function encodeURLPath$lambda($$this$buildString) {
    return function (it) {
      appendPercentEncoded($$this$buildString, it);
      return Unit$instance;
    };
  }
  function forEach$lambda($block) {
    return function (buffer) {
      while (canRead(buffer)) {
        $block(buffer.a1i());
      }
      return true;
    };
  }
  var properties_initialized_Codecs_kt_hkj9s1;
  function _init_properties_Codecs_kt__fudxxf() {
    var state = properties_initialized_Codecs_kt_hkj9s1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Codecs_kt_hkj9s1 = 0;
    try {
      URL_ALPHABET = AsciiBitSet$Companion$instance.h2s(plus_0(plus(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(122)), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(65), Char$__init__impl__fq95zl(90))), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(57))));
      HEX_ALPHABET = AsciiBitSet$Companion$instance.h2s(plus_0(plus(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(102)), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(65), Char$__init__impl__fq95zl(70))), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(57))));
      URL_PROTOCOL_PART = AsciiBitSet$Companion$instance.i2s(":/?#[]@!$&'()*,;=-._~+");
      VALID_PATH_PART = AsciiBitSet$Companion$instance.i2s(":@!$&'()*+,;=-._~");
      ATTRIBUTE_CHARACTERS = get_URL_ALPHABET().k2s(AsciiBitSet$Companion$instance.i2s('!#$&+-.^_`|~'));
      URL_PARAMETER_CHARS = get_URL_ALPHABET().k2s(AsciiBitSet$Companion$instance.i2s('-._~'));
    } catch ($p) {
      var reason = $p;
      properties_initialized_Codecs_kt_hkj9s1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var ContentDisposition$Companion$instance;
  function ContentDisposition$Companion$getInstance() {
    ContentDisposition$static_init();
    return ContentDisposition$Companion$instance;
  }
  var ContentDisposition$static_init_state;
  function ContentDisposition$static_init() {
    var state = ContentDisposition$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ContentDisposition);
    }
    ContentDisposition$static_init_state = 0;
    try {
      if (ContentDisposition$Companion$instance == null)
        new ContentDisposition$Companion();
    } catch ($p) {
      var reason = $p;
      ContentDisposition$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ContentDisposition$Companion() {
    ContentDisposition$Companion$instance = this;
    this.l2s_1 = new ContentDisposition('file');
    this.m2s_1 = new ContentDisposition('mixed');
    this.n2s_1 = new ContentDisposition('attachment');
    this.o2s_1 = new ContentDisposition('inline');
  }
  protoOf(ContentDisposition$Companion).qo = function (value) {
    // Inline function 'io.ktor.http.HeaderValueWithParameters$Companion.parse' call
    var headerValue = last(parseHeaderValue(value));
    var tmp0 = headerValue.p2s_1;
    var p = headerValue.q2s_1;
    return new ContentDisposition(tmp0, p);
  };
  function ContentDisposition(disposition, parameters) {
    ContentDisposition$Companion$getInstance();
    parameters = parameters === VOID ? emptyList() : parameters;
    ContentDisposition$static_init();
    HeaderValueWithParameters.call(this, disposition, parameters);
  }
  protoOf(ContentDisposition).u2s = function () {
    return this.v2s_1;
  };
  protoOf(ContentDisposition).equals = function (other) {
    var tmp;
    var tmp_0;
    if (other instanceof ContentDisposition) {
      tmp_0 = this.u2s() === other.u2s();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(this.w2s_1, other.w2s_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContentDisposition).hashCode = function () {
    return imul(getStringHashCode(this.u2s()), 31) + hashCode(this.w2s_1) | 0;
  };
  var textSubTypes;
  var ContentType$Companion$instance;
  function ContentType$Companion$getInstance() {
    ContentType$static_init();
    return ContentType$Companion$instance;
  }
  var ContentType$Application$instance;
  function ContentType$Application$getInstance() {
    if (ContentType$Application$instance == null)
      new ContentType$Application();
    return ContentType$Application$instance;
  }
  var ContentType$Image$instance;
  function ContentType$Image$getInstance() {
    if (ContentType$Image$instance == null)
      new ContentType$Image();
    return ContentType$Image$instance;
  }
  var ContentType$MultiPart$instance;
  function ContentType$MultiPart$getInstance() {
    if (ContentType$MultiPart$instance == null)
      new ContentType$MultiPart();
    return ContentType$MultiPart$instance;
  }
  var ContentType$Text$instance;
  function ContentType$Text$getInstance() {
    if (ContentType$Text$instance == null)
      new ContentType$Text();
    return ContentType$Text$instance;
  }
  var ContentType$Video$instance;
  function ContentType$Video$getInstance() {
    if (ContentType$Video$instance == null)
      new ContentType$Video();
    return ContentType$Video$instance;
  }
  var ContentType$static_init_state;
  function ContentType$static_init() {
    var state = ContentType$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ContentType);
    }
    ContentType$static_init_state = 0;
    try {
      if (ContentType$Companion$instance == null)
        new ContentType$Companion();
    } catch ($p) {
      var reason = $p;
      ContentType$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ContentType$ContentType_init_$Init$(contentType, contentSubtype, parameters, $this) {
    parameters = parameters === VOID ? emptyList() : parameters;
    ContentType$static_init();
    ContentType.call($this, contentType, contentSubtype, contentType + '/' + contentSubtype, parameters);
    return $this;
  }
  function ContentType$ContentType_init_$Create$(contentType, contentSubtype, parameters) {
    return ContentType$ContentType_init_$Init$(contentType, contentSubtype, parameters, objectCreate(protoOf(ContentType)));
  }
  function ContentType$hasParameter($this, name, value) {
    switch ($this.w2s_1.e1()) {
      case 0:
        var tmp = false;
        break;
      case 1:
        // Inline function 'kotlin.let' call

        var it = $this.w2s_1.d1(0);
        tmp = (equals_0(it.y2s_1, name, true) && equals_0(it.z2s_1, value, true));
        break;
      default:
        var tmp0 = $this.w2s_1;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.r();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$2 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.t();
          while (_iterator__ex2g4s.u()) {
            var element = _iterator__ex2g4s.v();
            if (equals_0(element.y2s_1, name, true) && equals_0(element.z2s_1, value, true)) {
              tmp$ret$2 = true;
              break $l$block_0;
            }
          }
          tmp$ret$2 = false;
        }

        tmp = tmp$ret$2;
        break;
    }
    return tmp;
  }
  function ContentType$Companion() {
    ContentType$Companion$instance = this;
    this.b2t_1 = ContentType$ContentType_init_$Create$('*', '*');
  }
  protoOf(ContentType$Companion).qo = function (value) {
    if (isBlank(value))
      return this.b2t_1;
    // Inline function 'io.ktor.http.HeaderValueWithParameters$Companion.parse' call
    var headerValue = last(parseHeaderValue(value));
    var tmp0 = headerValue.p2s_1;
    var parameters = headerValue.q2s_1;
    var slash = indexOf(tmp0, Char$__init__impl__fq95zl(47));
    if (slash === -1) {
      // Inline function 'kotlin.text.trim' call
      if (toString_0(trim(isCharSequence(tmp0) ? tmp0 : THROW_CCE())) === '*')
        return ContentType$Companion$getInstance().b2t_1;
      throw new BadContentTypeFormatException(value);
    }
    // Inline function 'kotlin.text.trim' call
    var this_0 = take(tmp0, slash);
    var type = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(type) === 0) {
      throw new BadContentTypeFormatException(value);
    }
    // Inline function 'kotlin.text.trim' call
    var this_1 = substring_0(tmp0, slash + 1 | 0);
    var subtype = toString_0(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
    if (contains(type, Char$__init__impl__fq95zl(32)) || contains(subtype, Char$__init__impl__fq95zl(32))) {
      throw new BadContentTypeFormatException(value);
    }
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(subtype) === 0) {
      tmp = true;
    } else {
      tmp = contains(subtype, Char$__init__impl__fq95zl(47));
    }
    if (tmp) {
      throw new BadContentTypeFormatException(value);
    }
    return ContentType$ContentType_init_$Create$(type, subtype, parameters);
  };
  function ContentType$Application() {
    ContentType$Application$instance = this;
    this.c2t_1 = 'application';
    this.d2t_1 = ContentType$ContentType_init_$Create$('application', '*');
    this.e2t_1 = ContentType$ContentType_init_$Create$('application', 'atom+xml');
    this.f2t_1 = ContentType$ContentType_init_$Create$('application', 'cbor');
    this.g2t_1 = ContentType$ContentType_init_$Create$('application', 'json');
    this.h2t_1 = ContentType$ContentType_init_$Create$('application', 'hal+json');
    this.i2t_1 = ContentType$ContentType_init_$Create$('application', 'javascript');
    this.j2t_1 = ContentType$ContentType_init_$Create$('application', 'octet-stream');
    this.k2t_1 = ContentType$ContentType_init_$Create$('application', 'rss+xml');
    this.l2t_1 = ContentType$ContentType_init_$Create$('application', 'soap+xml');
    this.m2t_1 = ContentType$ContentType_init_$Create$('application', 'xml');
    this.n2t_1 = ContentType$ContentType_init_$Create$('application', 'xml-dtd');
    this.o2t_1 = ContentType$ContentType_init_$Create$('application', 'yaml');
    this.p2t_1 = ContentType$ContentType_init_$Create$('application', 'zip');
    this.q2t_1 = ContentType$ContentType_init_$Create$('application', 'gzip');
    this.r2t_1 = ContentType$ContentType_init_$Create$('application', 'x-www-form-urlencoded');
    this.s2t_1 = ContentType$ContentType_init_$Create$('application', 'pdf');
    this.t2t_1 = ContentType$ContentType_init_$Create$('application', 'vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    this.u2t_1 = ContentType$ContentType_init_$Create$('application', 'vnd.openxmlformats-officedocument.wordprocessingml.document');
    this.v2t_1 = ContentType$ContentType_init_$Create$('application', 'vnd.openxmlformats-officedocument.presentationml.presentation');
    this.w2t_1 = ContentType$ContentType_init_$Create$('application', 'protobuf');
    this.x2t_1 = ContentType$ContentType_init_$Create$('application', 'wasm');
    this.y2t_1 = ContentType$ContentType_init_$Create$('application', 'problem+json');
    this.z2t_1 = ContentType$ContentType_init_$Create$('application', 'problem+xml');
  }
  function ContentType$Image() {
    ContentType$Image$instance = this;
    this.a2u_1 = 'image';
    this.b2u_1 = ContentType$ContentType_init_$Create$('image', '*');
    this.c2u_1 = ContentType$ContentType_init_$Create$('image', 'apng');
    this.d2u_1 = ContentType$ContentType_init_$Create$('image', 'avif');
    this.e2u_1 = ContentType$ContentType_init_$Create$('image', 'bmp');
    this.f2u_1 = ContentType$ContentType_init_$Create$('image', 'gif');
    this.g2u_1 = ContentType$ContentType_init_$Create$('image', 'heic');
    this.h2u_1 = ContentType$ContentType_init_$Create$('image', 'heif');
    this.i2u_1 = ContentType$ContentType_init_$Create$('image', 'jpeg');
    this.j2u_1 = ContentType$ContentType_init_$Create$('image', 'jxl');
    this.k2u_1 = ContentType$ContentType_init_$Create$('image', 'png');
    this.l2u_1 = ContentType$ContentType_init_$Create$('image', 'svg+xml');
    this.m2u_1 = ContentType$ContentType_init_$Create$('image', 'tiff');
    this.n2u_1 = ContentType$ContentType_init_$Create$('image', 'webp');
    this.o2u_1 = ContentType$ContentType_init_$Create$('image', 'x-icon');
  }
  function ContentType$MultiPart() {
    ContentType$MultiPart$instance = this;
    this.p2u_1 = 'multipart';
    this.q2u_1 = ContentType$ContentType_init_$Create$('multipart', '*');
    this.r2u_1 = ContentType$ContentType_init_$Create$('multipart', 'mixed');
    this.s2u_1 = ContentType$ContentType_init_$Create$('multipart', 'alternative');
    this.t2u_1 = ContentType$ContentType_init_$Create$('multipart', 'related');
    this.u2u_1 = ContentType$ContentType_init_$Create$('multipart', 'form-data');
    this.v2u_1 = ContentType$ContentType_init_$Create$('multipart', 'signed');
    this.w2u_1 = ContentType$ContentType_init_$Create$('multipart', 'encrypted');
    this.x2u_1 = ContentType$ContentType_init_$Create$('multipart', 'byteranges');
  }
  protoOf(ContentType$MultiPart).y2u = function (contentType) {
    return startsWith(contentType, 'multipart/', true);
  };
  function ContentType$Text() {
    ContentType$Text$instance = this;
    this.z2u_1 = 'text';
    this.a2v_1 = ContentType$ContentType_init_$Create$('text', '*');
    this.b2v_1 = ContentType$ContentType_init_$Create$('text', 'plain');
    this.c2v_1 = ContentType$ContentType_init_$Create$('text', 'css');
    this.d2v_1 = ContentType$ContentType_init_$Create$('text', 'csv');
    this.e2v_1 = ContentType$ContentType_init_$Create$('text', 'html');
    this.f2v_1 = ContentType$ContentType_init_$Create$('text', 'javascript');
    this.g2v_1 = ContentType$ContentType_init_$Create$('text', 'markdown');
    this.h2v_1 = ContentType$ContentType_init_$Create$('text', 'vcard');
    this.i2v_1 = ContentType$ContentType_init_$Create$('text', 'xml');
    this.j2v_1 = ContentType$ContentType_init_$Create$('text', 'event-stream');
  }
  function ContentType$Video() {
    ContentType$Video$instance = this;
    this.k2v_1 = 'video';
    this.l2v_1 = ContentType$ContentType_init_$Create$('video', '*');
    this.m2v_1 = ContentType$ContentType_init_$Create$('video', 'mpeg');
    this.n2v_1 = ContentType$ContentType_init_$Create$('video', 'mp4');
    this.o2v_1 = ContentType$ContentType_init_$Create$('video', 'ogg');
    this.p2v_1 = ContentType$ContentType_init_$Create$('video', 'quicktime');
  }
  function ContentType(contentType, contentSubtype, existingContent, parameters) {
    ContentType$Companion$getInstance();
    parameters = parameters === VOID ? emptyList() : parameters;
    ContentType$static_init();
    HeaderValueWithParameters.call(this, existingContent, parameters);
    this.s2v_1 = contentType;
    this.t2v_1 = contentSubtype;
  }
  protoOf(ContentType).u2v = function (name, value) {
    if (ContentType$hasParameter(this, name, value))
      return this;
    return new ContentType(this.s2v_1, this.t2v_1, this.v2s_1, plus_1(this.w2s_1, HeaderValueParam$HeaderValueParam_init_$Create$(name, value)));
  };
  protoOf(ContentType).v2v = function (pattern) {
    if (!(pattern.s2v_1 === '*') && !equals_0(pattern.s2v_1, this.s2v_1, true)) {
      return false;
    }
    if (!(pattern.t2v_1 === '*') && !equals_0(pattern.t2v_1, this.t2v_1, true)) {
      return false;
    }
    var _iterator__ex2g4s = pattern.w2s_1.t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      var patternName = _destruct__k2r9zo.qg();
      var patternValue = _destruct__k2r9zo.rg();
      var tmp;
      if (patternName === '*') {
        var tmp_0;
        if (patternValue === '*') {
          tmp_0 = true;
        } else {
          var tmp0 = this.w2s_1;
          var tmp$ret$0;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_1;
            if (isInterface(tmp0, Collection)) {
              tmp_1 = tmp0.r();
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s_0 = tmp0.t();
            while (_iterator__ex2g4s_0.u()) {
              var element = _iterator__ex2g4s_0.v();
              if (equals_0(element.z2s_1, patternValue, true)) {
                tmp$ret$0 = true;
                break $l$block_0;
              }
            }
            tmp$ret$0 = false;
          }
          tmp_0 = tmp$ret$0;
        }
        tmp = tmp_0;
      } else {
        var value = this.x2s(patternName);
        tmp = patternValue === '*' ? !(value == null) : equals_0(value, patternValue, true);
      }
      var matches = tmp;
      if (!matches) {
        return false;
      }
    }
    return true;
  };
  protoOf(ContentType).equals = function (other) {
    var tmp;
    var tmp_0;
    var tmp_1;
    if (other instanceof ContentType) {
      tmp_1 = equals_0(this.s2v_1, other.s2v_1, true);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = equals_0(this.t2v_1, other.t2v_1, true);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(this.w2s_1, other.w2s_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContentType).hashCode = function () {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.s2v_1.toLowerCase();
    var result = getStringHashCode(tmp$ret$0);
    var tmp = result;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = this.t2v_1.toLowerCase();
    result = tmp + (tmp_0 + getStringHashCode(tmp$ret$2) | 0) | 0;
    result = result + imul(31, hashCode(this.w2s_1)) | 0;
    return result;
  };
  function charset(_this__u8e3s4) {
    _init_properties_ContentTypes_kt__i9dj34();
    var tmp0_safe_receiver = _this__u8e3s4.x2s('charset');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp_0;
      try {
        tmp_0 = forName(Charsets$getInstance(), tmp0_safe_receiver);
      } catch ($p) {
        var tmp_1;
        if ($p instanceof IllegalArgumentException) {
          var _unused_var__etf5q3 = $p;
          tmp_1 = null;
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function withCharset(_this__u8e3s4, charset) {
    _init_properties_ContentTypes_kt__i9dj34();
    return _this__u8e3s4.u2v('charset', get_name(charset));
  }
  function BadContentTypeFormatException(value) {
    Exception$Exception_init_$Init$('Bad Content-Type format: ' + value, this);
    captureStack(this, BadContentTypeFormatException);
  }
  var properties_initialized_ContentTypes_kt_1k2nnm;
  function _init_properties_ContentTypes_kt__i9dj34() {
    var state = properties_initialized_ContentTypes_kt_1k2nnm;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ContentTypes_kt_1k2nnm = 0;
    try {
      textSubTypes = setOf(['json', 'ld+json', 'xml', 'xhtml+xml', 'rss+xml', 'atom+xml', 'x-www-form-urlencoded', 'svg+xml']);
    } catch ($p) {
      var reason = $p;
      properties_initialized_ContentTypes_kt_1k2nnm = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_Cookie_kt_v547l2;
  var properties_initialized_DateUtils_kt_j3k3il;
  var properties_initialized_FileContentType_kt_tilreh;
  function get_HeaderFieldValueSeparators() {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    return HeaderFieldValueSeparators;
  }
  var HeaderFieldValueSeparators;
  function append(_this__u8e3s4, name, value) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    _this__u8e3s4.l2n(name, value.toString());
  }
  function isQuoted(_this__u8e3s4) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    if (_this__u8e3s4.length < 2) {
      return false;
    }
    if (!(first(_this__u8e3s4) === Char$__init__impl__fq95zl(34)) || !(last_0(_this__u8e3s4) === Char$__init__impl__fq95zl(34))) {
      return false;
    }
    var startIndex = 1;
    $l$loop: do {
      var index = indexOf(_this__u8e3s4, Char$__init__impl__fq95zl(34), startIndex);
      if (index === get_lastIndex(_this__u8e3s4)) {
        break $l$loop;
      }
      var slashesCount = 0;
      var slashIndex = index - 1 | 0;
      while (charCodeAt(_this__u8e3s4, slashIndex) === Char$__init__impl__fq95zl(92)) {
        slashesCount = slashesCount + 1 | 0;
        slashIndex = slashIndex - 1 | 0;
      }
      if ((slashesCount % 2 | 0) === 0) {
        return false;
      }
      startIndex = index + 1 | 0;
    }
     while (startIndex < _this__u8e3s4.length);
    return true;
  }
  function quote(_this__u8e3s4) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    quoteTo(_this__u8e3s4, this_0);
    return this_0.toString();
  }
  var HeaderValueWithParameters$Companion$instance;
  function HeaderValueWithParameters$Companion() {
  }
  function HeaderValueWithParameters(content, parameters) {
    parameters = parameters === VOID ? emptyList() : parameters;
    this.v2s_1 = content;
    this.w2s_1 = parameters;
  }
  protoOf(HeaderValueWithParameters).x2s = function (name) {
    var inductionVariable = 0;
    var last = get_lastIndex_0(this.w2s_1);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var parameter = this.w2s_1.d1(index);
        if (equals_0(parameter.y2s_1, name, true)) {
          return parameter.z2s_1;
        }
      }
       while (!(index === last));
    return null;
  };
  protoOf(HeaderValueWithParameters).toString = function () {
    var tmp;
    if (this.w2s_1.r()) {
      tmp = this.v2s_1;
    } else {
      var tmp_0 = this.v2s_1.length;
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s = this.w2s_1.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        sum = sum + ((element.y2s_1.length + element.z2s_1.length | 0) + 3 | 0) | 0;
      }
      var size = tmp_0 + sum | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(size);
      this_0.q(this.v2s_1);
      var inductionVariable = 0;
      var last = get_lastIndex_0(this.w2s_1);
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var element_0 = this.w2s_1.d1(index);
          this_0.q('; ');
          this_0.q(element_0.y2s_1);
          this_0.q('=');
          // Inline function 'io.ktor.http.escapeIfNeededTo' call
          var this_1 = element_0.z2s_1;
          if (needQuotes(this_1))
            this_0.q(quote(this_1));
          else
            this_0.q(this_1);
        }
         while (!(index === last));
      tmp = this_0.toString();
    }
    return tmp;
  };
  function quoteTo(_this__u8e3s4, out) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    out.q('"');
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = charCodeAt(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var ch = element;
      if (ch === Char$__init__impl__fq95zl(92))
        out.q('\\\\');
      else if (ch === Char$__init__impl__fq95zl(10))
        out.q('\\n');
      else if (ch === Char$__init__impl__fq95zl(13))
        out.q('\\r');
      else if (ch === Char$__init__impl__fq95zl(9))
        out.q('\\t');
      else if (ch === Char$__init__impl__fq95zl(34))
        out.q('\\"');
      else
        out.s(ch);
    }
    out.q('"');
  }
  function needQuotes(_this__u8e3s4) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0)
      return true;
    if (isQuoted(_this__u8e3s4))
      return false;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = charCodeAt(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (get_HeaderFieldValueSeparators().lk(element))
        return true;
    }
    return false;
  }
  var properties_initialized_HeaderValueWithParameters_kt_yu5xg;
  function _init_properties_HeaderValueWithParameters_kt__z6luvy() {
    var state = properties_initialized_HeaderValueWithParameters_kt_yu5xg;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HeaderValueWithParameters_kt_yu5xg = 0;
    try {
      HeaderFieldValueSeparators = AsciiBitSet$Companion$instance.i2s('()<>@,;:\\"/[]?={} \t\n\r');
    } catch ($p) {
      var reason = $p;
      properties_initialized_HeaderValueWithParameters_kt_yu5xg = 2;
      staticInitializationFailure(reason);
    }
  }
  function HeadersBuilder(size) {
    size = size === VOID ? 8 : size;
    StringValuesBuilderImpl.call(this, true, size);
  }
  protoOf(HeadersBuilder).y2v = function () {
    return new HeadersImpl(this.e2n_1);
  };
  protoOf(HeadersBuilder).f2n = function (name) {
    protoOf(StringValuesBuilderImpl).f2n.call(this, name);
    HttpHeaders$getInstance().y2z(name);
  };
  protoOf(HeadersBuilder).k2n = function (value) {
    protoOf(StringValuesBuilderImpl).k2n.call(this, value);
    HttpHeaders$getInstance().z2z(value);
  };
  var Headers$Companion$instance;
  function Headers$Companion$getInstance() {
    Headers$static_init();
    return Headers$Companion$instance;
  }
  var Headers$static_init_state;
  function Headers$static_init() {
    var state = Headers$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Headers);
    }
    Headers$static_init_state = 0;
    try {
      StringValues$static_init();
      if (Headers$Companion$instance == null)
        new Headers$Companion();
    } catch ($p) {
      var reason = $p;
      Headers$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Headers$Companion() {
    Headers$Companion$instance = this;
    this.a30_1 = EmptyHeaders$getInstance();
  }
  function Headers() {
  }
  function headersOf(name, value) {
    return new HeadersSingleImpl(name, listOf(value));
  }
  var HeadersImpl$static_init_state;
  function HeadersImpl$static_init() {
    var state = HeadersImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HeadersImpl);
    }
    HeadersImpl$static_init_state = 0;
    try {
      StringValuesImpl$static_init();
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      HeadersImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HeadersImpl(values) {
    values = values === VOID ? emptyMap() : values;
    HeadersImpl$static_init();
    StringValuesImpl.call(this, true, values);
  }
  protoOf(HeadersImpl).toString = function () {
    return 'Headers ' + toString_0(this.b2n());
  };
  var EmptyHeaders$static_init_state;
  function EmptyHeaders$static_init() {
    var state = EmptyHeaders$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EmptyHeaders);
    }
    EmptyHeaders$static_init_state = 0;
    try {
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      EmptyHeaders$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyHeaders$instance;
  function EmptyHeaders$getInstance() {
    EmptyHeaders$static_init();
    if (EmptyHeaders$instance == null)
      new EmptyHeaders();
    return EmptyHeaders$instance;
  }
  function EmptyHeaders() {
    EmptyHeaders$instance = this;
    EmptyHeaders$static_init();
  }
  protoOf(EmptyHeaders).g2n = function () {
    return true;
  };
  protoOf(EmptyHeaders).h2n = function (name) {
    return null;
  };
  protoOf(EmptyHeaders).i2n = function () {
    return emptySet();
  };
  protoOf(EmptyHeaders).b2n = function () {
    return emptySet();
  };
  protoOf(EmptyHeaders).r = function () {
    return true;
  };
  protoOf(EmptyHeaders).toString = function () {
    return 'Headers ' + toString_0(this.b2n());
  };
  var HeadersSingleImpl$static_init_state;
  function HeadersSingleImpl$static_init() {
    var state = HeadersSingleImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HeadersSingleImpl);
    }
    HeadersSingleImpl$static_init_state = 0;
    try {
      StringValuesSingleImpl$static_init();
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      HeadersSingleImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HeadersSingleImpl(name, values) {
    HeadersSingleImpl$static_init();
    StringValuesSingleImpl.call(this, true, name, values);
  }
  protoOf(HeadersSingleImpl).toString = function () {
    return 'Headers ' + toString_0(this.b2n());
  };
  function HeaderValueParam$HeaderValueParam_init_$Init$(name, value, $this) {
    HeaderValueParam.call($this, name, value, false);
    return $this;
  }
  function HeaderValueParam$HeaderValueParam_init_$Create$(name, value) {
    return HeaderValueParam$HeaderValueParam_init_$Init$(name, value, objectCreate(protoOf(HeaderValueParam)));
  }
  function HeaderValueParam(name, value, escapeValue) {
    this.y2s_1 = name;
    this.z2s_1 = value;
    this.a2t_1 = escapeValue;
  }
  protoOf(HeaderValueParam).equals = function (other) {
    var tmp;
    var tmp_0;
    if (other instanceof HeaderValueParam) {
      tmp_0 = equals_0(other.y2s_1, this.y2s_1, true);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals_0(other.z2s_1, this.z2s_1, true);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(HeaderValueParam).hashCode = function () {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.y2s_1.toLowerCase();
    var result = getStringHashCode(tmp$ret$0);
    var tmp = result;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = this.z2s_1.toLowerCase();
    result = tmp + (tmp_0 + getStringHashCode(tmp$ret$2) | 0) | 0;
    return result;
  };
  protoOf(HeaderValueParam).qg = function () {
    return this.y2s_1;
  };
  protoOf(HeaderValueParam).rg = function () {
    return this.z2s_1;
  };
  protoOf(HeaderValueParam).toString = function () {
    return 'HeaderValueParam(' + 'name=' + this.y2s_1 + ', ' + 'value=' + this.z2s_1 + ', ' + 'escapeValue=' + this.a2t_1 + ')';
  };
  function HeaderValue(value, params) {
    params = params === VOID ? emptyList() : params;
    this.p2s_1 = value;
    this.q2s_1 = params;
    var tmp0 = this.q2s_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (equals_0(element.y2s_1, 'q', true)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_safe_receiver = tmp$ret$0;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.z2s_1;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : toDoubleOrNull(tmp1_safe_receiver);
    var tmp;
    if (tmp2_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (0.0 <= tmp2_safe_receiver ? tmp2_safe_receiver <= 1.0 : false) {
        tmp_0 = tmp2_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp3_elvis_lhs = tmp;
    this.r2s_1 = tmp3_elvis_lhs == null ? 1.0 : tmp3_elvis_lhs;
  }
  protoOf(HeaderValue).toString = function () {
    return 'HeaderValue(' + 'value=' + this.p2s_1 + ', ' + 'params=' + toString_0(this.q2s_1) + ')';
  };
  protoOf(HeaderValue).hashCode = function () {
    var result = getStringHashCode(this.p2s_1);
    result = imul(result, 31) + hashCode(this.q2s_1) | 0;
    return result;
  };
  protoOf(HeaderValue).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HeaderValue))
      return false;
    if (!(this.p2s_1 === other.p2s_1))
      return false;
    if (!equals(this.q2s_1, other.q2s_1))
      return false;
    return true;
  };
  function parseHeaderValue(text) {
    return parseHeaderValue_0(text, false);
  }
  function parseHeaderValue_0(text, parametersOnly) {
    if (text == null) {
      return emptyList();
    }
    var position = 0;
    var tmp = LazyThreadSafetyMode$NONE$getInstance();
    var items = lazy(tmp, parseHeaderValue$lambda);
    while (position <= get_lastIndex(text)) {
      position = parseHeaderValueItem(text, position, items, parametersOnly);
    }
    return valueOrEmpty(items);
  }
  function parseHeaderValueItem(text, start, items, parametersOnly) {
    var position = start;
    var tmp = LazyThreadSafetyMode$NONE$getInstance();
    var parameters = lazy(tmp, parseHeaderValueItem$lambda);
    var valueEnd = parametersOnly ? position : null;
    while (position <= get_lastIndex(text)) {
      var tmp0_subject = charCodeAt(text, position);
      if (tmp0_subject === Char$__init__impl__fq95zl(44)) {
        var tmp1_elvis_lhs = valueEnd;
        items.n1().c1(new HeaderValue(subtrim(text, start, tmp1_elvis_lhs == null ? position : tmp1_elvis_lhs), valueOrEmpty(parameters)));
        return position + 1 | 0;
      } else if (tmp0_subject === Char$__init__impl__fq95zl(59)) {
        if (valueEnd == null)
          valueEnd = position;
        position = parseHeaderValueParameter(text, position + 1 | 0, parameters);
      } else {
        var tmp_0;
        if (parametersOnly) {
          tmp_0 = parseHeaderValueParameter(text, position, parameters);
        } else {
          tmp_0 = position + 1 | 0;
        }
        position = tmp_0;
      }
    }
    var tmp2_elvis_lhs = valueEnd;
    items.n1().c1(new HeaderValue(subtrim(text, start, tmp2_elvis_lhs == null ? position : tmp2_elvis_lhs), valueOrEmpty(parameters)));
    return position;
  }
  function valueOrEmpty(_this__u8e3s4) {
    return _this__u8e3s4.lo() ? _this__u8e3s4.n1() : emptyList();
  }
  function subtrim(_this__u8e3s4, start, end) {
    // Inline function 'kotlin.text.trim' call
    var this_0 = substring(_this__u8e3s4, start, end);
    return toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
  }
  function parseHeaderValueParameter(text, start, parameters) {
    var position = start;
    while (position <= get_lastIndex(text)) {
      var tmp0_subject = charCodeAt(text, position);
      if (tmp0_subject === Char$__init__impl__fq95zl(61)) {
        var _destruct__k2r9zo = parseHeaderValueParameterValue(text, position + 1 | 0);
        var paramEnd = _destruct__k2r9zo.qg();
        var paramValue = _destruct__k2r9zo.rg();
        parseHeaderValueParameter$addParam(parameters, text, start, position, paramValue);
        return paramEnd;
      } else if (tmp0_subject === Char$__init__impl__fq95zl(59) || tmp0_subject === Char$__init__impl__fq95zl(44)) {
        parseHeaderValueParameter$addParam(parameters, text, start, position, '');
        return position;
      } else {
        position = position + 1 | 0;
      }
    }
    parseHeaderValueParameter$addParam(parameters, text, start, position, '');
    return position;
  }
  function parseHeaderValueParameterValue(value, start) {
    if (value.length === start) {
      return to(start, '');
    }
    var position = start;
    if (charCodeAt(value, start) === Char$__init__impl__fq95zl(34)) {
      return parseHeaderValueParameterValueQuoted(value, position + 1 | 0);
    }
    while (position <= get_lastIndex(value)) {
      var tmp0_subject = charCodeAt(value, position);
      if (tmp0_subject === Char$__init__impl__fq95zl(59) || tmp0_subject === Char$__init__impl__fq95zl(44))
        return to(position, subtrim(value, start, position));
      else {
        position = position + 1 | 0;
      }
    }
    return to(position, subtrim(value, start, position));
  }
  function parseHeaderValueParameterValueQuoted(value, start) {
    var position = start;
    var builder = StringBuilder$StringBuilder_init_$Create$_0();
    loop: while (position <= get_lastIndex(value)) {
      var currentChar = charCodeAt(value, position);
      if (currentChar === Char$__init__impl__fq95zl(34) && nextIsDelimiterOrEnd(value, position)) {
        return to(position + 1 | 0, builder.toString());
      } else if (currentChar === Char$__init__impl__fq95zl(92) && position < get_lastIndex(value)) {
        builder.s(charCodeAt(value, position + 1 | 0));
        position = position + 2 | 0;
        continue loop;
      }
      builder.s(currentChar);
      position = position + 1 | 0;
    }
    return to(position, substring(value, start - 1 | 0, position));
  }
  function nextIsDelimiterOrEnd(_this__u8e3s4, start) {
    var position = start + 1 | 0;
    loop: while (position < _this__u8e3s4.length && charCodeAt(_this__u8e3s4, position) === Char$__init__impl__fq95zl(32)) {
      position = position + 1 | 0;
    }
    return position === _this__u8e3s4.length || charCodeAt(_this__u8e3s4, position) === Char$__init__impl__fq95zl(59) || charCodeAt(_this__u8e3s4, position) === Char$__init__impl__fq95zl(44);
  }
  function parseHeaderValue$lambda() {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  function parseHeaderValueItem$lambda() {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  function parseHeaderValueParameter$addParam($parameters, text, start, end, value) {
    var name = subtrim(text, start, end);
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(name) === 0) {
      return Unit$instance;
    }
    $parameters.n1().c1(HeaderValueParam$HeaderValueParam_init_$Create$(name, value));
  }
  function get_ILLEGAL_HEADER_NAME_CHARS() {
    _init_properties_HttpHeaders_kt__8vtb1o();
    return ILLEGAL_HEADER_NAME_CHARS;
  }
  var ILLEGAL_HEADER_NAME_CHARS;
  var HttpHeaders$instance;
  function HttpHeaders$getInstance() {
    if (HttpHeaders$instance == null)
      new HttpHeaders();
    return HttpHeaders$instance;
  }
  function HttpHeaders() {
    HttpHeaders$instance = this;
    this.z2v_1 = 'Accept';
    this.a2w_1 = 'Accept-Charset';
    this.b2w_1 = 'Accept-Encoding';
    this.c2w_1 = 'Accept-Language';
    this.d2w_1 = 'Accept-Ranges';
    this.e2w_1 = 'Age';
    this.f2w_1 = 'Allow';
    this.g2w_1 = 'ALPN';
    this.h2w_1 = 'Authentication-Info';
    this.i2w_1 = 'Authorization';
    this.j2w_1 = 'Cache-Control';
    this.k2w_1 = 'Connection';
    this.l2w_1 = 'Content-Disposition';
    this.m2w_1 = 'Content-Encoding';
    this.n2w_1 = 'Content-Language';
    this.o2w_1 = 'Content-Length';
    this.p2w_1 = 'Content-Location';
    this.q2w_1 = 'Content-Range';
    this.r2w_1 = 'Content-Type';
    this.s2w_1 = 'Cookie';
    this.t2w_1 = 'DASL';
    this.u2w_1 = 'Date';
    this.v2w_1 = 'DAV';
    this.w2w_1 = 'Depth';
    this.x2w_1 = 'Destination';
    this.y2w_1 = 'ETag';
    this.z2w_1 = 'Expect';
    this.a2x_1 = 'Expires';
    this.b2x_1 = 'From';
    this.c2x_1 = 'Forwarded';
    this.d2x_1 = 'Host';
    this.e2x_1 = 'HTTP2-Settings';
    this.f2x_1 = 'If';
    this.g2x_1 = 'If-Match';
    this.h2x_1 = 'If-Modified-Since';
    this.i2x_1 = 'If-None-Match';
    this.j2x_1 = 'If-Range';
    this.k2x_1 = 'If-Schedule-Tag-Match';
    this.l2x_1 = 'If-Unmodified-Since';
    this.m2x_1 = 'Last-Modified';
    this.n2x_1 = 'Location';
    this.o2x_1 = 'Lock-Token';
    this.p2x_1 = 'Link';
    this.q2x_1 = 'Max-Forwards';
    this.r2x_1 = 'MIME-Version';
    this.s2x_1 = 'Ordering-Type';
    this.t2x_1 = 'Origin';
    this.u2x_1 = 'Overwrite';
    this.v2x_1 = 'Position';
    this.w2x_1 = 'Pragma';
    this.x2x_1 = 'Prefer';
    this.y2x_1 = 'Preference-Applied';
    this.z2x_1 = 'Proxy-Authenticate';
    this.a2y_1 = 'Proxy-Authentication-Info';
    this.b2y_1 = 'Proxy-Authorization';
    this.c2y_1 = 'Public-Key-Pins';
    this.d2y_1 = 'Public-Key-Pins-Report-Only';
    this.e2y_1 = 'Range';
    this.f2y_1 = 'Referer';
    this.g2y_1 = 'Retry-After';
    this.h2y_1 = 'Schedule-Reply';
    this.i2y_1 = 'Schedule-Tag';
    this.j2y_1 = 'Sec-WebSocket-Accept';
    this.k2y_1 = 'Sec-WebSocket-Extensions';
    this.l2y_1 = 'Sec-WebSocket-Key';
    this.m2y_1 = 'Sec-WebSocket-Protocol';
    this.n2y_1 = 'Sec-WebSocket-Version';
    this.o2y_1 = 'Server';
    this.p2y_1 = 'Set-Cookie';
    this.q2y_1 = 'SLUG';
    this.r2y_1 = 'Strict-Transport-Security';
    this.s2y_1 = 'TE';
    this.t2y_1 = 'Timeout';
    this.u2y_1 = 'Trailer';
    this.v2y_1 = 'Transfer-Encoding';
    this.w2y_1 = 'Upgrade';
    this.x2y_1 = 'User-Agent';
    this.y2y_1 = 'Vary';
    this.z2y_1 = 'Via';
    this.a2z_1 = 'Warning';
    this.b2z_1 = 'WWW-Authenticate';
    this.c2z_1 = 'Access-Control-Allow-Origin';
    this.d2z_1 = 'Access-Control-Allow-Methods';
    this.e2z_1 = 'Access-Control-Allow-Credentials';
    this.f2z_1 = 'Access-Control-Allow-Headers';
    this.g2z_1 = 'Access-Control-Request-Method';
    this.h2z_1 = 'Access-Control-Request-Headers';
    this.i2z_1 = 'Access-Control-Expose-Headers';
    this.j2z_1 = 'Access-Control-Max-Age';
    this.k2z_1 = 'X-Http-Method-Override';
    this.l2z_1 = 'X-Forwarded-Host';
    this.m2z_1 = 'X-Forwarded-Server';
    this.n2z_1 = 'X-Forwarded-Proto';
    this.o2z_1 = 'X-Forwarded-For';
    this.p2z_1 = 'X-Forwarded-Port';
    this.q2z_1 = 'X-Request-ID';
    this.r2z_1 = 'X-Correlation-ID';
    this.s2z_1 = 'X-Total-Count';
    this.t2z_1 = 'Last-Event-ID';
    this.u2z_1 = 'TDM-Reservation';
    this.v2z_1 = 'TDM-Policy';
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.w2z_1 = ['Transfer-Encoding', 'Upgrade'];
    this.x2z_1 = asList(this.w2z_1);
  }
  protoOf(HttpHeaders).b30 = function (header) {
    var tmp0 = this.w2z_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.any' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (equals_0(element, header, true)) {
          tmp$ret$0 = true;
          break $l$block;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(HttpHeaders).y2z = function (name) {
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(name)) {
      var item = charSequenceGet(name, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (get_ILLEGAL_HEADER_NAME_CHARS().lk(item)) {
        throw new IllegalHeaderNameException(name, _unary__edvuaz);
      }
    }
  };
  protoOf(HttpHeaders).z2z = function (value) {
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(value)) {
      var item = charSequenceGet(value, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (Char$compareTo_impl_dm7mnv(item, Char$__init__impl__fq95zl(32)) < 0 && !(item === Char$__init__impl__fq95zl(9))) {
        throw new IllegalHeaderValueException(value, _unary__edvuaz);
      }
    }
  };
  function UnsafeHeaderException(header) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$('Header(s) ' + header + ' are controlled by the engine and ' + 'cannot be set explicitly', this);
    captureStack(this, UnsafeHeaderException);
  }
  function IllegalHeaderNameException(headerName, position) {
    var tmp = "Header name '" + headerName + "' contains illegal character '" + toString(charCodeAt(headerName, position)) + "'";
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(headerName, position);
    var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
    IllegalArgumentException$IllegalArgumentException_init_$Init$(tmp + (' (code ' + (tmp$ret$0 & 255) + ')'), this);
    captureStack(this, IllegalHeaderNameException);
    this.c30_1 = headerName;
    this.d30_1 = position;
  }
  function IllegalHeaderValueException(headerValue, position) {
    var tmp = "Header value '" + headerValue + "' contains illegal character '" + toString(charCodeAt(headerValue, position)) + "'";
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(headerValue, position);
    var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
    IllegalArgumentException$IllegalArgumentException_init_$Init$(tmp + (' (code ' + (tmp$ret$0 & 255) + ')'), this);
    captureStack(this, IllegalHeaderValueException);
    this.e30_1 = headerValue;
    this.f30_1 = position;
  }
  var properties_initialized_HttpHeaders_kt_3d6wem;
  function _init_properties_HttpHeaders_kt__8vtb1o() {
    var state = properties_initialized_HttpHeaders_kt_3d6wem;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpHeaders_kt_3d6wem = 0;
    try {
      ILLEGAL_HEADER_NAME_CHARS = AsciiBitSet$Companion$instance.h2s(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(0), Char$__init__impl__fq95zl(32))).k2s(AsciiBitSet$Companion$instance.i2s('"(),/:;<=>?@[\\]{}'));
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpHeaders_kt_3d6wem = 2;
      staticInitializationFailure(reason);
    }
  }
  function contentType(_this__u8e3s4, type) {
    return _this__u8e3s4.g30().j2n('Content-Type', type.toString());
  }
  function contentLength(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.g30().yd('Content-Length');
    return tmp0_safe_receiver == null ? null : toLongOrNull(tmp0_safe_receiver);
  }
  function contentType_0(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.g30().yd('Content-Type');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ContentType$Companion$getInstance().qo(tmp0_safe_receiver);
    }
    return tmp;
  }
  function charset_0(_this__u8e3s4) {
    var tmp0_safe_receiver = contentType_1(_this__u8e3s4);
    return tmp0_safe_receiver == null ? null : charset(tmp0_safe_receiver);
  }
  function contentType_1(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.g30().yd('Content-Type');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ContentType$Companion$getInstance().qo(tmp0_safe_receiver);
    }
    return tmp;
  }
  function get_REQUESTS_WITHOUT_BODY() {
    _init_properties_HttpMethod_kt__cbus5z();
    return REQUESTS_WITHOUT_BODY;
  }
  var REQUESTS_WITHOUT_BODY;
  var HttpMethod$Companion$instance;
  function HttpMethod$Companion$getInstance() {
    HttpMethod$static_init();
    return HttpMethod$Companion$instance;
  }
  var HttpMethod$static_init_state;
  function HttpMethod$static_init() {
    var state = HttpMethod$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpMethod);
    }
    HttpMethod$static_init_state = 0;
    try {
      if (HttpMethod$Companion$instance == null)
        new HttpMethod$Companion();
    } catch ($p) {
      var reason = $p;
      HttpMethod$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpMethod$Companion() {
    HttpMethod$Companion$instance = this;
    this.h30_1 = new HttpMethod('GET');
    this.i30_1 = new HttpMethod('POST');
    this.j30_1 = new HttpMethod('PUT');
    this.k30_1 = new HttpMethod('PATCH');
    this.l30_1 = new HttpMethod('DELETE');
    this.m30_1 = new HttpMethod('HEAD');
    this.n30_1 = new HttpMethod('OPTIONS');
    this.o30_1 = new HttpMethod('TRACE');
    this.p30_1 = new HttpMethod('QUERY');
    this.q30_1 = listOf_0([this.h30_1, this.i30_1, this.j30_1, this.k30_1, this.l30_1, this.m30_1, this.n30_1]);
  }
  function HttpMethod(value) {
    HttpMethod$Companion$getInstance();
    HttpMethod$static_init();
    this.r30_1 = value;
  }
  protoOf(HttpMethod).toString = function () {
    return this.r30_1;
  };
  protoOf(HttpMethod).hashCode = function () {
    return getStringHashCode(this.r30_1);
  };
  protoOf(HttpMethod).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpMethod))
      return false;
    if (!(this.r30_1 === other.r30_1))
      return false;
    return true;
  };
  function get_supportsRequestBody(_this__u8e3s4) {
    _init_properties_HttpMethod_kt__cbus5z();
    return !get_REQUESTS_WITHOUT_BODY().j2(_this__u8e3s4);
  }
  var properties_initialized_HttpMethod_kt_ogor3f;
  function _init_properties_HttpMethod_kt__cbus5z() {
    var state = properties_initialized_HttpMethod_kt_ogor3f;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpMethod_kt_ogor3f = 0;
    try {
      REQUESTS_WITHOUT_BODY = setOf([HttpMethod$Companion$getInstance().h30_1, HttpMethod$Companion$getInstance().m30_1, HttpMethod$Companion$getInstance().n30_1, HttpMethod$Companion$getInstance().o30_1]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpMethod_kt_ogor3f = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpProtocolVersion$Companion$instance;
  function HttpProtocolVersion$Companion$getInstance() {
    HttpProtocolVersion$static_init();
    return HttpProtocolVersion$Companion$instance;
  }
  var HttpProtocolVersion$static_init_state;
  function HttpProtocolVersion$static_init() {
    var state = HttpProtocolVersion$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpProtocolVersion);
    }
    HttpProtocolVersion$static_init_state = 0;
    try {
      if (HttpProtocolVersion$Companion$instance == null)
        new HttpProtocolVersion$Companion();
    } catch ($p) {
      var reason = $p;
      HttpProtocolVersion$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpProtocolVersion$Companion() {
    HttpProtocolVersion$Companion$instance = this;
    this.s30_1 = new HttpProtocolVersion('HTTP', 3, 0);
    this.t30_1 = new HttpProtocolVersion('HTTP', 2, 0);
    this.u30_1 = new HttpProtocolVersion('HTTP', 1, 1);
    this.v30_1 = new HttpProtocolVersion('HTTP', 1, 0);
    this.w30_1 = new HttpProtocolVersion('SPDY', 3, 0);
    this.x30_1 = new HttpProtocolVersion('QUIC', 1, 0);
  }
  function HttpProtocolVersion(name, major, minor) {
    HttpProtocolVersion$Companion$getInstance();
    HttpProtocolVersion$static_init();
    this.y30_1 = name;
    this.z30_1 = major;
    this.a31_1 = minor;
  }
  protoOf(HttpProtocolVersion).toString = function () {
    return this.y30_1 + '/' + this.z30_1 + '.' + this.a31_1;
  };
  protoOf(HttpProtocolVersion).hashCode = function () {
    var result = getStringHashCode(this.y30_1);
    result = imul(result, 31) + this.z30_1 | 0;
    result = imul(result, 31) + this.a31_1 | 0;
    return result;
  };
  protoOf(HttpProtocolVersion).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpProtocolVersion))
      return false;
    if (!(this.y30_1 === other.y30_1))
      return false;
    if (!(this.z30_1 === other.z30_1))
      return false;
    if (!(this.a31_1 === other.a31_1))
      return false;
    return true;
  };
  var HttpStatusCode$Companion$instance;
  function HttpStatusCode$Companion$getInstance() {
    HttpStatusCode$static_init();
    return HttpStatusCode$Companion$instance;
  }
  var HttpStatusCode$static_init_state;
  function HttpStatusCode$static_init() {
    var state = HttpStatusCode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpStatusCode);
    }
    HttpStatusCode$static_init_state = 0;
    try {
      if (HttpStatusCode$Companion$instance == null)
        new HttpStatusCode$Companion();
    } catch ($p) {
      var reason = $p;
      HttpStatusCode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpStatusCode$Companion() {
    HttpStatusCode$Companion$instance = this;
    this.b31_1 = new HttpStatusCode(100, 'Continue');
    this.c31_1 = new HttpStatusCode(101, 'Switching Protocols');
    this.d31_1 = new HttpStatusCode(102, 'Processing');
    this.e31_1 = new HttpStatusCode(200, 'OK');
    this.f31_1 = new HttpStatusCode(201, 'Created');
    this.g31_1 = new HttpStatusCode(202, 'Accepted');
    this.h31_1 = new HttpStatusCode(203, 'Non-Authoritative Information');
    this.i31_1 = new HttpStatusCode(204, 'No Content');
    this.j31_1 = new HttpStatusCode(205, 'Reset Content');
    this.k31_1 = new HttpStatusCode(206, 'Partial Content');
    this.l31_1 = new HttpStatusCode(207, 'Multi-Status');
    this.m31_1 = new HttpStatusCode(300, 'Multiple Choices');
    this.n31_1 = new HttpStatusCode(301, 'Moved Permanently');
    this.o31_1 = new HttpStatusCode(302, 'Found');
    this.p31_1 = new HttpStatusCode(303, 'See Other');
    this.q31_1 = new HttpStatusCode(304, 'Not Modified');
    this.r31_1 = new HttpStatusCode(305, 'Use Proxy');
    this.s31_1 = new HttpStatusCode(306, 'Switch Proxy');
    this.t31_1 = new HttpStatusCode(307, 'Temporary Redirect');
    this.u31_1 = new HttpStatusCode(308, 'Permanent Redirect');
    this.v31_1 = new HttpStatusCode(400, 'Bad Request');
    this.w31_1 = new HttpStatusCode(401, 'Unauthorized');
    this.x31_1 = new HttpStatusCode(402, 'Payment Required');
    this.y31_1 = new HttpStatusCode(403, 'Forbidden');
    this.z31_1 = new HttpStatusCode(404, 'Not Found');
    this.a32_1 = new HttpStatusCode(405, 'Method Not Allowed');
    this.b32_1 = new HttpStatusCode(406, 'Not Acceptable');
    this.c32_1 = new HttpStatusCode(407, 'Proxy Authentication Required');
    this.d32_1 = new HttpStatusCode(408, 'Request Timeout');
    this.e32_1 = new HttpStatusCode(409, 'Conflict');
    this.f32_1 = new HttpStatusCode(410, 'Gone');
    this.g32_1 = new HttpStatusCode(411, 'Length Required');
    this.h32_1 = new HttpStatusCode(412, 'Precondition Failed');
    this.i32_1 = new HttpStatusCode(413, 'Payload Too Large');
    this.j32_1 = new HttpStatusCode(414, 'Request-URI Too Long');
    this.k32_1 = new HttpStatusCode(415, 'Unsupported Media Type');
    this.l32_1 = new HttpStatusCode(416, 'Requested Range Not Satisfiable');
    this.m32_1 = new HttpStatusCode(417, 'Expectation Failed');
    this.n32_1 = new HttpStatusCode(422, 'Unprocessable Entity');
    this.o32_1 = new HttpStatusCode(423, 'Locked');
    this.p32_1 = new HttpStatusCode(424, 'Failed Dependency');
    this.q32_1 = new HttpStatusCode(425, 'Too Early');
    this.r32_1 = new HttpStatusCode(426, 'Upgrade Required');
    this.s32_1 = new HttpStatusCode(428, 'Precondition Required');
    this.t32_1 = new HttpStatusCode(429, 'Too Many Requests');
    this.u32_1 = new HttpStatusCode(431, 'Request Header Fields Too Large');
    this.v32_1 = new HttpStatusCode(500, 'Internal Server Error');
    this.w32_1 = new HttpStatusCode(501, 'Not Implemented');
    this.x32_1 = new HttpStatusCode(502, 'Bad Gateway');
    this.y32_1 = new HttpStatusCode(503, 'Service Unavailable');
    this.z32_1 = new HttpStatusCode(504, 'Gateway Timeout');
    this.a33_1 = new HttpStatusCode(505, 'HTTP Version Not Supported');
    this.b33_1 = new HttpStatusCode(506, 'Variant Also Negotiates');
    this.c33_1 = new HttpStatusCode(507, 'Insufficient Storage');
    this.d33_1 = allStatusCodes();
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = this.d33_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp$ret$2 = element.f33_1;
      destination.a3(tmp$ret$2, element);
    }
    this.e33_1 = destination;
  }
  function HttpStatusCode(value, description) {
    HttpStatusCode$Companion$getInstance();
    HttpStatusCode$static_init();
    this.f33_1 = value;
    this.g33_1 = description;
  }
  protoOf(HttpStatusCode).toString = function () {
    return '' + this.f33_1 + ' ' + this.g33_1;
  };
  protoOf(HttpStatusCode).equals = function (other) {
    var tmp;
    if (other instanceof HttpStatusCode) {
      tmp = other.f33_1 === this.f33_1;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(HttpStatusCode).hashCode = function () {
    return this.f33_1;
  };
  protoOf(HttpStatusCode).h33 = function (other) {
    return this.f33_1 - other.f33_1 | 0;
  };
  protoOf(HttpStatusCode).d = function (other) {
    var tmp = ensureNotNull(other);
    return this.h33(tmp instanceof HttpStatusCode ? tmp : THROW_CCE());
  };
  function allStatusCodes() {
    return listOf_0([HttpStatusCode$Companion$getInstance().b31_1, HttpStatusCode$Companion$getInstance().c31_1, HttpStatusCode$Companion$getInstance().d31_1, HttpStatusCode$Companion$getInstance().e31_1, HttpStatusCode$Companion$getInstance().f31_1, HttpStatusCode$Companion$getInstance().g31_1, HttpStatusCode$Companion$getInstance().h31_1, HttpStatusCode$Companion$getInstance().i31_1, HttpStatusCode$Companion$getInstance().j31_1, HttpStatusCode$Companion$getInstance().k31_1, HttpStatusCode$Companion$getInstance().l31_1, HttpStatusCode$Companion$getInstance().m31_1, HttpStatusCode$Companion$getInstance().n31_1, HttpStatusCode$Companion$getInstance().o31_1, HttpStatusCode$Companion$getInstance().p31_1, HttpStatusCode$Companion$getInstance().q31_1, HttpStatusCode$Companion$getInstance().r31_1, HttpStatusCode$Companion$getInstance().s31_1, HttpStatusCode$Companion$getInstance().t31_1, HttpStatusCode$Companion$getInstance().u31_1, HttpStatusCode$Companion$getInstance().v31_1, HttpStatusCode$Companion$getInstance().w31_1, HttpStatusCode$Companion$getInstance().x31_1, HttpStatusCode$Companion$getInstance().y31_1, HttpStatusCode$Companion$getInstance().z31_1, HttpStatusCode$Companion$getInstance().a32_1, HttpStatusCode$Companion$getInstance().b32_1, HttpStatusCode$Companion$getInstance().c32_1, HttpStatusCode$Companion$getInstance().d32_1, HttpStatusCode$Companion$getInstance().e32_1, HttpStatusCode$Companion$getInstance().f32_1, HttpStatusCode$Companion$getInstance().g32_1, HttpStatusCode$Companion$getInstance().h32_1, HttpStatusCode$Companion$getInstance().s32_1, HttpStatusCode$Companion$getInstance().i32_1, HttpStatusCode$Companion$getInstance().j32_1, HttpStatusCode$Companion$getInstance().k32_1, HttpStatusCode$Companion$getInstance().l32_1, HttpStatusCode$Companion$getInstance().m32_1, HttpStatusCode$Companion$getInstance().n32_1, HttpStatusCode$Companion$getInstance().o32_1, HttpStatusCode$Companion$getInstance().p32_1, HttpStatusCode$Companion$getInstance().q32_1, HttpStatusCode$Companion$getInstance().r32_1, HttpStatusCode$Companion$getInstance().t32_1, HttpStatusCode$Companion$getInstance().u32_1, HttpStatusCode$Companion$getInstance().v32_1, HttpStatusCode$Companion$getInstance().w32_1, HttpStatusCode$Companion$getInstance().x32_1, HttpStatusCode$Companion$getInstance().y32_1, HttpStatusCode$Companion$getInstance().z32_1, HttpStatusCode$Companion$getInstance().a33_1, HttpStatusCode$Companion$getInstance().b33_1, HttpStatusCode$Companion$getInstance().c33_1]);
  }
  function formUrlEncode(_this__u8e3s4) {
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = _this__u8e3s4.b2n();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.map' call
      var this_0 = element.n1();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_0 = this_0.t();
      while (_iterator__ex2g4s_0.u()) {
        var item = _iterator__ex2g4s_0.v();
        var tmp$ret$5 = to(element.m1(), item);
        destination_0.c1(tmp$ret$5);
      }
      var list = destination_0;
      addAll(destination, list);
    }
    return formUrlEncode_0(destination);
  }
  function formUrlEncode_0(_this__u8e3s4) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    formUrlEncodeTo(_this__u8e3s4, this_0);
    return this_0.toString();
  }
  function formUrlEncodeTo(_this__u8e3s4, out) {
    joinTo(_this__u8e3s4, out, '&', VOID, VOID, VOID, VOID, formUrlEncodeTo$lambda);
  }
  function formUrlEncodeTo$lambda(it) {
    var key = encodeURLParameter(it.og_1, true);
    var tmp;
    if (it.pg_1 == null) {
      tmp = key;
    } else {
      var value = encodeURLParameterValue(toString_1(it.pg_1));
      tmp = key + '=' + value;
    }
    return tmp;
  }
  var properties_initialized_IpParser_kt_4lpsd4;
  var properties_initialized_Mimes_kt_17yhjj;
  var Parameters$Companion$instance;
  function Parameters$Companion$getInstance() {
    Parameters$static_init();
    return Parameters$Companion$instance;
  }
  var Parameters$static_init_state;
  function Parameters$static_init() {
    var state = Parameters$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Parameters);
    }
    Parameters$static_init_state = 0;
    try {
      StringValues$static_init();
      if (Parameters$Companion$instance == null)
        new Parameters$Companion();
    } catch ($p) {
      var reason = $p;
      Parameters$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Parameters$Companion() {
    Parameters$Companion$instance = this;
    this.i33_1 = EmptyParameters$getInstance();
  }
  function Parameters() {
  }
  var EmptyParameters$static_init_state;
  function EmptyParameters$static_init() {
    var state = EmptyParameters$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EmptyParameters);
    }
    EmptyParameters$static_init_state = 0;
    try {
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      EmptyParameters$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyParameters$instance;
  function EmptyParameters$getInstance() {
    EmptyParameters$static_init();
    if (EmptyParameters$instance == null)
      new EmptyParameters();
    return EmptyParameters$instance;
  }
  function EmptyParameters() {
    EmptyParameters$instance = this;
    EmptyParameters$static_init();
  }
  protoOf(EmptyParameters).g2n = function () {
    return true;
  };
  protoOf(EmptyParameters).h2n = function (name) {
    return null;
  };
  protoOf(EmptyParameters).i2n = function () {
    return emptySet();
  };
  protoOf(EmptyParameters).b2n = function () {
    return emptySet();
  };
  protoOf(EmptyParameters).r = function () {
    return true;
  };
  protoOf(EmptyParameters).toString = function () {
    return 'Parameters ' + toString_0(this.b2n());
  };
  protoOf(EmptyParameters).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Parameters)) {
      tmp = other.r();
    } else {
      tmp = false;
    }
    return tmp;
  };
  function ParametersBuilder(size) {
    size = size === VOID ? 8 : size;
    return new ParametersBuilderImpl(size);
  }
  function ParametersBuilderImpl(size) {
    size = size === VOID ? 8 : size;
    StringValuesBuilderImpl.call(this, true, size);
  }
  protoOf(ParametersBuilderImpl).y2v = function () {
    return new ParametersImpl(this.e2n_1);
  };
  var ParametersImpl$static_init_state;
  function ParametersImpl$static_init() {
    var state = ParametersImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ParametersImpl);
    }
    ParametersImpl$static_init_state = 0;
    try {
      StringValuesImpl$static_init();
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      ParametersImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ParametersImpl(values) {
    values = values === VOID ? emptyMap() : values;
    ParametersImpl$static_init();
    StringValuesImpl.call(this, true, values);
  }
  protoOf(ParametersImpl).toString = function () {
    return 'Parameters ' + toString_0(this.b2n());
  };
  function parseQueryString(query, startIndex, limit, decode) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    limit = limit === VOID ? 1000 : limit;
    decode = decode === VOID ? true : decode;
    var tmp;
    if (startIndex > get_lastIndex(query)) {
      tmp = Parameters$Companion$getInstance().i33_1;
    } else {
      // Inline function 'io.ktor.http.Parameters$Companion.build' call
      Parameters$Companion$getInstance();
      // Inline function 'kotlin.apply' call
      var this_0 = ParametersBuilder();
      parse(this_0, query, startIndex, limit, decode);
      tmp = this_0.y2v();
    }
    return tmp;
  }
  function parse(_this__u8e3s4, query, startIndex, limit, decode) {
    var count = 0;
    var nameIndex = startIndex;
    var equalIndex = -1;
    var inductionVariable = startIndex;
    var last = get_lastIndex(query);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (count === limit) {
          return Unit$instance;
        }
        var tmp0_subject = charCodeAt(query, index);
        if (tmp0_subject === Char$__init__impl__fq95zl(38)) {
          appendParam(_this__u8e3s4, query, nameIndex, equalIndex, index, decode);
          nameIndex = index + 1 | 0;
          equalIndex = -1;
          count = count + 1 | 0;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(61)) {
          if (equalIndex === -1) {
            equalIndex = index;
          }
        }
      }
       while (!(index === last));
    if (count === limit) {
      return Unit$instance;
    }
    appendParam(_this__u8e3s4, query, nameIndex, equalIndex, query.length, decode);
  }
  function appendParam(_this__u8e3s4, query, nameIndex, equalIndex, endIndex, decode) {
    if (equalIndex === -1) {
      var spaceNameIndex = trimStart(nameIndex, endIndex, query);
      var spaceEndIndex = trimEnd(spaceNameIndex, endIndex, query);
      if (spaceEndIndex > spaceNameIndex) {
        var name = decode ? decodeURLQueryComponent(query, spaceNameIndex, spaceEndIndex) : substring(query, spaceNameIndex, spaceEndIndex);
        _this__u8e3s4.c2n(name, emptyList());
      }
      return Unit$instance;
    }
    var spaceNameIndex_0 = trimStart(nameIndex, equalIndex, query);
    var spaceEqualIndex = trimEnd(spaceNameIndex_0, equalIndex, query);
    if (spaceEqualIndex > spaceNameIndex_0) {
      var name_0 = decode ? decodeURLQueryComponent(query, spaceNameIndex_0, spaceEqualIndex) : substring(query, spaceNameIndex_0, spaceEqualIndex);
      var spaceValueIndex = trimStart(equalIndex + 1 | 0, endIndex, query);
      var spaceEndIndex_0 = trimEnd(spaceValueIndex, endIndex, query);
      var value = decode ? decodeURLQueryComponent(query, spaceValueIndex, spaceEndIndex_0, true) : substring(query, spaceValueIndex, spaceEndIndex_0);
      _this__u8e3s4.l2n(name_0, value);
    }
  }
  function trimStart(start, end, query) {
    var spaceIndex = start;
    while (spaceIndex < end && isWhitespace(charSequenceGet(query, spaceIndex))) {
      spaceIndex = spaceIndex + 1 | 0;
    }
    return spaceIndex;
  }
  function trimEnd(start, end, text) {
    var spaceIndex = end;
    while (spaceIndex > start && isWhitespace(charSequenceGet(text, spaceIndex - 1 | 0))) {
      spaceIndex = spaceIndex - 1 | 0;
    }
    return spaceIndex;
  }
  var URLBuilder$Companion$instance;
  function URLBuilder$Companion$getInstance() {
    URLBuilder$static_init();
    return URLBuilder$Companion$instance;
  }
  var URLBuilder$static_init_state;
  function URLBuilder$static_init() {
    var state = URLBuilder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(URLBuilder);
    }
    URLBuilder$static_init_state = 0;
    try {
      if (URLBuilder$Companion$instance == null)
        new URLBuilder$Companion();
    } catch ($p) {
      var reason = $p;
      URLBuilder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function URLBuilder$applyOrigin($this) {
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = $this.l33_1;
    if (charSequenceLength(this_0) > 0) {
      tmp = true;
    } else {
      tmp = $this.x33().v33_1 === 'file';
    }
    if (tmp)
      return Unit$instance;
    $this.l33_1 = URLBuilder$Companion$getInstance().r34_1.y33_1;
    if ($this.o33_1 == null)
      $this.o33_1 = URLBuilder$Companion$getInstance().r34_1.j34_1;
    if ($this.n33_1 === 0) {
      $this.t34(URLBuilder$Companion$getInstance().r34_1.z33_1);
    }
  }
  function URLBuilder$Companion() {
    URLBuilder$Companion$instance = this;
    this.r34_1 = Url(get_origin(this));
    this.s34_1 = 256;
  }
  function URLBuilder(protocol, host, port, user, password, pathSegments, parameters, fragment, trailingQuery) {
    URLBuilder$Companion$getInstance();
    protocol = protocol === VOID ? null : protocol;
    host = host === VOID ? '' : host;
    port = port === VOID ? 0 : port;
    user = user === VOID ? null : user;
    password = password === VOID ? null : password;
    pathSegments = pathSegments === VOID ? emptyList() : pathSegments;
    parameters = parameters === VOID ? Parameters$Companion$getInstance().i33_1 : parameters;
    fragment = fragment === VOID ? '' : fragment;
    trailingQuery = trailingQuery === VOID ? false : trailingQuery;
    URLBuilder$static_init();
    this.l33_1 = host;
    this.m33_1 = trailingQuery;
    this.n33_1 = port;
    this.o33_1 = protocol;
    this.p33_1 = user == null ? null : encodeURLParameter(user);
    this.q33_1 = password == null ? null : encodeURLParameter(password);
    this.r33_1 = encodeURLQueryComponent(fragment);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(pathSegments, 10));
    var _iterator__ex2g4s = pathSegments.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = encodeURLPathPart(item);
      destination.c1(tmp$ret$2);
    }
    this.s33_1 = destination;
    this.t33_1 = encodeParameters(parameters);
    this.u33_1 = new UrlDecodedParametersBuilder(this.t33_1);
  }
  protoOf(URLBuilder).t34 = function (value) {
    // Inline function 'kotlin.require' call
    if (!(0 <= value ? value <= 65535 : false)) {
      var message = 'Port must be between 0 and 65535, or ' + 0 + ' if not set. Provided: ' + value;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
    this.n33_1 = value;
  };
  protoOf(URLBuilder).u34 = function (value) {
    this.o33_1 = value;
  };
  protoOf(URLBuilder).x33 = function () {
    var tmp0_elvis_lhs = this.o33_1;
    return tmp0_elvis_lhs == null ? URLProtocol$Companion$getInstance().v34_1 : tmp0_elvis_lhs;
  };
  protoOf(URLBuilder).b35 = function (value) {
    this.p33_1 = value == null ? null : encodeURLParameter(value);
  };
  protoOf(URLBuilder).c35 = function () {
    var tmp0_safe_receiver = this.p33_1;
    return tmp0_safe_receiver == null ? null : decodeURLPart(tmp0_safe_receiver);
  };
  protoOf(URLBuilder).d35 = function () {
    var tmp0_safe_receiver = this.q33_1;
    return tmp0_safe_receiver == null ? null : decodeURLPart(tmp0_safe_receiver);
  };
  protoOf(URLBuilder).e35 = function () {
    return decodeURLQueryComponent(this.r33_1);
  };
  protoOf(URLBuilder).f35 = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.s33_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = decodeURLPart(item);
      destination.c1(tmp$ret$2);
    }
    return destination;
  };
  protoOf(URLBuilder).g35 = function (value) {
    this.t33_1 = value;
    this.u33_1 = new UrlDecodedParametersBuilder(value);
  };
  protoOf(URLBuilder).h35 = function () {
    URLBuilder$applyOrigin(this);
    return appendTo(this, StringBuilder$StringBuilder_init_$Create$(256)).toString();
  };
  protoOf(URLBuilder).toString = function () {
    return appendTo(this, StringBuilder$StringBuilder_init_$Create$(256)).toString();
  };
  protoOf(URLBuilder).y2v = function () {
    URLBuilder$applyOrigin(this);
    return new Url_0(this.o33_1, this.l33_1, this.n33_1, this.f35(), this.u33_1.y2v(), this.e35(), this.c35(), this.d35(), this.m33_1, this.h35());
  };
  function get_authority(_this__u8e3s4) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q(get_encodedUserAndPassword(_this__u8e3s4));
    this_0.q(_this__u8e3s4.l33_1);
    if (!(_this__u8e3s4.n33_1 === 0) && !(_this__u8e3s4.n33_1 === _this__u8e3s4.x33().w33_1)) {
      this_0.q(':');
      this_0.q(_this__u8e3s4.n33_1.toString());
    }
    return this_0.toString();
  }
  function set(_this__u8e3s4, scheme, host, port, path, block) {
    scheme = scheme === VOID ? null : scheme;
    host = host === VOID ? null : host;
    port = port === VOID ? null : port;
    path = path === VOID ? null : path;
    var tmp;
    if (block === VOID) {
      tmp = set$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    if (!(scheme == null)) {
      _this__u8e3s4.u34(URLProtocol$Companion$getInstance().i35(scheme));
    }
    if (!(host == null))
      _this__u8e3s4.l33_1 = host;
    if (!(port == null)) {
      _this__u8e3s4.t34(port);
    }
    if (!(path == null)) {
      set_encodedPath(_this__u8e3s4, path);
    }
    block(_this__u8e3s4);
  }
  function appendTo(_this__u8e3s4, out) {
    out.b1(_this__u8e3s4.x33().v33_1);
    switch (_this__u8e3s4.x33().v33_1) {
      case 'file':
        appendFile(out, _this__u8e3s4.l33_1, get_encodedPath(_this__u8e3s4));
        appendUrlFullPath(out, '', _this__u8e3s4.t33_1, _this__u8e3s4.m33_1);
        break;
      case 'mailto':
        appendMailto(out, get_encodedUserAndPassword(_this__u8e3s4), _this__u8e3s4.l33_1);
        return out;
      case 'about':
        appendPayload(out, _this__u8e3s4.l33_1);
        return out;
      case 'tel':
        appendPayload(out, _this__u8e3s4.l33_1);
        return out;
      case 'data':
        appendPayload(out, _this__u8e3s4.l33_1);
        return out;
      default:
        out.b1('://');
        out.b1(get_authority(_this__u8e3s4));
        appendUrlFullPath(out, get_encodedPath(_this__u8e3s4), _this__u8e3s4.t33_1, _this__u8e3s4.m33_1);
        break;
    }
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = _this__u8e3s4.r33_1;
    if (charSequenceLength(this_0) > 0) {
      out.s(Char$__init__impl__fq95zl(35));
      out.b1(_this__u8e3s4.r33_1);
    }
    return out;
  }
  function get_encodedUserAndPassword(_this__u8e3s4) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    appendUserAndPassword(this_0, _this__u8e3s4.p33_1, _this__u8e3s4.q33_1);
    return this_0.toString();
  }
  function set_encodedPath(_this__u8e3s4, value) {
    _this__u8e3s4.s33_1 = isBlank(value) ? emptyList() : value === '/' ? get_ROOT_PATH() : toMutableList(split(value, charArrayOf([Char$__init__impl__fq95zl(47)])));
  }
  function get_encodedPath(_this__u8e3s4) {
    return joinPath(_this__u8e3s4.s33_1);
  }
  function appendFile(_this__u8e3s4, host, encodedPath) {
    _this__u8e3s4.b1('://');
    _this__u8e3s4.b1(host);
    if (!startsWith_0(encodedPath, Char$__init__impl__fq95zl(47))) {
      _this__u8e3s4.s(Char$__init__impl__fq95zl(47));
    }
    _this__u8e3s4.b1(encodedPath);
  }
  function appendMailto(_this__u8e3s4, encodedUser, host) {
    _this__u8e3s4.b1(':');
    _this__u8e3s4.b1(encodedUser);
    _this__u8e3s4.b1(host);
  }
  function appendPayload(_this__u8e3s4, host) {
    _this__u8e3s4.b1(':');
    _this__u8e3s4.b1(host);
  }
  function joinPath(_this__u8e3s4) {
    if (_this__u8e3s4.r())
      return '';
    if (_this__u8e3s4.e1() === 1) {
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = first_0(_this__u8e3s4);
      if (charSequenceLength(this_0) === 0)
        return '/';
      return first_0(_this__u8e3s4);
    }
    return joinToString(_this__u8e3s4, '/');
  }
  function set$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function get_ROOT_PATH() {
    _init_properties_URLParser_kt__sf11to();
    return ROOT_PATH;
  }
  var ROOT_PATH;
  function takeFrom(_this__u8e3s4, urlString) {
    _init_properties_URLParser_kt__sf11to();
    if (isBlank(urlString))
      return _this__u8e3s4;
    var tmp;
    try {
      tmp = takeFromUnsafe(_this__u8e3s4, urlString);
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        throw new URLParserException(urlString, cause);
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function takeFromUnsafe(_this__u8e3s4, urlString) {
    _init_properties_URLParser_kt__sf11to();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.indexOfFirst' call
      var inductionVariable = 0;
      var last = charSequenceLength(urlString) - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charSequenceGet(urlString, index);
          if (!isWhitespace(it)) {
            tmp$ret$0 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$0 = -1;
    }
    var startIndex = tmp$ret$0;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.text.indexOfLast' call
      var inductionVariable_0 = charSequenceLength(urlString) - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          var it_0 = charSequenceGet(urlString, index_0);
          if (!isWhitespace(it_0)) {
            tmp$ret$2 = index_0;
            break $l$block_0;
          }
        }
         while (0 <= inductionVariable_0);
      tmp$ret$2 = -1;
    }
    var endIndex = tmp$ret$2 + 1 | 0;
    var schemeLength = findScheme(urlString, startIndex, endIndex);
    if (schemeLength > 0) {
      var scheme = substring(urlString, startIndex, startIndex + schemeLength | 0);
      _this__u8e3s4.u34(URLProtocol$Companion$getInstance().i35(scheme));
      startIndex = startIndex + (schemeLength + 1 | 0) | 0;
    }
    if (_this__u8e3s4.x33().v33_1 === 'data') {
      _this__u8e3s4.l33_1 = substring(urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    var slashCount = count(urlString, startIndex, endIndex, Char$__init__impl__fq95zl(47));
    startIndex = startIndex + slashCount | 0;
    if (_this__u8e3s4.x33().v33_1 === 'file') {
      parseFile(_this__u8e3s4, urlString, startIndex, endIndex, slashCount);
      return _this__u8e3s4;
    }
    if (_this__u8e3s4.x33().v33_1 === 'mailto') {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(slashCount === 0)) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
      }
      parseMailto(_this__u8e3s4, urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    if (_this__u8e3s4.x33().v33_1 === 'about') {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(slashCount === 0)) {
        var message_0 = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message_0));
      }
      _this__u8e3s4.l33_1 = substring(urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    if (_this__u8e3s4.x33().v33_1 === 'tel') {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(slashCount === 0)) {
        var message_1 = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message_1));
      }
      _this__u8e3s4.l33_1 = substring(urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    if (slashCount >= 2) {
      loop: while (true) {
        // Inline function 'kotlin.takeIf' call
        var this_0 = indexOfAny(urlString, toCharArray('@/\\?#'), startIndex);
        var tmp;
        if (this_0 > 0) {
          tmp = this_0;
        } else {
          tmp = null;
        }
        var tmp0_elvis_lhs = tmp;
        var delimiter = tmp0_elvis_lhs == null ? endIndex : tmp0_elvis_lhs;
        if (delimiter < endIndex && charCodeAt(urlString, delimiter) === Char$__init__impl__fq95zl(64)) {
          var passwordIndex = indexOfColonInHostPort(urlString, startIndex, delimiter);
          if (!(passwordIndex === -1)) {
            _this__u8e3s4.p33_1 = substring(urlString, startIndex, passwordIndex);
            _this__u8e3s4.q33_1 = substring(urlString, passwordIndex + 1 | 0, delimiter);
          } else {
            _this__u8e3s4.p33_1 = substring(urlString, startIndex, delimiter);
          }
          startIndex = delimiter + 1 | 0;
        } else {
          fillHost(_this__u8e3s4, urlString, startIndex, delimiter);
          startIndex = delimiter;
          break loop;
        }
      }
    }
    if (startIndex >= endIndex) {
      _this__u8e3s4.s33_1 = charCodeAt(urlString, endIndex - 1 | 0) === Char$__init__impl__fq95zl(47) ? get_ROOT_PATH() : emptyList();
      return _this__u8e3s4;
    }
    // Inline function 'kotlin.takeIf' call
    var this_1 = indexOfAny(urlString, toCharArray('?#'), startIndex);
    var tmp_0;
    if (this_1 >= 0) {
      tmp_0 = this_1;
    } else {
      tmp_0 = null;
    }
    var tmp1_elvis_lhs = tmp_0;
    var pathEnd = tmp1_elvis_lhs == null ? endIndex : tmp1_elvis_lhs;
    if (pathEnd > startIndex) {
      var tmp_1;
      if (slashCount === 0) {
        tmp_1 = dropLast(_this__u8e3s4.s33_1, 1);
      } else {
        tmp_1 = emptyList();
      }
      _this__u8e3s4.s33_1 = tmp_1;
      var encodedPath = encodeURLPath(substring(urlString, startIndex, pathEnd), VOID, false);
      var tmp_2;
      var tmp_3;
      if (_this__u8e3s4.s33_1.e1() === 1) {
        // Inline function 'kotlin.text.isEmpty' call
        var this_2 = first_0(_this__u8e3s4.s33_1);
        tmp_3 = charSequenceLength(this_2) === 0;
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp_2 = emptyList();
      } else {
        tmp_2 = _this__u8e3s4.s33_1;
      }
      var basePath = tmp_2;
      var encodedChunks = encodedPath === '/' ? get_ROOT_PATH() : split(encodedPath, charArrayOf([Char$__init__impl__fq95zl(47)]));
      var relativePath = plus_0(slashCount === 1 ? get_ROOT_PATH() : emptyList(), encodedChunks);
      _this__u8e3s4.s33_1 = plus_0(basePath, relativePath);
      startIndex = pathEnd;
    } else if (slashCount === 0 && _this__u8e3s4.s33_1.r() && charCodeAt(urlString, startIndex) === Char$__init__impl__fq95zl(63)) {
      _this__u8e3s4.s33_1 = get_ROOT_PATH();
    } else if (slashCount > 0) {
      _this__u8e3s4.s33_1 = emptyList();
    }
    if (startIndex < endIndex && charCodeAt(urlString, startIndex) === Char$__init__impl__fq95zl(63)) {
      startIndex = parseQuery(_this__u8e3s4, urlString, startIndex, endIndex);
    }
    parseFragment(_this__u8e3s4, urlString, startIndex, endIndex);
    return _this__u8e3s4;
  }
  function URLParserException(urlString, cause) {
    IllegalStateException$IllegalStateException_init_$Init$('Fail to parse url: ' + urlString, cause, this);
    captureStack(this, URLParserException);
  }
  function findScheme(urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    var current = startIndex;
    var incorrectSchemePosition = -1;
    var firstChar = charCodeAt(urlString, current);
    if (!(Char$__init__impl__fq95zl(97) <= firstChar ? firstChar <= Char$__init__impl__fq95zl(122) : false) && !(Char$__init__impl__fq95zl(65) <= firstChar ? firstChar <= Char$__init__impl__fq95zl(90) : false)) {
      incorrectSchemePosition = current;
    }
    while (current < endIndex) {
      var char = charCodeAt(urlString, current);
      if (char === Char$__init__impl__fq95zl(58)) {
        if (!(incorrectSchemePosition === -1)) {
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Illegal character in scheme at position ' + incorrectSchemePosition);
        }
        return current - startIndex | 0;
      }
      if (char === Char$__init__impl__fq95zl(47) || char === Char$__init__impl__fq95zl(63) || char === Char$__init__impl__fq95zl(35))
        return -1;
      if (incorrectSchemePosition === -1 && !(Char$__init__impl__fq95zl(97) <= char ? char <= Char$__init__impl__fq95zl(122) : false) && !(Char$__init__impl__fq95zl(65) <= char ? char <= Char$__init__impl__fq95zl(90) : false) && !(Char$__init__impl__fq95zl(48) <= char ? char <= Char$__init__impl__fq95zl(57) : false) && !(char === Char$__init__impl__fq95zl(46)) && !(char === Char$__init__impl__fq95zl(43)) && !(char === Char$__init__impl__fq95zl(45))) {
        incorrectSchemePosition = current;
      }
      current = current + 1 | 0;
    }
    return -1;
  }
  function count(urlString, startIndex, endIndex, char) {
    _init_properties_URLParser_kt__sf11to();
    var result = 0;
    while ((startIndex + result | 0) < endIndex && !!(charCodeAt(urlString, startIndex + result | 0) === char)) {
      result = result + 1 | 0;
    }
    return result;
  }
  function parseFile(_this__u8e3s4, urlString, startIndex, endIndex, slashCount) {
    _init_properties_URLParser_kt__sf11to();
    switch (slashCount) {
      case 1:
        _this__u8e3s4.l33_1 = '';
        var tmp = startIndex;
        break;
      case 2:
        // Inline function 'kotlin.takeIf' call

        var this_0 = indexOfAny(urlString, toCharArray('/?#'), startIndex);
        var tmp_0;
        if (startIndex <= this_0 ? this_0 < endIndex : false) {
          tmp_0 = this_0;
        } else {
          tmp_0 = null;
        }

        var tmp1_elvis_lhs = tmp_0;
        var hostEnd = tmp1_elvis_lhs == null ? endIndex : tmp1_elvis_lhs;
        _this__u8e3s4.l33_1 = substring(urlString, startIndex, hostEnd);
        tmp = hostEnd;
        break;
      case 3:
        _this__u8e3s4.l33_1 = '';
        tmp = startIndex;
        break;
      default:
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Invalid file url: ' + urlString);
    }
    var pathStart = tmp;
    // Inline function 'kotlin.takeIf' call
    var this_1 = indexOfAny(urlString, toCharArray('?#'), pathStart);
    var tmp_1;
    if (this_1 >= 0) {
      tmp_1 = this_1;
    } else {
      tmp_1 = null;
    }
    var tmp2_elvis_lhs = tmp_1;
    var pathEnd = tmp2_elvis_lhs == null ? endIndex : tmp2_elvis_lhs;
    var path = encodeURLPath(substring(urlString, pathStart, pathEnd), VOID, false);
    set_encodedPath(_this__u8e3s4, slashCount === 3 ? '/' + path : path);
    var nextPartStart = pathEnd;
    if (nextPartStart < endIndex && charCodeAt(urlString, nextPartStart) === Char$__init__impl__fq95zl(63)) {
      nextPartStart = parseQuery(_this__u8e3s4, urlString, nextPartStart, endIndex);
    }
    parseFragment(_this__u8e3s4, urlString, nextPartStart, endIndex);
  }
  function parseMailto(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    var delimiter = indexOf_0(urlString, '@', startIndex);
    if (delimiter === -1) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Invalid mailto url: ' + urlString + ", it should contain '@'.");
    }
    _this__u8e3s4.b35(decodeURLPart(substring(urlString, startIndex, delimiter)));
    _this__u8e3s4.l33_1 = substring(urlString, delimiter + 1 | 0, endIndex);
  }
  function indexOfColonInHostPort(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    var skip = false;
    var inductionVariable = startIndex;
    if (inductionVariable < endIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_subject = charCodeAt(_this__u8e3s4, index);
        if (tmp0_subject === Char$__init__impl__fq95zl(91))
          skip = true;
        else if (tmp0_subject === Char$__init__impl__fq95zl(93))
          skip = false;
        else if (tmp0_subject === Char$__init__impl__fq95zl(58))
          if (!skip)
            return index;
      }
       while (inductionVariable < endIndex);
    return -1;
  }
  function fillHost(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    // Inline function 'kotlin.takeIf' call
    var this_0 = indexOfColonInHostPort(urlString, startIndex, endIndex);
    var tmp;
    if (this_0 > 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var colonIndex = tmp0_elvis_lhs == null ? endIndex : tmp0_elvis_lhs;
    var hostValue = substring(urlString, startIndex, colonIndex);
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.text.none' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(hostValue)) {
        var element = charSequenceGet(hostValue, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isWhitespace(element)) {
          tmp$ret$2 = false;
          break $l$block;
        }
      }
      tmp$ret$2 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$2) {
      var message = 'Host cannot contain whitespace characters: "' + hostValue + '"';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
    _this__u8e3s4.l33_1 = hostValue;
    var tmp_0;
    if ((colonIndex + 1 | 0) < endIndex) {
      tmp_0 = toInt(substring(urlString, colonIndex + 1 | 0, endIndex));
    } else {
      tmp_0 = 0;
    }
    _this__u8e3s4.t34(tmp_0);
  }
  function parseQuery(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    if ((startIndex + 1 | 0) === endIndex) {
      _this__u8e3s4.m33_1 = true;
      return endIndex;
    }
    // Inline function 'kotlin.takeIf' call
    var this_0 = indexOf(urlString, Char$__init__impl__fq95zl(35), startIndex + 1 | 0);
    var tmp;
    if (this_0 > 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var fragmentStart = tmp0_elvis_lhs == null ? endIndex : tmp0_elvis_lhs;
    var rawParameters = parseQueryString(substring(urlString, startIndex + 1 | 0, fragmentStart), VOID, VOID, false);
    rawParameters.n2n(parseQuery$lambda(_this__u8e3s4));
    return fragmentStart;
  }
  function parseFragment(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    if (startIndex < endIndex && charCodeAt(urlString, startIndex) === Char$__init__impl__fq95zl(35)) {
      _this__u8e3s4.r33_1 = substring(urlString, startIndex + 1 | 0, endIndex);
    }
  }
  function parseQuery$lambda($this_parseQuery) {
    return function (key, values) {
      $this_parseQuery.t33_1.c2n(key, values);
      return Unit$instance;
    };
  }
  var properties_initialized_URLParser_kt_hd1g6a;
  function _init_properties_URLParser_kt__sf11to() {
    var state = properties_initialized_URLParser_kt_hd1g6a;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_URLParser_kt_hd1g6a = 0;
    try {
      ROOT_PATH = listOf('');
    } catch ($p) {
      var reason = $p;
      properties_initialized_URLParser_kt_hd1g6a = 2;
      staticInitializationFailure(reason);
    }
  }
  var URLProtocol$Companion$instance;
  function URLProtocol$Companion$getInstance() {
    URLProtocol$static_init();
    return URLProtocol$Companion$instance;
  }
  var URLProtocol$static_init_state;
  function URLProtocol$static_init() {
    var state = URLProtocol$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(URLProtocol);
    }
    URLProtocol$static_init_state = 0;
    try {
      if (URLProtocol$Companion$instance == null)
        new URLProtocol$Companion();
    } catch ($p) {
      var reason = $p;
      URLProtocol$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function URLProtocol$Companion() {
    URLProtocol$Companion$instance = this;
    this.v34_1 = new URLProtocol('http', 80);
    this.w34_1 = new URLProtocol('https', 443);
    this.x34_1 = new URLProtocol('ws', 80);
    this.y34_1 = new URLProtocol('wss', 443);
    this.z34_1 = new URLProtocol('socks', 1080);
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = listOf_0([this.v34_1, this.w34_1, this.x34_1, this.y34_1, this.z34_1]);
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp$ret$2 = element.v33_1;
      destination.a3(tmp$ret$2, element);
    }
    this.a35_1 = destination;
  }
  protoOf(URLProtocol$Companion).i35 = function (name) {
    // Inline function 'kotlin.let' call
    var it = toLowerCasePreservingASCIIRules(name);
    var tmp0_elvis_lhs = URLProtocol$Companion$getInstance().a35_1.t2(it);
    return tmp0_elvis_lhs == null ? new URLProtocol(it, 0) : tmp0_elvis_lhs;
  };
  function URLProtocol(name, defaultPort) {
    URLProtocol$Companion$getInstance();
    URLProtocol$static_init();
    this.v33_1 = name;
    this.w33_1 = defaultPort;
    var tmp0 = this.v33_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0)) {
        var element = charSequenceGet(tmp0, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!isLowerCase(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$0) {
      var message = 'All characters should be lower case';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
  }
  protoOf(URLProtocol).toString = function () {
    return 'URLProtocol(' + 'name=' + this.v33_1 + ', ' + 'defaultPort=' + this.w33_1 + ')';
  };
  protoOf(URLProtocol).hashCode = function () {
    var result = getStringHashCode(this.v33_1);
    result = imul(result, 31) + this.w33_1 | 0;
    return result;
  };
  protoOf(URLProtocol).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof URLProtocol))
      return false;
    if (!(this.v33_1 === other.v33_1))
      return false;
    if (!(this.w33_1 === other.w33_1))
      return false;
    return true;
  };
  function isSecure(_this__u8e3s4) {
    return _this__u8e3s4.v33_1 === 'https' || _this__u8e3s4.v33_1 === 'wss';
  }
  function isWebsocket(_this__u8e3s4) {
    return _this__u8e3s4.v33_1 === 'ws' || _this__u8e3s4.v33_1 === 'wss';
  }
  function takeFrom_0(_this__u8e3s4, url) {
    _this__u8e3s4.o33_1 = url.o33_1;
    _this__u8e3s4.l33_1 = url.l33_1;
    _this__u8e3s4.t34(url.n33_1);
    _this__u8e3s4.s33_1 = url.s33_1;
    _this__u8e3s4.p33_1 = url.p33_1;
    _this__u8e3s4.q33_1 = url.q33_1;
    // Inline function 'kotlin.apply' call
    var this_0 = ParametersBuilder();
    appendAll(this_0, url.t33_1);
    _this__u8e3s4.g35(this_0);
    _this__u8e3s4.r33_1 = url.r33_1;
    _this__u8e3s4.m33_1 = url.m33_1;
    return _this__u8e3s4;
  }
  function URLBuilder_0(urlString) {
    return takeFrom(new URLBuilder(), urlString);
  }
  function Url(urlString) {
    return URLBuilder_0(urlString).y2v();
  }
  function get_hostWithPort(_this__u8e3s4) {
    return _this__u8e3s4.y33_1 + ':' + _this__u8e3s4.j35();
  }
  function appendUrlFullPath(_this__u8e3s4, encodedPath, encodedQueryParameters, trailingQuery) {
    var tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(encodedPath)) {
      tmp = !startsWith_1(encodedPath, '/');
    } else {
      tmp = false;
    }
    if (tmp) {
      _this__u8e3s4.s(Char$__init__impl__fq95zl(47));
    }
    _this__u8e3s4.b1(encodedPath);
    if (!encodedQueryParameters.r() || trailingQuery) {
      _this__u8e3s4.b1('?');
    }
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = encodedQueryParameters.b2n();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = element.n1();
      var tmp_0;
      if (value.r()) {
        tmp_0 = listOf(to(key, null));
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(value, 10));
        var _iterator__ex2g4s_0 = value.t();
        while (_iterator__ex2g4s_0.u()) {
          var item = _iterator__ex2g4s_0.v();
          var tmp$ret$8 = to(key, item);
          destination_0.c1(tmp$ret$8);
        }
        tmp_0 = destination_0;
      }
      var list = tmp_0;
      addAll(destination, list);
    }
    joinTo(destination, _this__u8e3s4, '&', VOID, VOID, VOID, VOID, appendUrlFullPath$lambda);
  }
  function appendUserAndPassword(_this__u8e3s4, encodedUser, encodedPassword) {
    if (encodedUser == null) {
      return Unit$instance;
    }
    _this__u8e3s4.q(encodedUser);
    if (!(encodedPassword == null)) {
      _this__u8e3s4.s(Char$__init__impl__fq95zl(58));
      _this__u8e3s4.q(encodedPassword);
    }
    _this__u8e3s4.q('@');
  }
  function appendUrlFullPath$lambda(it) {
    var key = it.og_1;
    var tmp;
    if (it.pg_1 == null) {
      tmp = key;
    } else {
      var value = toString_1(it.pg_1);
      tmp = key + '=' + value;
    }
    return tmp;
  }
  var Url$Companion$instance;
  function Url$Companion() {
  }
  function Url$Url$segments$delegate$lambda($pathSegments) {
    return function () {
      if ($pathSegments.r()) {
        return emptyList();
      }
      var tmp;
      var tmp_0;
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = first_0($pathSegments);
      if (charSequenceLength(this_0) === 0) {
        tmp_0 = $pathSegments.e1() > 1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = 1;
      } else {
        tmp = 0;
      }
      var start = tmp;
      var tmp_1;
      // Inline function 'kotlin.text.isEmpty' call
      var this_1 = last($pathSegments);
      if (charSequenceLength(this_1) === 0) {
        tmp_1 = get_lastIndex_0($pathSegments);
      } else {
        tmp_1 = get_lastIndex_0($pathSegments) + 1 | 0;
      }
      var end = tmp_1;
      return $pathSegments.p2(start, end);
    };
  }
  function Url$Url$encodedPath$delegate$lambda($pathSegments, this$0) {
    return function () {
      if ($pathSegments.r()) {
        return '';
      }
      var pathStartIndex = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(47), this$0.k34_1.v33_1.length + 3 | 0);
      if (pathStartIndex === -1) {
        return '';
      }
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([Char$__init__impl__fq95zl(63), Char$__init__impl__fq95zl(35)]);
      var pathEndIndex = indexOfAny(this$0.f34_1, tmp$ret$0, pathStartIndex);
      if (pathEndIndex === -1) {
        return substring_0(this$0.f34_1, pathStartIndex);
      }
      return substring(this$0.f34_1, pathStartIndex, pathEndIndex);
    };
  }
  function Url$Url$encodedQuery$delegate$lambda(this$0) {
    return function () {
      var queryStart = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(63)) + 1 | 0;
      if (queryStart === 0) {
        return '';
      }
      var queryEnd = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(35), queryStart);
      if (queryEnd === -1) {
        return substring_0(this$0.f34_1, queryStart);
      }
      return substring(this$0.f34_1, queryStart, queryEnd);
    };
  }
  function Url$Url$encodedPathAndQuery$delegate$lambda(this$0) {
    return function () {
      var pathStart = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(47), this$0.k34_1.v33_1.length + 3 | 0);
      if (pathStart === -1) {
        return '';
      }
      var queryEnd = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(35), pathStart);
      if (queryEnd === -1) {
        return substring_0(this$0.f34_1, pathStart);
      }
      return substring(this$0.f34_1, pathStart, queryEnd);
    };
  }
  function Url$Url$encodedUser$delegate$lambda(this$0) {
    return function () {
      if (this$0.c34_1 == null) {
        return null;
      }
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = this$0.c34_1;
      if (charSequenceLength(this_0) === 0) {
        return '';
      }
      var usernameStart = this$0.k34_1.v33_1.length + 3 | 0;
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$1 = charArrayOf([Char$__init__impl__fq95zl(58), Char$__init__impl__fq95zl(64)]);
      var usernameEnd = indexOfAny(this$0.f34_1, tmp$ret$1, usernameStart);
      return substring(this$0.f34_1, usernameStart, usernameEnd);
    };
  }
  function Url$Url$encodedPassword$delegate$lambda(this$0) {
    return function () {
      if (this$0.d34_1 == null) {
        return null;
      }
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = this$0.d34_1;
      if (charSequenceLength(this_0) === 0) {
        return '';
      }
      var passwordStart = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(58), this$0.k34_1.v33_1.length + 3 | 0) + 1 | 0;
      var passwordEnd = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(64));
      return substring(this$0.f34_1, passwordStart, passwordEnd);
    };
  }
  function Url$Url$encodedFragment$delegate$lambda(this$0) {
    return function () {
      var fragmentStart = indexOf(this$0.f34_1, Char$__init__impl__fq95zl(35)) + 1 | 0;
      if (fragmentStart === 0) {
        return '';
      }
      return substring_0(this$0.f34_1, fragmentStart);
    };
  }
  function Url_0(protocol, host, specifiedPort, pathSegments, parameters, fragment, user, password, trailingQuery, urlString) {
    this.y33_1 = host;
    this.z33_1 = specifiedPort;
    this.a34_1 = parameters;
    this.b34_1 = fragment;
    this.c34_1 = user;
    this.d34_1 = password;
    this.e34_1 = trailingQuery;
    this.f34_1 = urlString;
    var containsArg = this.z33_1;
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg ? containsArg <= 65535 : false)) {
      var message = 'Port must be between 0 and 65535, or ' + 0 + ' if not set. Provided: ' + this.z33_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
    this.g34_1 = pathSegments;
    this.h34_1 = pathSegments;
    this.i34_1 = lazy_0(Url$Url$segments$delegate$lambda(pathSegments));
    this.j34_1 = protocol;
    var tmp0_elvis_lhs = this.j34_1;
    this.k34_1 = tmp0_elvis_lhs == null ? URLProtocol$Companion$getInstance().v34_1 : tmp0_elvis_lhs;
    this.l34_1 = lazy_0(Url$Url$encodedPath$delegate$lambda(pathSegments, this));
    this.m34_1 = lazy_0(Url$Url$encodedQuery$delegate$lambda(this));
    this.n34_1 = lazy_0(Url$Url$encodedPathAndQuery$delegate$lambda(this));
    this.o34_1 = lazy_0(Url$Url$encodedUser$delegate$lambda(this));
    this.p34_1 = lazy_0(Url$Url$encodedPassword$delegate$lambda(this));
    this.q34_1 = lazy_0(Url$Url$encodedFragment$delegate$lambda(this));
  }
  protoOf(Url_0).j35 = function () {
    // Inline function 'kotlin.takeUnless' call
    var this_0 = this.z33_1;
    var tmp;
    if (!(this_0 === 0)) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    return tmp0_elvis_lhs == null ? this.k34_1.w33_1 : tmp0_elvis_lhs;
  };
  protoOf(Url_0).toString = function () {
    return this.f34_1;
  };
  protoOf(Url_0).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof Url_0))
      THROW_CCE();
    return this.f34_1 === other.f34_1;
  };
  protoOf(Url_0).hashCode = function () {
    return getStringHashCode(this.f34_1);
  };
  var UrlSerializer$instance;
  function UrlSerializer$getInstance() {
    if (UrlSerializer$instance == null)
      new UrlSerializer();
    return UrlSerializer$instance;
  }
  function UrlSerializer() {
    UrlSerializer$instance = this;
    this.k35_1 = PrimitiveSerialDescriptor('io.ktor.http.Url', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UrlSerializer).jq = function () {
    return this.k35_1;
  };
  protoOf(UrlSerializer).kq = function (decoder) {
    return Url(decoder.dt());
  };
  function UrlDecodedParametersBuilder(encodedParametersBuilder) {
    this.l35_1 = encodedParametersBuilder;
    this.m35_1 = this.l35_1.g2n();
  }
  protoOf(UrlDecodedParametersBuilder).y2v = function () {
    return decodeParameters(this.l35_1);
  };
  protoOf(UrlDecodedParametersBuilder).g2n = function () {
    return this.m35_1;
  };
  protoOf(UrlDecodedParametersBuilder).h2n = function (name) {
    var tmp0_safe_receiver = this.l35_1.h2n(encodeURLParameter(name));
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0_safe_receiver, 10));
      var _iterator__ex2g4s = tmp0_safe_receiver.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = decodeURLQueryComponent(item, VOID, VOID, true);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    }
    return tmp;
  };
  protoOf(UrlDecodedParametersBuilder).i2n = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.l35_1.i2n();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = decodeURLQueryComponent(item);
      destination.c1(tmp$ret$2);
    }
    return toSet(destination);
  };
  protoOf(UrlDecodedParametersBuilder).r = function () {
    return this.l35_1.r();
  };
  protoOf(UrlDecodedParametersBuilder).b2n = function () {
    return decodeParameters(this.l35_1).b2n();
  };
  protoOf(UrlDecodedParametersBuilder).l2n = function (name, value) {
    return this.l35_1.l2n(encodeURLParameter(name), encodeURLParameterValue(value));
  };
  protoOf(UrlDecodedParametersBuilder).c2n = function (name, values) {
    var tmp = encodeURLParameter(name);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = encodeURLParameterValue(item);
      destination.c1(tmp$ret$2);
    }
    return this.l35_1.c2n(tmp, destination);
  };
  protoOf(UrlDecodedParametersBuilder).w2 = function () {
    return this.l35_1.w2();
  };
  function encodeParameters(parameters) {
    // Inline function 'kotlin.apply' call
    var this_0 = ParametersBuilder();
    appendAllEncoded(this_0, parameters);
    return this_0;
  }
  function decodeParameters(parameters) {
    // Inline function 'kotlin.apply' call
    var this_0 = ParametersBuilder();
    appendAllDecoded(this_0, parameters);
    return this_0.y2v();
  }
  function appendAllEncoded(_this__u8e3s4, parameters) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = parameters.i2n().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp0_elvis_lhs = parameters.h2n(element);
      var values = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
      var tmp = encodeURLParameter(element);
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
      var _iterator__ex2g4s_0 = values.t();
      while (_iterator__ex2g4s_0.u()) {
        var item = _iterator__ex2g4s_0.v();
        var tmp$ret$4 = encodeURLParameterValue(item);
        destination.c1(tmp$ret$4);
      }
      _this__u8e3s4.c2n(tmp, destination);
    }
  }
  function appendAllDecoded(_this__u8e3s4, parameters) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = parameters.i2n().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp0_elvis_lhs = parameters.h2n(element);
      var values = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
      var tmp = decodeURLQueryComponent(element);
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
      var _iterator__ex2g4s_0 = values.t();
      while (_iterator__ex2g4s_0.u()) {
        var item = _iterator__ex2g4s_0.v();
        var tmp$ret$4 = decodeURLQueryComponent(item, VOID, VOID, true);
        destination.c1(tmp$ret$4);
      }
      _this__u8e3s4.c2n(tmp, destination);
    }
  }
  var properties_initialized_HttpAuthHeader_kt_y7nech;
  function ByteArrayContent(bytes, contentType, status) {
    contentType = contentType === VOID ? null : contentType;
    status = status === VOID ? null : status;
    OutgoingContent$ByteArrayContent.call(this);
    this.o35_1 = bytes;
    this.p35_1 = contentType;
    this.q35_1 = status;
  }
  protoOf(ByteArrayContent).r35 = function () {
    return this.p35_1;
  };
  protoOf(ByteArrayContent).s35 = function () {
    return fromInt(this.o35_1.length);
  };
  protoOf(ByteArrayContent).t35 = function () {
    return this.o35_1;
  };
  var properties_initialized_CachingOptions_kt_gyxkn5;
  function PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).o2h = function ($completion) {
    return this.e2s($completion).c9();
  };
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).o9 = function ($completion) {
    return this.o2h($completion);
  };
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        if (tmp === 0) {
          this.v8_1 = 1;
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).e2s = function (completion) {
    return new PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s(completion);
  };
  function PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s_0(resultContinuation) {
    var i = new PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s(resultContinuation);
    return constructCallableReference(function ($completion) {
      return i.o2h($completion);
    }, 0);
  }
  function PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).o2h = function ($completion) {
    return this.e2s($completion).c9();
  };
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).o9 = function ($completion) {
    return this.o2h($completion);
  };
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        if (tmp === 0) {
          this.v8_1 = 1;
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).e2s = function (completion) {
    return new PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6(completion);
  };
  function PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6_0(resultContinuation) {
    var i = new PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6(resultContinuation);
    return constructCallableReference(function ($completion) {
      return i.o2h($completion);
    }, 0);
  }
  function PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$lambda_g8nax() {
    return Unit$instance;
  }
  function PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).o2h = function ($completion) {
    return this.e2s($completion).c9();
  };
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).o9 = function ($completion) {
    return this.o2h($completion);
  };
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        if (tmp === 0) {
          this.v8_1 = 1;
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).e2s = function (completion) {
    return new PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94(completion);
  };
  function PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94_0(resultContinuation) {
    var i = new PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94(resultContinuation);
    return constructCallableReference(function ($completion) {
      return i.o2h($completion);
    }, 0);
  }
  function PartData$FormItem(value, dispose, partHeaders, release) {
    var tmp;
    if (release === VOID) {
      tmp = PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s_0(null);
    } else {
      tmp = release;
    }
    release = tmp;
    PartData.call(this, dispose, partHeaders, release);
    this.y36_1 = value;
  }
  function PartData$FileItem() {
  }
  function PartData$BinaryItem(provider, dispose, partHeaders, release) {
    var tmp;
    if (release === VOID) {
      tmp = PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6_0(null);
    } else {
      tmp = release;
    }
    release = tmp;
    PartData.call(this, dispose, partHeaders, release);
    this.e37_1 = provider;
  }
  function PartData$BinaryChannelItem(provider, partHeaders) {
    var tmp = PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$lambda_g8nax;
    PartData.call(this, tmp, partHeaders, PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94_0(null));
    this.k37_1 = provider;
  }
  function PartData$PartData$contentDisposition$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.m37_1.yd('Content-Disposition');
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = ContentDisposition$Companion$getInstance().qo(tmp0_safe_receiver);
      }
      return tmp;
    };
  }
  function PartData$PartData$contentType$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.m37_1.yd('Content-Type');
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = ContentType$Companion$getInstance().qo(tmp0_safe_receiver);
      }
      return tmp;
    };
  }
  function PartData(dispose, headers, release) {
    this.l37_1 = dispose;
    this.m37_1 = headers;
    this.n37_1 = release;
    var tmp = LazyThreadSafetyMode$NONE$getInstance();
    this.o37_1 = lazy(tmp, PartData$PartData$contentDisposition$delegate$lambda(this));
    var tmp_0 = LazyThreadSafetyMode$NONE$getInstance();
    this.p37_1 = lazy(tmp_0, PartData$PartData$contentType$delegate$lambda(this));
  }
  function MultiPartData() {
  }
  var NullBody$instance;
  function NullBody() {
  }
  function OutgoingContent$NoContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$ReadChannelContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$WriteChannelContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$ByteArrayContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$ProtocolUpgrade() {
  }
  function OutgoingContent$ContentWrapper() {
  }
  protoOf(OutgoingContent$ContentWrapper).x37 = function () {
    return this.w37_1;
  };
  function OutgoingContent() {
    this.u35_1 = null;
  }
  protoOf(OutgoingContent).r35 = function () {
    return null;
  };
  protoOf(OutgoingContent).s35 = function () {
    return null;
  };
  protoOf(OutgoingContent).g30 = function () {
    return Headers$Companion$getInstance().a30_1;
  };
  function isEmpty(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof OutgoingContent$NoContent) {
      tmp = true;
    } else {
      if (_this__u8e3s4 instanceof OutgoingContent$ContentWrapper) {
        tmp = isEmpty(_this__u8e3s4.x37());
      } else {
        tmp = false;
      }
    }
    return tmp;
  }
  function TextContent(text, contentType, status) {
    status = status === VOID ? null : status;
    OutgoingContent$ByteArrayContent.call(this);
    this.z37_1 = text;
    this.a38_1 = contentType;
    this.b38_1 = status;
    var tmp0_elvis_lhs = charset(this.a38_1);
    this.c38_1 = toByteArray(this.z37_1, tmp0_elvis_lhs == null ? Charsets$getInstance().s2j_1 : tmp0_elvis_lhs);
  }
  protoOf(TextContent).r35 = function () {
    return this.a38_1;
  };
  protoOf(TextContent).s35 = function () {
    return fromInt(this.c38_1.length);
  };
  protoOf(TextContent).t35 = function () {
    return this.c38_1;
  };
  protoOf(TextContent).toString = function () {
    return 'TextContent[' + this.a38_1.toString() + '] "' + take(this.z37_1, 30) + '"';
  };
  var VersionCheckResult$static_init_state;
  var properties_initialized_Versions_kt_h2ryo3;
  function get_origin(_this__u8e3s4) {
    return PlatformUtils$getInstance().t2m_1 ? locationOrigin() : 'http://localhost';
  }
  function locationOrigin() {
    return function () {
      var tmpLocation = null;
      if (typeof window !== 'undefined') {
        tmpLocation = window.location;
      } else if (typeof self !== 'undefined') {
        tmpLocation = self.location;
      }
      var origin = '';
      if (tmpLocation) {
        origin = tmpLocation.origin;
      }
      return origin && origin != 'null' ? origin : 'http://localhost';
    }();
  }
  //region block: post-declaration
  protoOf(EmptyHeaders).yd = get;
  protoOf(EmptyHeaders).n2n = forEach;
  protoOf(EmptyParameters).yd = get;
  protoOf(EmptyParameters).n2n = forEach;
  //endregion
  //region block: init
  AsciiBitSet$Companion$instance = new AsciiBitSet$Companion();
  CacheControl$Visibility$static_init_state = 1;
  properties_initialized_Codecs_kt_hkj9s1 = 1;
  ContentDisposition$static_init_state = 1;
  ContentType$static_init_state = 1;
  properties_initialized_ContentTypes_kt_1k2nnm = 1;
  properties_initialized_Cookie_kt_v547l2 = 1;
  properties_initialized_DateUtils_kt_j3k3il = 1;
  properties_initialized_FileContentType_kt_tilreh = 1;
  HeaderValueWithParameters$Companion$instance = new HeaderValueWithParameters$Companion();
  properties_initialized_HeaderValueWithParameters_kt_yu5xg = 1;
  Headers$static_init_state = 1;
  HeadersImpl$static_init_state = 1;
  EmptyHeaders$static_init_state = 1;
  HeadersSingleImpl$static_init_state = 1;
  properties_initialized_HttpHeaders_kt_3d6wem = 1;
  HttpMethod$static_init_state = 1;
  properties_initialized_HttpMethod_kt_ogor3f = 1;
  HttpProtocolVersion$static_init_state = 1;
  HttpStatusCode$static_init_state = 1;
  properties_initialized_IpParser_kt_4lpsd4 = 1;
  properties_initialized_Mimes_kt_17yhjj = 1;
  Parameters$static_init_state = 1;
  EmptyParameters$static_init_state = 1;
  ParametersImpl$static_init_state = 1;
  URLBuilder$static_init_state = 1;
  properties_initialized_URLParser_kt_hd1g6a = 1;
  URLProtocol$static_init_state = 1;
  Url$Companion$instance = new Url$Companion();
  properties_initialized_HttpAuthHeader_kt_y7nech = 1;
  properties_initialized_CachingOptions_kt_gyxkn5 = 1;
  NullBody$instance = new NullBody();
  VersionCheckResult$static_init_state = 1;
  properties_initialized_Versions_kt_h2ryo3 = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = NullBody$instance;
  _.$_$.b = ContentType$Application$getInstance;
  _.$_$.c = ContentType$Companion$getInstance;
  _.$_$.d = ContentType$Image$getInstance;
  _.$_$.e = ContentType$MultiPart$getInstance;
  _.$_$.f = ContentType$Text$getInstance;
  _.$_$.g = ContentType$Video$getInstance;
  _.$_$.h = Headers$Companion$getInstance;
  _.$_$.i = HttpHeaders$getInstance;
  _.$_$.j = HttpMethod$Companion$getInstance;
  _.$_$.k = HttpProtocolVersion$Companion$getInstance;
  _.$_$.l = HttpStatusCode$Companion$getInstance;
  _.$_$.m = Parameters$Companion$getInstance;
  _.$_$.n = URLProtocol$Companion$getInstance;
  _.$_$.o = ContentType$ContentType_init_$Create$;
  _.$_$.p = ByteArrayContent;
  _.$_$.q = MultiPartData;
  _.$_$.r = NullBody;
  _.$_$.s = OutgoingContent$ByteArrayContent;
  _.$_$.t = OutgoingContent$ContentWrapper;
  _.$_$.u = OutgoingContent$NoContent;
  _.$_$.v = OutgoingContent$ProtocolUpgrade;
  _.$_$.w = OutgoingContent$ReadChannelContent;
  _.$_$.x = OutgoingContent$WriteChannelContent;
  _.$_$.y = OutgoingContent;
  _.$_$.z = PartData$BinaryChannelItem;
  _.$_$.a1 = PartData$BinaryItem;
  _.$_$.b1 = PartData$FileItem;
  _.$_$.c1 = PartData$FormItem;
  _.$_$.d1 = TextContent;
  _.$_$.e1 = isEmpty;
  _.$_$.f1 = HeadersBuilder;
  _.$_$.g1 = HttpStatusCode;
  _.$_$.h1 = ParametersBuilder;
  _.$_$.i1 = URLBuilder_0;
  _.$_$.j1 = URLBuilder;
  _.$_$.k1 = UnsafeHeaderException;
  _.$_$.l1 = Url;
  _.$_$.m1 = append;
  _.$_$.n1 = get_authority;
  _.$_$.o1 = charset_0;
  _.$_$.p1 = charset;
  _.$_$.q1 = contentLength;
  _.$_$.r1 = contentType_0;
  _.$_$.s1 = contentType;
  _.$_$.t1 = encodeURLParameter;
  _.$_$.u1 = formUrlEncode;
  _.$_$.v1 = headersOf;
  _.$_$.w1 = get_hostWithPort;
  _.$_$.x1 = isQuoted;
  _.$_$.y1 = isSecure;
  _.$_$.z1 = isWebsocket;
  _.$_$.a2 = quote;
  _.$_$.b2 = set;
  _.$_$.c2 = get_supportsRequestBody;
  _.$_$.d2 = takeFrom_0;
  _.$_$.e2 = takeFrom;
  _.$_$.f2 = withCharset;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-http.js.map
