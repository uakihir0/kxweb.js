(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.y2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.bc;
  var staticInitializationFailure = kotlin_kotlin.$_$.n9;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var protoOf = kotlin_kotlin.$_$.ac;
  var initMetadataForObject = kotlin_kotlin.$_$.hb;
  var VOID = kotlin_kotlin.$_$.d;
  var initMetadataForClass = kotlin_kotlin.$_$.bb;
  var toString = kotlin_kotlin.$_$.ec;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.k4;
  var charSequenceLength = kotlin_kotlin.$_$.pa;
  var charSequenceGet = kotlin_kotlin.$_$.oa;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var equals = kotlin_kotlin.$_$.ua;
  var toString_0 = kotlin_kotlin.$_$.hh;
  var Enum = kotlin_kotlin.$_$.wf;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var initMetadataForInterface = kotlin_kotlin.$_$.fb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cb;
  var hashCode = kotlin_kotlin.$_$.ab;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.y3;
  var ensureNotNull = kotlin_kotlin.$_$.xg;
  var THROW_CCE = kotlin_kotlin.$_$.fg;
  var KtMap = kotlin_kotlin.$_$.m5;
  var KtList = kotlin_kotlin.$_$.j5;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var getBooleanHashCode = kotlin_kotlin.$_$.xa;
  var getStringHashCode = kotlin_kotlin.$_$.za;
  var toDouble = kotlin_kotlin.$_$.we;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.k2;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d2;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.m3;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.d3;
  var PolymorphicKind$SEALED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b2;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var SerialKind$ENUM$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var isInterface = kotlin_kotlin.$_$.qb;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var KProperty1 = kotlin_kotlin.$_$.ad;
  var getPropertyCallableRef = kotlin_kotlin.$_$.ya;
  var constructCallableReference = kotlin_kotlin.$_$.sa;
  var lazy = kotlin_kotlin.$_$.dh;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var captureStack = kotlin_kotlin.$_$.ka;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var SerializationException$SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var defineProp = kotlin_kotlin.$_$.ta;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var charSequenceSubSequence = kotlin_kotlin.$_$.qa;
  var coerceAtLeast = kotlin_kotlin.$_$.jc;
  var coerceAtMost = kotlin_kotlin.$_$.kc;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.z3;
  var isBlank = kotlin_kotlin.$_$.ud;
  var Collection = kotlin_kotlin.$_$.e5;
  var SerializationException$SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var StructureKind$CLASS$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var singleOrNull = kotlin_kotlin.$_$.y7;
  var emptyMap = kotlin_kotlin.$_$.r6;
  var getValue = kotlin_kotlin.$_$.y6;
  var copyOf = kotlin_kotlin.$_$.l6;
  var arrayCopy = kotlin_kotlin.$_$.u5;
  var StructureKind$LIST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var SerialKind$CONTEXTUAL$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var StructureKind$MAP$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var SerialKind$ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.uf;
  var invoke = kotlin_kotlin.$_$.yg;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var DeepRecursiveScope = kotlin_kotlin.$_$.vf;
  var Unit = kotlin_kotlin.$_$.qg;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var initMetadataForLambda = kotlin_kotlin.$_$.gb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.db;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h1;
  var AbstractDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l1;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a2;
  var getKClass = kotlin_kotlin.$_$.vc;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var substringBefore = kotlin_kotlin.$_$.qe;
  var removeSuffix = kotlin_kotlin.$_$.de;
  var substringAfter = kotlin_kotlin.$_$.oe;
  var contains = kotlin_kotlin.$_$.id;
  var plus = kotlin_kotlin.$_$.fh;
  var missingFieldExceptionWithNewMessage = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c2;
  var convertToByte = kotlin_kotlin.$_$.s9;
  var fromInt = kotlin_kotlin.$_$.w9;
  var convertToShort = kotlin_kotlin.$_$.u9;
  var convertToInt = kotlin_kotlin.$_$.t9;
  var IllegalArgumentException = kotlin_kotlin.$_$.zf;
  var isFinite = kotlin_kotlin.$_$.ah;
  var isFinite_0 = kotlin_kotlin.$_$.zg;
  var charCodeAt = kotlin_kotlin.$_$.na;
  var toUInt = kotlin_kotlin.$_$.ef;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.b1;
  var toULong = kotlin_kotlin.$_$.ff;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.i1;
  var toUByte = kotlin_kotlin.$_$.df;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var toUShort = kotlin_kotlin.$_$.gf;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.p1;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.v2;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.w2;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.u2;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.x2;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var setOf = kotlin_kotlin.$_$.x7;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var numberToChar = kotlin_kotlin.$_$.xb;
  var equals_0 = kotlin_kotlin.$_$.pd;
  var toString_1 = kotlin_kotlin.$_$.o;
  var toByte = kotlin_kotlin.$_$.cc;
  var NamedValueDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var startsWith = kotlin_kotlin.$_$.ke;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var numberRangeToNumber = kotlin_kotlin.$_$.wb;
  var ClosedRange = kotlin_kotlin.$_$.ic;
  var contains_0 = kotlin_kotlin.$_$.nc;
  var single = kotlin_kotlin.$_$.he;
  var Char = kotlin_kotlin.$_$.rf;
  var toInt = kotlin_kotlin.$_$.ze;
  var toList = kotlin_kotlin.$_$.e8;
  var toNumber = kotlin_kotlin.$_$.ga;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.eh;
  var last = kotlin_kotlin.$_$.h7;
  var removeLast = kotlin_kotlin.$_$.u7;
  var lastIndexOf = kotlin_kotlin.$_$.ae;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.j;
  var multiply = kotlin_kotlin.$_$.z9;
  var add = kotlin_kotlin.$_$.r9;
  var subtract = kotlin_kotlin.$_$.fa;
  var numberToLong = kotlin_kotlin.$_$.ba;
  var negate = kotlin_kotlin.$_$.aa;
  var charArray = kotlin_kotlin.$_$.ma;
  var indexOf = kotlin_kotlin.$_$.sd;
  var indexOf_0 = kotlin_kotlin.$_$.td;
  var substring = kotlin_kotlin.$_$.se;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.f3;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Json$Default, 'Default', VOID, Json);
  initMetadataForClass(JsonBuilder, 'JsonBuilder');
  initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(JsonObject$Companion);
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer$getInstance});
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [KtMap], VOID, VOID, {0: JsonObjectSerializer$getInstance});
  initMetadataForCompanion(JsonElement$Companion);
  initMetadataForCompanion(JsonArray$Companion);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [KtList], VOID, VOID, {0: JsonArraySerializer$getInstance});
  initMetadataForCompanion(JsonPrimitive$Companion);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer$getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [SerializerFactory], VOID, VOID, {0: JsonNullSerializer$getInstance});
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForClass(JsonObjectBuilder, 'JsonObjectBuilder');
  initMetadataForClass(JsonArrayBuilder, 'JsonArrayBuilder');
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectSerializer$JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArraySerializer$JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForObject(JsonPath$Tombstone, 'Tombstone');
  initMetadataForObject(JsonPath$RedactedKey, 'RedactedKey');
  initMetadataForClass(JsonPath, 'JsonPath');
  initMetadataForClass(JsonSerializersModuleValidator, 'JsonSerializersModuleValidator', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForLambda(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(JsonTreeReader$$readObjectCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
  initMetadataForClass(LexerMode, 'LexerMode', VOID, Enum);
  initMetadataForClass(DescriptorSchemaCache$Key, 'Key', DescriptorSchemaCache$Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(StreamingJsonDecoder$DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [JsonDecoder]);
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [JsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
  //endregion
  var Json$Default$instance;
  function Json$Default$getInstance() {
    Json$static_init();
    return Json$Default$instance;
  }
  var Json$static_init_state;
  function Json$static_init() {
    var state = Json$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Json);
    }
    Json$static_init_state = 0;
    try {
      if (Json$Default$instance == null)
        new Json$Default();
    } catch ($p) {
      var reason = $p;
      Json$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Json$Default() {
    Json$Default$instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  function Json(configuration, serializersModule) {
    Json$Default$getInstance();
    Json$static_init();
    this.v16_1 = configuration;
    this.w16_1 = serializersModule;
    this.x16_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).xt = function () {
    return this.w16_1;
  };
  protoOf(Json).y16 = function (deserializer, string) {
    var lexer = StringJsonLexer_0(this, string);
    var input = new StreamingJsonDecoder(this, LexerMode$OBJ$getInstance(), lexer, deserializer.jq(), null);
    var result = input.ht(deserializer);
    lexer.m17();
    return result;
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Json$Default$getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.h18();
    return new JsonImpl(conf, builder.e18_1);
  }
  function JsonBuilder(json) {
    this.n17_1 = json.v16_1.i18_1;
    this.o17_1 = json.v16_1.n18_1;
    this.p17_1 = json.v16_1.j18_1;
    this.q17_1 = json.v16_1.k18_1;
    this.r17_1 = json.v16_1.m18_1;
    this.s17_1 = json.v16_1.o18_1;
    this.t17_1 = json.v16_1.p18_1;
    this.u17_1 = json.v16_1.r18_1;
    this.v17_1 = json.v16_1.y18_1;
    this.w17_1 = json.v16_1.t18_1;
    this.x17_1 = json.v16_1.u18_1;
    this.y17_1 = json.v16_1.v18_1;
    this.z17_1 = json.v16_1.w18_1;
    this.a18_1 = json.v16_1.x18_1;
    this.b18_1 = json.v16_1.s18_1;
    this.c18_1 = json.v16_1.l18_1;
    this.d18_1 = json.v16_1.q18_1;
    this.e18_1 = json.xt();
    this.f18_1 = json.v16_1.z18_1;
    this.g18_1 = json.v16_1.a19_1;
  }
  protoOf(JsonBuilder).h18 = function () {
    if (this.d18_1) {
      // Inline function 'kotlin.require' call
      if (!(this.u17_1 === 'type')) {
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      if (!this.v17_1.equals(ClassDiscriminatorMode$POLYMORPHIC$getInstance())) {
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.r17_1) {
      // Inline function 'kotlin.require' call
      if (!(this.s17_1 === '    ')) {
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.s17_1 === '    ')) {
      var tmp0 = this.s17_1;
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(tmp0)) {
          var element = charSequenceGet(tmp0, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          if (!(element === Char$__init__impl__fq95zl(32) || element === Char$__init__impl__fq95zl(9) || element === Char$__init__impl__fq95zl(13) || element === Char$__init__impl__fq95zl(10))) {
            tmp$ret$6 = false;
            break $l$block;
          }
        }
        tmp$ret$6 = true;
      }
      var allWhitespaces = tmp$ret$6;
      // Inline function 'kotlin.require' call
      if (!allWhitespaces) {
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.s17_1;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.n17_1, this.p17_1, this.q17_1, this.c18_1, this.r17_1, this.o17_1, this.s17_1, this.t17_1, this.d18_1, this.u17_1, this.b18_1, this.w17_1, this.x17_1, this.y17_1, this.z17_1, this.a18_1, this.v17_1, this.f18_1, this.g18_1);
  };
  var JsonImpl$static_init_state;
  function JsonImpl$static_init() {
    var state = JsonImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonImpl);
    }
    JsonImpl$static_init_state = 0;
    try {
      Json$static_init();
    } catch ($p) {
      var reason = $p;
      JsonImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonImpl$validateConfiguration($this) {
    if (equals($this.xt(), EmptySerializersModule()))
      return Unit$instance;
    var collector = new JsonSerializersModuleValidator($this.v16_1);
    $this.xt().d16(collector);
  }
  function JsonImpl(configuration, module_0) {
    JsonImpl$static_init();
    Json.call(this, configuration, module_0);
    JsonImpl$validateConfiguration(this);
  }
  function JsonClassDiscriminator() {
  }
  function JsonIgnoreUnknownKeys() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode, exceptionsWithDebugInfo, maxNestingDepth) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    allowComments = allowComments === VOID ? false : allowComments;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode$POLYMORPHIC$getInstance() : classDiscriminatorMode;
    exceptionsWithDebugInfo = exceptionsWithDebugInfo === VOID ? true : exceptionsWithDebugInfo;
    maxNestingDepth = maxNestingDepth === VOID ? 400 : maxNestingDepth;
    this.i18_1 = encodeDefaults;
    this.j18_1 = ignoreUnknownKeys;
    this.k18_1 = isLenient;
    this.l18_1 = allowStructuredMapKeys;
    this.m18_1 = prettyPrint;
    this.n18_1 = explicitNulls;
    this.o18_1 = prettyPrintIndent;
    this.p18_1 = coerceInputValues;
    this.q18_1 = useArrayPolymorphism;
    this.r18_1 = classDiscriminator;
    this.s18_1 = allowSpecialFloatingPointValues;
    this.t18_1 = useAlternativeNames;
    this.u18_1 = namingStrategy;
    this.v18_1 = decodeEnumsCaseInsensitive;
    this.w18_1 = allowTrailingComma;
    this.x18_1 = allowComments;
    this.y18_1 = classDiscriminatorMode;
    this.z18_1 = exceptionsWithDebugInfo;
    this.a19_1 = maxNestingDepth;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.i18_1 + ', ignoreUnknownKeys=' + this.j18_1 + ', isLenient=' + this.k18_1 + ', ' + ('allowStructuredMapKeys=' + this.l18_1 + ', prettyPrint=' + this.m18_1 + ', explicitNulls=' + this.n18_1 + ', ') + ("prettyPrintIndent='" + this.o18_1 + "', coerceInputValues=" + this.p18_1 + ', useArrayPolymorphism=' + this.q18_1 + ', ') + ("classDiscriminator='" + this.r18_1 + "', allowSpecialFloatingPointValues=" + this.s18_1 + ', ') + ('useAlternativeNames=' + this.t18_1 + ', namingStrategy=' + toString_0(this.u18_1) + ', decodeEnumsCaseInsensitive=' + this.v18_1 + ', ') + ('allowTrailingComma=' + this.w18_1 + ', allowComments=' + this.x18_1 + ', classDiscriminatorMode=' + this.y18_1.toString() + ', ') + ('exceptionsWithDebugInfo=' + this.z18_1 + ', maxNestingDepth=' + this.a19_1 + ')');
  };
  var ClassDiscriminatorMode$static_init_state;
  function ClassDiscriminatorMode$static_init() {
    var state = ClassDiscriminatorMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ClassDiscriminatorMode);
    }
    ClassDiscriminatorMode$static_init_state = 0;
    try {
      ClassDiscriminatorMode$NONE$instance = new ClassDiscriminatorMode('NONE', 0);
      ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
      ClassDiscriminatorMode$POLYMORPHIC$instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
    } catch ($p) {
      var reason = $p;
      ClassDiscriminatorMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ClassDiscriminatorMode$NONE$instance;
  var ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  var ClassDiscriminatorMode$POLYMORPHIC$instance;
  function ClassDiscriminatorMode$NONE$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$NONE$instance;
  }
  function ClassDiscriminatorMode$POLYMORPHIC$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$POLYMORPHIC$instance;
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function JsonDecoder() {
  }
  var jsonUnquotedLiteralDescriptor;
  var JsonObject$Companion$instance;
  function JsonObject$Companion() {
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.d19_1 = content;
  }
  protoOf(JsonObject).equals = function (other) {
    return equals(this.d19_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.d19_1);
  };
  protoOf(JsonObject).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.d19_1.e1(), 6);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.e19(this_0);
    return this_0.toString();
  };
  protoOf(JsonObject).e19 = function (builder) {
    builder.s(Char$__init__impl__fq95zl(123));
    var first = true;
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.d19_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = _destruct__k2r9zo.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = _destruct__k2r9zo.n1();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      printQuoted(builder, key);
      builder.s(Char$__init__impl__fq95zl(58));
      value.e19(builder);
    }
    builder.s(Char$__init__impl__fq95zl(125));
  };
  protoOf(JsonObject).r = function () {
    return this.d19_1.r();
  };
  protoOf(JsonObject).f19 = function (key) {
    return this.d19_1.r2(key);
  };
  protoOf(JsonObject).r2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return false;
    var tmp = ensureNotNull(key);
    return this.f19(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).g19 = function (value) {
    return this.d19_1.s2(value);
  };
  protoOf(JsonObject).s2 = function (value) {
    if (!(value instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(value);
    return this.g19(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).yd = function (key) {
    return this.d19_1.t2(key);
  };
  protoOf(JsonObject).t2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return null;
    var tmp = ensureNotNull(key);
    return this.yd(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).asJsReadonlyMapView = function () {
    return this.d19_1.asJsReadonlyMapView();
  };
  protoOf(JsonObject).e1 = function () {
    return this.d19_1.e1();
  };
  protoOf(JsonObject).u2 = function () {
    return this.d19_1.u2();
  };
  protoOf(JsonObject).v2 = function () {
    return this.d19_1.v2();
  };
  protoOf(JsonObject).l1 = function () {
    return this.d19_1.l1();
  };
  var JsonElement$Companion$instance;
  function JsonElement$Companion() {
  }
  function JsonElement() {
  }
  var JsonArray$Companion$instance;
  function JsonArray$Companion() {
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.h19_1 = content;
  }
  protoOf(JsonArray).equals = function (other) {
    return equals(this.h19_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.h19_1);
  };
  protoOf(JsonArray).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.h19_1.e1() + 1 | 0, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.e19(this_0);
    return this_0.toString();
  };
  protoOf(JsonArray).e19 = function (builder) {
    builder.s(Char$__init__impl__fq95zl(91));
    var first = true;
    var _iterator__ex2g4s = this.h19_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      element.e19(builder);
    }
    builder.s(Char$__init__impl__fq95zl(93));
  };
  protoOf(JsonArray).r = function () {
    return this.h19_1.r();
  };
  protoOf(JsonArray).i19 = function (element) {
    return this.h19_1.j2(element);
  };
  protoOf(JsonArray).j2 = function (element) {
    if (!(element instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(element);
    return this.i19(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).t = function () {
    return this.h19_1.t();
  };
  protoOf(JsonArray).j19 = function (elements) {
    return this.h19_1.k2(elements);
  };
  protoOf(JsonArray).k2 = function (elements) {
    return this.j19(elements);
  };
  protoOf(JsonArray).d1 = function (index) {
    return this.h19_1.d1(index);
  };
  protoOf(JsonArray).k19 = function (element) {
    return this.h19_1.m2(element);
  };
  protoOf(JsonArray).m2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.k19(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).l19 = function (element) {
    return this.h19_1.n2(element);
  };
  protoOf(JsonArray).n2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.l19(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).o2 = function () {
    return this.h19_1.o2();
  };
  protoOf(JsonArray).f1 = function (index) {
    return this.h19_1.f1(index);
  };
  protoOf(JsonArray).p2 = function (fromIndex, toIndex) {
    return this.h19_1.p2(fromIndex, toIndex);
  };
  protoOf(JsonArray).asJsReadonlyArrayView = function () {
    return this.h19_1.asJsReadonlyArrayView();
  };
  protoOf(JsonArray).e1 = function () {
    return this.h19_1.e1();
  };
  var JsonPrimitive$Companion$instance;
  function JsonPrimitive$Companion() {
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.m19();
  };
  protoOf(JsonPrimitive).e19 = function (builder) {
    builder.q(this.m19());
  };
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, false);
  }
  function JsonPrimitive_1(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, true);
  }
  function JsonPrimitive_2(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, false);
  }
  var JsonNull$instance;
  function JsonNull$getInstance() {
    if (JsonNull$instance == null)
      new JsonNull();
    return JsonNull$instance;
  }
  function JsonNull() {
    JsonNull$instance = this;
    JsonPrimitive.call(this);
    this.n19_1 = 'null';
  }
  protoOf(JsonNull).m19 = function () {
    return this.n19_1;
  };
  protoOf(JsonNull).o19 = function () {
    return JsonNullSerializer$getInstance();
  };
  protoOf(JsonNull).wz = function (typeParamsSerializers) {
    return this.o19();
  };
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.p19_1 = isString;
    this.q19_1 = coerceToInlineType;
    this.r19_1 = toString(body);
    if (!(this.q19_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!this.q19_1.qr()) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).m19 = function () {
    return this.r19_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.p19_1) {
      // Inline function 'kotlin.text.buildString' call
      var capacity = this.r19_1.length + 2 | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
      printQuoted(this_0, this.r19_1);
      tmp = this_0.toString();
    } else {
      tmp = this.r19_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).e19 = function (builder) {
    if (this.p19_1) {
      printQuoted(builder, this.r19_1);
    } else {
      builder.q(this.r19_1);
    }
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.p19_1 === other.p19_1))
      return false;
    if (!(this.r19_1 === other.r19_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.p19_1);
    result = imul(31, result) + getStringHashCode(this.r19_1) | 0;
    return result;
  };
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.m19();
    }
    return tmp;
  }
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull(_this__u8e3s4.m19());
  }
  function parseLongImpl(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return StringJsonLexer_0(Json$Default$getInstance(), _this__u8e3s4.m19()).s19();
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.m19();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.m19());
  }
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    var state = properties_initialized_JsonElement_kt_abxy8s;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonElement_kt_abxy8s = 0;
    try {
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject$instance));
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonElement_kt_abxy8s = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonObjectBuilder() {
    // Inline function 'kotlin.collections.linkedMapOf' call
    this.t19_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  protoOf(JsonObjectBuilder).u19 = function (key, element) {
    return this.t19_1.a3(key, element);
  };
  protoOf(JsonObjectBuilder).h18 = function () {
    return new JsonObject(this.t19_1);
  };
  function put(_this__u8e3s4, key, value) {
    return _this__u8e3s4.u19(key, JsonPrimitive_0(value));
  }
  function put_0(_this__u8e3s4, key, value) {
    return _this__u8e3s4.u19(key, JsonPrimitive_1(value));
  }
  function put_1(_this__u8e3s4, key, value) {
    return _this__u8e3s4.u19(key, JsonPrimitive_2(value));
  }
  function JsonArrayBuilder() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.v19_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(JsonArrayBuilder).w19 = function (element) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.v19_1.c1(element);
    return true;
  };
  protoOf(JsonArrayBuilder).h18 = function () {
    return new JsonArray(this.v19_1);
  };
  var JsonElementSerializer$instance;
  function JsonElementSerializer$getInstance() {
    if (JsonElementSerializer$instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.vq('JsonPrimitive', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.vq('JsonNull', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.vq('JsonLiteral', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.vq('JsonObject', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.vq('JsonArray', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer$getInstance().x19_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer$getInstance().y19_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer$getInstance().z19_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer$getInstance().a1a_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer$getInstance().b1a_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer$instance = this;
    var tmp = PolymorphicKind$SEALED$getInstance();
    this.c1a_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp, [], JsonElementSerializer$JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).jq = function () {
    return this.c1a_1;
  };
  protoOf(JsonElementSerializer).kq = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.c19();
  };
  var JsonObjectSerializer$JsonObjectDescriptor$instance;
  function JsonObjectSerializer$JsonObjectDescriptor$getInstance() {
    if (JsonObjectSerializer$JsonObjectDescriptor$instance == null)
      new JsonObjectSerializer$JsonObjectDescriptor();
    return JsonObjectSerializer$JsonObjectDescriptor$instance;
  }
  var JsonObjectSerializer$instance;
  function JsonObjectSerializer$getInstance() {
    if (JsonObjectSerializer$instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer$instance;
  }
  function JsonObjectSerializer$JsonObjectDescriptor() {
    JsonObjectSerializer$JsonObjectDescriptor$instance = this;
    this.d1a_1 = MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).jq();
    this.e1a_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).or = function () {
    return this.e1a_1;
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).tr = function (index) {
    return this.d1a_1.tr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).ur = function (name) {
    return this.d1a_1.ur(name);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).vr = function (index) {
    return this.d1a_1.vr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).wr = function (index) {
    return this.d1a_1.wr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).xr = function (index) {
    return this.d1a_1.xr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).pr = function () {
    return this.d1a_1.pr();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).hr = function () {
    return this.d1a_1.hr();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).qr = function () {
    return this.d1a_1.qr();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).rr = function () {
    return this.d1a_1.rr();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).sr = function () {
    return this.d1a_1.sr();
  };
  function JsonObjectSerializer() {
    JsonObjectSerializer$instance = this;
    this.a1a_1 = JsonObjectSerializer$JsonObjectDescriptor$getInstance();
  }
  protoOf(JsonObjectSerializer).jq = function () {
    return this.a1a_1;
  };
  protoOf(JsonObjectSerializer).kq = function (decoder) {
    verify(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).kq(decoder));
  };
  var JsonArraySerializer$JsonArrayDescriptor$instance;
  function JsonArraySerializer$JsonArrayDescriptor$getInstance() {
    if (JsonArraySerializer$JsonArrayDescriptor$instance == null)
      new JsonArraySerializer$JsonArrayDescriptor();
    return JsonArraySerializer$JsonArrayDescriptor$instance;
  }
  var JsonArraySerializer$instance;
  function JsonArraySerializer$getInstance() {
    if (JsonArraySerializer$instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer$instance;
  }
  function JsonArraySerializer$JsonArrayDescriptor() {
    JsonArraySerializer$JsonArrayDescriptor$instance = this;
    this.f1a_1 = ListSerializer(JsonElementSerializer$getInstance()).jq();
    this.g1a_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArraySerializer$JsonArrayDescriptor).or = function () {
    return this.g1a_1;
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).tr = function (index) {
    return this.f1a_1.tr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).ur = function (name) {
    return this.f1a_1.ur(name);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).vr = function (index) {
    return this.f1a_1.vr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).wr = function (index) {
    return this.f1a_1.wr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).xr = function (index) {
    return this.f1a_1.xr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).pr = function () {
    return this.f1a_1.pr();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).hr = function () {
    return this.f1a_1.hr();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).qr = function () {
    return this.f1a_1.qr();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).rr = function () {
    return this.f1a_1.rr();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).sr = function () {
    return this.f1a_1.sr();
  };
  function JsonArraySerializer() {
    JsonArraySerializer$instance = this;
    this.b1a_1 = JsonArraySerializer$JsonArrayDescriptor$getInstance();
  }
  protoOf(JsonArraySerializer).jq = function () {
    return this.b1a_1;
  };
  protoOf(JsonArraySerializer).kq = function (decoder) {
    verify(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer$getInstance()).kq(decoder));
  };
  function defer(deferred) {
    return new defer$1(deferred);
  }
  var JsonPrimitiveSerializer$instance;
  function JsonPrimitiveSerializer$getInstance() {
    if (JsonPrimitiveSerializer$instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer$instance;
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer$instance = this;
    this.x19_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', PrimitiveKind$STRING$getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).jq = function () {
    return this.x19_1;
  };
  protoOf(JsonPrimitiveSerializer).kq = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.c19();
    if (!(result instanceof JsonPrimitive)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.b19().v16_1.z18_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  var JsonNullSerializer$instance;
  function JsonNullSerializer$getInstance() {
    if (JsonNullSerializer$instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer$instance;
  }
  function JsonNullSerializer() {
    JsonNullSerializer$instance = this;
    this.y19_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', SerialKind$ENUM$getInstance(), []);
  }
  protoOf(JsonNullSerializer).jq = function () {
    return this.y19_1;
  };
  protoOf(JsonNullSerializer).kq = function (decoder) {
    verify(decoder);
    if (decoder.ts()) {
      throw decodingExceptionOf("Expected 'null' literal");
    }
    decoder.us();
    return JsonNull$getInstance();
  };
  var JsonLiteralSerializer$instance;
  function JsonLiteralSerializer$getInstance() {
    if (JsonLiteralSerializer$instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer$instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer$instance = this;
    this.z19_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', PrimitiveKind$STRING$getInstance());
  }
  protoOf(JsonLiteralSerializer).jq = function () {
    return this.z19_1;
  };
  protoOf(JsonLiteralSerializer).kq = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.c19();
    if (!(result instanceof JsonLiteral)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.b19().v16_1.z18_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function verify(decoder) {
    asJsonDecoder(decoder);
  }
  function _no_name_provided_$_get_original__fd135h($this) {
    var tmp0 = $this.h1a_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('original', 1, tmp, _no_name_provided_$defer$o$_get_original_$ref_93zap7(), null);
    return tmp0.n1();
  }
  function _no_name_provided_$defer$o$_get_original_$ref_93zap7() {
    return constructCallableReference(function (p0) {
      return _no_name_provided_$_get_original__fd135h(p0);
    }, 1, 0, 9);
  }
  function defer$1($deferred) {
    this.h1a_1 = lazy($deferred);
  }
  protoOf(defer$1).or = function () {
    return _no_name_provided_$_get_original__fd135h(this).or();
  };
  protoOf(defer$1).pr = function () {
    return _no_name_provided_$_get_original__fd135h(this).pr();
  };
  protoOf(defer$1).rr = function () {
    return _no_name_provided_$_get_original__fd135h(this).rr();
  };
  protoOf(defer$1).tr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).tr(index);
  };
  protoOf(defer$1).ur = function (name) {
    return _no_name_provided_$_get_original__fd135h(this).ur(name);
  };
  protoOf(defer$1).vr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).vr(index);
  };
  protoOf(defer$1).wr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).wr(index);
  };
  protoOf(defer$1).xr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).xr(index);
  };
  function JsonDecodingException(fullMessage, shortMessage, offset, path, input, hint) {
    JsonException.call(this, fullMessage);
    captureStack(this, JsonDecodingException);
    this.j1a_1 = shortMessage;
    this.k1a_1 = offset;
    this.l1a_1 = path;
    this.m1a_1 = input;
    this.n1a_1 = hint;
  }
  function JsonException(message) {
    SerializationException$SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
    this.o1a_1 = message;
    delete this.message;
  }
  protoOf(JsonException).e = function () {
    return this.o1a_1;
  };
  function JsonEncodingException(shortMessage, classSerialName, hint) {
    classSerialName = classSerialName === VOID ? null : classSerialName;
    hint = hint === VOID ? null : hint;
    JsonException.call(this, formatEncodingException(shortMessage, hint));
    captureStack(this, JsonEncodingException);
    this.q1a_1 = shortMessage;
    this.r1a_1 = classSerialName;
    this.s1a_1 = hint;
  }
  function JsonElementMarker$readIfAbsent($this, descriptor, index) {
    $this.u1a_1 = (!descriptor.xr(index) && descriptor.wr(index).hr());
    return $this.u1a_1;
  }
  function JsonElementMarker$JsonElementMarker$readIfAbsent$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      return JsonElementMarker$readIfAbsent(tmp0, p0_0, p1);
    }, 2, 0, 10, 'readIfAbsent', [p0]);
  }
  function JsonElementMarker(descriptor) {
    this.t1a_1 = new ElementMarker(descriptor, JsonElementMarker$JsonElementMarker$readIfAbsent$ref(this));
    this.u1a_1 = false;
  }
  protoOf(JsonElementMarker).v1a = function (index) {
    this.t1a_1.rx(index);
  };
  protoOf(JsonElementMarker).w1a = function () {
    return this.t1a_1.sx();
  };
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    var tmp2 = coerceAtLeast(start_0, 0);
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
  }
  function access$formatDecodingException$tJsonExceptionsKt(offset, shortMessage, path, hint, input) {
    return formatDecodingException(offset, shortMessage, path, hint, input);
  }
  function decodingExceptionOf(shortMessage, hint) {
    hint = hint === VOID ? null : hint;
    return new JsonDecodingException(formatDecodingException(-1, shortMessage, null, hint, null), shortMessage, -1, null, null, hint);
  }
  function formatDecodingException(offset, shortMessage, path, hint, input) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    if (offset >= 0) {
      this_0.q('Unexpected JSON token at offset ' + offset + ': ');
    }
    this_0.q(shortMessage);
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(path == null || isBlank(path))) {
      this_0.q(' at path: ');
      this_0.q(path);
    }
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(hint == null || isBlank(hint))) {
      this_0.q('\n' + hint);
    }
    if (!(input == null)) {
      this_0.q('\nJSON input: ');
      this_0.q(input);
    }
    return this_0.toString();
  }
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.x1a('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.i17_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.y1a(nonFiniteFpMessage(result, null), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.or() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.pr().toString() + "'"), keyDescriptor.or(), "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function access$nonFiniteFpMessage$tJsonExceptionsKt(value, key) {
    return nonFiniteFpMessage(value, key);
  }
  function decodingExceptionOf_0(_this__u8e3s4, shortMessage, offset, path, hint, input) {
    // Inline function 'kotlinx.serialization.json.internal.ifDebugInput' call
    var tmp;
    if (_this__u8e3s4.h17_1.z18_1) {
      tmp = toString(minify(input, offset));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    return new JsonDecodingException(formatDecodingException(offset, shortMessage, path, hint, inputValue), shortMessage, offset, path, inputValue, hint);
  }
  function formatEncodingException(shortMessage, hint) {
    var tmp;
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (hint == null || isBlank(hint)) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    return shortMessage + tmp;
  }
  function nonFiniteFpMessage(value, key) {
    return 'Unexpected special floating-point value ' + toString(value) + (!(key == null) ? ' with key ' + key + '. ' : '. ') + 'By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification.';
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  var JsonSerializationNamesKey;
  function ignoreUnknownKeys(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp;
    if (json.v16_1.j18_1) {
      tmp = true;
    } else {
      var tmp0 = _this__u8e3s4.sr();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.r();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonIgnoreUnknownKeys) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$0);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.ur(name);
    if (!(index === -3))
      return index;
    if (!json.v16_1.t18_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException$SerializationException_init_$Create$(_this__u8e3s4.or() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.v16_1.v18_1 && equals(descriptor.pr(), SerialKind$ENUM$getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).t2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.pr(), StructureKind$CLASS$getInstance()) ? json.v16_1.u18_1 : null;
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.a1b(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap$LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.rr();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0 = _this__u8e3s4.vr(i);
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonNames) {
            destination.c1(element);
          }
        }
        var tmp0_safe_receiver = singleOrNull(destination);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.b1b_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp1_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp1_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.tr(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.c1b(_this__u8e3s4, i, _this__u8e3s4.tr(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_1;
    if (builder.r()) {
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.pr(), SerialKind$ENUM$getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).r2(name)) {
      throw decodingExceptionOf("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.tr(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.tr(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.a3(name, index);
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    var state = properties_initialized_JsonNamesMap_kt_ljpf42;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonNamesMap_kt_ljpf42 = 0;
    try {
      JsonDeserializationNamesKey = new DescriptorSchemaCache$Key();
      JsonSerializationNamesKey = new DescriptorSchemaCache$Key();
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonNamesMap_kt_ljpf42 = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonPath$Tombstone$instance;
  var JsonPath$RedactedKey$instance;
  function JsonPath$Tombstone() {
  }
  function JsonPath$RedactedKey() {
  }
  function JsonPath$resize($this) {
    var newSize = imul($this.h1b_1, 2);
    $this.f1b_1 = copyOf($this.f1b_1, newSize);
    var tmp = 0;
    var tmp_0 = new Int32Array(newSize);
    while (tmp < newSize) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var newIndices = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.g1b_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(this_0, newIndices, 0, 0, endIndex);
    $this.g1b_1 = newIndices;
  }
  function JsonPath(configuration) {
    this.d1b_1 = configuration.a19_1;
    this.e1b_1 = configuration.z18_1;
    // Inline function 'kotlin.arrayOfNulls' call
    this.f1b_1 = Array(8);
    var tmp = 0;
    var tmp_0 = new Int32Array(8);
    while (tmp < 8) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    this.g1b_1 = tmp_0;
    this.h1b_1 = -1;
  }
  protoOf(JsonPath).i1b = function (sd) {
    this.h1b_1 = this.h1b_1 + 1 | 0;
    var depth = this.h1b_1;
    if (depth >= this.d1b_1) {
      jsonTooNested(this.d1b_1);
    }
    if (depth === this.f1b_1.length) {
      JsonPath$resize(this);
    }
    this.f1b_1[depth] = sd;
  };
  protoOf(JsonPath).j1b = function (index) {
    this.g1b_1[this.h1b_1] = index;
  };
  protoOf(JsonPath).k1b = function (key) {
    var tmp;
    if (!(this.g1b_1[this.h1b_1] === -2)) {
      this.h1b_1 = this.h1b_1 + 1 | 0;
      tmp = this.h1b_1 === this.f1b_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      JsonPath$resize(this);
    }
    this.f1b_1[this.h1b_1] = this.e1b_1 ? key : JsonPath$RedactedKey$instance;
    this.g1b_1[this.h1b_1] = -2;
  };
  protoOf(JsonPath).l1b = function () {
    if (this.g1b_1[this.h1b_1] === -2) {
      this.f1b_1[this.h1b_1] = JsonPath$Tombstone$instance;
    }
  };
  protoOf(JsonPath).m1b = function () {
    var depth = this.h1b_1;
    if (this.g1b_1[depth] === -2) {
      this.g1b_1[depth] = -1;
      this.h1b_1 = this.h1b_1 - 1 | 0;
    }
    if (!(this.h1b_1 === -1)) {
      this.h1b_1 = this.h1b_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).n1b = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q('$');
    // Inline function 'kotlin.repeat' call
    var times = this.h1b_1 + 1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = this.f1b_1[index];
        if (!(element == null) && isInterface(element, SerialDescriptor)) {
          if (equals(element.pr(), StructureKind$LIST$getInstance())) {
            if (!(this.g1b_1[index] === -1)) {
              this_0.q('[');
              this_0.pc(this.g1b_1[index]);
              this_0.q(']');
            }
          } else {
            var idx = this.g1b_1[index];
            if (idx >= 0) {
              this_0.q('.');
              this_0.q(element.tr(idx));
            }
          }
        } else {
          if (element === JsonPath$RedactedKey$instance) {
            this_0.q('[<debug info disabled>]');
          } else {
            if (!(element === JsonPath$Tombstone$instance)) {
              this_0.q('[');
              this_0.q("'");
              this_0.w(element);
              this_0.q("'");
              this_0.q(']');
            }
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.n1b();
  };
  function JsonSerializersModuleValidator$checkKind($this, descriptor, actualClass) {
    var kind = descriptor.pr();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, SerialKind$CONTEXTUAL$getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.o1b_1)
      return Unit$instance;
    if (!$this.p1b_1)
      return Unit$instance;
    var tmp_0;
    var tmp_1;
    if (equals(kind, StructureKind$LIST$getInstance()) || equals(kind, StructureKind$MAP$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = kind instanceof PrimitiveKind;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = kind instanceof SerialKind$ENUM;
    }
    if (tmp_0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function JsonSerializersModuleValidator(configuration) {
    this.o1b_1 = configuration.q18_1;
    this.p1b_1 = !configuration.y18_1.equals(ClassDiscriminatorMode$NONE$getInstance());
  }
  protoOf(JsonSerializersModuleValidator).m16 = function (kClass, provider) {
  };
  protoOf(JsonSerializersModuleValidator).p16 = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.jq();
    JsonSerializersModuleValidator$checkKind(this, descriptor, actualClass);
  };
  protoOf(JsonSerializersModuleValidator).q16 = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(JsonSerializersModuleValidator).r16 = function (baseClass, defaultDeserializerProvider) {
  };
  function JsonTreeReader$readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.q1b_1.v1b(6);
    if ($this.q1b_1.w1b() === 4) {
      $this.q1b_1.y1a('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap$LinkedHashMap_init_$Create$();
    $l$loop: while ($this.q1b_1.x1b()) {
      var key = $this.r1b_1 ? $this.q1b_1.z1b() : $this.q1b_1.y1b();
      $this.q1b_1.v1b(5);
      var element = $this.a1c();
      // Inline function 'kotlin.collections.set' call
      result.a3(key, element);
      lastToken = $this.q1b_1.b1c();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.q1b_1.y1a('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.q1b_1.v1b(7);
    } else if (lastToken === 4) {
      if (!$this.s1b_1) {
        invalidTrailingComma($this.q1b_1);
      }
      $this.q1b_1.v1b(7);
    }
    return new JsonObject(result);
  }
  function JsonTreeReader$readObject_0($this, $receiver, $completion) {
    return (new JsonTreeReader$$readObjectCOROUTINE$($this, $receiver, $completion)).c9();
  }
  function JsonTreeReader$readArray($this) {
    var lastToken = $this.q1b_1.b1c();
    if ($this.q1b_1.w1b() === 4) {
      $this.q1b_1.y1a('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    $l$loop: while ($this.q1b_1.x1b()) {
      var element = $this.a1c();
      result.c1(element);
      lastToken = $this.q1b_1.b1c();
      if (!(lastToken === 4)) {
        var tmp0 = $this.q1b_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = lastToken === 9;
        var position = tmp0.i17_1;
        if (!condition) {
          var tmp$ret$2 = 'Expected end of the array or comma';
          tmp0.y1a(tmp$ret$2, position);
        }
        break $l$loop;
      }
    }
    if (lastToken === 8) {
      $this.q1b_1.v1b(9);
    } else if (lastToken === 4) {
      if (!$this.s1b_1) {
        invalidTrailingComma($this.q1b_1, 'array');
      }
      $this.q1b_1.v1b(9);
    }
    return new JsonArray(result);
  }
  function JsonTreeReader$readValue($this, isString) {
    var tmp;
    if ($this.r1b_1 || !isString) {
      tmp = $this.q1b_1.z1b();
    } else {
      tmp = $this.q1b_1.y1b();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull$getInstance();
    return new JsonLiteral(string, isString);
  }
  function JsonTreeReader$readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit$instance);
  }
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.y1c_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).d1d = function ($this$DeepRecursiveFunction, it, $completion) {
    return this.e1d($this$DeepRecursiveFunction, it, $completion).c9();
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).q9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof DeepRecursiveScope ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.d1d(tmp_0, tmp_1 instanceof Unit ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 3;
            var tmp0_subject = this.y1c_1.q1b_1.w1b();
            if (tmp0_subject === 1) {
              this.b1d_1 = JsonTreeReader$readValue(this.y1c_1, true);
              this.u8_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 0) {
                this.b1d_1 = JsonTreeReader$readValue(this.y1c_1, false);
                this.u8_1 = 2;
                continue $sm;
              } else {
                if (tmp0_subject === 6) {
                  this.c1d_1 = this.y1c_1;
                  this.c1d_1.u1b_1 = this.c1d_1.u1b_1 + 1 | 0;
                  if (this.c1d_1.u1b_1 >= this.c1d_1.t1b_1) {
                    jsonTooNested(this.c1d_1.t1b_1);
                  }
                  this.u8_1 = 1;
                  suspendResult = JsonTreeReader$readObject_0(this.y1c_1, this.z1c_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject === 8) {
                    var this_0 = this.y1c_1;
                    this_0.u1b_1 = this_0.u1b_1 + 1 | 0;
                    if (this_0.u1b_1 >= this_0.t1b_1) {
                      jsonTooNested(this_0.t1b_1);
                    }
                    var result = JsonTreeReader$readArray(this.y1c_1);
                    this_0.u1b_1 = this_0.u1b_1 - 1 | 0;
                    this.b1d_1 = result;
                    this.u8_1 = 2;
                    continue $sm;
                  } else {
                    this.y1c_1.q1b_1.y1a("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            var result_0 = suspendResult;
            this.c1d_1.u1b_1 = this.c1d_1.u1b_1 - 1 | 0;
            this.b1d_1 = result_0;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            return this.b1d_1;
          case 3:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 3) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).e1d = function ($this$DeepRecursiveFunction, it, completion) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this.y1c_1, completion);
    i.z1c_1 = $this$DeepRecursiveFunction;
    i.a1d_1 = it;
    return i;
  };
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$DeepRecursiveFunction, it, $completion) {
      return i.d1d($this$DeepRecursiveFunction, it, $completion);
    }, 2);
  }
  function JsonTreeReader$$readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k1c_1 = _this__u8e3s4;
    this.l1c_1 = _this__u8e3s4_0;
  }
  protoOf(JsonTreeReader$$readObjectCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 5;
            this.n1c_1 = this.k1c_1;
            this.o1c_1 = this.n1c_1.q1b_1.v1b(6);
            if (this.n1c_1.q1b_1.w1b() === 4) {
              this.n1c_1.q1b_1.y1a('Unexpected leading comma');
            }

            this.m1c_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!this.n1c_1.q1b_1.x1b()) {
              this.u8_1 = 4;
              continue $sm;
            }

            this.p1c_1 = this.n1c_1.r1b_1 ? this.n1c_1.q1b_1.z1b() : this.n1c_1.q1b_1.y1b();
            this.n1c_1.q1b_1.v1b(5);
            this.u8_1 = 2;
            suspendResult = this.l1c_1.bo(Unit$instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var tmp0 = this.m1c_1;
            var key = this.p1c_1;
            tmp0.a3(key, element);
            this.o1c_1 = this.n1c_1.q1b_1.b1c();
            var tmp0_subject = this.o1c_1;
            if (tmp0_subject === 4) {
              this.u8_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.u8_1 = 4;
                continue $sm;
              } else {
                this.n1c_1.q1b_1.y1a('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.u8_1 = 1;
            continue $sm;
          case 4:
            if (this.o1c_1 === 6) {
              this.n1c_1.q1b_1.v1b(7);
            } else if (this.o1c_1 === 4) {
              if (!this.n1c_1.s1b_1) {
                invalidTrailingComma(this.n1c_1.q1b_1);
              }
              this.n1c_1.q1b_1.v1b(7);
            }

            return new JsonObject(this.m1c_1);
          case 5:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 5) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function JsonTreeReader(configuration, lexer) {
    this.q1b_1 = lexer;
    this.r1b_1 = configuration.k18_1;
    this.s1b_1 = configuration.w18_1;
    this.t1b_1 = configuration.a19_1;
    this.u1b_1 = this.q1b_1.j17_1.h1b_1;
  }
  protoOf(JsonTreeReader).a1c = function () {
    var token = this.q1b_1.w1b();
    var tmp;
    if (token === 1) {
      tmp = JsonTreeReader$readValue(this, true);
    } else if (token === 0) {
      tmp = JsonTreeReader$readValue(this, false);
    } else if (token === 6) {
      this.u1b_1 = this.u1b_1 + 1 | 0;
      if (this.u1b_1 >= this.t1b_1) {
        jsonTooNested(this.t1b_1);
      }
      var result;
      if (this.u1b_1 === 200) {
        this.u1b_1 = this.u1b_1 - 1 | 0;
        result = JsonTreeReader$readDeepRecursive(this);
      } else {
        result = JsonTreeReader$readObject(this);
        this.u1b_1 = this.u1b_1 - 1 | 0;
      }
      tmp = result;
    } else if (token === 8) {
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.withDepthControl' call
      this.u1b_1 = this.u1b_1 + 1 | 0;
      if (this.u1b_1 >= this.t1b_1) {
        jsonTooNested(this.t1b_1);
      }
      var result_0 = JsonTreeReader$readArray(this);
      this.u1b_1 = this.u1b_1 - 1 | 0;
      tmp = result_0;
    } else {
      this.q1b_1.y1a('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function jsonTooNested(maxStackDepth) {
    throw decodingExceptionOf('Json input is too nested and may be impossible to parse without stack overflow.', 'Current nesting limit is ' + maxStackDepth + ". To adjust it, use 'maxNestingDepth' in 'Json {}' builder.");
  }
  var LexerMode$static_init_state;
  function LexerMode$static_init() {
    var state = LexerMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LexerMode);
    }
    LexerMode$static_init_state = 0;
    try {
      LexerMode$OBJ$instance = new LexerMode('OBJ', 0, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$LIST$instance = new LexerMode('LIST', 1, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
      LexerMode$MAP$instance = new LexerMode('MAP', 2, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$POLY_OBJ$instance = new LexerMode('POLY_OBJ', 3, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
    } catch ($p) {
      var reason = $p;
      LexerMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LexerMode$OBJ$instance;
  var LexerMode$LIST$instance;
  var LexerMode$MAP$instance;
  var LexerMode$POLY_OBJ$instance;
  function LexerMode$OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$OBJ$instance;
  }
  function LexerMode$LIST$getInstance() {
    LexerMode$static_init();
    return LexerMode$LIST$instance;
  }
  function LexerMode$MAP$getInstance() {
    LexerMode$static_init();
    return LexerMode$MAP$instance;
  }
  function LexerMode$POLY_OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$POLY_OBJ$instance;
  }
  function LexerMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.h1d_1 = begin;
    this.i1d_1 = end;
  }
  function modeFor(_this__u8e3s4, desc) {
    var tmp0_subject = desc.pr();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = LexerMode$POLY_OBJ$getInstance();
    } else {
      if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
        tmp = LexerMode$LIST$getInstance();
      } else {
        if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.wr(0), _this__u8e3s4.xt());
          var keyKind = keyDescriptor.pr();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, SerialKind$ENUM$getInstance());
          }
          if (tmp_1) {
            tmp_0 = LexerMode$MAP$getInstance();
          } else {
            if (_this__u8e3s4.v16_1.l18_1) {
              tmp_0 = LexerMode$LIST$getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = LexerMode$OBJ$getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.pr(), SerialKind$CONTEXTUAL$getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.qr()) {
      tmp = carrierDescriptor(_this__u8e3s4.wr(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function classDiscriminator(_this__u8e3s4, json) {
    var _iterator__ex2g4s = _this__u8e3s4.sr().t();
    while (_iterator__ex2g4s.u()) {
      var annotation = _iterator__ex2g4s.v();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.j1d_1;
    }
    return json.v16_1.r18_1;
  }
  function DescriptorSchemaCache$Key() {
  }
  function DescriptorSchemaCache() {
    this.z1a_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).k1d = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.z1a_1;
    var value_0 = this_0.t2(descriptor);
    var tmp;
    if (value_0 == null) {
      var answer = createMapForCache(2);
      this_0.a3(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var tmp0 = tmp;
    var tmp2 = key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE();
    // Inline function 'kotlin.collections.set' call
    var value_1 = !(value == null) ? value : THROW_CCE();
    tmp0.a3(tmp2, value_1);
  };
  protoOf(DescriptorSchemaCache).a1b = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.l1d(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.k1d(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).l1d = function (descriptor, key) {
    var tmp0_safe_receiver = this.z1a_1.t2(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.t2(key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) && !(tmp_0 == null) ? tmp_0 : null;
  };
  var StreamingJsonDecoder$static_init_state;
  function StreamingJsonDecoder$static_init() {
    var state = StreamingJsonDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StreamingJsonDecoder);
    }
    StreamingJsonDecoder$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      StreamingJsonDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StreamingJsonDecoder$DiscriminatorHolder(discriminatorToSkip) {
    this.m1d_1 = discriminatorToSkip;
  }
  function StreamingJsonDecoder$trySkip($this, $receiver, unknownKey) {
    if ($receiver == null)
      return false;
    if ($receiver.m1d_1 === unknownKey) {
      $receiver.m1d_1 = null;
      return true;
    }
    return false;
  }
  function StreamingJsonDecoder$skipLeftoverElements($this, descriptor) {
    while (!($this.zt(descriptor) === -1)) {
    }
  }
  function StreamingJsonDecoder$checkLeadingComma($this) {
    if ($this.b17_1.w1b() === 4) {
      $this.b17_1.y1a('Unexpected leading comma');
    }
  }
  function StreamingJsonDecoder$decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.d17_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.d17_1 === -1)) {
        hasComma = $this.b17_1.o1d();
      }
    } else {
      $this.b17_1.n1d(Char$__init__impl__fq95zl(58));
    }
    var tmp;
    if ($this.b17_1.x1b()) {
      if (decodingKey) {
        if ($this.d17_1 === -1) {
          var tmp0 = $this.b17_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition = !hasComma;
          var position = tmp0.i17_1;
          if (!condition) {
            var tmp$ret$1 = 'Unexpected leading comma';
            tmp0.y1a(tmp$ret$1, position);
          }
        } else {
          var tmp0_0 = $this.b17_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition_0 = hasComma;
          var position_0 = tmp0_0.i17_1;
          if (!condition_0) {
            var tmp$ret$3 = 'Expected comma after the key-value pair';
            tmp0_0.y1a(tmp$ret$3, position_0);
          }
        }
      }
      $this.d17_1 = $this.d17_1 + 1 | 0;
      tmp = $this.d17_1;
    } else {
      if (hasComma && !$this.z16_1.v16_1.w18_1) {
        invalidTrailingComma($this.b17_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$coerceInputValue($this, descriptor, index) {
    var tmp0 = $this.z16_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.xr(index);
      var elementDescriptor = descriptor.wr(index);
      var tmp;
      if (isOptional && !elementDescriptor.hr()) {
        tmp = $this.b17_1.p1d(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.pr(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.hr()) {
          tmp_0 = $this.b17_1.p1d(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_elvis_lhs = $this.b17_1.q1d($this.f17_1.k18_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.v16_1.n18_1 && elementDescriptor.hr();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          $this.b17_1.y1b();
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function StreamingJsonDecoder$decodeObjectIndex($this, descriptor) {
    var hasComma = $this.b17_1.o1d();
    while ($this.b17_1.x1b()) {
      hasComma = false;
      var key = StreamingJsonDecoder$decodeStringKey($this);
      $this.b17_1.n1d(Char$__init__impl__fq95zl(58));
      var index = getJsonNameIndex(descriptor, $this.z16_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.f17_1.p18_1 && StreamingJsonDecoder$coerceInputValue($this, descriptor, index)) {
          hasComma = $this.b17_1.o1d();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.g17_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.v1a(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = StreamingJsonDecoder$handleUnknown($this, descriptor, key);
      }
    }
    if (hasComma && !$this.z16_1.v16_1.w18_1) {
      invalidTrailingComma($this.b17_1);
    }
    var tmp1_safe_receiver = $this.g17_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.w1a();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function StreamingJsonDecoder$handleUnknown($this, descriptor, key) {
    if (ignoreUnknownKeys(descriptor, $this.z16_1) || StreamingJsonDecoder$trySkip($this, $this.e17_1, key)) {
      $this.b17_1.s1d($this.f17_1.k18_1);
    } else {
      $this.b17_1.j17_1.m1b();
      $this.b17_1.r1d(key);
    }
    return $this.b17_1.o1d();
  }
  function StreamingJsonDecoder$decodeListIndex($this) {
    var hasComma = $this.b17_1.o1d();
    var tmp;
    if ($this.b17_1.x1b()) {
      if (!($this.d17_1 === -1) && !hasComma) {
        $this.b17_1.y1a('Expected end of the array or comma');
      }
      $this.d17_1 = $this.d17_1 + 1 | 0;
      tmp = $this.d17_1;
    } else {
      if (hasComma && !$this.z16_1.v16_1.w18_1) {
        invalidTrailingComma($this.b17_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$decodeStringKey($this) {
    var tmp;
    if ($this.f17_1.k18_1) {
      tmp = $this.b17_1.u1d();
    } else {
      tmp = $this.b17_1.t1d();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    StreamingJsonDecoder$static_init();
    AbstractDecoder.call(this);
    this.z16_1 = json;
    this.a17_1 = mode;
    this.b17_1 = lexer;
    this.c17_1 = this.z16_1.xt();
    this.d17_1 = -1;
    this.e17_1 = discriminatorHolder;
    this.f17_1 = this.z16_1.v16_1;
    this.g17_1 = this.f17_1.n18_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).b19 = function () {
    return this.z16_1;
  };
  protoOf(StreamingJsonDecoder).xt = function () {
    return this.c17_1;
  };
  protoOf(StreamingJsonDecoder).c19 = function () {
    return (new JsonTreeReader(this.z16_1.v16_1, this.b17_1)).a1c();
  };
  protoOf(StreamingJsonDecoder).ht = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.z16_1.v16_1.q18_1;
      }
      if (tmp) {
        return deserializer.kq(this);
      }
      var discriminator = classDiscriminator(deserializer.jq(), this.z16_1);
      var tmp0_elvis_lhs = this.b17_1.v1d(discriminator, this.f17_1.k18_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
          var tmp_1;
          if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
            tmp_1 = true;
          } else {
            tmp_1 = this.b19().v16_1.q18_1;
          }
          if (tmp_1) {
            tmp$ret$0 = tmp2.kq(this);
            break $l$block;
          }
          var discriminator_0 = classDiscriminator(tmp2.jq(), this.b19());
          var tmp2_0 = this.c19();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName = tmp2.jq().or();
          if (!(tmp2_0 instanceof JsonObject)) {
            var tmp2_1 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2_0).o() + ' as the serialized body of ' + serialName;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path = this.b17_1.j17_1.n1b();
            var tmp_2;
            if (this.b19().v16_1.z18_1) {
              var tmp$ret$6 = toString(tmp2_0);
              tmp_2 = toString(minify(tmp$ret$6));
            } else {
              tmp_2 = null;
            }
            var inputValue = tmp_2;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path, null, inputValue), tmp2_1, -1, path, inputValue, null);
          }
          var jsonTree = tmp2_0;
          var tmp0_safe_receiver = jsonTree.yd(discriminator_0);
          var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
          var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
          var tmp_3;
          try {
            tmp_3 = findPolymorphicSerializer(tmp2, this, type);
          } catch ($p) {
            if ($p instanceof SerializationException) {
              var it = $p;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var shortMessage = ensureNotNull(it.message);
              var tmp_4;
              if (this.b19().v16_1.z18_1) {
                var tmp$ret$10 = jsonTree.toString();
                tmp_4 = toString(minify(tmp$ret$10));
              } else {
                tmp_4 = null;
              }
              var inputValue_0 = tmp_4;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
            } else {
              throw $p;
            }
          }
          var tmp_5 = tmp_3;
          var actualSerializer = isInterface(tmp_5, DeserializationStrategy) ? tmp_5 : THROW_CCE();
          tmp$ret$0 = readPolymorphicJson(this.b19(), discriminator_0, jsonTree, actualSerializer);
        }
        return tmp$ret$0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type_0 = tmp_0;
      var tmp_6;
      try {
        tmp_6 = findPolymorphicSerializer(deserializer, this, type_0);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof SerializationException) {
          var it_0 = $p_0;
          var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10)), '.');
          var hint = substringAfter(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10), '');
          this.b17_1.y1a(message, VOID, hint);
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp_8 = tmp_6;
      var actualSerializer_0 = isInterface(tmp_8, DeserializationStrategy) ? tmp_8 : THROW_CCE();
      this.e17_1 = new StreamingJsonDecoder$DiscriminatorHolder(discriminator);
      return actualSerializer_0.kq(this);
    } catch ($p_1) {
      if ($p_1 instanceof MissingFieldException) {
        var e = $p_1;
        if (contains(ensureNotNull(e.message), 'at path'))
          throw e;
        throw missingFieldExceptionWithNewMessage(e, plus(e.message, ' at path: ') + this.b17_1.j17_1.n1b());
      } else {
        throw $p_1;
      }
    }
  };
  protoOf(StreamingJsonDecoder).it = function (descriptor) {
    var newMode = modeFor(this.z16_1, descriptor);
    this.b17_1.j17_1.i1b(descriptor);
    this.b17_1.n1d(newMode.h1d_1);
    StreamingJsonDecoder$checkLeadingComma(this);
    switch (newMode.a1_1) {
      case 1:
      case 2:
      case 3:
        var tmp = new StreamingJsonDecoder(this.z16_1, newMode, this.b17_1, descriptor, this.e17_1);
        break;
      default:
        var tmp_0;
        if (this.a17_1.equals(newMode) && this.z16_1.v16_1.n18_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.z16_1, newMode, this.b17_1, descriptor, this.e17_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).jt = function (descriptor) {
    if (descriptor.rr() === 0 && ignoreUnknownKeys(descriptor, this.z16_1)) {
      StreamingJsonDecoder$skipLeftoverElements(this, descriptor);
    }
    if (this.b17_1.o1d() && !this.z16_1.v16_1.w18_1) {
      invalidTrailingComma(this.b17_1, '');
    }
    this.b17_1.n1d(this.a17_1.i1d_1);
    this.b17_1.j17_1.m1b();
  };
  protoOf(StreamingJsonDecoder).ts = function () {
    var tmp;
    var tmp0_safe_receiver = this.g17_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u1a_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.b17_1.w1d();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).us = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).ut = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.a17_1.equals(LexerMode$MAP$getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.b17_1.j17_1.l1b();
    }
    var value = protoOf(AbstractDecoder).ut.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.b17_1.j17_1.k1b(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).zt = function (descriptor) {
    var index;
    switch (this.a17_1.a1_1) {
      case 0:
        index = StreamingJsonDecoder$decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = StreamingJsonDecoder$decodeMapIndex(this);
        break;
      default:
        index = StreamingJsonDecoder$decodeListIndex(this);
        break;
    }
    if (!this.a17_1.equals(LexerMode$MAP$getInstance())) {
      this.b17_1.j17_1.j1b(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).vs = function () {
    return this.b17_1.x1d();
  };
  protoOf(StreamingJsonDecoder).ws = function () {
    var value = this.b17_1.y1d();
    if (!(value === fromInt(convertToByte(value)))) {
      this.b17_1.y1a("Failed to parse byte for input '" + value.toString() + "'");
    }
    return convertToByte(value);
  };
  protoOf(StreamingJsonDecoder).xs = function () {
    var value = this.b17_1.y1d();
    if (!(value === fromInt(convertToShort(value)))) {
      this.b17_1.y1a("Failed to parse short for input '" + value.toString() + "'");
    }
    return convertToShort(value);
  };
  protoOf(StreamingJsonDecoder).ys = function () {
    var value = this.b17_1.y1d();
    if (!(value === fromInt(convertToInt(value)))) {
      this.b17_1.y1a("Failed to parse int for input '" + value.toString() + "'");
    }
    return convertToInt(value);
  };
  protoOf(StreamingJsonDecoder).zs = function () {
    return this.b17_1.y1d();
  };
  protoOf(StreamingJsonDecoder).at = function () {
    var tmp0 = this.b17_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.z1b();
      try {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.y1a("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.z16_1.v16_1.s18_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.b17_1, result);
  };
  protoOf(StreamingJsonDecoder).bt = function () {
    var tmp0 = this.b17_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.z1b();
      try {
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.y1a("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.z16_1.v16_1.s18_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.b17_1, result);
  };
  protoOf(StreamingJsonDecoder).ct = function () {
    var string = this.b17_1.z1b();
    if (!(string.length === 1)) {
      this.b17_1.y1a("Expected single char, but got '" + string + "'");
    }
    return charCodeAt(string, 0);
  };
  protoOf(StreamingJsonDecoder).dt = function () {
    var tmp;
    if (this.f17_1.k18_1) {
      tmp = this.b17_1.u1d();
    } else {
      tmp = this.b17_1.y1b();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ft = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.b17_1, this.z16_1) : protoOf(AbstractDecoder).ft.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).et = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.z16_1, this.dt(), ' at path ' + this.b17_1.j17_1.n1b());
  };
  var JsonDecoderForUnsignedTypes$static_init_state;
  function JsonDecoderForUnsignedTypes$static_init() {
    var state = JsonDecoderForUnsignedTypes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonDecoderForUnsignedTypes);
    }
    JsonDecoderForUnsignedTypes$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonDecoderForUnsignedTypes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonDecoderForUnsignedTypes(lexer, json) {
    JsonDecoderForUnsignedTypes$static_init();
    AbstractDecoder.call(this);
    this.z1d_1 = lexer;
    this.a1e_1 = json.xt();
  }
  protoOf(JsonDecoderForUnsignedTypes).xt = function () {
    return this.a1e_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).zt = function (descriptor) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).ys = function () {
    var tmp0 = this.z1d_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.z1b();
      try {
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = toUInt(input);
        tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.y1a("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).zs = function () {
    var tmp0 = this.z1d_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.z1b();
      try {
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = toULong(input);
        tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.y1a("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).ws = function () {
    var tmp0 = this.z1d_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.z1b();
      try {
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = toUByte(input);
        tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.y1a("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).xs = function () {
    var tmp0 = this.z1d_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.z1b();
      try {
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = toUShort(input);
        tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.y1a("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.qr() && get_unsignedNumberDescriptors().j2(_this__u8e3s4);
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    var state = properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 0;
    try {
      unsignedNumberDescriptors = setOf([serializer_0(UInt$Companion$getInstance()).jq(), serializer_1(ULong$Companion$getInstance()).jq(), serializer_2(UByte$Companion$getInstance()).jq(), serializer_3(UShort$Companion$getInstance()).jq()]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = value.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(value, i);
        var c = Char$toInt_impl_972ymf(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.mc(value, lastPos, i);
          _this__u8e3s4.q(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable < last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.mc(value, lastPos, value.length);
    } else {
      _this__u8e3s4.q(value);
    }
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
  }
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      var tmp$ret$1 = Char$toInt_impl_972ymf(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  function toBooleanStrictOrNull(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    var state = properties_initialized_StringOps_kt_wzaea7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StringOps_kt_wzaea7 = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      // Inline function 'kotlin.apply' call
      var this_0 = Array(93);
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(34);
      this_0[Char$toInt_impl_972ymf(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(92);
      this_0[Char$toInt_impl_972ymf(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = Char$__init__impl__fq95zl(9);
      this_0[Char$toInt_impl_972ymf(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = Char$__init__impl__fq95zl(8);
      this_0[Char$toInt_impl_972ymf(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = Char$__init__impl__fq95zl(10);
      this_0[Char$toInt_impl_972ymf(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = Char$__init__impl__fq95zl(13);
      this_0[Char$toInt_impl_972ymf(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(128);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = Char$__init__impl__fq95zl(34);
      var tmp = Char$toInt_impl_972ymf(this_8);
      // Inline function 'kotlin.code' call
      var this_9 = Char$__init__impl__fq95zl(34);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_9);
      this_7[tmp] = toByte(tmp$ret$3);
      // Inline function 'kotlin.code' call
      var this_10 = Char$__init__impl__fq95zl(92);
      var tmp_0 = Char$toInt_impl_972ymf(this_10);
      // Inline function 'kotlin.code' call
      var this_11 = Char$__init__impl__fq95zl(92);
      var tmp$ret$5 = Char$toInt_impl_972ymf(this_11);
      this_7[tmp_0] = toByte(tmp$ret$5);
      // Inline function 'kotlin.code' call
      var this_12 = Char$__init__impl__fq95zl(9);
      var tmp_1 = Char$toInt_impl_972ymf(this_12);
      // Inline function 'kotlin.code' call
      var this_13 = Char$__init__impl__fq95zl(116);
      var tmp$ret$7 = Char$toInt_impl_972ymf(this_13);
      this_7[tmp_1] = toByte(tmp$ret$7);
      // Inline function 'kotlin.code' call
      var this_14 = Char$__init__impl__fq95zl(8);
      var tmp_2 = Char$toInt_impl_972ymf(this_14);
      // Inline function 'kotlin.code' call
      var this_15 = Char$__init__impl__fq95zl(98);
      var tmp$ret$9 = Char$toInt_impl_972ymf(this_15);
      this_7[tmp_2] = toByte(tmp$ret$9);
      // Inline function 'kotlin.code' call
      var this_16 = Char$__init__impl__fq95zl(10);
      var tmp_3 = Char$toInt_impl_972ymf(this_16);
      // Inline function 'kotlin.code' call
      var this_17 = Char$__init__impl__fq95zl(110);
      var tmp$ret$11 = Char$toInt_impl_972ymf(this_17);
      this_7[tmp_3] = toByte(tmp$ret$11);
      // Inline function 'kotlin.code' call
      var this_18 = Char$__init__impl__fq95zl(13);
      var tmp_4 = Char$toInt_impl_972ymf(this_18);
      // Inline function 'kotlin.code' call
      var this_19 = Char$__init__impl__fq95zl(114);
      var tmp$ret$13 = Char$toInt_impl_972ymf(this_19);
      this_7[tmp_4] = toByte(tmp$ret$13);
      // Inline function 'kotlin.code' call
      var this_20 = Char$__init__impl__fq95zl(102);
      var tmp$ret$14 = Char$toInt_impl_972ymf(this_20);
      this_7[12] = toByte(tmp$ret$14);
      ESCAPE_MARKERS = this_7;
    } catch ($p) {
      var reason = $p;
      properties_initialized_StringOps_kt_wzaea7 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    var descriptor = deserializer.jq();
    return (new JsonTreeDecoder(_this__u8e3s4, element, descriptor, discriminator, descriptor)).ht(deserializer);
  }
  var AbstractJsonTreeDecoder$static_init_state;
  function AbstractJsonTreeDecoder$static_init() {
    var state = AbstractJsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractJsonTreeDecoder);
    }
    AbstractJsonTreeDecoder$static_init_state = 0;
    try {
      NamedValueDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractJsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractJsonTreeDecoder$unparsedPrimitive($this, literal, primitive, tag) {
    var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
    var tmp2 = "Failed to parse literal '" + literal.toString() + "' as " + type + ' value';
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var path = $this.h1e(tag);
    var tmp;
    if ($this.b19().v16_1.z18_1) {
      var tmp$ret$3 = toString($this.i1e());
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
  }
  function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    AbstractJsonTreeDecoder$static_init();
    NamedValueDecoder.call(this);
    this.d1e_1 = json;
    this.e1e_1 = value;
    this.f1e_1 = polymorphicDiscriminator;
    this.g1e_1 = this.b19().v16_1;
  }
  protoOf(AbstractJsonTreeDecoder).b19 = function () {
    return this.d1e_1;
  };
  protoOf(AbstractJsonTreeDecoder).n1 = function () {
    return this.e1e_1;
  };
  protoOf(AbstractJsonTreeDecoder).xt = function () {
    return this.b19().xt();
  };
  protoOf(AbstractJsonTreeDecoder).i1e = function () {
    var tmp0_safe_receiver = this.o14();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = this.j1e(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.n1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).h1e = function (currentTag) {
    return this.q14() + ('.' + currentTag);
  };
  protoOf(AbstractJsonTreeDecoder).c19 = function () {
    return this.i1e();
  };
  protoOf(AbstractJsonTreeDecoder).ht = function (deserializer) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.b19().v16_1.q18_1;
      }
      if (tmp) {
        tmp$ret$0 = deserializer.kq(this);
        break $l$block;
      }
      var discriminator = classDiscriminator(deserializer.jq(), this.b19());
      var tmp2 = this.c19();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = deserializer.jq().or();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.q14();
        var tmp_0;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var jsonTree = tmp2;
      var tmp0_safe_receiver = jsonTree.yd(discriminator);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
      var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
      var tmp_1;
      try {
        tmp_1 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        if ($p instanceof SerializationException) {
          var it = $p;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var shortMessage = ensureNotNull(it.message);
          var tmp_2;
          if (this.b19().v16_1.z18_1) {
            var tmp$ret$10 = jsonTree.toString();
            tmp_2 = toString(minify(tmp$ret$10));
          } else {
            tmp_2 = null;
          }
          var inputValue_0 = tmp_2;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
        } else {
          throw $p;
        }
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      tmp$ret$0 = readPolymorphicJson(this.b19(), discriminator, jsonTree, actualSerializer);
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).p14 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).it = function (descriptor) {
    var currentObject = this.i1e();
    var tmp0_subject = descriptor.pr();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.b19();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = descriptor.or();
      if (!(currentObject instanceof JsonArray)) {
        var tmp2 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.q14();
        var tmp_2;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$6 = toString(currentObject);
          tmp_2 = toString(minify(tmp$ret$6));
        } else {
          tmp_2 = null;
        }
        var inputValue = tmp_2;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.b19();
        var keyDescriptor = carrierDescriptor(descriptor.wr(0), this_0.xt());
        var keyKind = keyDescriptor.pr();
        var tmp_3;
        var tmp_4;
        if (keyKind instanceof PrimitiveKind) {
          tmp_4 = true;
        } else {
          tmp_4 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_4) {
          var tmp_5 = this.b19();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_0 = descriptor.or();
          if (!(currentObject instanceof JsonObject)) {
            var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_0;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path_0 = this.q14();
            var tmp_6;
            if (this.b19().v16_1.z18_1) {
              var tmp$ret$15 = toString(currentObject);
              tmp_6 = toString(minify(tmp$ret$15));
            } else {
              tmp_6 = null;
            }
            var inputValue_0 = tmp_6;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path_0, null, inputValue_0), tmp2_0, -1, path_0, inputValue_0, null);
          }
          tmp_3 = new JsonTreeMapDecoder(tmp_5, currentObject, descriptor);
        } else {
          if (this_0.v16_1.l18_1) {
            var tmp_7 = this.b19();
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            var serialName_1 = descriptor.or();
            if (!(currentObject instanceof JsonArray)) {
              var tmp2_1 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_1;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var path_1 = this.q14();
              var tmp_8;
              if (this.b19().v16_1.z18_1) {
                var tmp$ret$23 = toString(currentObject);
                tmp_8 = toString(minify(tmp$ret$23));
              } else {
                tmp_8 = null;
              }
              var inputValue_1 = tmp_8;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path_1, null, inputValue_1), tmp2_1, -1, path_1, inputValue_1, null);
            }
            tmp_3 = new JsonTreeListDecoder(tmp_7, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_3;
      } else {
        var tmp_9 = this.b19();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_2 = descriptor.or();
        if (!(currentObject instanceof JsonObject)) {
          var tmp2_2 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_2;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var path_2 = this.q14();
          var tmp_10;
          if (this.b19().v16_1.z18_1) {
            var tmp$ret$30 = toString(currentObject);
            tmp_10 = toString(minify(tmp$ret$30));
          } else {
            tmp_10 = null;
          }
          var inputValue_2 = tmp_10;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_2, path_2, null, inputValue_2), tmp2_2, -1, path_2, inputValue_2, null);
        }
        tmp = new JsonTreeDecoder(tmp_9, currentObject, descriptor, this.f1e_1);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).jt = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).ts = function () {
    return !(this.i1e() instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).k1e = function (tag, enumDescriptor) {
    var tmp = this.b19();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.j1e(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = enumDescriptor.or();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.h1e(tag);
      var tmp_0;
      if (this.b19().v16_1.z18_1) {
        var tmp$ret$7 = toString(tmp2);
        tmp_0 = toString(minify(tmp$ret$7));
      } else {
        tmp_0 = null;
      }
      var inputValue = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
    }
    return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.m19());
  };
  protoOf(AbstractJsonTreeDecoder).c15 = function (tag, enumDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.k1e(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).l1e = function (tag) {
    return !(this.j1e(tag) === JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).s14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.l1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).m1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'boolean';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).t14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.m1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).n1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'byte';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-128, 127);
        if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToByte(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).u14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.n1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).o1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'short';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-32768, 32767);
        if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToShort(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).v14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.o1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).p1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'int';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-2147483648, 2147483647);
        if (contains_0(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToInt(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).w14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.p1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).q1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'long';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = parseLongImpl(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).x14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.q1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).r1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'float';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_float(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.b19().v16_1.s18_1;
    if (specialFp || isFinite(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.b19().v16_1.z18_1) {
      var tmp$ret$13 = toString(this.i1e());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).y14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.r1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).s1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'double';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_double(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.b19().v16_1.s18_1;
    if (specialFp || isFinite_0(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.b19().v16_1.z18_1) {
      var tmp$ret$13 = toString(this.i1e());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).z14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.s1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).t1e = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.j1e(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'char';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = new Char(single(literal.m19()));
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0.x1_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).a15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.t1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).u1e = function (tag) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.j1e(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'string';
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.h1e(tag);
      var tmp;
      if (this.b19().v16_1.z18_1) {
        var tmp$ret$6 = toString(value);
        tmp = toString(minify(tmp$ret$6));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
    }
    var value_0 = value;
    if (!(value_0 instanceof JsonLiteral)) {
      var tmp2_0 = "Expected string value for a non-null key '" + tag + "', got null literal instead";
      var tmp4 = this.h1e(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint = "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.";
      var tmp_0;
      if (this.b19().v16_1.z18_1) {
        var tmp$ret$10 = toString(this.i1e());
        tmp_0 = toString(minify(tmp$ret$10));
      } else {
        tmp_0 = null;
      }
      var inputValue_0 = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, tmp4, hint, inputValue_0), tmp2_0, -1, tmp4, inputValue_0, hint);
    }
    if (!value_0.p19_1 && !this.b19().v16_1.k18_1) {
      var tmp2_1 = "String literal for value of key '" + tag + "' should be quoted";
      var tmp4_0 = this.h1e(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint_0 = "Use 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.";
      var tmp_1;
      if (this.b19().v16_1.z18_1) {
        var tmp$ret$14 = toString(this.i1e());
        tmp_1 = toString(minify(tmp$ret$14));
      } else {
        tmp_1 = null;
      }
      var inputValue_1 = tmp_1;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, tmp4_0, hint_0, inputValue_1), tmp2_1, -1, tmp4_0, inputValue_1, hint_0);
    }
    return value_0.r19_1;
  };
  protoOf(AbstractJsonTreeDecoder).b15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.u1e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).v1e = function (tag, inlineDescriptor) {
    var tmp;
    if (get_isUnsignedNumber(inlineDescriptor)) {
      var tmp_0 = this.b19();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      var tmp2 = this.j1e(tag);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = inlineDescriptor.or();
      if (!(tmp2 instanceof JsonPrimitive)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.h1e(tag);
        var tmp_1;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$7 = toString(tmp2);
          tmp_1 = toString(minify(tmp$ret$7));
        } else {
          tmp_1 = null;
        }
        var inputValue = tmp_1;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var lexer = StringJsonLexer_0(tmp_0, tmp2.m19());
      tmp = new JsonDecoderForUnsignedTypes(lexer, this.b19());
    } else {
      tmp = protoOf(NamedValueDecoder).d15.call(this, tag, inlineDescriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).d15 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.v1e(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).ft = function (descriptor) {
    return !(this.o14() == null) ? protoOf(NamedValueDecoder).ft.call(this, descriptor) : (new JsonPrimitiveDecoder(this.b19(), this.n1(), this.f1e_1)).ft(descriptor);
  };
  var JsonTreeDecoder$static_init_state;
  function JsonTreeDecoder$static_init() {
    var state = JsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeDecoder);
    }
    JsonTreeDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeDecoder$coerceInputValue($this, descriptor, index, element) {
    var tmp0 = $this.b19();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.xr(index);
      var elementDescriptor = descriptor.wr(index);
      var tmp;
      if (isOptional && !elementDescriptor.hr()) {
        tmp = element instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.pr(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.hr()) {
          tmp_0 = element instanceof JsonNull;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_safe_receiver = element instanceof JsonPrimitive ? element : null;
        var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.v16_1.n18_1 && elementDescriptor.hr();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function JsonTreeDecoder$throwUnknownKey($this, key) {
    var tmp2 = "Encountered an unknown key '" + key + "'";
    var tmp4 = $this.q14();
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.";
    var tmp;
    if ($this.b19().v16_1.z18_1) {
      var tmp$ret$3 = $this.n1().toString();
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, tmp4, hint, inputValue), tmp2, -1, tmp4, inputValue, hint);
  }
  function JsonTreeDecoder(json, value, descriptor, polymorphicDiscriminator, polyDescriptor) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    JsonTreeDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.c1f_1 = value;
    this.d1f_1 = polyDescriptor;
    this.e1f_1 = this.n1().l1().t();
    this.f1f_1 = this.g1e_1.n18_1 ? null : new JsonElementMarker(descriptor);
    this.g1f_1 = null;
    this.h1f_1 = null;
  }
  protoOf(JsonTreeDecoder).n1 = function () {
    return this.c1f_1;
  };
  protoOf(JsonTreeDecoder).zt = function (descriptor) {
    var entries = this.e1f_1;
    $l$loop: while (entries.u()) {
      var entry = entries.v();
      var key = entry.m1();
      var index = getJsonNameIndex(descriptor, this.b19(), key);
      if (!(index === -3)) {
        if (this.g1e_1.p18_1 && JsonTreeDecoder$coerceInputValue(this, descriptor, index, entry.n1())) {
          continue $l$loop;
        }
        var tmp0_safe_receiver = this.f1f_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.v1a(index);
        }
        this.g1f_1 = key;
        this.h1f_1 = entry.n1();
        return index;
      }
      if (!(key === this.f1e_1) && !ignoreUnknownKeys(descriptor, this.b19())) {
        JsonTreeDecoder$throwUnknownKey(this, key);
      }
    }
    var tmp1_safe_receiver = this.f1f_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.w1a();
    var markerIndex = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
    if (!(markerIndex === -1)) {
      this.g1f_1 = descriptor.tr(markerIndex);
      this.h1f_1 = null;
    }
    return markerIndex;
  };
  protoOf(JsonTreeDecoder).ts = function () {
    var tmp;
    var tmp0_safe_receiver = this.f1f_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u1a_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = protoOf(AbstractJsonTreeDecoder).ts.call(this);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsonTreeDecoder).k14 = function (descriptor, index) {
    var tmp0_elvis_lhs = this.g1f_1;
    return tmp0_elvis_lhs == null ? descriptor.tr(index) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).j1e = function (tag) {
    var tmp0_elvis_lhs = this.h1f_1;
    return tmp0_elvis_lhs == null ? getValue(this.n1(), tag) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).it = function (descriptor) {
    if (descriptor === this.d1f_1) {
      var tmp = this.b19();
      var tmp2 = this.i1e();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = this.d1f_1.or();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.q14();
        var tmp_0;
        if (this.b19().v16_1.z18_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      return new JsonTreeDecoder(tmp, tmp2, descriptor, this.f1e_1, this.d1f_1);
    }
    return protoOf(AbstractJsonTreeDecoder).it.call(this, descriptor);
  };
  var JsonTreeListDecoder$static_init_state;
  function JsonTreeListDecoder$static_init() {
    var state = JsonTreeListDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeListDecoder);
    }
    JsonTreeListDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeListDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeListDecoder(json, value) {
    JsonTreeListDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value);
    this.o1f_1 = value;
    this.p1f_1 = this.o1f_1.e1();
    this.q1f_1 = -1;
  }
  protoOf(JsonTreeListDecoder).n1 = function () {
    return this.o1f_1;
  };
  protoOf(JsonTreeListDecoder).k14 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).j1e = function (tag) {
    return this.o1f_1.d1(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).zt = function (descriptor) {
    while (this.q1f_1 < (this.p1f_1 - 1 | 0)) {
      this.q1f_1 = this.q1f_1 + 1 | 0;
      return this.q1f_1;
    }
    return -1;
  };
  var JsonPrimitiveDecoder$static_init_state;
  function JsonPrimitiveDecoder$static_init() {
    var state = JsonPrimitiveDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonPrimitiveDecoder);
    }
    JsonPrimitiveDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonPrimitiveDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    JsonPrimitiveDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.x1f_1 = value;
    this.e15('primitive');
  }
  protoOf(JsonPrimitiveDecoder).n1 = function () {
    return this.x1f_1;
  };
  protoOf(JsonPrimitiveDecoder).zt = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).j1e = function (tag) {
    // Inline function 'kotlin.require' call
    if (!(tag === 'primitive')) {
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.x1f_1;
  };
  var JsonTreeMapDecoder$static_init_state;
  function JsonTreeMapDecoder$static_init() {
    var state = JsonTreeMapDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeMapDecoder);
    }
    JsonTreeMapDecoder$static_init_state = 0;
    try {
      JsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeMapDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeMapDecoder(json, value, descriptor) {
    JsonTreeMapDecoder$static_init();
    JsonTreeDecoder.call(this, json, value, descriptor);
    this.k1g_1 = toList(value.u2());
    this.l1g_1 = imul(this.k1g_1.e1(), 2);
    this.m1g_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).k14 = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.k1g_1.d1(i);
  };
  protoOf(JsonTreeMapDecoder).zt = function (descriptor) {
    while (this.m1g_1 < (this.l1g_1 - 1 | 0)) {
      this.m1g_1 = this.m1g_1 + 1 | 0;
      return this.m1g_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).j1e = function (tag) {
    return (this.m1g_1 % 2 | 0) === 0 ? JsonPrimitive_1(tag) : getValue(this.n1(), tag);
  };
  protoOf(JsonTreeMapDecoder).jt = function (descriptor) {
  };
  function AbstractJsonLexer$appendEscape($this, lastPosition, current) {
    $this.n1g(lastPosition, current);
    return AbstractJsonLexer$appendEsc($this, current + 1 | 0);
  }
  function AbstractJsonLexer$decodedString($this, lastPosition, currentPosition) {
    $this.n1g(lastPosition, currentPosition);
    var result = $this.l17_1.toString();
    $this.l17_1.sc(0);
    return result;
  }
  function AbstractJsonLexer$takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.k17_1);
    $this.k17_1 = null;
    return this_0;
  }
  function AbstractJsonLexer$wasUnquotedString($this) {
    return !(charSequenceGet($this.o1g(), $this.i17_1 - 1 | 0) === Char$__init__impl__fq95zl(34));
  }
  function AbstractJsonLexer$appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.p1g(currentPosition);
    if (currentPosition === -1) {
      $this.y1a('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.o1g();
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var currentChar = charSequenceGet(tmp, _unary__edvuaz);
    if (currentChar === Char$__init__impl__fq95zl(117)) {
      return AbstractJsonLexer$appendHex($this, $this.o1g(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === Char$__init__impl__fq95zl(0)) {
      $this.y1a("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.l17_1.s(c);
    return currentPosition;
  }
  function AbstractJsonLexer$appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.i17_1 = startPos;
      $this.q1g();
      if (($this.i17_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.y1a('Unexpected EOF during unicode escape');
      }
      return AbstractJsonLexer$appendHex($this, source, $this.i17_1);
    }
    $this.l17_1.s(numberToChar((((AbstractJsonLexer$fromHexChar($this, source, startPos) << 12) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + AbstractJsonLexer$fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function AbstractJsonLexer$fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (Char$__init__impl__fq95zl(48) <= character ? character <= Char$__init__impl__fq95zl(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      tmp = tmp_0 - Char$toInt_impl_972ymf(this_0) | 0;
    } else if (Char$__init__impl__fq95zl(97) <= character ? character <= Char$__init__impl__fq95zl(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      tmp = (tmp_1 - Char$toInt_impl_972ymf(this_1) | 0) + 10 | 0;
    } else if (Char$__init__impl__fq95zl(65) <= character ? character <= Char$__init__impl__fq95zl(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(65);
      tmp = (tmp_2 - Char$toInt_impl_972ymf(this_2) | 0) + 10 | 0;
    } else {
      $this.y1a("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.p1g(start);
    if (current >= charSequenceLength($this.o1g()) || current === -1) {
      $this.y1a('EOF');
    }
    var tmp = $this.o1g();
    var _unary__edvuaz = current;
    current = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charSequenceGet(tmp, _unary__edvuaz);
    var tmp0_subject = Char$toInt_impl_972ymf(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = Char$__init__impl__fq95zl(116);
    if (tmp0_subject === Char$toInt_impl_972ymf(this_1)) {
      AbstractJsonLexer$consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(102);
      if (tmp0_subject === Char$toInt_impl_972ymf(this_2)) {
        AbstractJsonLexer$consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.y1a("Expected valid boolean literal prefix, but had '" + $this.z1b() + "'");
      }
    }
    return tmp_0;
  }
  function AbstractJsonLexer$consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.o1g()) - current | 0) < literalSuffix.length) {
      $this.y1a('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charCodeAt(literalSuffix, i);
        var actual = charSequenceGet($this.o1g(), current + i | 0);
        // Inline function 'kotlin.code' call
        // Inline function 'kotlin.code' call
        if (!(Char$toInt_impl_972ymf(expected) === (Char$toInt_impl_972ymf(actual) | 32))) {
          $this.y1a("Expected valid boolean literal prefix, but had '" + $this.z1b() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.i17_1 = current + literalSuffix.length | 0;
  }
  function AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -toNumber(exponentAccumulator);
        var tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer(configuration) {
    this.h17_1 = configuration;
    this.i17_1 = 0;
    this.j17_1 = new JsonPath(this.h17_1);
    this.k17_1 = null;
    this.l17_1 = StringBuilder$StringBuilder_init_$Create$_0();
  }
  protoOf(AbstractJsonLexer).q1g = function () {
  };
  protoOf(AbstractJsonLexer).o1d = function () {
    var current = this.r1g();
    var source = this.o1g();
    if (current >= charSequenceLength(source) || current === -1)
      return false;
    if (charSequenceGet(source, current) === Char$__init__impl__fq95zl(44)) {
      this.i17_1 = this.i17_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(AbstractJsonLexer).s1g = function (c) {
    return c === Char$__init__impl__fq95zl(125) || c === Char$__init__impl__fq95zl(93) || (c === Char$__init__impl__fq95zl(58) || c === Char$__init__impl__fq95zl(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).m17 = function () {
    var nextToken = this.b1c();
    if (!(nextToken === 10)) {
      this.y1a('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.o1g(), this.i17_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).v1b = function (expected) {
    var token = this.b1c();
    if (!(token === expected)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected_0 = tokenDescription(expected);
      var position = true && this.i17_1 > 0 ? this.i17_1 - 1 | 0 : this.i17_1;
      var s = this.i17_1 === charSequenceLength(this.o1g()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.o1g(), position));
      var tmp$ret$1 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
      this.y1a(tmp$ret$1, position);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).t1g = function (expected) {
    if (this.i17_1 > 0 && expected === Char$__init__impl__fq95zl(34)) {
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.i17_1;
        try {
          this.i17_1 = this.i17_1 - 1 | 0;
          tmp$ret$0 = this.z1b();
          break $l$block;
        }finally {
          this.i17_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$0;
      if (inputLiteral === 'null') {
        this.x1a("Expected string literal but 'null' literal was found", this.i17_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expectedToken = charToTokenClass(expected);
    var expected_0 = tokenDescription(expectedToken);
    var position = true && this.i17_1 > 0 ? this.i17_1 - 1 | 0 : this.i17_1;
    var s = this.i17_1 === charSequenceLength(this.o1g()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.o1g(), position));
    var tmp$ret$3 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.y1a(tmp$ret$3, position);
  };
  protoOf(AbstractJsonLexer).w1b = function () {
    var source = this.o1g();
    var cpos = this.i17_1;
    $l$loop_0: while (true) {
      cpos = this.p1g(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === Char$__init__impl__fq95zl(32) || ch === Char$__init__impl__fq95zl(10) || ch === Char$__init__impl__fq95zl(13) || ch === Char$__init__impl__fq95zl(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.i17_1 = cpos;
      return charToTokenClass(ch);
    }
    this.i17_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).p1d = function (doConsume) {
    var current = this.r1g();
    current = this.p1g(current);
    var len = charSequenceLength(this.o1g()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charCodeAt('null', i) === charSequenceGet(this.o1g(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.o1g(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.i17_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).w1d = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.p1d(doConsume) : $super.p1d.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).q1d = function (isLenient) {
    var token = this.w1b();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.z1b();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.y1b();
    }
    var string = tmp;
    this.k17_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).u1g = function () {
    this.k17_1 = null;
  };
  protoOf(AbstractJsonLexer).v1g = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.o1g();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).y1b = function () {
    if (!(this.k17_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    return this.t1d();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === Char$__init__impl__fq95zl(34))) {
      if (char === Char$__init__impl__fq95zl(92)) {
        usedAppend = true;
        currentPosition = this.p1g(AbstractJsonLexer$appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.y1a('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.n1g(lastPosition, currentPosition);
          currentPosition = this.p1g(currentPosition);
          if (currentPosition === -1) {
            this.y1a('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.v1g(lastPosition, currentPosition);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.i17_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).u1d = function () {
    var result = this.z1b();
    if (result === 'null' && AbstractJsonLexer$wasUnquotedString(this)) {
      this.y1a("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).z1b = function () {
    if (!(this.k17_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    var current = this.r1g();
    if (current >= charSequenceLength(this.o1g()) || current === -1) {
      this.y1a('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.o1g(), current));
    if (token === 1) {
      return this.y1b();
    }
    if (!(token === 0)) {
      this.y1a('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.o1g(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.o1g(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.o1g())) {
        usedAppend = true;
        this.n1g(this.i17_1, current);
        var eof = this.p1g(current);
        if (eof === -1) {
          this.i17_1 = current;
          return AbstractJsonLexer$decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.v1g(this.i17_1, current);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, this.i17_1, current);
    }
    var result = tmp;
    this.i17_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).n1g = function (fromIndex, toIndex) {
    this.l17_1.mc(this.o1g(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).s1d = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList$ArrayList_init_$Create$();
    var lastToken = this.w1b();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.z1b();
      return Unit$instance;
    }
    $l$loop: while (true) {
      lastToken = this.w1b();
      if (lastToken === 1) {
        if (allowLenientStrings)
          this.z1b();
        else
          this.t1d();
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 || tmp0_subject === 6) {
        tokenStack.c1(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last(tokenStack) === 8)) {
          this.y1a('found ] instead of }');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last(tokenStack) === 6)) {
          this.y1a('found } instead of ]');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.y1a('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.b1c();
      if (tokenStack.e1() === 0)
        return Unit$instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.o1g()) + "', currentPosition=" + this.i17_1 + ')';
  };
  protoOf(AbstractJsonLexer).r1d = function (key) {
    var processed = this.v1g(0, this.i17_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.x1a("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).x1a = function (message, position, hint) {
    throw decodingExceptionOf_0(this, message, position, this.j17_1.n1b(), hint, this.o1g());
  };
  protoOf(AbstractJsonLexer).y1a = function (message, position, hint, $super) {
    position = position === VOID ? this.i17_1 : position;
    hint = hint === VOID ? null : hint;
    return $super === VOID ? this.x1a(message, position, hint) : $super.x1a.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).y1d = function () {
    var current = this.r1g();
    current = this.p1g(current);
    if (current >= charSequenceLength(this.o1g()) || current === -1) {
      this.y1a('EOF');
    }
    var tmp;
    if (charSequenceGet(this.o1g(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.o1g())) {
        this.y1a('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = 0n;
    var exponentAccumulator = 0n;
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.o1g()))) {
      var ch = charSequenceGet(this.o1g(), current);
      if ((ch === Char$__init__impl__fq95zl(101) || ch === Char$__init__impl__fq95zl(69)) && !hasExponent) {
        if (current === start) {
          this.y1a("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current);
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45) && hasExponent) {
        if (current === start) {
          this.y1a("Unexpected symbol '-' in numeric literal", current);
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(43) && hasExponent) {
        if (current === start) {
          this.y1a("Unexpected symbol '+' in numeric literal", current);
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45)) {
        if (!(current === start)) {
          this.y1a("Unexpected symbol '-' in numeric literal", current);
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char$minus_impl_uffpsb(ch, Char$__init__impl__fq95zl(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.y1a("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current - 1 | 0);
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = exponentAccumulator;
        // Inline function 'kotlin.Long.plus' call
        var this_1 = multiply(this_0, fromInt(10));
        exponentAccumulator = add(this_1, fromInt(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.times' call
      var this_2 = accumulator;
      // Inline function 'kotlin.Long.minus' call
      var this_3 = multiply(this_2, fromInt(10));
      accumulator = subtract(this_3, fromInt(digit));
      if (accumulator > 0n) {
        this.y1a('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.y1a('Expected numeric literal', current);
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.y1a('EOF');
      }
      if (!(charSequenceGet(this.o1g(), current) === Char$__init__impl__fq95zl(34))) {
        this.y1a('Expected closing quotation mark', current);
      }
      current = current + 1 | 0;
    }
    this.i17_1 = current;
    if (hasExponent) {
      var doubleAccumulator = toNumber(accumulator) * AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > toNumber(9223372036854775807n) || doubleAccumulator < toNumber(-9223372036854775808n)) {
        this.y1a('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.y1a("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!(accumulator === -9223372036854775808n)) {
      tmp_0 = negate(accumulator);
    } else {
      this.y1a('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).s19 = function () {
    var result = this.y1d();
    var next = this.b1c();
    if (!(next === 10)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(10);
      var position = true && this.i17_1 > 0 ? this.i17_1 - 1 | 0 : this.i17_1;
      var s = this.i17_1 === charSequenceLength(this.o1g()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.o1g(), position));
      var tmp$ret$1 = "Expected input to contain a single valid number, but got '" + s + "' after it";
      this.y1a(tmp$ret$1, position);
    }
    return result;
  };
  protoOf(AbstractJsonLexer).x1d = function () {
    var current = this.r1g();
    if (current === charSequenceLength(this.o1g())) {
      this.y1a('EOF');
    }
    var tmp;
    if (charSequenceGet(this.o1g(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.i17_1 === charSequenceLength(this.o1g())) {
        this.y1a('EOF');
      }
      if (!(charSequenceGet(this.o1g(), this.i17_1) === Char$__init__impl__fq95zl(34))) {
        this.y1a('Expected closing quotation mark');
      }
      this.i17_1 = this.i17_1 + 1 | 0;
    }
    return result;
  };
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char$toInt_impl_972ymf(c) < 126) {
      // Inline function 'kotlin.code' call
      tmp = CharMappings$getInstance().x1g_1[Char$toInt_impl_972ymf(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings$getInstance().w1g_1[c] : Char$__init__impl__fq95zl(0);
  }
  var CharMappings$instance;
  function CharMappings$getInstance() {
    if (CharMappings$instance == null)
      new CharMappings();
    return CharMappings$instance;
  }
  function CharMappings$initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2ESC($this, i, Char$__init__impl__fq95zl(117));
      }
       while (inductionVariable <= 31);
    CharMappings$initC2ESC($this, 8, Char$__init__impl__fq95zl(98));
    CharMappings$initC2ESC($this, 9, Char$__init__impl__fq95zl(116));
    CharMappings$initC2ESC($this, 10, Char$__init__impl__fq95zl(110));
    CharMappings$initC2ESC($this, 12, Char$__init__impl__fq95zl(102));
    CharMappings$initC2ESC($this, 13, Char$__init__impl__fq95zl(114));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(47), Char$__init__impl__fq95zl(47));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(34), Char$__init__impl__fq95zl(34));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(92), Char$__init__impl__fq95zl(92));
  }
  function CharMappings$initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    CharMappings$initC2TC($this, 9, 3);
    CharMappings$initC2TC($this, 10, 3);
    CharMappings$initC2TC($this, 13, 3);
    CharMappings$initC2TC($this, 32, 3);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(44), 4);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(58), 5);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(123), 6);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(125), 7);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(91), 8);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(93), 9);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(34), 1);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(92), 2);
  }
  function CharMappings$initC2ESC($this, c, esc) {
    if (!(esc === Char$__init__impl__fq95zl(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(esc);
      $this.w1g_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function CharMappings$initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2ESC($this, tmp$ret$0, esc);
  }
  function CharMappings$initC2TC($this, c, cl) {
    $this.x1g_1[c] = cl;
  }
  function CharMappings$initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings$instance = this;
    this.w1g_1 = charArray(117);
    this.x1g_1 = new Int8Array(126);
    CharMappings$initEscape(this);
    CharMappings$initCharToToken(this);
  }
  function StringJsonLexerWithComments(source, configuration) {
    StringJsonLexer.call(this, source, configuration);
  }
  protoOf(StringJsonLexerWithComments).b1c = function () {
    var source = this.o1g();
    var cpos = this.r1g();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.i17_1 = cpos + 1 | 0;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).x1b = function () {
    var current = this.r1g();
    if (current >= this.o1g().length || current === -1)
      return false;
    return this.s1g(charCodeAt(this.o1g(), current));
  };
  protoOf(StringJsonLexerWithComments).n1d = function (expected) {
    var source = this.o1g();
    var current = this.r1g();
    if (current >= source.length || current === -1) {
      this.i17_1 = -1;
      this.t1g(expected);
    }
    var c = charCodeAt(source, current);
    this.i17_1 = current + 1 | 0;
    if (c === expected)
      return Unit$instance;
    else {
      this.t1g(expected);
    }
  };
  protoOf(StringJsonLexerWithComments).w1b = function () {
    var source = this.o1g();
    var cpos = this.r1g();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.i17_1 = cpos;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).r1g = function () {
    var current = this.i17_1;
    if (current === -1)
      return current;
    var source = this.o1g();
    $l$loop_1: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop_1;
      }
      if (c === Char$__init__impl__fq95zl(47) && (current + 1 | 0) < source.length) {
        var tmp0_subject = charCodeAt(source, current + 1 | 0);
        if (tmp0_subject === Char$__init__impl__fq95zl(47)) {
          current = indexOf_0(source, Char$__init__impl__fq95zl(10), current + 2 | 0);
          if (current === -1) {
            current = source.length;
          } else {
            current = current + 1 | 0;
          }
          continue $l$loop_1;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(42)) {
          current = indexOf(source, '*/', current + 2 | 0);
          if (current === -1) {
            this.i17_1 = source.length;
            this.y1a('Expected end of the block comment: "*/", but had EOF instead');
          } else {
            current = current + 2 | 0;
          }
          continue $l$loop_1;
        }
      }
      break $l$loop_1;
    }
    this.i17_1 = current;
    return current;
  };
  function StringJsonLexer(source, configuration) {
    AbstractJsonLexer.call(this, configuration);
    this.j1h_1 = source;
  }
  protoOf(StringJsonLexer).o1g = function () {
    return this.j1h_1;
  };
  protoOf(StringJsonLexer).p1g = function (position) {
    return position < this.o1g().length ? position : -1;
  };
  protoOf(StringJsonLexer).b1c = function () {
    var source = this.o1g();
    var cpos = this.i17_1;
    $l$loop: while (!(cpos === -1) && cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.i17_1 = cpos;
      return charToTokenClass(c);
    }
    this.i17_1 = source.length;
    return 10;
  };
  protoOf(StringJsonLexer).x1b = function () {
    var current = this.i17_1;
    if (current === -1)
      return false;
    var source = this.o1g();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.i17_1 = current;
      return this.s1g(c);
    }
    this.i17_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).r1g = function () {
    var current = this.i17_1;
    if (current === -1)
      return current;
    var source = this.o1g();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.i17_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).n1d = function (expected) {
    if (this.i17_1 === -1) {
      this.t1g(expected);
    }
    var source = this.o1g();
    var cpos = this.i17_1;
    $l$loop: while (cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.i17_1 = cpos;
      if (c === expected)
        return Unit$instance;
      this.t1g(expected);
    }
    this.i17_1 = -1;
    this.t1g(expected);
  };
  protoOf(StringJsonLexer).t1d = function () {
    this.n1d(Char$__init__impl__fq95zl(34));
    var current = this.i17_1;
    var closingQuote = indexOf_0(this.o1g(), Char$__init__impl__fq95zl(34), current);
    if (closingQuote === -1) {
      this.z1b();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(1);
      var position = false && this.i17_1 > 0 ? this.i17_1 - 1 | 0 : this.i17_1;
      var s = this.i17_1 === charSequenceLength(this.o1g()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.o1g(), position));
      var tmp$ret$1 = 'Expected ' + expected + ", but had '" + s + "' instead";
      this.y1a(tmp$ret$1, position);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(this.o1g(), i) === Char$__init__impl__fq95zl(92)) {
          return this.consumeString2(this.o1g(), this.i17_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.i17_1 = closingQuote + 1 | 0;
    return substring(this.o1g(), current, closingQuote);
  };
  protoOf(StringJsonLexer).v1d = function (keyToMatch, isLenient) {
    var positionSnapshot = this.i17_1;
    try {
      if (!(this.b1c() === 6))
        return null;
      var firstKey = this.q1d(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.u1g();
      if (!(this.b1c() === 5))
        return null;
      return this.q1d(isLenient);
    }finally {
      this.i17_1 = positionSnapshot;
      this.u1g();
    }
  };
  function StringJsonLexer_0(json, source) {
    return !json.v16_1.x18_1 ? new StringJsonLexer(source, json.v16_1) : new StringJsonLexerWithComments(source, json.v16_1);
  }
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.x16_1;
  }
  function createMapForCache(initialCapacity) {
    return HashMap$HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(defer$1).hr = get_isNullable;
  protoOf(defer$1).qr = get_isInline;
  protoOf(defer$1).sr = get_annotations;
  defineProp(protoOf(JsonException), 'message', function () {
    return this.e();
  });
  protoOf(JsonSerializersModuleValidator).o16 = contextual;
  //endregion
  //region block: init
  Json$static_init_state = 1;
  JsonImpl$static_init_state = 1;
  ClassDiscriminatorMode$static_init_state = 1;
  JsonObject$Companion$instance = new JsonObject$Companion();
  JsonElement$Companion$instance = new JsonElement$Companion();
  JsonArray$Companion$instance = new JsonArray$Companion();
  JsonPrimitive$Companion$instance = new JsonPrimitive$Companion();
  properties_initialized_JsonElement_kt_abxy8s = 1;
  properties_initialized_JsonNamesMap_kt_ljpf42 = 1;
  JsonPath$Tombstone$instance = new JsonPath$Tombstone();
  JsonPath$RedactedKey$instance = new JsonPath$RedactedKey();
  LexerMode$static_init_state = 1;
  StreamingJsonDecoder$static_init_state = 1;
  JsonDecoderForUnsignedTypes$static_init_state = 1;
  properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 1;
  properties_initialized_StringOps_kt_wzaea7 = 1;
  AbstractJsonTreeDecoder$static_init_state = 1;
  JsonTreeDecoder$static_init_state = 1;
  JsonTreeListDecoder$static_init_state = 1;
  JsonPrimitiveDecoder$static_init_state = 1;
  JsonTreeMapDecoder$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = JsonElementSerializer$getInstance;
  _.$_$.b = JsonArrayBuilder;
  _.$_$.c = JsonArray;
  _.$_$.d = JsonObjectBuilder;
  _.$_$.e = Json_0;
  _.$_$.f = put_1;
  _.$_$.g = put_0;
  _.$_$.h = put;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
