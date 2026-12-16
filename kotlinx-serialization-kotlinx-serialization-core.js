(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.ac;
  var initMetadataForInterface = kotlin_kotlin.$_$.fb;
  var VOID = kotlin_kotlin.$_$.d;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.k2;
  var Unit$instance = kotlin_kotlin.$_$.y2;
  var constructCallableReference = kotlin_kotlin.$_$.sa;
  var emptyList = kotlin_kotlin.$_$.q6;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.a2;
  var lazy = kotlin_kotlin.$_$.ch;
  var KProperty1 = kotlin_kotlin.$_$.ad;
  var getPropertyCallableRef = kotlin_kotlin.$_$.ya;
  var toString = kotlin_kotlin.$_$.ec;
  var initMetadataForClass = kotlin_kotlin.$_$.bb;
  var objectCreate = kotlin_kotlin.$_$.zb;
  var captureStack = kotlin_kotlin.$_$.ka;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.h4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.j4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.l4;
  var IllegalArgumentException = kotlin_kotlin.$_$.zf;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.y5;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.c3;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var THROW_CCE = kotlin_kotlin.$_$.fg;
  var isInterface = kotlin_kotlin.$_$.qb;
  var ensureNotNull = kotlin_kotlin.$_$.xg;
  var KClass = kotlin_kotlin.$_$.xc;
  var Triple = kotlin_kotlin.$_$.hg;
  var getKClass = kotlin_kotlin.$_$.vc;
  var Pair = kotlin_kotlin.$_$.cg;
  var Map$Entry = kotlin_kotlin.$_$.k5;
  var KtMap = kotlin_kotlin.$_$.m5;
  var KtMutableMap = kotlin_kotlin.$_$.p5;
  var LinkedHashMap = kotlin_kotlin.$_$.h5;
  var HashMap = kotlin_kotlin.$_$.f5;
  var KtSet = kotlin_kotlin.$_$.r5;
  var KtMutableSet = kotlin_kotlin.$_$.q5;
  var LinkedHashSet = kotlin_kotlin.$_$.i5;
  var HashSet = kotlin_kotlin.$_$.g5;
  var Collection = kotlin_kotlin.$_$.e5;
  var KtList = kotlin_kotlin.$_$.j5;
  var KtMutableList = kotlin_kotlin.$_$.n5;
  var ArrayList = kotlin_kotlin.$_$.d5;
  var copyToArray = kotlin_kotlin.$_$.n6;
  var Result = kotlin_kotlin.$_$.dg;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.bc;
  var staticInitializationFailure = kotlin_kotlin.$_$.n9;
  var equals = kotlin_kotlin.$_$.ua;
  var getStringHashCode = kotlin_kotlin.$_$.za;
  var isBlank = kotlin_kotlin.$_$.ud;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.k4;
  var toList = kotlin_kotlin.$_$.f8;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.d3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.j3;
  var toHashSet = kotlin_kotlin.$_$.c8;
  var toBooleanArray = kotlin_kotlin.$_$.a8;
  var withIndex = kotlin_kotlin.$_$.l8;
  var to = kotlin_kotlin.$_$.ih;
  var toMap = kotlin_kotlin.$_$.h8;
  var lazy_0 = kotlin_kotlin.$_$.dh;
  var contentEquals = kotlin_kotlin.$_$.z5;
  var initMetadataForObject = kotlin_kotlin.$_$.hb;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var Char = kotlin_kotlin.$_$.rf;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.o2;
  var Duration = kotlin_kotlin.$_$.lf;
  var Instant$Companion$getInstance = kotlin_kotlin.$_$.p2;
  var Uuid$Companion$getInstance = kotlin_kotlin.$_$.q2;
  var toIntOrNull = kotlin_kotlin.$_$.ye;
  var hashCode = kotlin_kotlin.$_$.ab;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var ArrayList$ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.e3;
  var HashSet$HashSet_init_$Create$_0 = kotlin_kotlin.$_$.k3;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.p3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_0 = kotlin_kotlin.$_$.q3;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.g3;
  var HashMap$HashMap_init_$Create$_0 = kotlin_kotlin.$_$.h3;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.m3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.n3;
  var isArray = kotlin_kotlin.$_$.ib;
  var coerceAtLeast = kotlin_kotlin.$_$.jc;
  var addAll = kotlin_kotlin.$_$.s5;
  var HashSet$HashSet_init_$Create$_1 = kotlin_kotlin.$_$.i3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_1 = kotlin_kotlin.$_$.o3;
  var until = kotlin_kotlin.$_$.pc;
  var step = kotlin_kotlin.$_$.oc;
  var getValue = kotlin_kotlin.$_$.y6;
  var HashMap$HashMap_init_$Create$_1 = kotlin_kotlin.$_$.f3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.l3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cb;
  var get_lastIndex = kotlin_kotlin.$_$.e7;
  var shiftLeft = kotlin_kotlin.$_$.ca;
  var countTrailingZeroBits = kotlin_kotlin.$_$.vg;
  var joinToString = kotlin_kotlin.$_$.c7;
  var toString_0 = kotlin_kotlin.$_$.hh;
  var KTypeParameter = kotlin_kotlin.$_$.bd;
  var booleanArray = kotlin_kotlin.$_$.ja;
  var emptyMap = kotlin_kotlin.$_$.r6;
  var contentHashCode = kotlin_kotlin.$_$.c6;
  var Char$Companion$getInstance = kotlin_kotlin.$_$.r2;
  var isCharArray = kotlin_kotlin.$_$.lb;
  var copyOf = kotlin_kotlin.$_$.h6;
  var DoubleCompanionObject$instance = kotlin_kotlin.$_$.g2;
  var isDoubleArray = kotlin_kotlin.$_$.nb;
  var copyOf_0 = kotlin_kotlin.$_$.j6;
  var FloatCompanionObject$instance = kotlin_kotlin.$_$.h2;
  var isFloatArray = kotlin_kotlin.$_$.ob;
  var copyOf_1 = kotlin_kotlin.$_$.k6;
  var Long$Companion$instance = kotlin_kotlin.$_$.s2;
  var isLongArray = kotlin_kotlin.$_$.x9;
  var copyOf_2 = kotlin_kotlin.$_$.f6;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.w2;
  var ULongArray$__get_size__impl__iuihob = kotlin_kotlin.$_$.m1;
  var ULongArray = kotlin_kotlin.$_$.mg;
  var ULongArray$__get_storage__impl__wn23jt = kotlin_kotlin.$_$.n1;
  var ULongArray$__init__impl__fz0jjx = kotlin_kotlin.$_$.k1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.h1;
  var IntCompanionObject$instance = kotlin_kotlin.$_$.i2;
  var isIntArray = kotlin_kotlin.$_$.pb;
  var copyOf_3 = kotlin_kotlin.$_$.m6;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.v2;
  var UIntArray$__get_size__impl__b1m232 = kotlin_kotlin.$_$.f1;
  var UIntArray = kotlin_kotlin.$_$.kg;
  var UIntArray$__get_storage__impl__setvsg = kotlin_kotlin.$_$.g1;
  var UIntArray$__init__impl__z8af7q = kotlin_kotlin.$_$.d1;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.a1;
  var ShortCompanionObject$instance = kotlin_kotlin.$_$.j2;
  var isShortArray = kotlin_kotlin.$_$.sb;
  var copyOf_4 = kotlin_kotlin.$_$.e6;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.x2;
  var UShortArray$__get_size__impl__gijssl = kotlin_kotlin.$_$.t1;
  var UShortArray = kotlin_kotlin.$_$.og;
  var UShortArray$__get_storage__impl__odbr99 = kotlin_kotlin.$_$.u1;
  var UShortArray$__init__impl__g8f5o3 = kotlin_kotlin.$_$.r1;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.o1;
  var ByteCompanionObject$instance = kotlin_kotlin.$_$.f2;
  var isByteArray = kotlin_kotlin.$_$.kb;
  var copyOf_5 = kotlin_kotlin.$_$.i6;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.u2;
  var UByteArray$__get_size__impl__g71o8f = kotlin_kotlin.$_$.y;
  var UByteArray = kotlin_kotlin.$_$.ig;
  var UByteArray$__get_storage__impl__n13fgz = kotlin_kotlin.$_$.z;
  var UByteArray$__init__impl__r6hmvd = kotlin_kotlin.$_$.v;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var BooleanCompanionObject$instance = kotlin_kotlin.$_$.e2;
  var isBooleanArray = kotlin_kotlin.$_$.jb;
  var copyOf_6 = kotlin_kotlin.$_$.g6;
  var charArray = kotlin_kotlin.$_$.ma;
  var ULongArray$__init__impl__fz0jjx_0 = kotlin_kotlin.$_$.j1;
  var ULongArray$set_impl_iwotcp = kotlin_kotlin.$_$.l1;
  var UIntArray$__init__impl__z8af7q_0 = kotlin_kotlin.$_$.c1;
  var UIntArray$set_impl_3sgnlc = kotlin_kotlin.$_$.e1;
  var UShortArray$__init__impl__g8f5o3_0 = kotlin_kotlin.$_$.q1;
  var UShortArray$set_impl_qqk3fn = kotlin_kotlin.$_$.s1;
  var UByteArray$__init__impl__r6hmvd_0 = kotlin_kotlin.$_$.w;
  var UByteArray$set_impl_eufua5 = kotlin_kotlin.$_$.x;
  var trimIndent = kotlin_kotlin.$_$.if;
  var charSequenceLength = kotlin_kotlin.$_$.pa;
  var lastOrNull = kotlin_kotlin.$_$.g7;
  var get_lastIndex_0 = kotlin_kotlin.$_$.f7;
  var ULong = kotlin_kotlin.$_$.ng;
  var UInt = kotlin_kotlin.$_$.lg;
  var UByte = kotlin_kotlin.$_$.jg;
  var UShort = kotlin_kotlin.$_$.pg;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.eh;
  var get_js = kotlin_kotlin.$_$.ub;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.m2;
  var findAssociatedObject = kotlin_kotlin.$_$.b;
  var get_indices = kotlin_kotlin.$_$.a7;
  var get_indices_0 = kotlin_kotlin.$_$.z6;
  var Unit = kotlin_kotlin.$_$.qg;
  var Instant = kotlin_kotlin.$_$.mf;
  var Uuid = kotlin_kotlin.$_$.of;
  var mapOf = kotlin_kotlin.$_$.n7;
  var Result$Companion$instance = kotlin_kotlin.$_$.t2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.wg;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PolymorphicSerializer, 'PolymorphicSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException$SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(elementNames$$inlined$Iterable$1);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(PrimitiveKind$BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(PolymorphicKind$SEALED, 'SEALED', VOID, PolymorphicKind);
  initMetadataForObject(PolymorphicKind$OPEN, 'OPEN', VOID, PolymorphicKind);
  initMetadataForObject(SerialKind$ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(SerialKind$CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(StructureKind$CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(StructureKind$LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(StructureKind$MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(StructureKind$OBJECT, 'OBJECT', VOID, StructureKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.kq(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.ut(descriptor, index, deserializer, previousValue) : $super.ut.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(InstantSerializer, 'InstantSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UuidSerializer, 'UuidSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashSetClassDesc, 'HashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(LinkedHashSetClassDesc, 'LinkedHashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(HashMapClassDesc, 'HashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashSetSerializer, 'HashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(LinkedHashSetSerializer, 'LinkedHashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(HashMapSerializer, 'HashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(ElementMarker$Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(SerializerFactory, 'SerializerFactory');
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(MapEntrySerializer$MapEntry, 'MapEntry', VOID, VOID, [Map$Entry]);
  initMetadataForClass(KeyValueSerializer, 'KeyValueSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(MapEntrySerializer_0, 'MapEntrySerializer', VOID, KeyValueSerializer);
  initMetadataForClass(PairSerializer_0, 'PairSerializer', VOID, KeyValueSerializer);
  initMetadataForClass(TripleSerializer_0, 'TripleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(ContextualProvider$Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(ContextualProvider$WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.m16(kClass, SerializersModuleCollector$SerializersModuleCollector$contextual$lambda(serializer));
  }
  initMetadataForInterface(SerializersModuleCollector, 'SerializersModuleCollector');
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  initMetadataForClass(createCache$1);
  initMetadataForClass(createParametrizedCache$1);
  //endregion
  function KSerializer() {
  }
  function DeserializationStrategy() {
  }
  function findPolymorphicSerializer(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.lq(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(klassName, _this__u8e3s4.mq());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.vq('type', serializer_0(StringCompanionObject$instance).jq());
      $this$buildSerialDescriptor.vq('value', buildSerialDescriptor('kotlinx.serialization.Polymorphic<' + this$0.wq_1.o() + '>', SerialKind$CONTEXTUAL$getInstance(), []));
      $this$buildSerialDescriptor.pq_1 = this$0.xq_1;
      return Unit$instance;
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this$0) {
    return function () {
      var tmp = PolymorphicKind$OPEN$getInstance();
      return withContext(buildSerialDescriptor('kotlinx.serialization.Polymorphic', tmp, [], PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0)), this$0.wq_1);
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz() {
    return constructCallableReference(function (p0) {
      return p0.jq();
    }, 1, 0, 1);
  }
  function PolymorphicSerializer(baseClass) {
    AbstractPolymorphicSerializer.call(this);
    this.wq_1 = baseClass;
    this.xq_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.yq_1 = lazy(tmp, PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this));
  }
  protoOf(PolymorphicSerializer).mq = function () {
    return this.wq_1;
  };
  protoOf(PolymorphicSerializer).jq = function () {
    var tmp0 = this.yq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz(), null);
    return tmp0.n1();
  };
  protoOf(PolymorphicSerializer).toString = function () {
    return 'kotlinx.serialization.PolymorphicSerializer(baseClass: ' + toString(this.wq_1) + ')';
  };
  function UnknownFieldException$UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException$UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException$UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException$UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException$SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    var tmp0_message = missingFields.e1() === 1 ? "Field '" + missingFields.d1(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing";
    MissingFieldException.call($this, tmp0_message, null, missingFields, serialName);
    return $this;
  }
  function MissingFieldException$MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException$MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(message, cause, missingFields, serialName) {
    SerializationException$SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.zq_1 = missingFields;
    this.ar_1 = serialName;
  }
  protoOf(MissingFieldException).br = function (newMessage) {
    return new MissingFieldException(newMessage, this, this.zq_1, this.ar_1);
  };
  function SerializationException$SerializationException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$() {
    var tmp = SerializationException$SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException$SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function serializer(_this__u8e3s4, type) {
    var tmp0_elvis_lhs = serializerByKTypeImpl(_this__u8e3s4, type, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      platformSpecificSerializerNotRegistered(kclass(type));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function serializerByKTypeImpl(_this__u8e3s4, type, failOnMissingTypeArgSerializer) {
    var rootClass = kclass(type);
    var isNullable = type.l();
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.k();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = typeOrThrow(item);
      destination.c1(tmp$ret$2);
    }
    var typeArguments = destination;
    var tmp;
    if (typeArguments.r()) {
      var tmp_0;
      if (isInterface_0(rootClass) && !(_this__u8e3s4.dr(rootClass) == null)) {
        tmp_0 = null;
      } else {
        tmp_0 = findCachedSerializer(rootClass, isNullable);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (_this__u8e3s4.cr()) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.Result.getOrNull' call
        var this_1 = findParametrizedCachedSerializer(rootClass, typeArguments, isNullable);
        tmp_1 = Result$__get_isFailure__impl__57ml9p(this_1) ? null : Result$__get_value__impl__988e58(this_1);
      }
      tmp = tmp_1;
    }
    var cachedSerializer = tmp;
    if (!(cachedSerializer == null))
      return cachedSerializer;
    var tmp_2;
    if (typeArguments.r()) {
      var tmp0_elvis_lhs = serializerOrNull(rootClass);
      var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? _this__u8e3s4.dr(rootClass) : tmp0_elvis_lhs;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_3 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      tmp_2 = tmp_3;
    } else {
      var tmp2_elvis_lhs = serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer);
      var tmp_4;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_4 = tmp2_elvis_lhs;
      }
      var serializers = tmp_4;
      var tmp3_elvis_lhs = parametrizedSerializerOrNull(rootClass, serializers, serializerByKTypeImpl$lambda(typeArguments));
      var tmp4_elvis_lhs = tmp3_elvis_lhs == null ? _this__u8e3s4.er(rootClass, serializers) : tmp3_elvis_lhs;
      var tmp_5;
      if (tmp4_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_5 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_5 = tmp4_elvis_lhs;
      }
      tmp_2 = tmp_5;
    }
    var contextualSerializer = tmp_2;
    var tmp_6;
    if (contextualSerializer == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_6 = isInterface(contextualSerializer, KSerializer) ? contextualSerializer : THROW_CCE();
    }
    var tmp6_safe_receiver = tmp_6;
    return tmp6_safe_receiver == null ? null : nullable(tmp6_safe_receiver, isNullable);
  }
  function serializerOrNull(_this__u8e3s4) {
    var tmp0_elvis_lhs = compiledSerializerImpl(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? builtinSerializerOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer) {
    var tmp;
    if (failOnMissingTypeArgSerializer) {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s = typeArguments.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = serializer(_this__u8e3s4, item);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s_0 = typeArguments.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        var tmp0_elvis_lhs = serializerOrNull_0(_this__u8e3s4, item_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var tmp$ret$5 = tmp_0;
        destination_0.c1(tmp$ret$5);
      }
      tmp = destination_0;
    }
    var serializers = tmp;
    return serializers;
  }
  function parametrizedSerializerOrNull(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp0_elvis_lhs = builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray);
    return tmp0_elvis_lhs == null ? compiledParametrizedSerializer(_this__u8e3s4, serializers) : tmp0_elvis_lhs;
  }
  function nullable(_this__u8e3s4, shouldBeNullable) {
    if (shouldBeNullable)
      return get_nullable(_this__u8e3s4);
    return isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
  }
  function serializerOrNull_0(_this__u8e3s4, type) {
    return serializerByKTypeImpl(_this__u8e3s4, type, false);
  }
  function builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp;
    if (_this__u8e3s4.equals(getKClass(Collection)) || _this__u8e3s4.equals(getKClass(KtList)) || (_this__u8e3s4.equals(getKClass(KtMutableList)) || _this__u8e3s4.equals(getKClass(ArrayList)))) {
      tmp = new ArrayListSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashSet))) {
      tmp = new HashSetSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(KtSet)) || (_this__u8e3s4.equals(getKClass(KtMutableSet)) || _this__u8e3s4.equals(getKClass(LinkedHashSet)))) {
      tmp = new LinkedHashSetSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashMap))) {
      tmp = new HashMapSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(KtMap)) || (_this__u8e3s4.equals(getKClass(KtMutableMap)) || _this__u8e3s4.equals(getKClass(LinkedHashMap)))) {
      tmp = new LinkedHashMapSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Map$Entry))) {
      tmp = MapEntrySerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Pair))) {
      tmp = PairSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Triple))) {
      tmp = TripleSerializer(serializers.d1(0), serializers.d1(1), serializers.d1(2));
    } else {
      var tmp_0;
      if (isReferenceArray(_this__u8e3s4)) {
        var tmp_1 = ensureNotNull(elementClassifierIfArray());
        tmp_0 = ArraySerializer(isInterface(tmp_1, KClass) ? tmp_1 : THROW_CCE(), serializers.d1(0));
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function compiledParametrizedSerializer(_this__u8e3s4, serializers) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(serializers);
    return constructSerializerForGivenTypeArgs(_this__u8e3s4, tmp$ret$0.slice());
  }
  function serializerByKTypeImpl$lambda($typeArguments) {
    return function () {
      return $typeArguments.d1(0).j();
    };
  }
  function get_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE;
  }
  var SERIALIZERS_CACHE;
  function get_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE_NULLABLE;
  }
  var SERIALIZERS_CACHE_NULLABLE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  function findCachedSerializer(clazz, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp0_safe_receiver = get_SERIALIZERS_CACHE().fr(clazz);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlinx.serialization.internal.cast' call
        tmp_0 = isInterface(tmp0_safe_receiver, KSerializer) ? tmp0_safe_receiver : THROW_CCE();
      }
      tmp = tmp_0;
    } else {
      tmp = get_SERIALIZERS_CACHE_NULLABLE().fr(clazz);
    }
    return tmp;
  }
  function findParametrizedCachedSerializer(clazz, types, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp_0 = get_PARAMETRIZED_SERIALIZERS_CACHE().gr(clazz, types);
      tmp = new Result(tmp_0) instanceof Result ? tmp_0 : THROW_CCE();
    } else {
      tmp = get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE().gr(clazz, types);
    }
    return tmp;
  }
  function SERIALIZERS_CACHE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SERIALIZERS_CACHE_NULLABLE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_nullable(tmp1_safe_receiver);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_0 = isInterface(tmp2_safe_receiver, KSerializer) ? tmp2_safe_receiver : THROW_CCE();
    }
    return tmp_0;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    return parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda(types));
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda($types) {
    return function () {
      return $types.d1(0).j();
    };
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    var tmp0_safe_receiver = parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda(types));
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_nullable(tmp0_safe_receiver);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, KSerializer) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda($types) {
    return function () {
      return $types.d1(0).j();
    };
  }
  var properties_initialized_SerializersCache_kt_q8kf25;
  function _init_properties_SerializersCache_kt__hgwi2p() {
    var state = properties_initialized_SerializersCache_kt_q8kf25;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersCache_kt_q8kf25 = 0;
    try {
      SERIALIZERS_CACHE = createCache(SERIALIZERS_CACHE$lambda);
      SERIALIZERS_CACHE_NULLABLE = createCache(SERIALIZERS_CACHE_NULLABLE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersCache_kt_q8kf25 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.jq().hr()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer_0(_this__u8e3s4) {
    return StringSerializer$getInstance();
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function serializer_1(_this__u8e3s4) {
    return ULongSerializer$getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return UIntSerializer$getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return UByteSerializer$getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return UShortSerializer$getInstance();
  }
  function MapEntrySerializer(keySerializer, valueSerializer) {
    return new MapEntrySerializer_0(keySerializer, valueSerializer);
  }
  function PairSerializer(keySerializer, valueSerializer) {
    return new PairSerializer_0(keySerializer, valueSerializer);
  }
  function TripleSerializer(aSerializer, bSerializer, cSerializer) {
    return new TripleSerializer_0(aSerializer, bSerializer, cSerializer);
  }
  function ArraySerializer(kClass, elementSerializer) {
    return new ReferenceArraySerializer(kClass, elementSerializer);
  }
  function serializer_5(_this__u8e3s4) {
    return LongSerializer$getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return IntSerializer$getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return ByteSerializer$getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return ShortSerializer$getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return CharSerializer$getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer$getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return DoubleSerializer$getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer$getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return FloatSerializer$getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer$getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer$getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer$getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer$getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer$getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer$getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer$getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer$getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer$getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return BooleanSerializer$getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer$getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return UnitSerializer$getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer$getInstance();
  }
  function serializer_14(_this__u8e3s4) {
    return DurationSerializer$getInstance();
  }
  function serializer_15(_this__u8e3s4) {
    return InstantSerializer$getInstance();
  }
  function serializer_16(_this__u8e3s4) {
    return UuidSerializer$getInstance();
  }
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.dr(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.jq();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.mr_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.ir_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function ContextDescriptor(original, kClass) {
    this.lr_1 = original;
    this.mr_1 = kClass;
    this.nr_1 = this.lr_1.or() + '<' + this.mr_1.o() + '>';
  }
  protoOf(ContextDescriptor).or = function () {
    return this.nr_1;
  };
  protoOf(ContextDescriptor).equals = function (other) {
    var tmp0_elvis_lhs = other instanceof ContextDescriptor ? other : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var another = tmp;
    return equals(this.lr_1, another.lr_1) && another.mr_1.equals(this.mr_1);
  };
  protoOf(ContextDescriptor).hashCode = function () {
    var result = this.mr_1.hashCode();
    result = imul(31, result) + getStringHashCode(this.nr_1) | 0;
    return result;
  };
  protoOf(ContextDescriptor).toString = function () {
    return 'ContextDescriptor(kClass: ' + toString(this.mr_1) + ', original: ' + toString(this.lr_1) + ')';
  };
  protoOf(ContextDescriptor).pr = function () {
    return this.lr_1.pr();
  };
  protoOf(ContextDescriptor).hr = function () {
    return this.lr_1.hr();
  };
  protoOf(ContextDescriptor).qr = function () {
    return this.lr_1.qr();
  };
  protoOf(ContextDescriptor).rr = function () {
    return this.lr_1.rr();
  };
  protoOf(ContextDescriptor).sr = function () {
    return this.lr_1.sr();
  };
  protoOf(ContextDescriptor).tr = function (index) {
    return this.lr_1.tr(index);
  };
  protoOf(ContextDescriptor).ur = function (name) {
    return this.lr_1.ur(name);
  };
  protoOf(ContextDescriptor).vr = function (index) {
    return this.lr_1.vr(index);
  };
  protoOf(ContextDescriptor).wr = function (index) {
    return this.lr_1.wr(index);
  };
  protoOf(ContextDescriptor).xr = function (index) {
    return this.lr_1.xr(index);
  };
  function withContext(_this__u8e3s4, context) {
    return new ContextDescriptor(_this__u8e3s4, context);
  }
  function SerialDescriptor() {
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
  }
  function elementNames$1($this_elementNames) {
    this.zr_1 = $this_elementNames;
    this.yr_1 = $this_elementNames.rr();
  }
  protoOf(elementNames$1).u = function () {
    return this.yr_1 > 0;
  };
  protoOf(elementNames$1).v = function () {
    var tmp = this.zr_1.rr();
    var _unary__edvuaz = this.yr_1;
    this.yr_1 = _unary__edvuaz - 1 | 0;
    return this.zr_1.tr(tmp - _unary__edvuaz | 0);
  };
  function elementNames$$inlined$Iterable$1($this_elementNames) {
    this.as_1 = $this_elementNames;
  }
  protoOf(elementNames$$inlined$Iterable$1).t = function () {
    return new elementNames$1(this.as_1);
  };
  function elementDescriptors$1($this_elementDescriptors) {
    this.cs_1 = $this_elementDescriptors;
    this.bs_1 = $this_elementDescriptors.rr();
  }
  protoOf(elementDescriptors$1).u = function () {
    return this.bs_1 > 0;
  };
  protoOf(elementDescriptors$1).v = function () {
    var tmp = this.cs_1.rr();
    var _unary__edvuaz = this.bs_1;
    this.bs_1 = _unary__edvuaz - 1 | 0;
    return this.cs_1.wr(tmp - _unary__edvuaz | 0);
  };
  function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
    this.ds_1 = $this_elementDescriptors;
  }
  protoOf(elementDescriptors$$inlined$Iterable$1).t = function () {
    return new elementDescriptors$1(this.ds_1);
  };
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function buildClassSerialDescriptor(serialName, typeParameters, builderAction) {
    var tmp;
    if (builderAction === VOID) {
      tmp = buildClassSerialDescriptor$lambda;
    } else {
      tmp = builderAction;
    }
    builderAction = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builderAction(sdBuilder);
    return new SerialDescriptorImpl(serialName, StructureKind$CLASS$getInstance(), sdBuilder.qq_1.e1(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.nq_1 = serialName;
    this.oq_1 = false;
    this.pq_1 = emptyList();
    this.qq_1 = ArrayList$ArrayList_init_$Create$_0();
    this.rq_1 = HashSet$HashSet_init_$Create$();
    this.sq_1 = ArrayList$ArrayList_init_$Create$_0();
    this.tq_1 = ArrayList$ArrayList_init_$Create$_0();
    this.uq_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(ClassSerialDescriptorBuilder).es = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    if (!this.rq_1.c1(elementName)) {
      var message = "Element with name '" + elementName + "' is already registered in " + this.nq_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.qq_1.c1(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.sq_1.c1(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.tq_1.c1(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.uq_1.c1(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).vq = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.es(elementName, descriptor, annotations, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.es.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!!equals(kind, StructureKind$CLASS$getInstance())) {
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.qq_1.e1(), toList(typeParameters), sdBuilder);
  }
  function SerialDescriptorImpl$_get__hashCode__18ueju($this) {
    var tmp0 = $this.qs_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm(), null);
    return tmp0.n1();
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.ps_1);
    };
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm() {
    return constructCallableReference(function (p0) {
      return SerialDescriptorImpl$_get__hashCode__18ueju(p0);
    }, 1, 0, 2);
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.fs_1 = serialName;
    this.gs_1 = kind;
    this.hs_1 = elementsCount;
    this.is_1 = builder.pq_1;
    this.js_1 = toHashSet(builder.qq_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.qq_1;
    this.ks_1 = copyToArray(this_0);
    this.ls_1 = compactArray(builder.sq_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.tq_1;
    this.ms_1 = copyToArray(this_1);
    this.ns_1 = toBooleanArray(builder.uq_1);
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.ks_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$4 = to(item.fg_1, item.eg_1);
      destination.c1(tmp$ret$4);
    }
    this.os_1 = toMap(destination);
    this.ps_1 = compactArray(typeParameters);
    this.qs_1 = lazy_0(SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).or = function () {
    return this.fs_1;
  };
  protoOf(SerialDescriptorImpl).pr = function () {
    return this.gs_1;
  };
  protoOf(SerialDescriptorImpl).rr = function () {
    return this.hs_1;
  };
  protoOf(SerialDescriptorImpl).sr = function () {
    return this.is_1;
  };
  protoOf(SerialDescriptorImpl).rs = function () {
    return this.js_1;
  };
  protoOf(SerialDescriptorImpl).tr = function (index) {
    return getChecked(this.ks_1, index);
  };
  protoOf(SerialDescriptorImpl).ur = function (name) {
    var tmp0_elvis_lhs = this.os_1.t2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).vr = function (index) {
    return getChecked(this.ms_1, index);
  };
  protoOf(SerialDescriptorImpl).wr = function (index) {
    return getChecked(this.ls_1, index);
  };
  protoOf(SerialDescriptorImpl).xr = function (index) {
    return getChecked_0(this.ns_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.or() === other.or())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.ps_1, other.ps_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.rr() === other.rr())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.rr();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.wr(index).or() === other.wr(index).or())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.wr(index).pr(), other.wr(index).pr())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return SerialDescriptorImpl$_get__hashCode__18ueju(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    return toStringImpl(this);
  };
  function buildClassSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function buildSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var PrimitiveKind$BOOLEAN$instance;
  function PrimitiveKind$BOOLEAN$getInstance() {
    if (PrimitiveKind$BOOLEAN$instance == null)
      new PrimitiveKind$BOOLEAN();
    return PrimitiveKind$BOOLEAN$instance;
  }
  var PrimitiveKind$BYTE$instance;
  function PrimitiveKind$BYTE$getInstance() {
    if (PrimitiveKind$BYTE$instance == null)
      new PrimitiveKind$BYTE();
    return PrimitiveKind$BYTE$instance;
  }
  var PrimitiveKind$CHAR$instance;
  function PrimitiveKind$CHAR$getInstance() {
    if (PrimitiveKind$CHAR$instance == null)
      new PrimitiveKind$CHAR();
    return PrimitiveKind$CHAR$instance;
  }
  var PrimitiveKind$SHORT$instance;
  function PrimitiveKind$SHORT$getInstance() {
    if (PrimitiveKind$SHORT$instance == null)
      new PrimitiveKind$SHORT();
    return PrimitiveKind$SHORT$instance;
  }
  var PrimitiveKind$INT$instance;
  function PrimitiveKind$INT$getInstance() {
    if (PrimitiveKind$INT$instance == null)
      new PrimitiveKind$INT();
    return PrimitiveKind$INT$instance;
  }
  var PrimitiveKind$LONG$instance;
  function PrimitiveKind$LONG$getInstance() {
    if (PrimitiveKind$LONG$instance == null)
      new PrimitiveKind$LONG();
    return PrimitiveKind$LONG$instance;
  }
  var PrimitiveKind$FLOAT$instance;
  function PrimitiveKind$FLOAT$getInstance() {
    if (PrimitiveKind$FLOAT$instance == null)
      new PrimitiveKind$FLOAT();
    return PrimitiveKind$FLOAT$instance;
  }
  var PrimitiveKind$DOUBLE$instance;
  function PrimitiveKind$DOUBLE$getInstance() {
    if (PrimitiveKind$DOUBLE$instance == null)
      new PrimitiveKind$DOUBLE();
    return PrimitiveKind$DOUBLE$instance;
  }
  var PrimitiveKind$STRING$instance;
  function PrimitiveKind$STRING$getInstance() {
    if (PrimitiveKind$STRING$instance == null)
      new PrimitiveKind$STRING();
    return PrimitiveKind$STRING$instance;
  }
  function PrimitiveKind$BOOLEAN() {
    PrimitiveKind$BOOLEAN$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$BYTE() {
    PrimitiveKind$BYTE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$CHAR() {
    PrimitiveKind$CHAR$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$SHORT() {
    PrimitiveKind$SHORT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$INT() {
    PrimitiveKind$INT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$LONG() {
    PrimitiveKind$LONG$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$FLOAT() {
    PrimitiveKind$FLOAT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$DOUBLE() {
    PrimitiveKind$DOUBLE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$STRING() {
    PrimitiveKind$STRING$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  var PolymorphicKind$SEALED$instance;
  function PolymorphicKind$SEALED$getInstance() {
    if (PolymorphicKind$SEALED$instance == null)
      new PolymorphicKind$SEALED();
    return PolymorphicKind$SEALED$instance;
  }
  var PolymorphicKind$OPEN$instance;
  function PolymorphicKind$OPEN$getInstance() {
    if (PolymorphicKind$OPEN$instance == null)
      new PolymorphicKind$OPEN();
    return PolymorphicKind$OPEN$instance;
  }
  function PolymorphicKind$SEALED() {
    PolymorphicKind$SEALED$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind$OPEN() {
    PolymorphicKind$OPEN$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  var SerialKind$ENUM$instance;
  function SerialKind$ENUM$getInstance() {
    if (SerialKind$ENUM$instance == null)
      new SerialKind$ENUM();
    return SerialKind$ENUM$instance;
  }
  var SerialKind$CONTEXTUAL$instance;
  function SerialKind$CONTEXTUAL$getInstance() {
    if (SerialKind$CONTEXTUAL$instance == null)
      new SerialKind$CONTEXTUAL();
    return SerialKind$CONTEXTUAL$instance;
  }
  function SerialKind$ENUM() {
    SerialKind$ENUM$instance = this;
    SerialKind.call(this);
  }
  function SerialKind$CONTEXTUAL() {
    SerialKind$CONTEXTUAL$instance = this;
    SerialKind.call(this);
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).o());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  var StructureKind$CLASS$instance;
  function StructureKind$CLASS$getInstance() {
    if (StructureKind$CLASS$instance == null)
      new StructureKind$CLASS();
    return StructureKind$CLASS$instance;
  }
  var StructureKind$LIST$instance;
  function StructureKind$LIST$getInstance() {
    if (StructureKind$LIST$instance == null)
      new StructureKind$LIST();
    return StructureKind$LIST$instance;
  }
  var StructureKind$MAP$instance;
  function StructureKind$MAP$getInstance() {
    if (StructureKind$MAP$instance == null)
      new StructureKind$MAP();
    return StructureKind$MAP$instance;
  }
  var StructureKind$OBJECT$instance;
  function StructureKind$OBJECT$getInstance() {
    if (StructureKind$OBJECT$instance == null)
      new StructureKind$OBJECT();
    return StructureKind$OBJECT$instance;
  }
  function StructureKind$CLASS() {
    StructureKind$CLASS$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$LIST() {
    StructureKind$LIST$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$MAP() {
    StructureKind$MAP$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$OBJECT() {
    StructureKind$OBJECT$instance = this;
    StructureKind.call(this);
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  var AbstractDecoder$static_init_state;
  function AbstractDecoder$static_init() {
    var state = AbstractDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractDecoder);
    }
    AbstractDecoder$static_init_state = 0;
  }
  function AbstractDecoder() {
    AbstractDecoder$static_init();
  }
  protoOf(AbstractDecoder).ss = function () {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).ts = function () {
    return true;
  };
  protoOf(AbstractDecoder).us = function () {
    return null;
  };
  protoOf(AbstractDecoder).vs = function () {
    var tmp = this.ss();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ws = function () {
    var tmp = this.ss();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).xs = function () {
    var tmp = this.ss();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ys = function () {
    var tmp = this.ss();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).zs = function () {
    var tmp = this.ss();
    return typeof tmp === 'bigint' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).at = function () {
    var tmp = this.ss();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).bt = function () {
    var tmp = this.ss();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ct = function () {
    var tmp = this.ss();
    return tmp instanceof Char ? tmp.x1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).dt = function () {
    var tmp = this.ss();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).et = function (enumDescriptor) {
    var tmp = this.ss();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ft = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).gt = function (deserializer, previousValue) {
    return this.ht(deserializer);
  };
  protoOf(AbstractDecoder).it = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).jt = function (descriptor) {
  };
  protoOf(AbstractDecoder).kt = function (descriptor, index) {
    return this.vs();
  };
  protoOf(AbstractDecoder).lt = function (descriptor, index) {
    return this.ws();
  };
  protoOf(AbstractDecoder).mt = function (descriptor, index) {
    return this.xs();
  };
  protoOf(AbstractDecoder).nt = function (descriptor, index) {
    return this.ys();
  };
  protoOf(AbstractDecoder).ot = function (descriptor, index) {
    return this.zs();
  };
  protoOf(AbstractDecoder).pt = function (descriptor, index) {
    return this.at();
  };
  protoOf(AbstractDecoder).qt = function (descriptor, index) {
    return this.bt();
  };
  protoOf(AbstractDecoder).rt = function (descriptor, index) {
    return this.ct();
  };
  protoOf(AbstractDecoder).st = function (descriptor, index) {
    return this.dt();
  };
  protoOf(AbstractDecoder).tt = function (descriptor, index) {
    return this.ft(descriptor.wr(index));
  };
  protoOf(AbstractDecoder).ut = function (descriptor, index, deserializer, previousValue) {
    return this.gt(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).wt = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.jq().hr();
    var tmp;
    if (isNullabilitySupported || this.ts()) {
      tmp = this.gt(deserializer, previousValue);
    } else {
      tmp = this.us();
    }
    return tmp;
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function AbstractPolymorphicSerializer$decodeSequentially($this, compositeDecoder) {
    var klassName = compositeDecoder.st($this.jq(), 0);
    var serializer = findPolymorphicSerializer($this, compositeDecoder, klassName);
    return compositeDecoder.vt($this.jq(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).kq = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.jq();
    var composite = decoder.it(descriptor);
    var tmp$ret$1;
    $l$block: {
      var klassName = null;
      var value = null;
      if (composite.yt()) {
        tmp$ret$1 = AbstractPolymorphicSerializer$decodeSequentially(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.zt(this.jq());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.st(this.jq(), index);
            break;
          case 1:
            var tmp0 = klassName;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0 == null) {
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = tmp0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer(this, composite, klassName);
            value = composite.vt(this.jq(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp0_0 = value;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0_0 == null) {
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = tmp0_0;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$1 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$1;
    composite.jt(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).lq = function (decoder, klassName) {
    return decoder.xt().bu(this.mq(), klassName);
  };
  function throwSubtypeNotRegistered(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.o() + "'";
    throw SerializationException$SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.o() + "' has to be sealed and '@Serializable'."));
  }
  var NothingSerializer$instance;
  function NothingSerializer$getInstance() {
    if (NothingSerializer$instance == null)
      new NothingSerializer_0();
    return NothingSerializer$instance;
  }
  function NothingSerializer_0() {
    NothingSerializer$instance = this;
    this.cu_1 = NothingSerialDescriptor$getInstance();
  }
  protoOf(NothingSerializer_0).jq = function () {
    return this.cu_1;
  };
  protoOf(NothingSerializer_0).kq = function (decoder) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var DurationSerializer$instance;
  function DurationSerializer$getInstance() {
    if (DurationSerializer$instance == null)
      new DurationSerializer();
    return DurationSerializer$instance;
  }
  function DurationSerializer() {
    DurationSerializer$instance = this;
    this.du_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', PrimitiveKind$STRING$getInstance());
  }
  protoOf(DurationSerializer).jq = function () {
    return this.du_1;
  };
  protoOf(DurationSerializer).eu = function (decoder) {
    return Duration$Companion$getInstance().ym(decoder.dt());
  };
  protoOf(DurationSerializer).kq = function (decoder) {
    return new Duration(this.eu(decoder));
  };
  var InstantSerializer$instance;
  function InstantSerializer$getInstance() {
    if (InstantSerializer$instance == null)
      new InstantSerializer();
    return InstantSerializer$instance;
  }
  function InstantSerializer() {
    InstantSerializer$instance = this;
    this.fu_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Instant', PrimitiveKind$STRING$getInstance());
  }
  protoOf(InstantSerializer).jq = function () {
    return this.fu_1;
  };
  protoOf(InstantSerializer).kq = function (decoder) {
    return Instant$Companion$getInstance().jn(decoder.dt());
  };
  var UuidSerializer$instance;
  function UuidSerializer$getInstance() {
    if (UuidSerializer$instance == null)
      new UuidSerializer();
    return UuidSerializer$instance;
  }
  function UuidSerializer() {
    UuidSerializer$instance = this;
    this.gu_1 = new PrimitiveSerialDescriptor_0('kotlin.uuid.Uuid', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UuidSerializer).jq = function () {
    return this.gu_1;
  };
  protoOf(UuidSerializer).kq = function (decoder) {
    return Uuid$Companion$getInstance().qo(decoder.dt());
  };
  function CachedNames() {
  }
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).or = function () {
    return 'kotlin.collections.ArrayList';
  };
  function HashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(HashSetClassDesc).or = function () {
    return 'kotlin.collections.HashSet';
  };
  function LinkedHashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(LinkedHashSetClassDesc).or = function () {
    return 'kotlin.collections.LinkedHashSet';
  };
  function HashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.HashMap', keyDesc, valueDesc);
  }
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).or = function () {
    return 'kotlin.Array';
  };
  function ListLikeDescriptor(elementDescriptor) {
    this.ju_1 = elementDescriptor;
    this.ku_1 = 1;
  }
  protoOf(ListLikeDescriptor).pr = function () {
    return StructureKind$LIST$getInstance();
  };
  protoOf(ListLikeDescriptor).rr = function () {
    return this.ku_1;
  };
  protoOf(ListLikeDescriptor).tr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return index.toString();
  };
  protoOf(ListLikeDescriptor).ur = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(ListLikeDescriptor).xr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return false;
  };
  protoOf(ListLikeDescriptor).vr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return emptyList();
  };
  protoOf(ListLikeDescriptor).wr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return this.ju_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.ju_1, other.ju_1) && this.or() === other.or())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.ju_1), 31) + getStringHashCode(this.or()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.or() + '(' + toString(this.ju_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.pu_1 = serialName;
    this.qu_1 = keyDescriptor;
    this.ru_1 = valueDescriptor;
    this.su_1 = 2;
  }
  protoOf(MapLikeDescriptor).or = function () {
    return this.pu_1;
  };
  protoOf(MapLikeDescriptor).pr = function () {
    return StructureKind$MAP$getInstance();
  };
  protoOf(MapLikeDescriptor).rr = function () {
    return this.su_1;
  };
  protoOf(MapLikeDescriptor).tr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return index.toString();
  };
  protoOf(MapLikeDescriptor).ur = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(MapLikeDescriptor).xr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return false;
  };
  protoOf(MapLikeDescriptor).vr = function (index) {
    requireNonNegativeIndex(index, this.or());
    return emptyList();
  };
  protoOf(MapLikeDescriptor).wr = function (index) {
    requireNonNegativeIndex(index, this.or());
    switch (index % 2 | 0) {
      case 0:
        var tmp = this.qu_1;
        break;
      case 1:
        tmp = this.ru_1;
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unreached';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.or() === other.or()))
      return false;
    if (!equals(this.qu_1, other.qu_1))
      return false;
    if (!equals(this.ru_1, other.ru_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.or());
    result = imul(31, result) + hashCode(this.qu_1) | 0;
    result = imul(31, result) + hashCode(this.ru_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.or() + '(' + toString(this.qu_1) + ', ' + toString(this.ru_1) + ')';
  };
  function requireNonNegativeIndex(index, name) {
    if (index < 0)
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Illegal index ' + index + ', ' + name + ' expects only non-negative indices');
  }
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.xu_1 = primitive.or() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).or = function () {
    return this.xu_1;
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.zu_1 = new ArrayListClassDesc(element.jq());
  }
  protoOf(ArrayListSerializer).jq = function () {
    return this.zu_1;
  };
  protoOf(ArrayListSerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ArrayListSerializer).bv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(ArrayListSerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.bv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).dv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.dv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).fv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof ArrayList) {
      // Inline function 'kotlin.also' call
      _this__u8e3s4.u5(expectedSize);
      return _this__u8e3s4;
    }
    if (expectedSize === _this__u8e3s4.e1())
      return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedSize);
    this_0.j1(_this__u8e3s4);
    return this_0;
  };
  protoOf(ArrayListSerializer).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.fv(isInterface(tmp, KtList) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ArrayListSerializer).hv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.y2(index, element);
  };
  protoOf(ArrayListSerializer).iv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.hv(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function HashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.rv_1 = new HashSetClassDesc(eSerializer.jq());
  }
  protoOf(HashSetSerializer).jq = function () {
    return this.rv_1;
  };
  protoOf(HashSetSerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashSet$HashSet_init_$Create$();
    return newHashSet(initialCapacityHint);
  };
  protoOf(HashSetSerializer).sv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(HashSetSerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.sv(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).tv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashSetSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.tv(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).uv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return HashSet$HashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashSet(expectedSize);
    this_0.j1(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashSetSerializer).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(HashSetSerializer).vv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(HashSetSerializer).iv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vv(tmp instanceof HashSet ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.xv_1 = new LinkedHashSetClassDesc(eSerializer.jq());
  }
  protoOf(LinkedHashSetSerializer).jq = function () {
    return this.xv_1;
  };
  protoOf(LinkedHashSetSerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.linkedSetOf' call
      return LinkedHashSet$LinkedHashSet_init_$Create$();
    }
    return newLinkedHashSet(initialCapacityHint);
  };
  protoOf(LinkedHashSetSerializer).yv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(LinkedHashSetSerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).zv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashSetSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).uv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return LinkedHashSet$LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashSet(expectedSize);
    this_0.j1(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashSetSerializer).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LinkedHashSetSerializer).aw = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(LinkedHashSetSerializer).iv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.aw(tmp instanceof LinkedHashSet ? tmp : THROW_CCE(), index, element);
  };
  function HashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.dw_1 = new HashMapClassDesc(kSerializer.jq(), vSerializer.jq());
  }
  protoOf(HashMapSerializer).jq = function () {
    return this.dw_1;
  };
  protoOf(HashMapSerializer).ew = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(HashMapSerializer).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ew(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashMap$HashMap_init_$Create$();
    return newHashMap(initialCapacityHint);
  };
  protoOf(HashMapSerializer).gw = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.e1(), 2);
  };
  protoOf(HashMapSerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gw(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).hw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashMapSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.hw(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).iw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return HashMap$HashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashMap(expectedSize);
    this_0.c3(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashMapSerializer).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iw(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.pw_1 = new LinkedHashMapClassDesc(kSerializer.jq(), vSerializer.jq());
  }
  protoOf(LinkedHashMapSerializer).jq = function () {
    return this.pw_1;
  };
  protoOf(LinkedHashMapSerializer).ew = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(LinkedHashMapSerializer).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ew(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return LinkedHashMap$LinkedHashMap_init_$Create$();
    return newLinkedHashMap(initialCapacityHint);
  };
  protoOf(LinkedHashMapSerializer).qw = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.e1(), 2);
  };
  protoOf(LinkedHashMapSerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qw(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).rw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.rw(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).iw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return LinkedHashMap$LinkedHashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashMap(expectedSize);
    this_0.c3(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashMapSerializer).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iw(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.tw_1 = kClass;
    this.uw_1 = new ArrayClassDesc(eSerializer.jq());
  }
  protoOf(ReferenceArraySerializer).jq = function () {
    return this.uw_1;
  };
  protoOf(ReferenceArraySerializer).vw = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vw(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ReferenceArraySerializer).ww = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(ReferenceArraySerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ww(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).xw = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.tw_1);
  };
  protoOf(ReferenceArraySerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.xw(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).yw = function (_this__u8e3s4, expectedSize) {
    var expectedCapacity = coerceAtLeast(expectedSize, 0);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedCapacity);
    addAll(this_0, _this__u8e3s4);
    return this_0;
  };
  protoOf(ReferenceArraySerializer).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yw(isArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ReferenceArraySerializer).zw = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.y2(index, element);
  };
  protoOf(ReferenceArraySerializer).iv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zw(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).kv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(CollectionSerializer).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.kv(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  function newHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashSet$HashSet_init_$Create$_1(capacity);
  }
  function newLinkedHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashSet$LinkedHashSet_init_$Create$_1(capacity);
  }
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.jw_1 = keySerializer;
    this.kw_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).lw = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.q1_1;
    var last = progression.r1_1;
    var step_0 = progression.s1_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.mw(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).mv = function (decoder, builder, startIndex, size) {
    var tmp = ensureNotNull(builder);
    return this.lw(decoder, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).mw = function (decoder, index, builder, checkIndex) {
    var key = decoder.vt(this.jq(), index, this.jw_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.zt(this.jq());
      // Inline function 'kotlin.require' call
      if (!(this_0 === (index + 1 | 0))) {
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.r2(key)) {
      tmp_1 = !(this.kw_1.jq().pr() instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.ut(this.jq(), vIndex, this.kw_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.vt(this.jq(), vIndex, this.kw_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.a3(key, value);
  };
  protoOf(MapLikeSerializer).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.mw(decoder, index, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), checkIndex);
  };
  function newHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashMap$HashMap_init_$Create$_1(capacity);
  }
  function newLinkedHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashMap$LinkedHashMap_init_$Create$_1(capacity);
  }
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.lv_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).mv = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.nv(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).nv = function (decoder, index, builder, checkIndex) {
    this.iv(builder, index, decoder.vt(this.jq(), index, this.lv_1));
  };
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).pv = function (decoder, previous) {
    var compositeDecoder = decoder.it(this.jq());
    var expectedSize = compositeDecoder.au(this.jq());
    // Inline function 'kotlin.require' call
    if (!(expectedSize >= -1)) {
      var message = 'Decoded collection size should be either non-negative, or -1 (meaning, unknown). Was: ' + expectedSize;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    if (!(previous == null)) {
      tmp = this.gv(previous, this.fw(previous) + coerceAtLeast(expectedSize, 0) | 0);
    } else {
      tmp = this.av(expectedSize);
    }
    var builder = tmp;
    var startIndex = this.cv(builder);
    if (compositeDecoder.yt()) {
      this.mv(compositeDecoder, builder, startIndex, expectedSize);
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.zt(this.jq());
        if (index === -1)
          break $l$loop;
        this.ov(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.jt(this.jq());
    return this.ev(builder);
  };
  protoOf(AbstractCollectionSerializer).kq = function (decoder) {
    return this.pv(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).ov = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.nv(decoder, index, builder, checkIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.nv.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.bx_1 = new PrimitiveArrayDescriptor(primitiveSerializer.jq());
  }
  protoOf(PrimitiveArraySerializer).jq = function () {
    return this.bx_1;
  };
  protoOf(PrimitiveArraySerializer).cx = function (_this__u8e3s4) {
    return _this__u8e3s4.dx();
  };
  protoOf(PrimitiveArraySerializer).cv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cx(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).ex = function (_this__u8e3s4) {
    return _this__u8e3s4.fx();
  };
  protoOf(PrimitiveArraySerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ex(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).gx = function (_this__u8e3s4, index, element) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).iv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gx(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE(), index, element);
  };
  protoOf(PrimitiveArraySerializer).av = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return this.hx();
    return this.ix(initialCapacityHint);
  };
  protoOf(PrimitiveArraySerializer).kq = function (decoder) {
    return this.pv(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).lx = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.dx() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.kx(requiredCapacity);
      tmp = Unit$instance;
    } else {
      tmp = $super.kx.call(this, requiredCapacity);
    }
    return tmp;
  };
  var ElementMarker$Companion$instance;
  function ElementMarker$Companion$getInstance() {
    ElementMarker$static_init();
    return ElementMarker$Companion$instance;
  }
  var ElementMarker$static_init_state;
  function ElementMarker$static_init() {
    var state = ElementMarker$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ElementMarker);
    }
    ElementMarker$static_init_state = 0;
    try {
      if (ElementMarker$Companion$instance == null)
        new ElementMarker$Companion();
    } catch ($p) {
      var reason = $p;
      ElementMarker$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ElementMarker$Companion() {
    ElementMarker$Companion$instance = this;
    this.mx_1 = new BigInt64Array(0);
  }
  function ElementMarker$prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = new BigInt64Array(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = shiftLeft(-1n, elementsCount);
    }
    return highMarks;
  }
  function ElementMarker$markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.qx_1[slot] = $this.qx_1[slot] | shiftLeft(1n, offsetInSlot);
  }
  function ElementMarker$nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.qx_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.qx_1[slot];
        while (!(slotMarks === -1n)) {
          var indexInSlot = countTrailingZeroBits(~slotMarks);
          slotMarks = slotMarks | shiftLeft(1n, indexInSlot);
          var index = slotOffset + indexInSlot | 0;
          if ($this.ox_1($this.nx_1, index)) {
            $this.qx_1[slot] = slotMarks;
            return index;
          }
        }
        $this.qx_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    ElementMarker$Companion$getInstance();
    ElementMarker$static_init();
    this.nx_1 = descriptor;
    this.ox_1 = readIfAbsent;
    var elementsCount = this.nx_1.rr();
    if (elementsCount <= 64) {
      var tmp;
      if (elementsCount === 64) {
        tmp = 0n;
      } else {
        tmp = shiftLeft(-1n, elementsCount);
      }
      this.px_1 = tmp;
      this.qx_1 = ElementMarker$Companion$getInstance().mx_1;
    } else {
      this.px_1 = 0n;
      this.qx_1 = ElementMarker$prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).rx = function (index) {
    if (index < 64) {
      this.px_1 = this.px_1 | shiftLeft(1n, index);
    } else {
      ElementMarker$markHigh(this, index);
    }
  };
  protoOf(ElementMarker).sx = function () {
    var elementsCount = this.nx_1.rr();
    while (!(this.px_1 === -1n)) {
      var index = countTrailingZeroBits(~this.px_1);
      this.px_1 = this.px_1 | shiftLeft(1n, index);
      if (this.ox_1(this.nx_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return ElementMarker$nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function EnumSerializer$createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.tx_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.tx_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      d.iy(element.z_1);
    }
    return d;
  }
  function EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.ux_1;
      return tmp0_elvis_lhs == null ? EnumSerializer$createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z() {
    return constructCallableReference(function (p0) {
      return p0.jq();
    }, 1, 0, 3);
  }
  function EnumSerializer(serialName, values) {
    this.tx_1 = values;
    this.ux_1 = null;
    this.vx_1 = lazy_0(EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).jq = function () {
    var tmp0 = this.vx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z(), null);
    return tmp0.n1();
  };
  protoOf(EnumSerializer).kq = function (decoder) {
    var index = decoder.et(this.jq());
    if (!(0 <= index ? index <= (this.tx_1.length - 1 | 0) : false)) {
      throw SerializationException$SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.jq().or() + ' enum values, ' + ('values size is ' + this.tx_1.length));
    }
    return this.tx_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.jq().or() + '>';
  };
  function EnumDescriptor$_get_elementDescriptors__n9a689($this) {
    var tmp0 = $this.wy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua(), null);
    return tmp0.n1();
  }
  function EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.tr(tmp_2), StructureKind$OBJECT$getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua() {
    return constructCallableReference(function (p0) {
      return EnumDescriptor$_get_elementDescriptors__n9a689(p0);
    }, 1, 0, 4);
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.vy_1 = SerialKind$ENUM$getInstance();
    this.wy_1 = lazy_0(EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).pr = function () {
    return this.vy_1;
  };
  protoOf(EnumDescriptor).wr = function (index) {
    return getChecked(EnumDescriptor$_get_elementDescriptors__n9a689(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!isInterface(other, SerialDescriptor))
      return false;
    if (!(other.pr() === SerialKind$ENUM$getInstance()))
      return false;
    if (!(this.or() === other.or()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.or() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.or());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = get_elementNames(this).t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      // Inline function 'kotlin.hashCode' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = imul(31, hash) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.lz_1 = true;
  }
  protoOf(InlineClassDescriptor).qr = function () {
    return this.lz_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.or() === other.or())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(other.lz_1 && contentEquals(this.xy(), other.xy()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.rr() === other.rr())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.rr();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.wr(index).or() === other.wr(index).or())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.wr(index).pr(), other.wr(index).pr())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.mz_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).nz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.mz_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).jq = function () {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).kq = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  function missingFieldExceptionWithNewMessage(exception, message) {
    return exception.br(message);
  }
  var NothingSerialDescriptor$instance;
  function NothingSerialDescriptor$getInstance() {
    if (NothingSerialDescriptor$instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor$instance;
  }
  function NothingSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor$instance = this;
    this.pz_1 = StructureKind$OBJECT$getInstance();
    this.qz_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).pr = function () {
    return this.pz_1;
  };
  protoOf(NothingSerialDescriptor).or = function () {
    return this.qz_1;
  };
  protoOf(NothingSerialDescriptor).rr = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).tr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).ur = function (name) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).xr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).wr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).vr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.qz_1) + imul(31, this.pz_1.hashCode()) | 0;
  };
  function NullableSerializer(serializer) {
    this.rz_1 = serializer;
    this.sz_1 = new SerialDescriptorForNullable(this.rz_1.jq());
  }
  protoOf(NullableSerializer).jq = function () {
    return this.sz_1;
  };
  protoOf(NullableSerializer).kq = function (decoder) {
    return decoder.ts() ? decoder.ht(this.rz_1) : decoder.us();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.rz_1, other.rz_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.rz_1);
  };
  function SerialDescriptorForNullable(original) {
    this.ir_1 = original;
    this.jr_1 = this.ir_1.or() + '?';
    this.kr_1 = cachedSerialNames(this.ir_1);
  }
  protoOf(SerialDescriptorForNullable).or = function () {
    return this.jr_1;
  };
  protoOf(SerialDescriptorForNullable).rs = function () {
    return this.kr_1;
  };
  protoOf(SerialDescriptorForNullable).hr = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.ir_1, other.ir_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.ir_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.ir_1), 31);
  };
  protoOf(SerialDescriptorForNullable).pr = function () {
    return this.ir_1.pr();
  };
  protoOf(SerialDescriptorForNullable).qr = function () {
    return this.ir_1.qr();
  };
  protoOf(SerialDescriptorForNullable).rr = function () {
    return this.ir_1.rr();
  };
  protoOf(SerialDescriptorForNullable).sr = function () {
    return this.ir_1.sr();
  };
  protoOf(SerialDescriptorForNullable).tr = function (index) {
    return this.ir_1.tr(index);
  };
  protoOf(SerialDescriptorForNullable).ur = function (name) {
    return this.ir_1.ur(name);
  };
  protoOf(SerialDescriptorForNullable).vr = function (index) {
    return this.ir_1.vr(index);
  };
  protoOf(SerialDescriptorForNullable).wr = function (index) {
    return this.ir_1.wr(index);
  };
  protoOf(SerialDescriptorForNullable).xr = function (index) {
    return this.ir_1.xr(index);
  };
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.pq_1 = this$0.uz_1;
      return Unit$instance;
    };
  }
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = StructureKind$OBJECT$getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957() {
    return constructCallableReference(function (p0) {
      return p0.jq();
    }, 1, 0, 5);
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.tz_1 = objectInstance;
    this.uz_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.vz_1 = lazy(tmp, ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).jq = function () {
    var tmp0 = this.vz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957(), null);
    return tmp0.n1();
  };
  protoOf(ObjectSerializer).kq = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.jq();
    var composite = decoder.it(descriptor);
    var tmp$ret$1;
    $l$block_0: {
      if (composite.yt()) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      }
      var index = composite.zt(this.jq());
      if (index === -1) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      } else
        throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$1;
    composite.jt(descriptor);
    return this.tz_1;
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function kclass(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var t = _this__u8e3s4.j();
    var tmp;
    if (!(t == null) && isInterface(t, KClass)) {
      tmp = t;
    } else {
      if (!(t == null) && isInterface(t, KTypeParameter)) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Captured type parameter ' + toString(t) + ' from generic non-reified function. ' + ('Such functionality cannot be supported because ' + toString(t) + ' is erased, either specify serializer explicitly or make ') + ('calling function inline with reified ' + toString(t) + '.'));
      } else {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Only KClass supported as classifier, got ' + toString_0(t));
      }
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KClass) ? tmp_0 : THROW_CCE();
  }
  function typeOrThrow(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0 = _this__u8e3s4.wk_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Star projections in type arguments are not allowed, but had ' + toString_0(_this__u8e3s4.wk_1);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.r())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.rs();
    var result = HashSet$HashSet_init_$Create$_1(_this__u8e3s4.rr());
    var inductionVariable = 0;
    var last = _this__u8e3s4.rr();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.tr(i);
        result.c1(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function notRegisteredMessage(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0_elvis_lhs = _this__u8e3s4.o();
    return notRegisteredMessage_0(tmp0_elvis_lhs == null ? '<local class name not available>' : tmp0_elvis_lhs);
  }
  function notRegisteredMessage_0(className) {
    _init_properties_Platform_common_kt__3qzecs();
    return "Serializer for class '" + className + "' is not found.\n" + "Please ensure that class is marked as '@Serializable' and that the serialization compiler plugin is applied.\n";
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    var state = properties_initialized_Platform_common_kt_i7q4ty;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Platform_common_kt_i7q4ty = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_Platform_common_kt_i7q4ty = 2;
      staticInitializationFailure(reason);
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.tr(i);
          missingFields.c1(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.or());
  }
  function PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej($this) {
    var tmp0 = $this.fy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe($this) {
    var tmp0 = $this.hy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$buildIndices($this) {
    var indices = HashMap$HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.ay_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.ay_1[i];
        indices.a3(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.xx_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.nz();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(p0);
    }, 1, 0, 6);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.xx_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.oz();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList$ArrayList_init_$Create$(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$2 = item.jq();
          destination.c1(tmp$ret$2);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn() {
    return constructCallableReference(function (p0) {
      return p0.xy();
    }, 1, 0, 7);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.xy());
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(p0);
    }, 1, 0, 8);
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.wx_1 = serialName;
    this.xx_1 = generatedSerializer;
    this.yx_1 = elementsCount;
    this.zx_1 = -1;
    var tmp = 0;
    var tmp_0 = this.yx_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = '[UNINITIALIZED]';
      tmp = tmp + 1 | 0;
    }
    this.ay_1 = tmp_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.yx_1;
    this.by_1 = Array(size);
    this.cy_1 = null;
    this.dy_1 = booleanArray(this.yx_1);
    this.ey_1 = emptyMap();
    var tmp_2 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.fy_1 = lazy(tmp_2, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.gy_1 = lazy(tmp_3, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_4 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.hy_1 = lazy(tmp_4, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).or = function () {
    return this.wx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).rr = function () {
    return this.yx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).pr = function () {
    return StructureKind$CLASS$getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).sr = function () {
    var tmp0_elvis_lhs = this.cy_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).rs = function () {
    return this.ey_1.u2();
  };
  protoOf(PluginGeneratedSerialDescriptor).xy = function () {
    var tmp0 = this.gy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn(), null);
    return tmp0.n1();
  };
  protoOf(PluginGeneratedSerialDescriptor).yy = function (name, isOptional) {
    this.zx_1 = this.zx_1 + 1 | 0;
    this.ay_1[this.zx_1] = name;
    this.dy_1[this.zx_1] = isOptional;
    this.by_1[this.zx_1] = null;
    if (this.zx_1 === (this.yx_1 - 1 | 0)) {
      this.ey_1 = PluginGeneratedSerialDescriptor$buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).iy = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.yy(name, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.yy.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).wr = function (index) {
    return getChecked(PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(this), index).jq();
  };
  protoOf(PluginGeneratedSerialDescriptor).xr = function (index) {
    return getChecked_0(this.dy_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).vr = function (index) {
    var tmp0_elvis_lhs = getChecked(this.by_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).tr = function (index) {
    return getChecked(this.ay_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).ur = function (name) {
    var tmp0_elvis_lhs = this.ey_1.t2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.or() === other.or())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.xy(), other.xy())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.rr() === other.rr())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.rr();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.wr(index).or() === other.wr(index).or())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.wr(index).pr(), other.wr(index).pr())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    return toStringImpl(this);
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.or());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = elementDescriptors.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = element.or();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var _iterator__ex2g4s_0 = elementDescriptors.t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = element_0.pr();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function toStringImpl(_this__u8e3s4) {
    var tmp = until(0, _this__u8e3s4.rr());
    var tmp_0 = _this__u8e3s4.or() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
  }
  function toStringImpl$lambda($this_toStringImpl) {
    return function (i) {
      return $this_toStringImpl.tr(i) + ': ' + $this_toStringImpl.wr(i).or();
    };
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  function SerializerFactory() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    var state = properties_initialized_PluginHelperInterfaces_kt_ap8in1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var CharArraySerializer$instance;
  function CharArraySerializer$getInstance() {
    if (CharArraySerializer$instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer$instance;
  }
  function CharArraySerializer_0() {
    CharArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(Char$Companion$getInstance()));
  }
  protoOf(CharArraySerializer_0).zz = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zz(isCharArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).a10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return CharArrayBuilder$CharArrayBuilder_init_$Create$(_this__u8e3s4);
    return new CharArrayBuilder(copyOf(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(CharArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.a10(isCharArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(CharArraySerializer_0).ix = function (size) {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_0(size);
  };
  protoOf(CharArraySerializer_0).hx = function () {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_1();
  };
  protoOf(CharArraySerializer_0).b10 = function (decoder, index, builder, checkIndex) {
    builder.e10(decoder.rt(this.bx_1, index));
  };
  protoOf(CharArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.b10(decoder, index, tmp instanceof CharArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.b10(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var DoubleArraySerializer$instance;
  function DoubleArraySerializer$getInstance() {
    if (DoubleArraySerializer$instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer$instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(DoubleCompanionObject$instance));
  }
  protoOf(DoubleArraySerializer_0).h10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.h10(isDoubleArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).i10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(_this__u8e3s4);
    return new DoubleArrayBuilder(copyOf_0(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(DoubleArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.i10(isDoubleArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(DoubleArraySerializer_0).ix = function (size) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(size);
  };
  protoOf(DoubleArraySerializer_0).hx = function () {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1();
  };
  protoOf(DoubleArraySerializer_0).j10 = function (decoder, index, builder, checkIndex) {
    builder.m10(decoder.qt(this.bx_1, index));
  };
  protoOf(DoubleArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.j10(decoder, index, tmp instanceof DoubleArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.j10(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var FloatArraySerializer$instance;
  function FloatArraySerializer$getInstance() {
    if (FloatArraySerializer$instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer$instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(FloatCompanionObject$instance));
  }
  protoOf(FloatArraySerializer_0).p10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.p10(isFloatArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).q10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return FloatArrayBuilder$FloatArrayBuilder_init_$Create$(_this__u8e3s4);
    return new FloatArrayBuilder(copyOf_1(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(FloatArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.q10(isFloatArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(FloatArraySerializer_0).ix = function (size) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(size);
  };
  protoOf(FloatArraySerializer_0).hx = function () {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1();
  };
  protoOf(FloatArraySerializer_0).r10 = function (decoder, index, builder, checkIndex) {
    builder.u10(decoder.pt(this.bx_1, index));
  };
  protoOf(FloatArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.r10(decoder, index, tmp instanceof FloatArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.r10(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var LongArraySerializer$instance;
  function LongArraySerializer$getInstance() {
    if (LongArraySerializer$instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer$instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(Long$Companion$instance));
  }
  protoOf(LongArraySerializer_0).x10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.x10(isLongArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).y10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return LongArrayBuilder$LongArrayBuilder_init_$Create$(_this__u8e3s4);
    return new LongArrayBuilder(copyOf_2(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(LongArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.y10(isLongArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LongArraySerializer_0).ix = function (size) {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(LongArraySerializer_0).hx = function () {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_1();
  };
  protoOf(LongArraySerializer_0).z10 = function (decoder, index, builder, checkIndex) {
    builder.c11(decoder.ot(this.bx_1, index));
  };
  protoOf(LongArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.z10(decoder, index, tmp instanceof LongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.z10(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var ULongArraySerializer$instance;
  function ULongArraySerializer$getInstance() {
    if (ULongArraySerializer$instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer$instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(ULong$Companion$getInstance()));
  }
  protoOf(ULongArraySerializer_0).f11 = function (_this__u8e3s4) {
    return ULongArray$__get_size__impl__iuihob(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.f11(tmp instanceof ULongArray ? tmp.yp_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).g11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === ULongArray$__get_size__impl__iuihob(_this__u8e3s4))
      return ULongArrayBuilder$ULongArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(_this__u8e3s4), expectedSize));
    return new ULongArrayBuilder(tmp$ret$0, ULongArray$__get_size__impl__iuihob(_this__u8e3s4));
  };
  protoOf(ULongArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.g11(tmp instanceof ULongArray ? tmp.yp_1 : THROW_CCE(), expectedSize);
  };
  protoOf(ULongArraySerializer_0).ix = function (size) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ULongArraySerializer_0).hx = function () {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1();
  };
  protoOf(ULongArraySerializer_0).h11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.tt(this.bx_1, index).zs();
    var tmp$ret$0 = ULong$__init__impl__fjierw(this_0);
    builder.k11(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.h11(decoder, index, tmp instanceof ULongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.h11(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var IntArraySerializer$instance;
  function IntArraySerializer$getInstance() {
    if (IntArraySerializer$instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer$instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(IntCompanionObject$instance));
  }
  protoOf(IntArraySerializer_0).n11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n11(isIntArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).o11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return IntArrayBuilder$IntArrayBuilder_init_$Create$(_this__u8e3s4);
    return new IntArrayBuilder(copyOf_3(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(IntArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.o11(isIntArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(IntArraySerializer_0).ix = function (size) {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(IntArraySerializer_0).hx = function () {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_1();
  };
  protoOf(IntArraySerializer_0).p11 = function (decoder, index, builder, checkIndex) {
    builder.s11(decoder.nt(this.bx_1, index));
  };
  protoOf(IntArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.p11(decoder, index, tmp instanceof IntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.p11(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var UIntArraySerializer$instance;
  function UIntArraySerializer$getInstance() {
    if (UIntArraySerializer$instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer$instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(UInt$Companion$getInstance()));
  }
  protoOf(UIntArraySerializer_0).v11 = function (_this__u8e3s4) {
    return UIntArray$__get_size__impl__b1m232(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v11(tmp instanceof UIntArray ? tmp.op_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).w11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UIntArray$__get_size__impl__b1m232(_this__u8e3s4))
      return UIntArrayBuilder$UIntArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(_this__u8e3s4), expectedSize));
    return new UIntArrayBuilder(tmp$ret$0, UIntArray$__get_size__impl__b1m232(_this__u8e3s4));
  };
  protoOf(UIntArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.w11(tmp instanceof UIntArray ? tmp.op_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UIntArraySerializer_0).ix = function (size) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UIntArraySerializer_0).hx = function () {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1();
  };
  protoOf(UIntArraySerializer_0).x11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.tt(this.bx_1, index).ys();
    var tmp$ret$0 = UInt$__init__impl__unqkj9(this_0);
    builder.a12(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.x11(decoder, index, tmp instanceof UIntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.x11(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var ShortArraySerializer$instance;
  function ShortArraySerializer$getInstance() {
    if (ShortArraySerializer$instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer$instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(ShortCompanionObject$instance));
  }
  protoOf(ShortArraySerializer_0).d12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d12(isShortArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).e12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ShortArrayBuilder$ShortArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ShortArrayBuilder(copyOf_4(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ShortArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e12(isShortArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ShortArraySerializer_0).ix = function (size) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ShortArraySerializer_0).hx = function () {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1();
  };
  protoOf(ShortArraySerializer_0).f12 = function (decoder, index, builder, checkIndex) {
    builder.i12(decoder.mt(this.bx_1, index));
  };
  protoOf(ShortArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.f12(decoder, index, tmp instanceof ShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.f12(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var UShortArraySerializer$instance;
  function UShortArraySerializer$getInstance() {
    if (UShortArraySerializer$instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer$instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(UShort$Companion$getInstance()));
  }
  protoOf(UShortArraySerializer_0).l12 = function (_this__u8e3s4) {
    return UShortArray$__get_size__impl__gijssl(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l12(tmp instanceof UShortArray ? tmp.iq_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).m12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UShortArray$__get_size__impl__gijssl(_this__u8e3s4))
      return UShortArrayBuilder$UShortArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(_this__u8e3s4), expectedSize));
    return new UShortArrayBuilder(tmp$ret$0, UShortArray$__get_size__impl__gijssl(_this__u8e3s4));
  };
  protoOf(UShortArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m12(tmp instanceof UShortArray ? tmp.iq_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UShortArraySerializer_0).ix = function (size) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UShortArraySerializer_0).hx = function () {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1();
  };
  protoOf(UShortArraySerializer_0).n12 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.tt(this.bx_1, index).xs();
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(this_0);
    builder.q12(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.n12(decoder, index, tmp instanceof UShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.n12(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var ByteArraySerializer$instance;
  function ByteArraySerializer$getInstance() {
    if (ByteArraySerializer$instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer$instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(ByteCompanionObject$instance));
  }
  protoOf(ByteArraySerializer_0).t12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t12(isByteArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).u12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ByteArrayBuilder$ByteArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ByteArrayBuilder(copyOf_5(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ByteArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u12(isByteArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ByteArraySerializer_0).ix = function (size) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ByteArraySerializer_0).hx = function () {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1();
  };
  protoOf(ByteArraySerializer_0).v12 = function (decoder, index, builder, checkIndex) {
    builder.y12(decoder.lt(this.bx_1, index));
  };
  protoOf(ByteArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.v12(decoder, index, tmp instanceof ByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.v12(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var UByteArraySerializer$instance;
  function UByteArraySerializer$getInstance() {
    if (UByteArraySerializer$instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer$instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(UByte$Companion$getInstance()));
  }
  protoOf(UByteArraySerializer_0).b13 = function (_this__u8e3s4) {
    return UByteArray$__get_size__impl__g71o8f(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.b13(tmp instanceof UByteArray ? tmp.ep_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).c13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UByteArray$__get_size__impl__g71o8f(_this__u8e3s4))
      return UByteArrayBuilder$UByteArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(_this__u8e3s4), expectedSize));
    return new UByteArrayBuilder(tmp$ret$0, UByteArray$__get_size__impl__g71o8f(_this__u8e3s4));
  };
  protoOf(UByteArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c13(tmp instanceof UByteArray ? tmp.ep_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UByteArraySerializer_0).ix = function (size) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UByteArraySerializer_0).hx = function () {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1();
  };
  protoOf(UByteArraySerializer_0).d13 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.tt(this.bx_1, index).ws();
    var tmp$ret$0 = UByte$__init__impl__jlrdug(this_0);
    builder.g13(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.d13(decoder, index, tmp instanceof UByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.d13(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var BooleanArraySerializer$instance;
  function BooleanArraySerializer$getInstance() {
    if (BooleanArraySerializer$instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer$instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_12(BooleanCompanionObject$instance));
  }
  protoOf(BooleanArraySerializer_0).j13 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).fw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.j13(isBooleanArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).k13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(_this__u8e3s4);
    return new BooleanArrayBuilder(copyOf_6(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(BooleanArraySerializer_0).gv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.k13(isBooleanArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(BooleanArraySerializer_0).ix = function (size) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(size);
  };
  protoOf(BooleanArraySerializer_0).hx = function () {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1();
  };
  protoOf(BooleanArraySerializer_0).l13 = function (decoder, index, builder, checkIndex) {
    builder.o13(decoder.kt(this.bx_1, index));
  };
  protoOf(BooleanArraySerializer_0).nv = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.l13(decoder, index, tmp instanceof BooleanArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).jx = function (decoder, index, builder, checkIndex) {
    return this.l13(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  function CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, $this) {
    CharArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$(bufferWithData) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    CharArrayBuilder.call($this, charArray(initialCapacity), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_0(initialCapacity) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_1($this) {
    CharArrayBuilder.call($this, charArray(10), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_1() {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_1(objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.c10_1 = bufferWithData;
    this.d10_1 = initialPosition;
  }
  protoOf(CharArrayBuilder).dx = function () {
    return this.d10_1;
  };
  protoOf(CharArrayBuilder).kx = function (requiredCapacity) {
    if (this.c10_1.length < requiredCapacity)
      this.c10_1 = copyOf(this.c10_1, coerceAtLeast(requiredCapacity, imul(this.c10_1.length, 2)));
  };
  protoOf(CharArrayBuilder).e10 = function (c) {
    this.lx();
    var tmp = this.c10_1;
    var _unary__edvuaz = this.d10_1;
    this.d10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(CharArrayBuilder).fx = function () {
    return copyOf(this.c10_1, this.d10_1);
  };
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, $this) {
    DoubleArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(bufferWithData) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    DoubleArrayBuilder.call($this, new Float64Array(initialCapacity), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(initialCapacity) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1($this) {
    DoubleArrayBuilder.call($this, new Float64Array(10), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1() {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1(objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.k10_1 = bufferWithData;
    this.l10_1 = initialPosition;
  }
  protoOf(DoubleArrayBuilder).dx = function () {
    return this.l10_1;
  };
  protoOf(DoubleArrayBuilder).kx = function (requiredCapacity) {
    if (this.k10_1.length < requiredCapacity)
      this.k10_1 = copyOf_0(this.k10_1, coerceAtLeast(requiredCapacity, imul(this.k10_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).m10 = function (c) {
    this.lx();
    var tmp = this.k10_1;
    var _unary__edvuaz = this.l10_1;
    this.l10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(DoubleArrayBuilder).fx = function () {
    return copyOf_0(this.k10_1, this.l10_1);
  };
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, $this) {
    FloatArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$(bufferWithData) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    FloatArrayBuilder.call($this, new Float32Array(initialCapacity), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(initialCapacity) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1($this) {
    FloatArrayBuilder.call($this, new Float32Array(10), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1() {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1(objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.s10_1 = bufferWithData;
    this.t10_1 = initialPosition;
  }
  protoOf(FloatArrayBuilder).dx = function () {
    return this.t10_1;
  };
  protoOf(FloatArrayBuilder).kx = function (requiredCapacity) {
    if (this.s10_1.length < requiredCapacity)
      this.s10_1 = copyOf_1(this.s10_1, coerceAtLeast(requiredCapacity, imul(this.s10_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).u10 = function (c) {
    this.lx();
    var tmp = this.s10_1;
    var _unary__edvuaz = this.t10_1;
    this.t10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(FloatArrayBuilder).fx = function () {
    return copyOf_1(this.s10_1, this.t10_1);
  };
  function LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, $this) {
    LongArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$(bufferWithData) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    LongArrayBuilder.call($this, new BigInt64Array(initialCapacity), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_0(initialCapacity) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_1($this) {
    LongArrayBuilder.call($this, new BigInt64Array(10), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_1() {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_1(objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.a11_1 = bufferWithData;
    this.b11_1 = initialPosition;
  }
  protoOf(LongArrayBuilder).dx = function () {
    return this.b11_1;
  };
  protoOf(LongArrayBuilder).kx = function (requiredCapacity) {
    if (this.a11_1.length < requiredCapacity)
      this.a11_1 = copyOf_2(this.a11_1, coerceAtLeast(requiredCapacity, imul(this.a11_1.length, 2)));
  };
  protoOf(LongArrayBuilder).c11 = function (c) {
    this.lx();
    var tmp = this.a11_1;
    var _unary__edvuaz = this.b11_1;
    this.b11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(LongArrayBuilder).fx = function () {
    return copyOf_2(this.a11_1, this.b11_1);
  };
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, $this) {
    ULongArrayBuilder.call($this, bufferWithData, ULongArray$__get_size__impl__iuihob(bufferWithData));
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$(bufferWithData) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(initialCapacity), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(initialCapacity) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1($this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(10), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1() {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1(objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.i11_1 = bufferWithData;
    this.j11_1 = initialPosition;
  }
  protoOf(ULongArrayBuilder).dx = function () {
    return this.j11_1;
  };
  protoOf(ULongArrayBuilder).kx = function (requiredCapacity) {
    if (ULongArray$__get_size__impl__iuihob(this.i11_1) < requiredCapacity) {
      var tmp0 = this.i11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(ULongArray$__get_size__impl__iuihob(this.i11_1), 2));
      this.i11_1 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).k11 = function (c) {
    this.lx();
    var tmp = this.i11_1;
    var _unary__edvuaz = this.j11_1;
    this.j11_1 = _unary__edvuaz + 1 | 0;
    ULongArray$set_impl_iwotcp(tmp, _unary__edvuaz, c);
  };
  protoOf(ULongArrayBuilder).p13 = function () {
    var tmp0 = this.i11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.j11_1;
    return ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
  };
  protoOf(ULongArrayBuilder).fx = function () {
    return new ULongArray(this.p13());
  };
  function IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, $this) {
    IntArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$(bufferWithData) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    IntArrayBuilder.call($this, new Int32Array(initialCapacity), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_0(initialCapacity) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_1($this) {
    IntArrayBuilder.call($this, new Int32Array(10), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_1() {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_1(objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.q11_1 = bufferWithData;
    this.r11_1 = initialPosition;
  }
  protoOf(IntArrayBuilder).dx = function () {
    return this.r11_1;
  };
  protoOf(IntArrayBuilder).kx = function (requiredCapacity) {
    if (this.q11_1.length < requiredCapacity)
      this.q11_1 = copyOf_3(this.q11_1, coerceAtLeast(requiredCapacity, imul(this.q11_1.length, 2)));
  };
  protoOf(IntArrayBuilder).s11 = function (c) {
    this.lx();
    var tmp = this.q11_1;
    var _unary__edvuaz = this.r11_1;
    this.r11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(IntArrayBuilder).fx = function () {
    return copyOf_3(this.q11_1, this.r11_1);
  };
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, $this) {
    UIntArrayBuilder.call($this, bufferWithData, UIntArray$__get_size__impl__b1m232(bufferWithData));
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$(bufferWithData) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(initialCapacity), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(initialCapacity) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1($this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(10), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1() {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1(objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.y11_1 = bufferWithData;
    this.z11_1 = initialPosition;
  }
  protoOf(UIntArrayBuilder).dx = function () {
    return this.z11_1;
  };
  protoOf(UIntArrayBuilder).kx = function (requiredCapacity) {
    if (UIntArray$__get_size__impl__b1m232(this.y11_1) < requiredCapacity) {
      var tmp0 = this.y11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UIntArray$__get_size__impl__b1m232(this.y11_1), 2));
      this.y11_1 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).a12 = function (c) {
    this.lx();
    var tmp = this.y11_1;
    var _unary__edvuaz = this.z11_1;
    this.z11_1 = _unary__edvuaz + 1 | 0;
    UIntArray$set_impl_3sgnlc(tmp, _unary__edvuaz, c);
  };
  protoOf(UIntArrayBuilder).q13 = function () {
    var tmp0 = this.y11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.z11_1;
    return UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
  };
  protoOf(UIntArrayBuilder).fx = function () {
    return new UIntArray(this.q13());
  };
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    ShortArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$(bufferWithData) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ShortArrayBuilder.call($this, new Int16Array(initialCapacity), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1($this) {
    ShortArrayBuilder.call($this, new Int16Array(10), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1() {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.g12_1 = bufferWithData;
    this.h12_1 = initialPosition;
  }
  protoOf(ShortArrayBuilder).dx = function () {
    return this.h12_1;
  };
  protoOf(ShortArrayBuilder).kx = function (requiredCapacity) {
    if (this.g12_1.length < requiredCapacity)
      this.g12_1 = copyOf_4(this.g12_1, coerceAtLeast(requiredCapacity, imul(this.g12_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).i12 = function (c) {
    this.lx();
    var tmp = this.g12_1;
    var _unary__edvuaz = this.h12_1;
    this.h12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ShortArrayBuilder).fx = function () {
    return copyOf_4(this.g12_1, this.h12_1);
  };
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    UShortArrayBuilder.call($this, bufferWithData, UShortArray$__get_size__impl__gijssl(bufferWithData));
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$(bufferWithData) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(initialCapacity), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1($this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(10), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1() {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.o12_1 = bufferWithData;
    this.p12_1 = initialPosition;
  }
  protoOf(UShortArrayBuilder).dx = function () {
    return this.p12_1;
  };
  protoOf(UShortArrayBuilder).kx = function (requiredCapacity) {
    if (UShortArray$__get_size__impl__gijssl(this.o12_1) < requiredCapacity) {
      var tmp0 = this.o12_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UShortArray$__get_size__impl__gijssl(this.o12_1), 2));
      this.o12_1 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).q12 = function (c) {
    this.lx();
    var tmp = this.o12_1;
    var _unary__edvuaz = this.p12_1;
    this.p12_1 = _unary__edvuaz + 1 | 0;
    UShortArray$set_impl_qqk3fn(tmp, _unary__edvuaz, c);
  };
  protoOf(UShortArrayBuilder).r13 = function () {
    var tmp0 = this.o12_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.p12_1;
    return UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
  };
  protoOf(UShortArrayBuilder).fx = function () {
    return new UShortArray(this.r13());
  };
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    ByteArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$(bufferWithData) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ByteArrayBuilder.call($this, new Int8Array(initialCapacity), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1($this) {
    ByteArrayBuilder.call($this, new Int8Array(10), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1() {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.w12_1 = bufferWithData;
    this.x12_1 = initialPosition;
  }
  protoOf(ByteArrayBuilder).dx = function () {
    return this.x12_1;
  };
  protoOf(ByteArrayBuilder).kx = function (requiredCapacity) {
    if (this.w12_1.length < requiredCapacity)
      this.w12_1 = copyOf_5(this.w12_1, coerceAtLeast(requiredCapacity, imul(this.w12_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).y12 = function (c) {
    this.lx();
    var tmp = this.w12_1;
    var _unary__edvuaz = this.x12_1;
    this.x12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ByteArrayBuilder).fx = function () {
    return copyOf_5(this.w12_1, this.x12_1);
  };
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    UByteArrayBuilder.call($this, bufferWithData, UByteArray$__get_size__impl__g71o8f(bufferWithData));
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$(bufferWithData) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(initialCapacity), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1($this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(10), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1() {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.e13_1 = bufferWithData;
    this.f13_1 = initialPosition;
  }
  protoOf(UByteArrayBuilder).dx = function () {
    return this.f13_1;
  };
  protoOf(UByteArrayBuilder).kx = function (requiredCapacity) {
    if (UByteArray$__get_size__impl__g71o8f(this.e13_1) < requiredCapacity) {
      var tmp0 = this.e13_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UByteArray$__get_size__impl__g71o8f(this.e13_1), 2));
      this.e13_1 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).g13 = function (c) {
    this.lx();
    var tmp = this.e13_1;
    var _unary__edvuaz = this.f13_1;
    this.f13_1 = _unary__edvuaz + 1 | 0;
    UByteArray$set_impl_eufua5(tmp, _unary__edvuaz, c);
  };
  protoOf(UByteArrayBuilder).s13 = function () {
    var tmp0 = this.e13_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.f13_1;
    return UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
  };
  protoOf(UByteArrayBuilder).fx = function () {
    return new UByteArray(this.s13());
  };
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, $this) {
    BooleanArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(bufferWithData) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    BooleanArrayBuilder.call($this, booleanArray(initialCapacity), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(initialCapacity) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1($this) {
    BooleanArrayBuilder.call($this, booleanArray(10), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1() {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1(objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.m13_1 = bufferWithData;
    this.n13_1 = initialPosition;
  }
  protoOf(BooleanArrayBuilder).dx = function () {
    return this.n13_1;
  };
  protoOf(BooleanArrayBuilder).kx = function (requiredCapacity) {
    if (this.m13_1.length < requiredCapacity)
      this.m13_1 = copyOf_6(this.m13_1, coerceAtLeast(requiredCapacity, imul(this.m13_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).o13 = function (c) {
    this.lx();
    var tmp = this.m13_1;
    var _unary__edvuaz = this.n13_1;
    this.n13_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(BooleanArrayBuilder).fx = function () {
    return copyOf_6(this.m13_1, this.n13_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  var StringSerializer$instance;
  function StringSerializer$getInstance() {
    if (StringSerializer$instance == null)
      new StringSerializer();
    return StringSerializer$instance;
  }
  function StringSerializer() {
    StringSerializer$instance = this;
    this.t13_1 = new PrimitiveSerialDescriptor_0('kotlin.String', PrimitiveKind$STRING$getInstance());
  }
  protoOf(StringSerializer).jq = function () {
    return this.t13_1;
  };
  protoOf(StringSerializer).kq = function (decoder) {
    return decoder.dt();
  };
  var IntSerializer$instance;
  function IntSerializer$getInstance() {
    if (IntSerializer$instance == null)
      new IntSerializer();
    return IntSerializer$instance;
  }
  function IntSerializer() {
    IntSerializer$instance = this;
    this.u13_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', PrimitiveKind$INT$getInstance());
  }
  protoOf(IntSerializer).jq = function () {
    return this.u13_1;
  };
  protoOf(IntSerializer).kq = function (decoder) {
    return decoder.ys();
  };
  var BooleanSerializer$instance;
  function BooleanSerializer$getInstance() {
    if (BooleanSerializer$instance == null)
      new BooleanSerializer();
    return BooleanSerializer$instance;
  }
  function BooleanSerializer() {
    BooleanSerializer$instance = this;
    this.v13_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', PrimitiveKind$BOOLEAN$getInstance());
  }
  protoOf(BooleanSerializer).jq = function () {
    return this.v13_1;
  };
  protoOf(BooleanSerializer).kq = function (decoder) {
    return decoder.vs();
  };
  var LongSerializer$instance;
  function LongSerializer$getInstance() {
    if (LongSerializer$instance == null)
      new LongSerializer();
    return LongSerializer$instance;
  }
  function LongSerializer() {
    LongSerializer$instance = this;
    this.w13_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', PrimitiveKind$LONG$getInstance());
  }
  protoOf(LongSerializer).jq = function () {
    return this.w13_1;
  };
  protoOf(LongSerializer).kq = function (decoder) {
    return decoder.zs();
  };
  function builtinSerializerOrNull(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = get_BUILTIN_SERIALIZERS().t2(_this__u8e3s4);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : THROW_CCE();
  }
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkNameIsNotAPrimitive(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function PrimitiveSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Primitive descriptor ' + $this.x13_1 + ' does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.x13_1 = serialName;
    this.y13_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).or = function () {
    return this.x13_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).pr = function () {
    return this.y13_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).rr = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).tr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).ur = function (name) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).xr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).wr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).vr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.x13_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.x13_1 === other.x13_1 && equals(this.y13_1, other.y13_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.x13_1) + imul(31, this.y13_1.hashCode()) | 0;
  };
  function checkNameIsNotAPrimitive(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var values = get_BUILTIN_SERIALIZERS().v2();
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var primitive = _iterator__ex2g4s.v();
      var primitiveName = primitive.jq().or();
      if (serialName === primitiveName) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exists ' + getKClassFromExpression(primitive).o() + '.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  var ByteSerializer$instance;
  function ByteSerializer$getInstance() {
    if (ByteSerializer$instance == null)
      new ByteSerializer();
    return ByteSerializer$instance;
  }
  function ByteSerializer() {
    ByteSerializer$instance = this;
    this.z13_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', PrimitiveKind$BYTE$getInstance());
  }
  protoOf(ByteSerializer).jq = function () {
    return this.z13_1;
  };
  protoOf(ByteSerializer).kq = function (decoder) {
    return decoder.ws();
  };
  var ShortSerializer$instance;
  function ShortSerializer$getInstance() {
    if (ShortSerializer$instance == null)
      new ShortSerializer();
    return ShortSerializer$instance;
  }
  function ShortSerializer() {
    ShortSerializer$instance = this;
    this.a14_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', PrimitiveKind$SHORT$getInstance());
  }
  protoOf(ShortSerializer).jq = function () {
    return this.a14_1;
  };
  protoOf(ShortSerializer).kq = function (decoder) {
    return decoder.xs();
  };
  var CharSerializer$instance;
  function CharSerializer$getInstance() {
    if (CharSerializer$instance == null)
      new CharSerializer();
    return CharSerializer$instance;
  }
  function CharSerializer() {
    CharSerializer$instance = this;
    this.b14_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', PrimitiveKind$CHAR$getInstance());
  }
  protoOf(CharSerializer).jq = function () {
    return this.b14_1;
  };
  protoOf(CharSerializer).c14 = function (decoder) {
    return decoder.ct();
  };
  protoOf(CharSerializer).kq = function (decoder) {
    return new Char(this.c14(decoder));
  };
  var DoubleSerializer$instance;
  function DoubleSerializer$getInstance() {
    if (DoubleSerializer$instance == null)
      new DoubleSerializer();
    return DoubleSerializer$instance;
  }
  function DoubleSerializer() {
    DoubleSerializer$instance = this;
    this.d14_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', PrimitiveKind$DOUBLE$getInstance());
  }
  protoOf(DoubleSerializer).jq = function () {
    return this.d14_1;
  };
  protoOf(DoubleSerializer).kq = function (decoder) {
    return decoder.bt();
  };
  var FloatSerializer$instance;
  function FloatSerializer$getInstance() {
    if (FloatSerializer$instance == null)
      new FloatSerializer();
    return FloatSerializer$instance;
  }
  function FloatSerializer() {
    FloatSerializer$instance = this;
    this.e14_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', PrimitiveKind$FLOAT$getInstance());
  }
  protoOf(FloatSerializer).jq = function () {
    return this.e14_1;
  };
  protoOf(FloatSerializer).kq = function (decoder) {
    return decoder.at();
  };
  var UnitSerializer$instance;
  function UnitSerializer$getInstance() {
    if (UnitSerializer$instance == null)
      new UnitSerializer();
    return UnitSerializer$instance;
  }
  function UnitSerializer() {
    UnitSerializer$instance = this;
    this.f14_1 = new ObjectSerializer('kotlin.Unit', Unit$instance);
  }
  protoOf(UnitSerializer).jq = function () {
    return this.f14_1.jq();
  };
  protoOf(UnitSerializer).g14 = function (decoder) {
    this.f14_1.kq(decoder);
  };
  protoOf(UnitSerializer).kq = function (decoder) {
    this.g14(decoder);
    return Unit$instance;
  };
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    var state = properties_initialized_Primitives_kt_6dpii6;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Primitives_kt_6dpii6 = 0;
    try {
      BUILTIN_SERIALIZERS = initBuiltins();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Primitives_kt_6dpii6 = 2;
      staticInitializationFailure(reason);
    }
  }
  var NamedValueDecoder$static_init_state;
  function NamedValueDecoder$static_init() {
    var state = NamedValueDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NamedValueDecoder);
    }
    NamedValueDecoder$static_init_state = 0;
    try {
      TaggedDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      NamedValueDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function NamedValueDecoder() {
    NamedValueDecoder$static_init();
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).j14 = function (_this__u8e3s4, index) {
    return this.l14(this.k14(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).l14 = function (nestedName) {
    var tmp0_elvis_lhs = this.o14();
    return this.p14(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).k14 = function (descriptor, index) {
    return descriptor.tr(index);
  };
  protoOf(NamedValueDecoder).p14 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  protoOf(NamedValueDecoder).q14 = function () {
    return this.m14_1.r() ? '$' : joinToString(this.m14_1, '.', '$.');
  };
  var TaggedDecoder$static_init_state;
  function TaggedDecoder$static_init() {
    var state = TaggedDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TaggedDecoder);
    }
    TaggedDecoder$static_init_state = 0;
  }
  function TaggedDecoder$tagBlock($this, tag, block) {
    $this.e15(tag);
    var r = block();
    if (!$this.n14_1) {
      $this.f15();
    }
    $this.n14_1 = false;
    return r;
  }
  function TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.gt($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      var tmp0 = this$0;
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var isNullabilitySupported = $deserializer.jq().hr();
      var tmp;
      if (isNullabilitySupported || tmp0.ts()) {
        tmp = this$0.gt($deserializer, $previousValue);
      } else {
        tmp = tmp0.us();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    TaggedDecoder$static_init();
    // Inline function 'kotlin.collections.arrayListOf' call
    this.m14_1 = ArrayList$ArrayList_init_$Create$_0();
    this.n14_1 = false;
  }
  protoOf(TaggedDecoder).xt = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).r14 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).s14 = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).t14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).u14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).v14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).w14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).x14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'bigint' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).y14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).z14 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).a15 = function (tag) {
    var tmp = this.r14(tag);
    return tmp instanceof Char ? tmp.x1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).b15 = function (tag) {
    var tmp = this.r14(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).c15 = function (tag, enumDescriptor) {
    var tmp = this.r14(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).d15 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.e15(tag);
    return this;
  };
  protoOf(TaggedDecoder).gt = function (deserializer, previousValue) {
    return this.ht(deserializer);
  };
  protoOf(TaggedDecoder).ft = function (descriptor) {
    return this.d15(this.f15(), descriptor);
  };
  protoOf(TaggedDecoder).ts = function () {
    var tmp0_elvis_lhs = this.o14();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.s14(currentTag);
  };
  protoOf(TaggedDecoder).us = function () {
    return null;
  };
  protoOf(TaggedDecoder).vs = function () {
    return this.t14(this.f15());
  };
  protoOf(TaggedDecoder).ws = function () {
    return this.u14(this.f15());
  };
  protoOf(TaggedDecoder).xs = function () {
    return this.v14(this.f15());
  };
  protoOf(TaggedDecoder).ys = function () {
    return this.w14(this.f15());
  };
  protoOf(TaggedDecoder).zs = function () {
    return this.x14(this.f15());
  };
  protoOf(TaggedDecoder).at = function () {
    return this.y14(this.f15());
  };
  protoOf(TaggedDecoder).bt = function () {
    return this.z14(this.f15());
  };
  protoOf(TaggedDecoder).ct = function () {
    return this.a15(this.f15());
  };
  protoOf(TaggedDecoder).dt = function () {
    return this.b15(this.f15());
  };
  protoOf(TaggedDecoder).et = function (enumDescriptor) {
    return this.c15(this.f15(), enumDescriptor);
  };
  protoOf(TaggedDecoder).it = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).jt = function (descriptor) {
  };
  protoOf(TaggedDecoder).kt = function (descriptor, index) {
    return this.t14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).lt = function (descriptor, index) {
    return this.u14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).mt = function (descriptor, index) {
    return this.v14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).nt = function (descriptor, index) {
    return this.w14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).ot = function (descriptor, index) {
    return this.x14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).pt = function (descriptor, index) {
    return this.y14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).qt = function (descriptor, index) {
    return this.z14(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).rt = function (descriptor, index) {
    return this.a15(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).st = function (descriptor, index) {
    return this.b15(this.j14(descriptor, index));
  };
  protoOf(TaggedDecoder).tt = function (descriptor, index) {
    return this.d15(this.j14(descriptor, index), descriptor.wr(index));
  };
  protoOf(TaggedDecoder).ut = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.j14(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).wt = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.j14(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).o14 = function () {
    return lastOrNull(this.m14_1);
  };
  protoOf(TaggedDecoder).e15 = function (name) {
    this.m14_1.c1(name);
  };
  protoOf(TaggedDecoder).f15 = function () {
    var r = this.m14_1.z2(get_lastIndex_0(this.m14_1));
    this.n14_1 = true;
    return r;
  };
  function get_NULL() {
    _init_properties_Tuples_kt__dz0qyd();
    return NULL;
  }
  var NULL;
  function MapEntrySerializer$MapEntry(key, value) {
    this.g15_1 = key;
    this.h15_1 = value;
  }
  protoOf(MapEntrySerializer$MapEntry).m1 = function () {
    return this.g15_1;
  };
  protoOf(MapEntrySerializer$MapEntry).n1 = function () {
    return this.h15_1;
  };
  protoOf(MapEntrySerializer$MapEntry).toString = function () {
    return 'MapEntry(' + 'key=' + toString_0(this.g15_1) + ', ' + 'value=' + toString_0(this.h15_1) + ')';
  };
  protoOf(MapEntrySerializer$MapEntry).hashCode = function () {
    var result = this.g15_1 == null ? 0 : hashCode(this.g15_1);
    result = imul(result, 31) + (this.h15_1 == null ? 0 : hashCode(this.h15_1)) | 0;
    return result;
  };
  protoOf(MapEntrySerializer$MapEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapEntrySerializer$MapEntry))
      return false;
    if (!equals(this.g15_1, other.g15_1))
      return false;
    if (!equals(this.h15_1, other.h15_1))
      return false;
    return true;
  };
  function MapEntrySerializer$MapEntrySerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.vq('key', $keySerializer.jq());
      $this$buildSerialDescriptor.vq('value', $valueSerializer.jq());
      return Unit$instance;
    };
  }
  function MapEntrySerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = StructureKind$MAP$getInstance();
    this.k15_1 = buildSerialDescriptor('kotlin.collections.Map.Entry', tmp, [], MapEntrySerializer$MapEntrySerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(MapEntrySerializer_0).jq = function () {
    return this.k15_1;
  };
  protoOf(MapEntrySerializer_0).l15 = function (key, value) {
    return new MapEntrySerializer$MapEntry(key, value);
  };
  function PairSerializer$PairSerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.vq('first', $keySerializer.jq());
      $this$buildClassSerialDescriptor.vq('second', $valueSerializer.jq());
      return Unit$instance;
    };
  }
  function PairSerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    this.q15_1 = buildClassSerialDescriptor('kotlin.Pair', [], PairSerializer$PairSerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(PairSerializer_0).jq = function () {
    return this.q15_1;
  };
  protoOf(PairSerializer_0).l15 = function (key, value) {
    return to(key, value);
  };
  function TripleSerializer$decodeSequentially($this, composite) {
    var a = composite.vt($this.u15_1, 0, $this.r15_1);
    var b = composite.vt($this.u15_1, 1, $this.s15_1);
    var c = composite.vt($this.u15_1, 2, $this.t15_1);
    composite.jt($this.u15_1);
    return new Triple(a, b, c);
  }
  function TripleSerializer$decodeStructure($this, composite) {
    var a = get_NULL();
    var b = get_NULL();
    var c = get_NULL();
    mainLoop: while (true) {
      var index = composite.zt($this.u15_1);
      switch (index) {
        case -1:
          break mainLoop;
        case 0:
          a = composite.vt($this.u15_1, 0, $this.r15_1);
          break;
        case 1:
          b = composite.vt($this.u15_1, 1, $this.s15_1);
          break;
        case 2:
          c = composite.vt($this.u15_1, 2, $this.t15_1);
          break;
        default:
          throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
      }
    }
    composite.jt($this.u15_1);
    if (a === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'first' is missing");
    if (b === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'second' is missing");
    if (c === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'third' is missing");
    return new Triple(a, b, c);
  }
  function TripleSerializer$TripleSerializer$descriptor$lambda(this$0) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.vq('first', this$0.r15_1.jq());
      $this$buildClassSerialDescriptor.vq('second', this$0.s15_1.jq());
      $this$buildClassSerialDescriptor.vq('third', this$0.t15_1.jq());
      return Unit$instance;
    };
  }
  function TripleSerializer_0(aSerializer, bSerializer, cSerializer) {
    this.r15_1 = aSerializer;
    this.s15_1 = bSerializer;
    this.t15_1 = cSerializer;
    this.u15_1 = buildClassSerialDescriptor('kotlin.Triple', [], TripleSerializer$TripleSerializer$descriptor$lambda(this));
  }
  protoOf(TripleSerializer_0).jq = function () {
    return this.u15_1;
  };
  protoOf(TripleSerializer_0).kq = function (decoder) {
    var composite = decoder.it(this.u15_1);
    if (composite.yt()) {
      return TripleSerializer$decodeSequentially(this, composite);
    }
    return TripleSerializer$decodeStructure(this, composite);
  };
  function KeyValueSerializer(keySerializer, valueSerializer) {
    this.m15_1 = keySerializer;
    this.n15_1 = valueSerializer;
  }
  protoOf(KeyValueSerializer).kq = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.jq();
    var composite = decoder.it(descriptor);
    var tmp$ret$1;
    $l$block: {
      if (composite.yt()) {
        var key = composite.vt(this.jq(), 0, this.m15_1);
        var value = composite.vt(this.jq(), 1, this.n15_1);
        tmp$ret$1 = this.l15(key, value);
        break $l$block;
      }
      var key_0 = get_NULL();
      var value_0 = get_NULL();
      mainLoop: while (true) {
        var idx = composite.zt(this.jq());
        switch (idx) {
          case -1:
            break mainLoop;
          case 0:
            key_0 = composite.vt(this.jq(), 0, this.m15_1);
            break;
          case 1:
            value_0 = composite.vt(this.jq(), 1, this.n15_1);
            break;
          default:
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index: ' + idx);
        }
      }
      if (key_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'key' is missing");
      if (value_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'value' is missing");
      tmp$ret$1 = this.l15(key_0, value_0);
    }
    var result = tmp$ret$1;
    composite.jt(descriptor);
    return result;
  };
  var properties_initialized_Tuples_kt_3vs7ar;
  function _init_properties_Tuples_kt__dz0qyd() {
    var state = properties_initialized_Tuples_kt_3vs7ar;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Tuples_kt_3vs7ar = 0;
    try {
      NULL = new Object();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Tuples_kt_3vs7ar = 2;
      staticInitializationFailure(reason);
    }
  }
  var ULongSerializer$instance;
  function ULongSerializer$getInstance() {
    if (ULongSerializer$instance == null)
      new ULongSerializer();
    return ULongSerializer$instance;
  }
  function ULongSerializer() {
    ULongSerializer$instance = this;
    this.v15_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_5(Long$Companion$instance));
  }
  protoOf(ULongSerializer).jq = function () {
    return this.v15_1;
  };
  protoOf(ULongSerializer).w15 = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.ft(this.v15_1).zs();
    return ULong$__init__impl__fjierw(this_0);
  };
  protoOf(ULongSerializer).kq = function (decoder) {
    return new ULong(this.w15(decoder));
  };
  var UIntSerializer$instance;
  function UIntSerializer$getInstance() {
    if (UIntSerializer$instance == null)
      new UIntSerializer();
    return UIntSerializer$instance;
  }
  function UIntSerializer() {
    UIntSerializer$instance = this;
    this.x15_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_6(IntCompanionObject$instance));
  }
  protoOf(UIntSerializer).jq = function () {
    return this.x15_1;
  };
  protoOf(UIntSerializer).y15 = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.ft(this.x15_1).ys();
    return UInt$__init__impl__unqkj9(this_0);
  };
  protoOf(UIntSerializer).kq = function (decoder) {
    return new UInt(this.y15(decoder));
  };
  var UByteSerializer$instance;
  function UByteSerializer$getInstance() {
    if (UByteSerializer$instance == null)
      new UByteSerializer();
    return UByteSerializer$instance;
  }
  function UByteSerializer() {
    UByteSerializer$instance = this;
    this.z15_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_7(ByteCompanionObject$instance));
  }
  protoOf(UByteSerializer).jq = function () {
    return this.z15_1;
  };
  protoOf(UByteSerializer).a16 = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.ft(this.z15_1).ws();
    return UByte$__init__impl__jlrdug(this_0);
  };
  protoOf(UByteSerializer).kq = function (decoder) {
    return new UByte(this.a16(decoder));
  };
  var UShortSerializer$instance;
  function UShortSerializer$getInstance() {
    if (UShortSerializer$instance == null)
      new UShortSerializer();
    return UShortSerializer$instance;
  }
  function UShortSerializer() {
    UShortSerializer$instance = this;
    this.b16_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_8(ShortCompanionObject$instance));
  }
  protoOf(UShortSerializer).jq = function () {
    return this.b16_1;
  };
  protoOf(UShortSerializer).c16 = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.ft(this.b16_1).xs();
    return UShort$__init__impl__7pn4oy(this_0);
  };
  protoOf(UShortSerializer).kq = function (decoder) {
    return new UShort(this.c16(decoder));
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).dr = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.er(kClass, typeArgumentsSerializers) : $super.er.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider, hasInterfaceContextualSerializers) {
    SerializersModule.call(this);
    this.e16_1 = class2ContextualFactory;
    this.f16_1 = polyBase2Serializers;
    this.g16_1 = polyBase2DefaultSerializerProvider;
    this.h16_1 = polyBase2NamedSerializers;
    this.i16_1 = polyBase2DefaultDeserializerProvider;
    this.j16_1 = hasInterfaceContextualSerializers;
  }
  protoOf(SerialModuleImpl).cr = function () {
    return this.j16_1;
  };
  protoOf(SerialModuleImpl).bu = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.h16_1.t2(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).t2(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = !(tmp_0 == null) && isInterface(tmp_0, KSerializer) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.i16_1.t2(baseClass);
    var tmp1_safe_receiver = !(tmp_1 == null) && typeof tmp_1 === 'function' ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).er = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.e16_1.t2(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k16(typeArgumentsSerializers);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : null;
  };
  protoOf(SerialModuleImpl).d16 = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.e16_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.n1();
      if (serial instanceof ContextualProvider$Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.n16_1;
        collector.o16(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof ContextualProvider$WithTypeArguments) {
          collector.m16(kclass, serial.l16_1);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = this.f16_1.l1().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.m1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.n1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_1 = classMap.l1().t();
      while (_iterator__ex2g4s_1.u()) {
        var element_1 = _iterator__ex2g4s_1.v();
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.m1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.n1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$15 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.p16(tmp_1, tmp_2, tmp$ret$15);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_2 = this.g16_1.l1().t();
    while (_iterator__ex2g4s_2.u()) {
      var element_2 = _iterator__ex2g4s_2.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.n1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.q16(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_3 = this.i16_1.l1().t();
    while (_iterator__ex2g4s_3.u()) {
      var element_3 = _iterator__ex2g4s_3.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.n1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.r16(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
    }
  };
  function ContextualProvider$Argless() {
  }
  function ContextualProvider$WithTypeArguments() {
  }
  function ContextualProvider() {
  }
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    var state = properties_initialized_SerializersModule_kt_fjigjn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersModule_kt_fjigjn = 0;
    try {
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap(), false);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersModule_kt_fjigjn = 2;
      staticInitializationFailure(reason);
    }
  }
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializersModuleCollector$SerializersModuleCollector$contextual$lambda($serializer) {
    return function (it) {
      return $serializer;
    };
  }
  function SerializersModuleCollector() {
  }
  function SerializableWith(serializer) {
    this.s16_1 = serializer;
  }
  protoOf(SerializableWith).equals = function (other) {
    if (!(other instanceof SerializableWith))
      return false;
    var tmp = ensureNotNull(other);
    var tmp0_other_with_cast = tmp instanceof SerializableWith ? tmp : THROW_CCE();
    if (!this.s16_1.equals(tmp0_other_with_cast.s16_1))
      return false;
    return true;
  };
  protoOf(SerializableWith).hashCode = function () {
    return imul(getStringHashCode('serializer'), 127) ^ this.s16_1.hashCode();
  };
  protoOf(SerializableWith).toString = function () {
    return '@kotlinx.serialization.SerializableWith(' + 'serializer=' + toString(this.s16_1) + ')';
  };
  function platformSpecificSerializerNotRegistered(_this__u8e3s4) {
    throw SerializationException$SerializationException_init_$Create$_0(notRegisteredMessage(_this__u8e3s4) + 'To get enum serializer on Kotlin/JS, it should be annotated with @Serializable annotation.');
  }
  function isInterface_0(_this__u8e3s4) {
    return get_isInterfaceHack(_this__u8e3s4);
  }
  function compiledSerializerImpl(_this__u8e3s4) {
    var tmp0_elvis_lhs = constructSerializerForGivenTypeArgs(_this__u8e3s4, []);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (_this__u8e3s4 === PrimitiveClasses$getInstance().sb()) {
        tmp_0 = NothingSerializer$getInstance();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp1_safe_receiver = get_js(_this__u8e3s4).Companion;
        tmp_0 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.serializer();
      }
      var tmp_1 = tmp_0;
      tmp = !(tmp_1 == null) && isInterface(tmp_1, KSerializer) ? tmp_1 : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function isReferenceArray(rootClass) {
    return rootClass.equals(PrimitiveClasses$getInstance().ac());
  }
  function constructSerializerForGivenTypeArgs(_this__u8e3s4, args) {
    var tmp;
    try {
      // Inline function 'kotlin.reflect.findAssociatedObject' call
      var assocObject = findAssociatedObject(_this__u8e3s4, getKClass(SerializableWith));
      var tmp_0;
      if (!(assocObject == null) && isInterface(assocObject, KSerializer)) {
        tmp_0 = isInterface(assocObject, KSerializer) ? assocObject : THROW_CCE();
      } else {
        if (!(assocObject == null) && isInterface(assocObject, SerializerFactory)) {
          var tmp_1 = assocObject.wz(args.slice());
          tmp_0 = isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
        } else {
          tmp_0 = null;
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var e = $p;
      tmp = null;
    }
    return tmp;
  }
  function createCache(factory) {
    return new createCache$1(factory);
  }
  function createParametrizedCache(factory) {
    return new createParametrizedCache$1(factory);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function estimateCapacityForHashMap(requiredCapacity) {
    return requiredCapacity;
  }
  function initBuiltins() {
    return mapOf([to(PrimitiveClasses$getInstance().bc(), serializer_0(StringCompanionObject$instance)), to(getKClass(Char), serializer_9(Char$Companion$getInstance())), to(PrimitiveClasses$getInstance().ec(), CharArraySerializer()), to(PrimitiveClasses$getInstance().zb(), serializer_10(DoubleCompanionObject$instance)), to(PrimitiveClasses$getInstance().lc(), DoubleArraySerializer()), to(PrimitiveClasses$getInstance().yb(), serializer_11(FloatCompanionObject$instance)), to(PrimitiveClasses$getInstance().kc(), FloatArraySerializer()), to(PrimitiveClasses$getInstance().xb(), serializer_5(Long$Companion$instance)), to(PrimitiveClasses$getInstance().jc(), LongArraySerializer()), to(getKClass(ULong), serializer_1(ULong$Companion$getInstance())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses$getInstance().wb(), serializer_6(IntCompanionObject$instance)), to(PrimitiveClasses$getInstance().hc(), IntArraySerializer()), to(getKClass(UInt), serializer_2(UInt$Companion$getInstance())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses$getInstance().vb(), serializer_8(ShortCompanionObject$instance)), to(PrimitiveClasses$getInstance().gc(), ShortArraySerializer()), to(getKClass(UShort), serializer_4(UShort$Companion$getInstance())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses$getInstance().ub(), serializer_7(ByteCompanionObject$instance)), to(PrimitiveClasses$getInstance().fc(), ByteArraySerializer()), to(getKClass(UByte), serializer_3(UByte$Companion$getInstance())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses$getInstance().tb(), serializer_12(BooleanCompanionObject$instance)), to(PrimitiveClasses$getInstance().dc(), BooleanArraySerializer()), to(getKClass(Unit), serializer_13(Unit$instance)), to(PrimitiveClasses$getInstance().sb(), NothingSerializer()), to(getKClass(Duration), serializer_14(Duration$Companion$getInstance())), to(getKClass(Instant), serializer_15(Instant$Companion$getInstance())), to(getKClass(Uuid), serializer_16(Uuid$Companion$getInstance()))]);
  }
  function get_isInterfaceHack(_this__u8e3s4) {
    if (_this__u8e3s4 === PrimitiveClasses$getInstance().sb())
      return false;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = get_js(_this__u8e3s4).$metadata$;
    return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kind) == 'interface';
  }
  function createCache$1($factory) {
    this.t16_1 = $factory;
  }
  protoOf(createCache$1).fr = function (key) {
    return this.t16_1(key);
  };
  function createParametrizedCache$1($factory) {
    this.u16_1 = $factory;
  }
  protoOf(createParametrizedCache$1).gr = function (key, types) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = this.u16_1(key, types);
      tmp = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_0 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).hr = get_isNullable;
  protoOf(SerialDescriptorImpl).qr = get_isInline;
  protoOf(AbstractDecoder).vt = decodeSerializableElement$default;
  protoOf(AbstractDecoder).ht = decodeSerializableValue;
  protoOf(AbstractDecoder).yt = decodeSequentially;
  protoOf(AbstractDecoder).au = decodeCollectionSize;
  protoOf(ListLikeDescriptor).hr = get_isNullable;
  protoOf(ListLikeDescriptor).qr = get_isInline;
  protoOf(ListLikeDescriptor).sr = get_annotations;
  protoOf(MapLikeDescriptor).hr = get_isNullable;
  protoOf(MapLikeDescriptor).qr = get_isInline;
  protoOf(MapLikeDescriptor).sr = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).hr = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).qr = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).oz = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).hr = get_isNullable;
  protoOf(NothingSerialDescriptor).qr = get_isInline;
  protoOf(NothingSerialDescriptor).sr = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).hr = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).qr = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).sr = get_annotations;
  protoOf(TaggedDecoder).vt = decodeSerializableElement$default;
  protoOf(TaggedDecoder).ht = decodeSerializableValue;
  protoOf(TaggedDecoder).yt = decodeSequentially;
  protoOf(TaggedDecoder).au = decodeCollectionSize;
  //endregion
  //region block: init
  properties_initialized_SerializersCache_kt_q8kf25 = 1;
  AbstractDecoder$static_init_state = 1;
  ElementMarker$static_init_state = 1;
  properties_initialized_Platform_common_kt_i7q4ty = 1;
  properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 1;
  properties_initialized_Primitives_kt_6dpii6 = 1;
  NamedValueDecoder$static_init_state = 1;
  TaggedDecoder$static_init_state = 1;
  properties_initialized_Tuples_kt_3vs7ar = 1;
  properties_initialized_SerializersModule_kt_fjigjn = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = PolymorphicKind$SEALED$getInstance;
  _.$_$.b = PrimitiveKind$STRING$getInstance;
  _.$_$.c = SerialKind$CONTEXTUAL$getInstance;
  _.$_$.d = SerialKind$ENUM$getInstance;
  _.$_$.e = StructureKind$CLASS$getInstance;
  _.$_$.f = StructureKind$LIST$getInstance;
  _.$_$.g = StructureKind$MAP$getInstance;
  _.$_$.h = BooleanSerializer$getInstance;
  _.$_$.i = IntSerializer$getInstance;
  _.$_$.j = LongSerializer$getInstance;
  _.$_$.k = StringSerializer$getInstance;
  _.$_$.l = AbstractDecoder$static_init;
  _.$_$.m = NamedValueDecoder$static_init;
  _.$_$.n = SerializationException$SerializationException_init_$Init$_0;
  _.$_$.o = SerializationException$SerializationException_init_$Create$_0;
  _.$_$.p = UnknownFieldException$UnknownFieldException_init_$Create$;
  _.$_$.q = ListSerializer;
  _.$_$.r = MapSerializer;
  _.$_$.s = get_nullable;
  _.$_$.t = serializer_0;
  _.$_$.u = serializer_4;
  _.$_$.v = serializer_2;
  _.$_$.w = serializer_3;
  _.$_$.x = serializer_1;
  _.$_$.y = PolymorphicKind;
  _.$_$.z = PrimitiveKind;
  _.$_$.a1 = PrimitiveSerialDescriptor;
  _.$_$.b1 = get_annotations;
  _.$_$.c1 = get_isInline;
  _.$_$.d1 = get_isNullable;
  _.$_$.e1 = SerialDescriptor;
  _.$_$.f1 = SerialKind$ENUM;
  _.$_$.g1 = buildSerialDescriptor;
  _.$_$.h1 = getContextualDescriptor;
  _.$_$.i1 = AbstractDecoder;
  _.$_$.j1 = CompositeDecoder;
  _.$_$.k1 = Decoder;
  _.$_$.l1 = AbstractPolymorphicSerializer;
  _.$_$.m1 = ArrayListSerializer;
  _.$_$.n1 = ElementMarker;
  _.$_$.o1 = typeParametersSerializers;
  _.$_$.p1 = GeneratedSerializer;
  _.$_$.q1 = InlinePrimitiveDescriptor;
  _.$_$.r1 = NamedValueDecoder;
  _.$_$.s1 = PluginGeneratedSerialDescriptor;
  _.$_$.t1 = SerializerFactory;
  _.$_$.u1 = createSimpleEnumSerializer;
  _.$_$.v1 = missingFieldExceptionWithNewMessage;
  _.$_$.w1 = throwMissingFieldException;
  _.$_$.x1 = EmptySerializersModule_0;
  _.$_$.y1 = contextual;
  _.$_$.z1 = SerializersModuleCollector;
  _.$_$.a2 = DeserializationStrategy;
  _.$_$.b2 = KSerializer;
  _.$_$.c2 = MissingFieldException;
  _.$_$.d2 = SerializableWith;
  _.$_$.e2 = SerializationException;
  _.$_$.f2 = findPolymorphicSerializer;
  _.$_$.g2 = serializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
