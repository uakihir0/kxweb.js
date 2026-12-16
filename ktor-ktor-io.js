(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './kotlinx-io-kotlinx-io-core.js', './kotlinx-atomicfu.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./kotlinx-atomicfu.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'ktor-ktor-io'.");
    }
    globalThis['ktor-ktor-io'] = factory(typeof globalThis['ktor-ktor-io'] === 'undefined' ? {} : globalThis['ktor-ktor-io'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlinx-atomicfu'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.y2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.bc;
  var staticInitializationFailure = kotlin_kotlin.$_$.n9;
  var Result$Companion$instance = kotlin_kotlin.$_$.t2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var protoOf = kotlin_kotlin.$_$.ac;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cb;
  var initMetadataForObject = kotlin_kotlin.$_$.hb;
  var VOID = kotlin_kotlin.$_$.d;
  var toString = kotlin_kotlin.$_$.hh;
  var hashCode = kotlin_kotlin.$_$.ab;
  var equals = kotlin_kotlin.$_$.ua;
  var initMetadataForClass = kotlin_kotlin.$_$.bb;
  var createFailure = kotlin_kotlin.$_$.wg;
  var Result = kotlin_kotlin.$_$.dg;
  var initMetadataForInterface = kotlin_kotlin.$_$.fb;
  var toString_0 = kotlin_kotlin.$_$.cf;
  var newThrowable = kotlin_kotlin.$_$.vb;
  var stackTraceToString = kotlin_kotlin.$_$.gh;
  var isInterface = kotlin_kotlin.$_$.qb;
  var FunctionAdapter = kotlin_kotlin.$_$.ha;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var fromInt = kotlin_kotlin.$_$.w9;
  var numberToLong = kotlin_kotlin.$_$.ba;
  var add = kotlin_kotlin.$_$.r9;
  var intercepted = kotlin_kotlin.$_$.u8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.eh;
  var returnIfSuspended = kotlin_kotlin.$_$.a3;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.db;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.u3;
  var CancellationException = kotlin_kotlin.$_$.q8;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f1;
  var convertToInt = kotlin_kotlin.$_$.t9;
  var toString_1 = kotlin_kotlin.$_$.ec;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var IllegalStateException = kotlin_kotlin.$_$.ag;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.p4;
  var captureStack = kotlin_kotlin.$_$.ka;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var decodeToString = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.d;
  var replace = kotlin_kotlin.$_$.fe;
  var indexOf = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.i;
  var THROW_CCE = kotlin_kotlin.$_$.fg;
  var get_ONE = kotlin_kotlin.$_$.q9;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.k4;
  var EOFException$EOFException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.a;
  var readString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.n;
  var subtract = kotlin_kotlin.$_$.fa;
  var readByteString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.l;
  var readString_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.o;
  var constructCallableReference = kotlin_kotlin.$_$.sa;
  var EmptyCoroutineContext$instance = kotlin_kotlin.$_$.c2;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.t1;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var startCoroutineCancellable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.z;
  var Continuation = kotlin_kotlin.$_$.d9;
  var ensureNotNull = kotlin_kotlin.$_$.xg;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var initMetadataForLambda = kotlin_kotlin.$_$.gb;
  var KFunctionImpl = kotlin_kotlin.$_$.qc;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.eb;
  var readString_1 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.m;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var Enum = kotlin_kotlin.$_$.wf;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.d3;
  var listOf = kotlin_kotlin.$_$.k7;
  var IOException$IOException_init_$Create$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.e;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.y3;
  var charSequenceLength = kotlin_kotlin.$_$.pa;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.j;
  var encodeToByteArray = kotlin_kotlin.$_$.md;
  var writeString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.p;
  var AutoCloseable = kotlin_kotlin.$_$.pf;
  var IOException$IOException_init_$Init$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.b;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var replace_0 = kotlin_kotlin.$_$.ge;
  var getStringHashCode = kotlin_kotlin.$_$.za;
  var charSequenceSubSequence = kotlin_kotlin.$_$.qa;
  var readByteArray_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var isCharSequence = kotlin_kotlin.$_$.mb;
  var trim = kotlin_kotlin.$_$.kf;
  var toByte = kotlin_kotlin.$_$.cc;
  var decodeToString_0 = kotlin_kotlin.$_$.kd;
  var setOf = kotlin_kotlin.$_$.x7;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var charSequenceGet = kotlin_kotlin.$_$.oa;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(ByteChannel$Slot$Companion);
  initMetadataForInterface(ByteChannel$Slot, 'Slot');
  initMetadataForObject(ByteChannel$Slot$Empty, 'Empty', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Closed, 'Closed', VOID, VOID, [ByteChannel$Slot]);
  function resume() {
    return this.q27().f9(ByteChannel$Slot$Companion$getInstance().n27_1);
  }
  function resume_0(throwable) {
    var tmp = this.q27();
    var tmp_0;
    if (throwable == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(throwable));
      tmp_0 = new Result(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp.f9(tmp1_elvis_lhs == null ? ByteChannel$Slot$Companion$getInstance().n27_1 : tmp1_elvis_lhs.mo_1);
  }
  initMetadataForInterface(ByteChannel$Slot$Task, 'Task', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Read, 'Read', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$Slot$Write, 'Write', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForCoroutine(ByteChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushAndCloseCOROUTINE$, CoroutineImpl);
  function awaitContent$default(min, $completion, $super) {
    min = min === VOID ? 1 : min;
    return $super === VOID ? this.z29(min, $completion) : $super.z29.call(this, min, $completion);
  }
  initMetadataForInterface(ByteReadChannel_1, 'ByteReadChannel', VOID, VOID, VOID, [1]);
  function get_autoFlush() {
    return false;
  }
  initMetadataForInterface(ByteWriteChannel, 'ByteWriteChannel', VOID, VOID, VOID, [0]);
  initMetadataForClass(ByteChannel, 'ByteChannel', ByteChannel, VOID, [ByteReadChannel_1, ByteWriteChannel], [1, 0]);
  initMetadataForClass(ConcurrentIOException, 'ConcurrentIOException', VOID, IllegalStateException);
  initMetadataForCoroutine(ByteChannelScanner$$findNextCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$checkFullMatchCOROUTINE$, CoroutineImpl);
  initMetadataForClass(ByteChannelScanner, 'ByteChannelScanner', VOID, VOID, VOID, [1, 0]);
  initMetadataForClass(ByteReadChannel$Companion$Empty$1, VOID, VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForCompanion(ByteReadChannel$Companion);
  initMetadataForCoroutine($readBufferCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($toByteArrayCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($discardCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$_0, CoroutineImpl);
  initMetadataForCoroutine($readAvailableCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($skipIfFoundCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($readPacketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($peekCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineTo$discardCrlfOrCrCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($flushIfNeededCOROUTINE$, CoroutineImpl);
  initMetadataForClass(WriterJob, 'WriterJob');
  initMetadataForClass(WriterScope, 'WriterScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(NO_CALLBACK$1, VOID, VOID, VOID, [Continuation]);
  initMetadataForLambda(writer$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForFunctionReference(ByteWriteChannel$flushAndClose$ref_0, KFunctionImpl, VOID, [0]);
  initMetadataForCoroutine($writePacketCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(CloseToken$Companion);
  initMetadataForClass(CloseToken, 'CloseToken');
  initMetadataForCoroutine(CountedByteReadChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CountedByteReadChannel, 'CountedByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(ClosedByteChannelException, 'ClosedByteChannelException', ClosedByteChannelException, IOException);
  initMetadataForClass(ClosedReadChannelException, 'ClosedReadChannelException', ClosedReadChannelException, ClosedByteChannelException);
  initMetadataForClass(ClosedWriteChannelException, 'ClosedWriteChannelException', ClosedWriteChannelException, ClosedByteChannelException);
  initMetadataForClass(LineEnding, 'LineEnding', VOID, Enum);
  initMetadataForCompanion(LineEndingMode$Companion);
  initMetadataForClass(LineEndingMode, 'LineEndingMode');
  initMetadataForClass(SourceByteReadChannel, 'SourceByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(MalformedInputException, 'MalformedInputException', VOID, IOException);
  initMetadataForClass(TooLongLineException, 'TooLongLineException', VOID, MalformedInputException);
  function close() {
    this.u1o();
  }
  initMetadataForInterface(ObjectPool, 'ObjectPool', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(DefaultPool, 'DefaultPool', VOID, VOID, [ObjectPool]);
  initMetadataForClass(ByteArrayPool$1, VOID, VOID, DefaultPool);
  initMetadataForClass(NoPoolImpl, 'NoPoolImpl', VOID, VOID, [ObjectPool]);
  initMetadataForCompanion(Charset$Companion);
  initMetadataForClass(Charset, 'Charset');
  initMetadataForObject(Charsets, 'Charsets');
  initMetadataForClass(CharsetDecoder, 'CharsetDecoder');
  initMetadataForClass(CharsetEncoder, 'CharsetEncoder');
  initMetadataForClass(CharsetImpl, 'CharsetImpl', VOID, Charset);
  initMetadataForClass(CharsetEncoderImpl, 'CharsetEncoderImpl', VOID, CharsetEncoder);
  initMetadataForClass(CharsetDecoderImpl, 'CharsetDecoderImpl', VOID, CharsetDecoder);
  initMetadataForClass(toKtor$1);
  initMetadataForClass(TextDecoderFallback, 'TextDecoderFallback');
  //endregion
  var ByteChannel$Slot$Companion$instance;
  function ByteChannel$Slot$Companion$getInstance() {
    ByteChannel$Slot$static_init();
    return ByteChannel$Slot$Companion$instance;
  }
  var ByteChannel$Slot$Empty$instance;
  var ByteChannel$Slot$static_init_state;
  function ByteChannel$Slot$static_init() {
    var state = ByteChannel$Slot$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteChannel$Slot);
    }
    ByteChannel$Slot$static_init_state = 0;
    try {
      if (ByteChannel$Slot$Companion$instance == null)
        new ByteChannel$Slot$Companion();
    } catch ($p) {
      var reason = $p;
      ByteChannel$Slot$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteChannel$Slot$Companion() {
    ByteChannel$Slot$Companion$instance = this;
    this.m27_1 = new ByteChannel$Slot$Closed(null);
    // Inline function 'kotlin.Result$Companion.success' call
    this.n27_1 = Result$__init__impl__6qmjmw(Unit$instance);
  }
  function ByteChannel$Slot$Empty() {
  }
  protoOf(ByteChannel$Slot$Empty).toString = function () {
    return 'Empty';
  };
  protoOf(ByteChannel$Slot$Empty).hashCode = function () {
    return -231472095;
  };
  protoOf(ByteChannel$Slot$Empty).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Empty))
      return false;
    return true;
  };
  function ByteChannel$Slot$Closed(cause) {
    this.o27_1 = cause;
  }
  protoOf(ByteChannel$Slot$Closed).toString = function () {
    return 'Closed(' + 'cause=' + toString(this.o27_1) + ')';
  };
  protoOf(ByteChannel$Slot$Closed).hashCode = function () {
    return this.o27_1 == null ? 0 : hashCode(this.o27_1);
  };
  protoOf(ByteChannel$Slot$Closed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Closed))
      return false;
    if (!equals(this.o27_1, other.o27_1))
      return false;
    return true;
  };
  function ByteChannel$Slot$Task() {
  }
  function ByteChannel$Slot$Read(continuation) {
    this.u27_1 = continuation;
    this.v27_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('ReadTask 0x' + toString_0(hashCode(this.u27_1), 16));
      stackTraceToString(this_0);
      this.v27_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Read).q27 = function () {
    return this.u27_1;
  };
  protoOf(ByteChannel$Slot$Read).p27 = function () {
    return this.v27_1;
  };
  protoOf(ByteChannel$Slot$Read).r27 = function () {
    return 'read';
  };
  function ByteChannel$Slot$Write(continuation) {
    this.w27_1 = continuation;
    this.x27_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('WriteTask 0x' + toString_0(hashCode(this.w27_1), 16));
      stackTraceToString(this_0);
      this.x27_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Write).q27 = function () {
    return this.w27_1;
  };
  protoOf(ByteChannel$Slot$Write).p27 = function () {
    return this.x27_1;
  };
  protoOf(ByteChannel$Slot$Write).r27 = function () {
    return 'write';
  };
  function ByteChannel$rethrowCloseCauseIfNeeded($this) {
    var tmp0_safe_receiver = $this.h28();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function ByteChannel$moveFlushToReadBuffer($this) {
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    $this.b28_1;
    $this.z27_1.a1j($this.d28_1);
    $this.a28_1 = 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = $this.c28_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Write) {
      tmp = $this.c28_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.s27();
    }
  }
  function ByteChannel$closeSlot($this, cause) {
    var closeContinuation = !(cause == null) ? new ByteChannel$Slot$Closed(cause) : ByteChannel$Slot$Companion$getInstance().m27_1;
    var continuation = $this.c28_1.atomicfu$getAndSet(closeContinuation);
    if (isInterface(continuation, ByteChannel$Slot$Task)) {
      continuation.t27(cause);
    }
    var tmp0_safe_receiver = $this.g28_1.atomicfu$getAndSet(null);
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(cause);
  }
  function ByteChannel$Slot() {
  }
  function ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.i28_1 = function_0;
  }
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).u1o = function () {
    return this.i28_1();
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).j3 = function () {
    return this.i28_1;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.j3(), other.j3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.j3());
  };
  function ByteChannel$ByteChannel$invokeOnClose$lambda() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_0() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_1(this$0, $handler) {
    return function () {
      this$0.g28_1.atomicfu$compareAndSet($handler, null);
      return Unit$instance;
    };
  }
  function ByteChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r28_1 = _this__u8e3s4;
    this.s28_1 = min;
  }
  protoOf(ByteChannel$$awaitContentCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.r28_1);
            if (this.r28_1.d28_1.e1() >= fromInt(this.s28_1))
              return true;
            this.t28_1 = this.r28_1;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!(add(numberToLong(this.r28_1.a28_1), this.r28_1.d28_1.e1()) < fromInt(this.s28_1) && this.r28_1.f28_1.kotlinx$atomicfu$value == null)) {
              this.u8_1 = 3;
              continue $sm;
            }

            this.u8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.x1p();
            var tmp0 = this.t28_1;
            var tmp2 = new ByteChannel$Slot$Read(cancellable);
            l$ret$1: do {
              var previous = tmp0.c28_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.c28_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.s27();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Read) {
                previous.t27(new ConcurrentIOException(tmp2.r27(), previous.p27()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.s27();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.t27(previous.o27_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(add(numberToLong(this.r28_1.a28_1), this.r28_1.d28_1.e1()) < fromInt(this.s28_1) && this.r28_1.f28_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.c28_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Read) {
                  tmp_0 = tmp0.c28_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.s27();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.f1q(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u8_1 = 1;
            continue $sm;
          case 3:
            ByteChannel$rethrowCloseCauseIfNeeded(this.r28_1);
            if (this.r28_1.d28_1.e1() < 1048576n) {
              ByteChannel$moveFlushToReadBuffer(this.r28_1);
            }

            return this.r28_1.d28_1.e1() >= fromInt(this.s28_1);
          case 4:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 4) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannel$$flushCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c29_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.c29_1);
            this.c29_1.e29();
            if (this.c29_1.f29())
              return Unit$instance;
            this.d29_1 = this.c29_1;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!(!this.c29_1.f29() && this.c29_1.f28_1.kotlinx$atomicfu$value == null)) {
              this.u8_1 = 3;
              continue $sm;
            }

            this.u8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.x1p();
            var tmp0 = this.d29_1;
            var tmp2 = new ByteChannel$Slot$Write(cancellable);
            l$ret$1: do {
              var previous = tmp0.c28_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.c28_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.s27();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Write) {
                previous.t27(new ConcurrentIOException(tmp2.r27(), previous.p27()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.s27();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.t27(previous.o27_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(!this.c29_1.f29() && this.c29_1.f28_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.c28_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Write) {
                  tmp_0 = tmp0.c28_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.s27();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.f1q(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u8_1 = 1;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 4) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannel$$flushAndCloseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o29_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushAndCloseCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 4;
            var this_0 = this.o29_1;
            this.v8_1 = 2;
            this.q29_1 = Result$Companion$instance;
            this.u8_1 = 1;
            suspendResult = this_0.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q29_1;
            this.p29_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.v8_1 = 4;
            this.u8_1 = 3;
            continue $sm;
          case 2:
            this.v8_1 = 4;
            if (this.x8_1 instanceof Error) {
              var e = this.x8_1;
              this.p29_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.u8_1 = 3;
              continue $sm;
            } else {
              throw this.x8_1;
            }

          case 3:
            this.v8_1 = 4;
            if (!this.o29_1.f28_1.atomicfu$compareAndSet(null, get_CLOSED()))
              return Unit$instance;
            ByteChannel$closeSlot(this.o29_1, null);
            return Unit$instance;
          case 4:
            throw this.x8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.v8_1 === 4) {
          throw e_0;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e_0;
        }
      }
     while (true);
  };
  function ByteChannel(autoFlush) {
    autoFlush = autoFlush === VOID ? false : autoFlush;
    this.y27_1 = autoFlush;
    this.z27_1 = new Buffer();
    this.a28_1 = 0;
    this.b28_1 = new Object();
    this.c28_1 = atomic$ref$1(ByteChannel$Slot$Empty$instance);
    this.d28_1 = new Buffer();
    this.e28_1 = new Buffer();
    this.f28_1 = atomic$ref$1(null);
    this.g28_1 = atomic$ref$1(null);
  }
  protoOf(ByteChannel).s29 = function () {
    return this.y27_1;
  };
  protoOf(ByteChannel).f29 = function () {
    return this.a28_1 < 1048576;
  };
  protoOf(ByteChannel).t29 = function () {
    var tmp0_safe_receiver = this.f28_1.kotlinx$atomicfu$value;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).k1s();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp = new ClosedReadChannelException(p0);
          }
        }
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 != null) {
        // Inline function 'kotlin.let' call
        throw tmp0_safe_receiver_0;
      }
    }
    if (this.d28_1.x1h()) {
      ByteChannel$moveFlushToReadBuffer(this);
    }
    return this.d28_1;
  };
  protoOf(ByteChannel).u29 = function () {
    if (this.v29()) {
      var tmp0_safe_receiver = this.f28_1.kotlinx$atomicfu$value;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
        var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
        var tmp_0;
        if (tmp0_subject == null) {
          tmp_0 = null;
        } else {
          if (isInterface(tmp0_subject, CopyableThrowable)) {
            tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).k1s();
          } else {
            if (tmp0_subject instanceof CancellationException) {
              tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
            } else {
              var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
              tmp_0 = new ClosedWriteChannelException(p0);
            }
          }
        }
        var tmp0_safe_receiver_0 = tmp_0;
        var tmp_1;
        if (tmp0_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          throw tmp0_safe_receiver_0;
        }
        tmp = tmp_1;
      }
      if (tmp == null)
        throw new ClosedWriteChannelException();
    }
    return this.e28_1;
  };
  protoOf(ByteChannel).h28 = function () {
    var tmp0_safe_receiver = this.f28_1.kotlinx$atomicfu$value;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).k1s();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ByteChannel).v29 = function () {
    return !(this.f28_1.kotlinx$atomicfu$value == null);
  };
  protoOf(ByteChannel).w29 = function () {
    var tmp;
    var tmp0_safe_receiver = this.f28_1.kotlinx$atomicfu$value;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y29()) === true) {
      tmp = true;
    } else {
      tmp = (this.v29() && this.a28_1 === 0 && this.d28_1.x1h());
    }
    return tmp;
  };
  protoOf(ByteChannel).z29 = function (min, $completion) {
    return (new ByteChannel$$awaitContentCOROUTINE$(this, min, $completion)).c9();
  };
  protoOf(ByteChannel).r29 = function ($completion) {
    return (new ByteChannel$$flushCOROUTINE$(this, $completion)).c9();
  };
  protoOf(ByteChannel).e29 = function () {
    if (this.e28_1.x1h())
      return Unit$instance;
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    this.b28_1;
    var count = convertToInt(this.e28_1.e1());
    this.z27_1.p1j(this.e28_1);
    this.a28_1 = this.a28_1 + count | 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = this.c28_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Read) {
      tmp = this.c28_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.s27();
    }
  };
  protoOf(ByteChannel).k4 = function () {
    this.e29();
    if (!this.f28_1.atomicfu$compareAndSet(null, get_CLOSED()))
      return Unit$instance;
    ByteChannel$closeSlot(this, null);
  };
  protoOf(ByteChannel).b2a = function ($completion) {
    return (new ByteChannel$$flushAndCloseCOROUTINE$(this, $completion)).c9();
  };
  protoOf(ByteChannel).c2a = function (cause) {
    if (!(this.f28_1.kotlinx$atomicfu$value == null))
      return Unit$instance;
    var closedToken = new CloseToken(cause);
    this.f28_1.atomicfu$compareAndSet(null, closedToken);
    // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
    var tmp0_subject = CloseToken$access$_get_origin__2c8fum(closedToken);
    var tmp;
    if (tmp0_subject == null) {
      tmp = null;
    } else {
      if (isInterface(tmp0_subject, CopyableThrowable)) {
        tmp = CloseToken$access$_get_origin__2c8fum(closedToken).k1s();
      } else {
        if (tmp0_subject instanceof CancellationException) {
          tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(closedToken).message, CloseToken$access$_get_origin__2c8fum(closedToken));
        } else {
          var p0 = CloseToken$access$_get_origin__2c8fum(closedToken);
          tmp = new ClosedByteChannelException(p0);
        }
      }
    }
    var wrappedCause = tmp;
    ByteChannel$closeSlot(this, wrappedCause);
  };
  protoOf(ByteChannel).d2a = function (handler) {
    var existingCause = this.f28_1.kotlinx$atomicfu$value;
    if (!(existingCause == null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(existingCause);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(existingCause).k1s();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(existingCause).message, CloseToken$access$_get_origin__2c8fum(existingCause));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(existingCause);
            tmp = new ClosedByteChannelException(p0);
          }
        }
      }
      handler(tmp);
      var tmp_0 = ByteChannel$ByteChannel$invokeOnClose$lambda;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    }
    if (!this.g28_1.atomicfu$compareAndSet(null, handler)) {
      // Inline function 'kotlin.error' call
      var message = 'Only one invokeOnClose handler is supported per channel';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
    var cause = this.f28_1.kotlinx$atomicfu$value;
    if (!(cause == null) && this.g28_1.atomicfu$compareAndSet(handler, null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject_0 = CloseToken$access$_get_origin__2c8fum(cause);
      var tmp_1;
      if (tmp0_subject_0 == null) {
        tmp_1 = null;
      } else {
        if (isInterface(tmp0_subject_0, CopyableThrowable)) {
          tmp_1 = CloseToken$access$_get_origin__2c8fum(cause).k1s();
        } else {
          if (tmp0_subject_0 instanceof CancellationException) {
            tmp_1 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(cause).message, CloseToken$access$_get_origin__2c8fum(cause));
          } else {
            var p0_0 = CloseToken$access$_get_origin__2c8fum(cause);
            tmp_1 = new ClosedByteChannelException(p0_0);
          }
        }
      }
      handler(tmp_1);
      var tmp_2 = ByteChannel$ByteChannel$invokeOnClose$lambda_0;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_2);
    }
    var tmp_3 = ByteChannel$ByteChannel$invokeOnClose$lambda_1(this, handler);
    return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_3);
  };
  protoOf(ByteChannel).toString = function () {
    return 'ByteChannel[' + hashCode(this) + ']';
  };
  function ConcurrentIOException(taskName, cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$('Concurrent ' + taskName + ' attempts', cause, this);
    captureStack(this, ConcurrentIOException);
  }
  function ByteReadChannel(content, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? content.length : length;
    // Inline function 'kotlin.also' call
    var this_0 = new Buffer();
    this_0.g1j(content, offset, offset + length | 0);
    var source = this_0;
    return ByteReadChannel_0(source);
  }
  function ByteReadChannel_0(source) {
    return new SourceByteReadChannel(source);
  }
  function ByteChannelScanner$buildPartialMatchTable($this) {
    var table = new Int32Array($this.f2a_1.e1());
    var j = 0;
    var inductionVariable = 1;
    var last = $this.f2a_1.e1();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        while (j > 0 && !($this.f2a_1.d1(i) === $this.f2a_1.d1(j))) {
          j = table[j - 1 | 0];
        }
        if ($this.f2a_1.d1(i) === $this.f2a_1.d1(j)) {
          j = j + 1 | 0;
        }
        table[i] = j;
      }
       while (inductionVariable < last);
    return table;
  }
  function ByteChannelScanner$advanceToNextPotentialMatch($this, $completion) {
    return (new ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$($this, $completion)).c9();
  }
  function ByteChannelScanner$checkFullMatch($this, $completion) {
    return (new ByteChannelScanner$$checkFullMatchCOROUTINE$($this, $completion)).c9();
  }
  function ByteChannelScanner$checkBounds($this, extra) {
    if (add($this.l2a_1, extra) > $this.h2a_1) {
      throw IOException$IOException_init_$Create$('Limit of ' + $this.h2a_1.toString() + ' bytes exceeded ' + ('while searching for "' + ByteChannelScanner$toSingleLineString($this, $this.f2a_1) + '"'));
    }
  }
  function ByteChannelScanner$toSingleLineString($this, $receiver) {
    return replace(decodeToString($receiver), '\n', '\\n');
  }
  function ByteChannelScanner$$findNextCOROUTINE$(_this__u8e3s4, ignoreMissing, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.q2b_1 = _this__u8e3s4;
    this.r2b_1 = ignoreMissing;
  }
  protoOf(ByteChannelScanner$$findNextCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 9;
            this.q2b_1.l2a_1 = 0n;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!this.q2b_1.i2a_1.x1h()) {
              this.s2b_1 = true;
              this.u8_1 = 3;
              continue $sm;
            } else {
              this.u8_1 = 2;
              suspendResult = this.q2b_1.e2a_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.s2b_1 = suspendResult;
            this.u8_1 = 3;
            continue $sm;
          case 3:
            if (!this.s2b_1) {
              this.u8_1 = 7;
              continue $sm;
            }

            this.u8_1 = 4;
            suspendResult = ByteChannelScanner$advanceToNextPotentialMatch(this.q2b_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.u8_1 = 5;
            suspendResult = ByteChannelScanner$checkFullMatch(this.q2b_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (suspendResult) {
              return this.q2b_1.l2a_1;
            } else {
              this.u8_1 = 6;
              continue $sm;
            }

          case 6:
            this.u8_1 = 1;
            continue $sm;
          case 7:
            if (!this.r2b_1) {
              throw IOException$IOException_init_$Create$('Expected "' + ByteChannelScanner$toSingleLineString(this.q2b_1, this.q2b_1.f2a_1) + '" but encountered end of input');
            }

            this.q2b_1.l2a_1 = add(this.q2b_1.l2a_1, this.q2b_1.k2a_1.a1j(this.q2b_1.g2a_1.u29()));
            this.u8_1 = 8;
            suspendResult = this.q2b_1.g2a_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            return this.q2b_1.l2a_1;
          case 9:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 9) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v2a_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 8;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!this.v2a_1.i2a_1.x1h()) {
              this.w2a_1 = true;
              this.u8_1 = 3;
              continue $sm;
            } else {
              this.u8_1 = 2;
              suspendResult = this.v2a_1.e2a_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.w2a_1 = suspendResult;
            this.u8_1 = 3;
            continue $sm;
          case 3:
            if (!this.w2a_1) {
              this.u8_1 = 7;
              continue $sm;
            }

            var nextMatch = indexOf(this.v2a_1.i2a_1, this.v2a_1.f2a_1.d1(0));
            if (nextMatch === -1n) {
              var tmp_0 = this.v2a_1.i2a_1;
              ByteChannelScanner$checkBounds(this.v2a_1, (tmp_0 instanceof Buffer ? tmp_0 : THROW_CCE()).e1());
              this.v2a_1.l2a_1 = add(this.v2a_1.l2a_1, this.v2a_1.i2a_1.a1j(this.v2a_1.g2a_1.u29()));
              this.u8_1 = 5;
              suspendResult = flushIfNeeded(this.v2a_1.g2a_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              ByteChannelScanner$checkBounds(this.v2a_1, nextMatch);
              var tmp_1 = this.v2a_1;
              var tmp_2 = this.v2a_1.l2a_1;
              var tmp_3 = this.v2a_1.g2a_1.u29();
              tmp_1.l2a_1 = add(tmp_2, this.v2a_1.i2a_1.x1i(tmp_3 instanceof Buffer ? tmp_3 : THROW_CCE(), nextMatch));
              this.u8_1 = 4;
              suspendResult = flushIfNeeded(this.v2a_1.g2a_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 4:
            return Unit$instance;
          case 5:
            this.u8_1 = 6;
            continue $sm;
          case 6:
            this.u8_1 = 1;
            continue $sm;
          case 7:
            return Unit$instance;
          case 8:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 8) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner$$checkFullMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f2b_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$checkFullMatchCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 8;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!this.f2b_1.i2a_1.x1h()) {
              this.h2b_1 = true;
              this.u8_1 = 3;
              continue $sm;
            } else {
              this.u8_1 = 2;
              suspendResult = this.f2b_1.e2a_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.h2b_1 = suspendResult;
            this.u8_1 = 3;
            continue $sm;
          case 3:
            if (!this.h2b_1) {
              this.u8_1 = 7;
              continue $sm;
            }

            this.g2b_1 = this.f2b_1.i2a_1.a1i();
            if (this.f2b_1.m2a_1 > 0 && !(this.g2b_1 === this.f2b_1.f2a_1.d1(this.f2b_1.m2a_1))) {
              var oldMatchIndex = this.f2b_1.m2a_1;
              while (this.f2b_1.m2a_1 > 0 && !(this.g2b_1 === this.f2b_1.f2a_1.d1(this.f2b_1.m2a_1))) {
                this.f2b_1.m2a_1 = this.f2b_1.j2a_1[this.f2b_1.m2a_1 - 1 | 0];
              }
              var retained = fromInt(oldMatchIndex - this.f2b_1.m2a_1 | 0);
              ByteChannelScanner$checkBounds(this.f2b_1, retained);
              var tmp_0 = this.f2b_1;
              var tmp_1 = this.f2b_1.l2a_1;
              var tmp_2 = this.f2b_1.g2a_1.u29();
              tmp_0.l2a_1 = add(tmp_1, this.f2b_1.k2a_1.x1i(tmp_2 instanceof Buffer ? tmp_2 : THROW_CCE(), retained));
              if (this.f2b_1.m2a_1 === 0 && !(this.g2b_1 === this.f2b_1.f2a_1.d1(this.f2b_1.m2a_1))) {
                this.u8_1 = 6;
                suspendResult = writeByte(this.f2b_1.g2a_1, this.g2b_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.u8_1 = 4;
                continue $sm;
              }
            } else {
              this.u8_1 = 5;
              continue $sm;
            }

          case 4:
            this.u8_1 = 5;
            continue $sm;
          case 5:
            this.f2b_1.m2a_1 = this.f2b_1.m2a_1 + 1 | 0;
            if (this.f2b_1.m2a_1 === this.f2b_1.f2a_1.e1()) {
              return true;
            }

            this.f2b_1.k2a_1.q1j(this.g2b_1);
            this.u8_1 = 1;
            continue $sm;
          case 6:
            var _unary__edvuaz = this.f2b_1.l2a_1;
            this.f2b_1.l2a_1 = add(_unary__edvuaz, get_ONE());
            return false;
          case 7:
            return false;
          case 8:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 8) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner(channel, matchString, writeChannel, limit) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    this.e2a_1 = channel;
    this.f2a_1 = matchString;
    this.g2a_1 = writeChannel;
    this.h2a_1 = limit;
    // Inline function 'kotlin.require' call
    if (!(this.f2a_1.e1() > 0)) {
      var message = 'Empty match string not permitted for scanning';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    this.i2a_1 = this.e2a_1.t29();
    this.j2a_1 = ByteChannelScanner$buildPartialMatchTable(this);
    this.k2a_1 = new Buffer();
    this.l2a_1 = 0n;
    this.m2a_1 = 0;
  }
  protoOf(ByteChannelScanner).t2b = function (ignoreMissing, $completion) {
    return (new ByteChannelScanner$$findNextCOROUTINE$(this, ignoreMissing, $completion)).c9();
  };
  function attachJob(_this__u8e3s4, job) {
    job.m1m(true, VOID, attachJob$lambda(_this__u8e3s4));
  }
  function attachWriterJob(_this__u8e3s4, writerJob) {
    var tmp = writerJob.u2b_1;
    var tmp0_safe_receiver = tmp instanceof ByteChannel ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.d2a(attachWriterJob$lambda(_this__u8e3s4));
    }
  }
  function attachJob$lambda($this_attachJob) {
    return function (it) {
      if (!(it == null)) {
        $this_attachJob.c2a(it);
      }
      return Unit$instance;
    };
  }
  function attachWriterJob$lambda($this_attachWriterJob) {
    return function (cause) {
      if (!(cause == null)) {
        $this_attachWriterJob.c2a(cause);
      }
      return Unit$instance;
    };
  }
  var ByteReadChannel$Companion$instance;
  function ByteReadChannel$Companion$getInstance() {
    ByteReadChannel$static_init();
    return ByteReadChannel$Companion$instance;
  }
  function ByteReadChannel$Companion$Empty$1() {
    this.w2b_1 = null;
    this.x2b_1 = new Buffer();
  }
  protoOf(ByteReadChannel$Companion$Empty$1).h28 = function () {
    return this.w2b_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).w29 = function () {
    return true;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).t29 = function () {
    return this.x2b_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).z29 = function (min, $completion) {
    return false;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).c2a = function (cause) {
  };
  var ByteReadChannel$static_init_state;
  function ByteReadChannel$static_init() {
    var state = ByteReadChannel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteReadChannel_1);
    }
    ByteReadChannel$static_init_state = 0;
    try {
      if (ByteReadChannel$Companion$instance == null)
        new ByteReadChannel$Companion();
    } catch ($p) {
      var reason = $p;
      ByteReadChannel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteReadChannel$Companion() {
    ByteReadChannel$Companion$instance = this;
    this.y2b_1 = new ByteReadChannel$Companion$Empty$1();
  }
  function ByteReadChannel_1() {
  }
  function cancel_0(_this__u8e3s4) {
    _this__u8e3s4.c2a(IOException$IOException_init_$Create$('Channel was cancelled'));
  }
  function readBuffer(_this__u8e3s4, $completion) {
    return (new $readBufferCOROUTINE$(_this__u8e3s4, $completion)).c9();
  }
  function toByteArray(_this__u8e3s4, $completion) {
    return (new $toByteArrayCOROUTINE$(_this__u8e3s4, $completion)).c9();
  }
  function copyTo(_this__u8e3s4, channel, limit, $completion) {
    return (new $copyToCOROUTINE$(_this__u8e3s4, channel, limit, $completion)).c9();
  }
  function rethrowCloseCauseIfNeeded(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.h28();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function discard(_this__u8e3s4, max, $completion) {
    max = max === VOID ? 9223372036854775807n : max;
    return (new $discardCOROUTINE$(_this__u8e3s4, max, $completion)).c9();
  }
  function copyTo_0(_this__u8e3s4, channel, $completion) {
    return (new $copyToCOROUTINE$_0(_this__u8e3s4, channel, $completion)).c9();
  }
  function readAvailable(_this__u8e3s4, buffer, offset, length, $completion) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    return (new $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, $completion)).c9();
  }
  function skipIfFound(_this__u8e3s4, byteString, $completion) {
    return (new $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, $completion)).c9();
  }
  function readPacket(_this__u8e3s4, packet, $completion) {
    return (new $readPacketCOROUTINE$(_this__u8e3s4, packet, $completion)).c9();
  }
  function readUntil(_this__u8e3s4, matchString, writeChannel, limit, ignoreMissing, $completion) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    ignoreMissing = ignoreMissing === VOID ? false : ignoreMissing;
    return (new ByteChannelScanner(_this__u8e3s4, matchString, writeChannel, limit)).t2b(ignoreMissing, $completion);
  }
  function readLineStrictTo(_this__u8e3s4, out, limit, lineEnding, $completion) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    lineEnding = lineEnding === VOID ? LineEnding$Default$getInstance() : lineEnding;
    // Inline function 'kotlin.require' call
    if (!(limit >= 0n)) {
      var message = 'Limit (' + limit.toString() + ') should be non-negative';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    return internalReadLineTo(_this__u8e3s4, out, limit, lineEnding.equals(LineEnding$Lenient$getInstance()), true, $completion);
  }
  function get_availableForRead(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.t29().w1h().e1());
  }
  function peek(_this__u8e3s4, count, $completion) {
    return (new $peekCOROUTINE$(_this__u8e3s4, count, $completion)).c9();
  }
  function internalReadLineTo(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion) {
    return (new $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion)).c9();
  }
  function throwEndOfStreamException(consumed) {
    throw EOFException$EOFException_init_$Create$('Unexpected end of stream after reading ' + consumed.toString() + ' bytes');
  }
  function throwTooLongLineException(limit) {
    throw new TooLongLineException('Line exceeds limit of ' + limit.toString() + ' bytes');
  }
  function rethrowCloseCauseIfNeeded_0(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.h28();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count) {
    if (count > 0n) {
      if (outBuffer._v == null) {
        outBuffer._v = new Buffer();
      }
      outBuffer._v.k1j(readBuffer, count);
      consumed._v = add(consumed._v, count);
    }
  }
  function internalReadLineTo$appendOrBuffer(outBuffer, $out, readBuffer, consumed, count) {
    if (outBuffer._v == null) {
      if (count > 0n) {
        $out.b1(readString(readBuffer, count));
        consumed._v = add(consumed._v, count);
      }
    } else {
      internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count);
    }
  }
  function internalReadLineTo$scanForSoleCr(_this__u8e3s4, $lenientLineEnding, lfIndex, limitLeft) {
    if (!$lenientLineEnding)
      return -1n;
    var tmp;
    if (lfIndex === -1n) {
      // Inline function 'kotlin.Long.minus' call
      var this_0 = get_remaining(_this__u8e3s4);
      // Inline function 'kotlin.comparisons.minOf' call
      var b = subtract(this_0, fromInt(1));
      tmp = limitLeft <= b ? limitLeft : b;
    } else if (lfIndex === 0n) {
      tmp = 0n;
    } else {
      // Inline function 'kotlin.Long.minus' call
      tmp = subtract(lfIndex, fromInt(1));
    }
    var endIndex = tmp;
    return indexOf(_this__u8e3s4, 13, VOID, endIndex);
  }
  function internalReadLineTo$discardCrlfOrCr(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion) {
    return (new $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion)).c9();
  }
  function $readBufferCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h2c_1 = _this__u8e3s4;
  }
  protoOf($readBufferCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 5;
            this.i2c_1 = new Buffer();
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.h2c_1.w29()) {
              this.u8_1 = 4;
              continue $sm;
            }

            if (this.h2c_1.t29().x1h()) {
              this.u8_1 = 2;
              suspendResult = this.h2c_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 3;
              continue $sm;
            }

          case 2:
            this.u8_1 = 3;
            continue $sm;
          case 3:
            this.i2c_1.p1j(this.h2c_1.t29());
            this.u8_1 = 1;
            continue $sm;
          case 4:
            rethrowCloseCauseIfNeeded(this.h2c_1);
            return this.i2c_1;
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
  function $toByteArrayCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r2c_1 = _this__u8e3s4;
  }
  protoOf($toByteArrayCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 2;
            this.u8_1 = 1;
            suspendResult = readBuffer(this.r2c_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            return readBytes(ARGUMENT);
          case 2:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 2) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function $copyToCOROUTINE$(_this__u8e3s4, channel, limit, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a2d_1 = _this__u8e3s4;
    this.b2d_1 = channel;
    this.c2d_1 = limit;
  }
  protoOf($copyToCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 12;
            this.d2d_1 = this.c2d_1;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            this.v8_1 = 8;
            this.v8_1 = 7;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (!(!this.a2d_1.w29() && this.d2d_1 > 0n)) {
              this.u8_1 = 6;
              continue $sm;
            }

            if (this.a2d_1.t29().x1h()) {
              this.u8_1 = 3;
              suspendResult = this.a2d_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 4;
              continue $sm;
            }

          case 3:
            this.u8_1 = 4;
            continue $sm;
          case 4:
            var tmp0 = this.d2d_1;
            var b = get_remaining(this.a2d_1.t29());
            var count = tmp0 <= b ? tmp0 : b;
            this.a2d_1.t29().z1i(this.b2d_1.u29(), count);
            this.d2d_1 = subtract(this.d2d_1, count);
            this.u8_1 = 5;
            suspendResult = this.b2d_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.u8_1 = 2;
            continue $sm;
          case 6:
            this.v8_1 = 12;
            this.u8_1 = 10;
            continue $sm;
          case 7:
            this.v8_1 = 8;
            if (this.x8_1 instanceof Error) {
              var cause = this.x8_1;
              this.a2d_1.c2a(cause);
              close_0(this.b2d_1, cause);
              throw cause;
            } else {
              throw this.x8_1;
            }

          case 8:
            this.v8_1 = 12;
            this.e2d_1 = this.x8_1;
            this.u8_1 = 9;
            suspendResult = this.b2d_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            throw this.e2d_1;
          case 10:
            this.v8_1 = 12;
            this.u8_1 = 11;
            suspendResult = this.b2d_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            return subtract(this.c2d_1, this.d2d_1);
          case 12:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 12) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function $discardCOROUTINE$(_this__u8e3s4, max, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.n2d_1 = _this__u8e3s4;
    this.o2d_1 = max;
  }
  protoOf($discardCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 5;
            this.p2d_1 = this.o2d_1;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!(this.p2d_1 > 0n && !this.n2d_1.w29())) {
              this.u8_1 = 4;
              continue $sm;
            }

            if (get_availableForRead(this.n2d_1) === 0) {
              this.u8_1 = 2;
              suspendResult = this.n2d_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 3;
              continue $sm;
            }

          case 2:
            this.u8_1 = 3;
            continue $sm;
          case 3:
            var tmp0 = this.p2d_1;
            var b = get_remaining(this.n2d_1.t29());
            var count = tmp0 <= b ? tmp0 : b;
            discard_0(this.n2d_1.t29(), count);
            this.p2d_1 = subtract(this.p2d_1, count);
            this.u8_1 = 1;
            continue $sm;
          case 4:
            return subtract(this.o2d_1, this.p2d_1);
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
  function $copyToCOROUTINE$_0(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y2d_1 = _this__u8e3s4;
    this.z2d_1 = channel;
  }
  protoOf($copyToCOROUTINE$_0).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 11;
            this.a2e_1 = 0n;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            this.v8_1 = 7;
            this.v8_1 = 6;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (!!this.y2d_1.w29()) {
              this.u8_1 = 5;
              continue $sm;
            }

            this.a2e_1 = add(this.a2e_1, this.y2d_1.t29().a1j(this.z2d_1.u29()));
            this.u8_1 = 3;
            suspendResult = this.z2d_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.u8_1 = 4;
            suspendResult = this.y2d_1.a2a(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.u8_1 = 2;
            continue $sm;
          case 5:
            this.v8_1 = 11;
            this.u8_1 = 9;
            continue $sm;
          case 6:
            this.v8_1 = 7;
            if (this.x8_1 instanceof Error) {
              var cause = this.x8_1;
              this.y2d_1.c2a(cause);
              close_0(this.z2d_1, cause);
              throw cause;
            } else {
              throw this.x8_1;
            }

          case 7:
            this.v8_1 = 11;
            this.b2e_1 = this.x8_1;
            this.u8_1 = 8;
            suspendResult = this.z2d_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            throw this.b2e_1;
          case 9:
            this.v8_1 = 11;
            this.u8_1 = 10;
            suspendResult = this.z2d_1.r29(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            return this.a2e_1;
          case 11:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 11) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k2e_1 = _this__u8e3s4;
    this.l2e_1 = buffer;
    this.m2e_1 = offset;
    this.n2e_1 = length;
  }
  protoOf($readAvailableCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 3;
            if (this.k2e_1.w29())
              return -1;
            if (this.k2e_1.t29().x1h()) {
              this.u8_1 = 1;
              suspendResult = this.k2e_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 2;
              continue $sm;
            }

          case 1:
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (this.k2e_1.w29())
              return -1;
            return readAvailable_0(this.k2e_1.t29(), this.l2e_1, this.m2e_1, this.n2e_1);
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
  function $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w2e_1 = _this__u8e3s4;
    this.x2e_1 = byteString;
  }
  protoOf($skipIfFoundCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 4;
            this.u8_1 = 1;
            suspendResult = peek(this.w2e_1, this.x2e_1.e1(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            if (equals(ARGUMENT, this.x2e_1)) {
              this.u8_1 = 3;
              suspendResult = discard(this.w2e_1, fromInt(this.x2e_1.e1()), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
          case 3:
            return true;
          case 4:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 4) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function $readPacketCOROUTINE$(_this__u8e3s4, packet, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g2f_1 = _this__u8e3s4;
    this.h2f_1 = packet;
  }
  protoOf($readPacketCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 6;
            this.i2f_1 = new Buffer();
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!(this.i2f_1.e1() < fromInt(this.h2f_1))) {
              this.u8_1 = 5;
              continue $sm;
            }

            if (this.g2f_1.t29().x1h()) {
              this.u8_1 = 2;
              suspendResult = this.g2f_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 3;
              continue $sm;
            }

          case 2:
            this.u8_1 = 3;
            continue $sm;
          case 3:
            if (this.g2f_1.w29()) {
              this.u8_1 = 5;
              continue $sm;
            } else {
              this.u8_1 = 4;
              continue $sm;
            }

          case 4:
            if (get_remaining(this.g2f_1.t29()) > subtract(numberToLong(this.h2f_1), this.i2f_1.e1())) {
              this.g2f_1.t29().z1i(this.i2f_1, subtract(numberToLong(this.h2f_1), this.i2f_1.e1()));
            } else {
              this.g2f_1.t29().a1j(this.i2f_1);
            }

            this.u8_1 = 1;
            continue $sm;
          case 5:
            if (this.i2f_1.e1() < fromInt(this.h2f_1)) {
              throw EOFException$EOFException_init_$Create$('Not enough data available, required ' + this.h2f_1 + ' bytes but only ' + this.i2f_1.e1().toString() + ' available');
            }

            return this.i2f_1;
          case 6:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 6) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function $peekCOROUTINE$(_this__u8e3s4, count, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r2f_1 = _this__u8e3s4;
    this.s2f_1 = count;
  }
  protoOf($peekCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 3;
            if (this.r2f_1.w29())
              return null;
            this.u8_1 = 1;
            suspendResult = this.r2f_1.z29(this.s2f_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (!suspendResult) {
              return null;
            } else {
              this.u8_1 = 2;
              continue $sm;
            }

          case 2:
            return readByteString(this.r2f_1.t29().b1j(), this.s2f_1);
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
  function $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b2g_1 = _this__u8e3s4;
    this.c2g_1 = out;
    this.d2g_1 = limit;
    this.e2g_1 = lenientLineEnding;
    this.f2g_1 = throwOnIncompleteLine;
  }
  protoOf($internalReadLineToCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 27;
            this.j2g_1 = this.b2g_1.t29();
            if (this.j2g_1.x1h()) {
              this.u8_1 = 1;
              suspendResult = this.b2g_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 2;
              continue $sm;
            }

          case 1:
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (this.b2g_1.w29())
              return -1n;
            this.i2g_1 = {_v: 0n};
            this.g2g_1 = {_v: null};
            this.u8_1 = 3;
            continue $sm;
          case 3:
            this.u8_1 = 4;
            continue $sm;
          case 4:
            this.v8_1 = 24;
            this.u8_1 = 5;
            continue $sm;
          case 5:
            if (!(this.i2g_1._v < this.d2g_1 && !this.b2g_1.w29())) {
              this.u8_1 = 15;
              continue $sm;
            }

            this.m2g_1 = subtract(this.d2g_1, this.i2g_1._v);
            this.n2g_1 = indexOf(this.j2g_1, 10, VOID, this.m2g_1);
            var crIndex = internalReadLineTo$scanForSoleCr(this.j2g_1, this.e2g_1, this.n2g_1, this.m2g_1);
            if (crIndex >= 0n) {
              internalReadLineTo$appendOrBuffer(this.g2g_1, this.c2g_1, this.j2g_1, this.i2g_1, crIndex);
              discard_0(this.j2g_1, 1n);
              this.h2g_1 = this.i2g_1._v;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              this.u8_1 = 6;
              continue $sm;
            }

          case 6:
            if (this.n2g_1 === 0n) {
              discard_0(this.j2g_1, 1n);
              this.h2g_1 = this.i2g_1._v;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              this.u8_1 = 7;
              continue $sm;
            }

          case 7:
            if (this.n2g_1 > 0n) {
              var tmp_0;
              var tmp_1 = this.j2g_1.w1h();
              var this_0 = this.n2g_1;
              if (tmp_1.s1i(subtract(this_0, fromInt(1))) === 13) {
                tmp_0 = 1n;
              } else {
                tmp_0 = 0n;
              }
              var isCrlf = tmp_0;
              internalReadLineTo$appendOrBuffer(this.g2g_1, this.c2g_1, this.j2g_1, this.i2g_1, subtract(this.n2g_1, isCrlf));
              discard_0(this.j2g_1, add(numberToLong(1), isCrlf));
              this.h2g_1 = this.i2g_1._v;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              this.u8_1 = 8;
              continue $sm;
            }

          case 8:
            var tmp0 = this.m2g_1;
            var b = get_remaining(this.j2g_1);
            var count = tmp0 <= b ? tmp0 : b;
            if (this.j2g_1.w1h().s1i(subtract(count, fromInt(1))) === 13) {
              internalReadLineTo$appendOrBuffer(this.g2g_1, this.c2g_1, this.j2g_1, this.i2g_1, subtract(count, fromInt(1)));
              this.u8_1 = 9;
              suspendResult = internalReadLineTo$discardCrlfOrCr(this.j2g_1, this.b2g_1, this.e2g_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.g2g_1, this.j2g_1, this.i2g_1, count);
              this.u8_1 = 11;
              continue $sm;
            }

          case 9:
            if (suspendResult) {
              this.h2g_1 = this.i2g_1._v;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.g2g_1, this.j2g_1, this.i2g_1, 1n);
              this.u8_1 = 10;
              continue $sm;
            }

          case 10:
            this.u8_1 = 11;
            continue $sm;
          case 11:
            if (this.i2g_1._v < this.d2g_1 && get_remaining(this.j2g_1) === 0n) {
              this.u8_1 = 12;
              suspendResult = this.b2g_1.a2a(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.l2g_1 = false;
              this.u8_1 = 13;
              continue $sm;
            }

          case 12:
            this.l2g_1 = !suspendResult;
            this.u8_1 = 13;
            continue $sm;
          case 13:
            if (this.l2g_1) {
              this.u8_1 = 15;
              continue $sm;
            } else {
              this.u8_1 = 14;
              continue $sm;
            }

          case 14:
            this.u8_1 = 5;
            continue $sm;
          case 15:
            if (this.i2g_1._v === 0n && this.b2g_1.w29()) {
              this.h2g_1 = -1n;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              this.u8_1 = 16;
              continue $sm;
            }

          case 16:
            if (!(this.i2g_1._v <= this.d2g_1)) {
              var message = 'Consumed bytes exceed the limit: ' + this.i2g_1._v.toString() + ' > ' + this.d2g_1.toString() + ". It's an implementation bug, please report it.";
              throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
            }

            if (this.i2g_1._v === this.d2g_1) {
              if (this.d2g_1 === 9223372036854775807n)
                throw new TooLongLineException('Max line length exceeded');
              if (get_remaining(this.j2g_1) === 0n) {
                this.u8_1 = 18;
                suspendResult = this.b2g_1.a2a(VOID, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.k2g_1 = false;
                this.u8_1 = 19;
                continue $sm;
              }
            } else {
              this.u8_1 = 17;
              continue $sm;
            }

          case 17:
            if (this.f2g_1) {
              throwEndOfStreamException(this.i2g_1._v);
            }

            this.h2g_1 = this.i2g_1._v;
            this.v8_1 = 27;
            this.u8_1 = 25;
            continue $sm;
          case 18:
            this.k2g_1 = !suspendResult;
            this.u8_1 = 19;
            continue $sm;
          case 19:
            if (this.k2g_1) {
              throwEndOfStreamException(this.i2g_1._v);
            } else {
              this.u8_1 = 20;
              continue $sm;
            }

            break;
          case 20:
            var tmp0_subject = this.j2g_1.w1h().s1i(0n);
            if (tmp0_subject === 10) {
              discard_0(this.j2g_1, 1n);
              this.h2g_1 = this.i2g_1._v;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              if (tmp0_subject === 13) {
                this.u8_1 = 21;
                suspendResult = internalReadLineTo$discardCrlfOrCr(this.j2g_1, this.b2g_1, this.e2g_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.u8_1 = 23;
                continue $sm;
              }
            }

          case 21:
            if (suspendResult) {
              this.h2g_1 = this.i2g_1._v;
              this.v8_1 = 27;
              this.u8_1 = 25;
              continue $sm;
            } else {
              this.u8_1 = 22;
              continue $sm;
            }

          case 22:
            this.u8_1 = 23;
            continue $sm;
          case 23:
            throwTooLongLineException(this.d2g_1);
            break;
          case 24:
            this.v8_1 = 27;
            var t = this.x8_1;
            if (!(this.g2g_1._v == null)) {
              this.c2g_1.b1(readString_0(this.g2g_1._v));
            }

            throw t;
          case 25:
            var tmp_2 = this.h2g_1;
            this.v8_1 = 27;
            if (!(this.g2g_1._v == null)) {
              this.c2g_1.b1(readString_0(this.g2g_1._v));
            }

            return tmp_2;
          case 26:
            this.v8_1 = 27;
            if (!(this.g2g_1._v == null)) {
              this.c2g_1.b1(readString_0(this.g2g_1._v));
            }

            return Unit$instance;
          case 27:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 27) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  function $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w2g_1 = _this__u8e3s4;
    this.x2g_1 = $this_internalReadLineTo;
    this.y2g_1 = $lenientLineEnding;
  }
  protoOf($internalReadLineTo$discardCrlfOrCrCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 5;
            if (get_remaining(this.w2g_1) >= 2n) {
              this.a2h_1 = true;
              this.u8_1 = 2;
              continue $sm;
            } else {
              this.u8_1 = 1;
              suspendResult = this.x2g_1.z29(2, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.a2h_1 = suspendResult;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (this.a2h_1) {
              this.z2g_1 = this.w2g_1.w1h().s1i(1n) === 10;
              this.u8_1 = 3;
              continue $sm;
            } else {
              this.z2g_1 = false;
              this.u8_1 = 3;
              continue $sm;
            }

          case 3:
            if (this.z2g_1) {
              discard_0(this.w2g_1, 2n);
              return true;
            } else {
              this.u8_1 = 4;
              continue $sm;
            }

          case 4:
            if (this.y2g_1) {
              discard_0(this.w2g_1, 1n);
              return true;
            }

            return false;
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
  function ByteWriteChannel() {
  }
  function flushIfNeeded(_this__u8e3s4, $completion) {
    return (new $flushIfNeededCOROUTINE$(_this__u8e3s4, $completion)).c9();
  }
  function $flushIfNeededCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j2h_1 = _this__u8e3s4;
  }
  protoOf($flushIfNeededCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 3;
            rethrowCloseCauseIfNeeded_0(this.j2h_1);
            if (this.j2h_1.s29() || get_size(this.j2h_1.u29()) >= 1048576) {
              this.u8_1 = 1;
              suspendResult = this.j2h_1.r29(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.u8_1 = 2;
              continue $sm;
            }

          case 1:
            this.u8_1 = 2;
            continue $sm;
          case 2:
            return Unit$instance;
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
  function ByteWriteChannel$flushAndClose$ref(p0) {
    var i = new ByteWriteChannel$flushAndClose$ref_0(p0);
    return constructCallableReference(function ($completion) {
      return i.o2h($completion);
    }, 0, 1, 17, 'flushAndClose', [p0]);
  }
  function get_NO_CALLBACK() {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return NO_CALLBACK;
  }
  var NO_CALLBACK;
  function WriterJob(channel, job) {
    this.u2b_1 = channel;
    this.v2b_1 = job;
  }
  protoOf(WriterJob).g1r = function () {
    return this.v2b_1;
  };
  function writer(_this__u8e3s4, coroutineContext, channel, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    // Inline function 'kotlin.apply' call
    var this_0 = launch(_this__u8e3s4, coroutineContext, VOID, writer$slambda_0(block, channel, null));
    this_0.k1m(writer$lambda(channel));
    var job = this_0;
    return new WriterJob(channel, job);
  }
  function WriterScope(channel, coroutineContext) {
    this.p2h_1 = channel;
    this.q2h_1 = coroutineContext;
  }
  protoOf(WriterScope).i1l = function () {
    return this.q2h_1;
  };
  function invokeOnCompletion(_this__u8e3s4, block) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return _this__u8e3s4.g1r().k1m(block);
  }
  function writeFully(_this__u8e3s4, value, startIndex, endIndex, $completion) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? value.length : endIndex;
    _this__u8e3s4.u29().g1j(value, startIndex, endIndex);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function close_0(_this__u8e3s4, cause) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    if (cause == null) {
      fireAndForget(ByteWriteChannel$flushAndClose$ref(_this__u8e3s4));
    } else {
      _this__u8e3s4.c2a(cause);
    }
  }
  function writePacket(_this__u8e3s4, source, $completion) {
    return (new $writePacketCOROUTINE$(_this__u8e3s4, source, $completion)).c9();
  }
  function writer_0(_this__u8e3s4, coroutineContext, autoFlush, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
    autoFlush = autoFlush === VOID ? false : autoFlush;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return writer(_this__u8e3s4, coroutineContext, new ByteChannel(autoFlush), block);
  }
  function fireAndForget(_this__u8e3s4) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    startCoroutineCancellable(_this__u8e3s4, get_NO_CALLBACK());
  }
  function writeByte(_this__u8e3s4, value, $completion) {
    _this__u8e3s4.u29().q1j(value);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function NO_CALLBACK$1() {
    this.b2i_1 = EmptyCoroutineContext$instance;
  }
  protoOf(NO_CALLBACK$1).a9 = function () {
    return this.b2i_1;
  };
  protoOf(NO_CALLBACK$1).b9 = function (result) {
    return Unit$instance;
  };
  protoOf(NO_CALLBACK$1).f9 = function (result) {
    return this.b9(result);
  };
  function writer$slambda($block, $channel, resultContinuation) {
    this.k2i_1 = $block;
    this.l2i_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(writer$slambda).t2i = function ($this$launch, $completion) {
    return this.u2i($this$launch, $completion).c9();
  };
  protoOf(writer$slambda).p9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2i(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(writer$slambda).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 14;
            this.p2i_1 = Job(get_job(this.m2i_1.i1l()));
            this.u8_1 = 1;
            continue $sm;
          case 1:
            this.v8_1 = 4;
            this.v8_1 = 3;
            this.u8_1 = 2;
            suspendResult = this.k2i_1(new WriterScope(this.l2i_1, this.m2i_1.i1l().xh(this.p2i_1)), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.p2i_1.b1s();
            if (get_job(this.m2i_1.i1l()).e1m()) {
              this.l2i_1.c2a(get_job(this.m2i_1.i1l()).h1m());
            }

            this.v8_1 = 14;
            this.u8_1 = 9;
            continue $sm;
          case 3:
            this.v8_1 = 4;
            if (this.x8_1 instanceof Error) {
              var cause = this.x8_1;
              cancel(this.p2i_1, 'Exception thrown while writing to channel', cause);
              this.l2i_1.c2a(cause);
              this.v8_1 = 14;
              this.u8_1 = 9;
              continue $sm;
            } else {
              throw this.x8_1;
            }

          case 4:
            this.v8_1 = 14;
            this.q2i_1 = this.x8_1;
            this.u8_1 = 5;
            suspendResult = this.p2i_1.o1m(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.m2i_1;
            this.v8_1 = 7;
            this.s2i_1 = Result$Companion$instance;
            this.u8_1 = 6;
            suspendResult = this.l2i_1.b2a(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            this.s2i_1;
            this.r2i_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.v8_1 = 14;
            this.u8_1 = 8;
            continue $sm;
          case 7:
            this.v8_1 = 14;
            if (this.x8_1 instanceof Error) {
              var e = this.x8_1;
              this.r2i_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.u8_1 = 8;
              continue $sm;
            } else {
              throw this.x8_1;
            }

          case 8:
            this.v8_1 = 14;
            throw this.q2i_1;
          case 9:
            this.v8_1 = 14;
            this.u8_1 = 10;
            suspendResult = this.p2i_1.o1m(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.m2i_1;
            this.v8_1 = 12;
            this.o2i_1 = Result$Companion$instance;
            this.u8_1 = 11;
            suspendResult = this.l2i_1.b2a(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            this.o2i_1;
            this.n2i_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.v8_1 = 14;
            this.u8_1 = 13;
            continue $sm;
          case 12:
            this.v8_1 = 14;
            if (this.x8_1 instanceof Error) {
              var e_0 = this.x8_1;
              this.n2i_1 = Result$__init__impl__6qmjmw(createFailure(e_0));
              this.u8_1 = 13;
              continue $sm;
            } else {
              throw this.x8_1;
            }

          case 13:
            this.v8_1 = 14;
            return Unit$instance;
          case 14:
            throw this.x8_1;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.v8_1 === 14) {
          throw e_1;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(writer$slambda).u2i = function ($this$launch, completion) {
    var i = new writer$slambda(this.k2i_1, this.l2i_1, completion);
    i.m2i_1 = $this$launch;
    return i;
  };
  function writer$slambda_0($block, $channel, resultContinuation) {
    var i = new writer$slambda($block, $channel, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2i($this$launch, $completion);
    }, 1);
  }
  function writer$lambda($channel) {
    return function (it) {
      if (!(it == null) && !$channel.v29()) {
        $channel.c2a(it);
      }
      return Unit$instance;
    };
  }
  function ByteWriteChannel$flushAndClose$ref_0(p0) {
    KFunctionImpl.call(this, 1, 1, 17);
    this.n2h_1 = p0;
  }
  protoOf(ByteWriteChannel$flushAndClose$ref_0).o2h = function ($completion) {
    return this.n2h_1.b2a($completion);
  };
  protoOf(ByteWriteChannel$flushAndClose$ref_0).o9 = function ($completion) {
    return this.o2h($completion);
  };
  function $writePacketCOROUTINE$(_this__u8e3s4, source, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z2h_1 = _this__u8e3s4;
    this.a2i_1 = source;
  }
  protoOf($writePacketCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 4;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.a2i_1.x1h()) {
              this.u8_1 = 3;
              continue $sm;
            }

            this.z2h_1.u29().k1j(this.a2i_1, get_remaining(this.a2i_1));
            this.u8_1 = 2;
            suspendResult = flushIfNeeded(this.z2h_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u8_1 = 1;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.x8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v8_1 === 4) {
          throw e;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e;
        }
      }
     while (true);
  };
  var properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
  function _init_properties_ByteWriteChannelOperations_kt__i7slrs() {
    var state = properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 0;
    try {
      NO_CALLBACK = new NO_CALLBACK$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_CLOSED() {
    _init_properties_CloseToken_kt__9ucr41();
    return CLOSED;
  }
  var CLOSED;
  var CloseToken$Companion$instance;
  function CloseToken$Companion() {
  }
  function CloseToken$access$_get_origin__2c8fum($this) {
    return $this.x29_1;
  }
  function CloseToken(origin) {
    this.x29_1 = origin;
  }
  protoOf(CloseToken).y29 = function () {
    return !(this.x29_1 == null);
  };
  var properties_initialized_CloseToken_kt_lgg8zn;
  function _init_properties_CloseToken_kt__9ucr41() {
    var state = properties_initialized_CloseToken_kt_lgg8zn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CloseToken_kt_lgg8zn = 0;
    try {
      CLOSED = new CloseToken(null);
    } catch ($p) {
      var reason = $p;
      properties_initialized_CloseToken_kt_lgg8zn = 2;
      staticInitializationFailure(reason);
    }
  }
  function CountedByteReadChannel$transferFromDelegate($this) {
    CountedByteReadChannel$updateConsumed($this);
    var appended = $this.w2i_1.p1j($this.v2i_1.t29());
    $this.x2i_1 = add($this.x2i_1, appended);
  }
  function CountedByteReadChannel$updateConsumed($this) {
    $this.y2i_1 = add($this.y2i_1, subtract($this.x2i_1, $this.w2i_1.e1()));
    $this.x2i_1 = $this.w2i_1.e1();
  }
  function CountedByteReadChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h2j_1 = _this__u8e3s4;
    this.i2j_1 = min;
  }
  protoOf(CountedByteReadChannel$$awaitContentCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 3;
            if (this.h2j_1.t29().e1() >= fromInt(this.i2j_1)) {
              return true;
            }

            this.u8_1 = 1;
            suspendResult = this.h2j_1.v2i_1.z29(this.i2j_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (suspendResult) {
              CountedByteReadChannel$transferFromDelegate(this.h2j_1);
              return true;
            } else {
              this.u8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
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
  function CountedByteReadChannel(delegate) {
    this.v2i_1 = delegate;
    this.w2i_1 = new Buffer();
    this.x2i_1 = 0n;
    this.y2i_1 = 0n;
  }
  protoOf(CountedByteReadChannel).j2j = function () {
    CountedByteReadChannel$updateConsumed(this);
    return this.y2i_1;
  };
  protoOf(CountedByteReadChannel).h28 = function () {
    return this.v2i_1.h28();
  };
  protoOf(CountedByteReadChannel).w29 = function () {
    return this.w2i_1.x1h() && this.v2i_1.w29();
  };
  protoOf(CountedByteReadChannel).t29 = function () {
    CountedByteReadChannel$transferFromDelegate(this);
    return this.w2i_1;
  };
  protoOf(CountedByteReadChannel).z29 = function (min, $completion) {
    return (new CountedByteReadChannel$$awaitContentCOROUTINE$(this, min, $completion)).c9();
  };
  protoOf(CountedByteReadChannel).c2a = function (cause) {
    this.v2i_1.c2a(cause);
    this.w2i_1.k4();
  };
  function counted(_this__u8e3s4) {
    return new CountedByteReadChannel(_this__u8e3s4);
  }
  function readText(_this__u8e3s4) {
    return readString_1(_this__u8e3s4);
  }
  function ClosedByteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$(cause == null ? null : cause.message, cause, this);
    captureStack(this, ClosedByteChannelException);
  }
  function ClosedReadChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedReadChannelException);
  }
  function ClosedWriteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedWriteChannelException);
  }
  var LineEnding$static_init_state;
  function LineEnding$static_init() {
    var state = LineEnding$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEnding);
    }
    LineEnding$static_init_state = 0;
    try {
      LineEnding$Default$instance = new LineEnding('Default', 0);
      LineEnding$Lenient$instance = new LineEnding('Lenient', 1);
    } catch ($p) {
      var reason = $p;
      LineEnding$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LineEnding$Default$instance;
  var LineEnding$Lenient$instance;
  function LineEnding$Default$getInstance() {
    LineEnding$static_init();
    return LineEnding$Default$instance;
  }
  function LineEnding$Lenient$getInstance() {
    LineEnding$static_init();
    return LineEnding$Lenient$instance;
  }
  function LineEnding(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var LineEndingMode$Companion$instance;
  function LineEndingMode$Companion$getInstance() {
    LineEndingMode$static_init();
    return LineEndingMode$Companion$instance;
  }
  var LineEndingMode$static_init_state;
  function LineEndingMode$static_init() {
    var state = LineEndingMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEndingMode);
    }
    LineEndingMode$static_init_state = 0;
    try {
      if (LineEndingMode$Companion$instance == null)
        new LineEndingMode$Companion();
    } catch ($p) {
      var reason = $p;
      LineEndingMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LineEndingMode$__init__impl__4ydwzr(mode) {
    LineEndingMode$static_init();
    return mode;
  }
  function LineEndingMode$_get_mode__axca1a($this) {
    return $this;
  }
  function LineEndingMode$contains_impl_krem48($this, other) {
    return (LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other)) === LineEndingMode$_get_mode__axca1a($this);
  }
  function LineEndingMode$plus_impl_99mmfn($this, other) {
    return LineEndingMode$__init__impl__4ydwzr(LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other));
  }
  function LineEndingMode$toString_impl_rsn63p($this) {
    var tmp;
    if ($this === LineEndingMode$Companion$getInstance().k2j_1) {
      tmp = 'CR';
    } else if ($this === LineEndingMode$Companion$getInstance().l2j_1) {
      tmp = 'LF';
    } else if ($this === LineEndingMode$Companion$getInstance().m2j_1) {
      tmp = 'CRLF';
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = LineEndingMode$Companion$getInstance().o2j_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var it = element.p2j_1;
        if (LineEndingMode$contains_impl_krem48($this, it)) {
          destination.c1(element);
        }
      }
      tmp = toString_1(destination);
    }
    return tmp;
  }
  function LineEndingMode$Companion() {
    LineEndingMode$Companion$instance = this;
    this.k2j_1 = LineEndingMode$__init__impl__4ydwzr(1);
    this.l2j_1 = LineEndingMode$__init__impl__4ydwzr(2);
    this.m2j_1 = LineEndingMode$__init__impl__4ydwzr(4);
    this.n2j_1 = LineEndingMode$__init__impl__4ydwzr(7);
    this.o2j_1 = listOf([new LineEndingMode(this.k2j_1), new LineEndingMode(this.l2j_1), new LineEndingMode(this.m2j_1)]);
  }
  function LineEndingMode$hashCode_impl_lhaz2k($this) {
    return $this;
  }
  function LineEndingMode$equals_impl_h6m2s8($this, other) {
    if (!(other instanceof LineEndingMode))
      return false;
    if (!($this === other.p2j_1))
      return false;
    return true;
  }
  function LineEndingMode(mode) {
    LineEndingMode$Companion$getInstance();
    this.p2j_1 = mode;
  }
  protoOf(LineEndingMode).toString = function () {
    return LineEndingMode$toString_impl_rsn63p(this.p2j_1);
  };
  protoOf(LineEndingMode).hashCode = function () {
    return LineEndingMode$hashCode_impl_lhaz2k(this.p2j_1);
  };
  protoOf(LineEndingMode).equals = function (other) {
    return LineEndingMode$equals_impl_h6m2s8(this.p2j_1, other);
  };
  function SourceByteReadChannel(source) {
    this.q2j_1 = source;
    this.r2j_1 = null;
  }
  protoOf(SourceByteReadChannel).h28 = function () {
    var tmp0_safe_receiver = this.r2j_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).k1s();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(SourceByteReadChannel).w29 = function () {
    return this.q2j_1.x1h();
  };
  protoOf(SourceByteReadChannel).t29 = function () {
    var tmp0_safe_receiver = this.h28();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.q2j_1.w1h();
  };
  protoOf(SourceByteReadChannel).z29 = function (min, $completion) {
    var tmp0_safe_receiver = this.h28();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.q2j_1.z1h(fromInt(min));
  };
  protoOf(SourceByteReadChannel).c2a = function (cause) {
    if (!(this.r2j_1 == null))
      return Unit$instance;
    this.q2j_1.k4();
    var tmp1_elvis_lhs = cause == null ? null : cause.message;
    this.r2j_1 = new CloseToken(IOException$IOException_init_$Create$_0(tmp1_elvis_lhs == null ? 'Channel was cancelled' : tmp1_elvis_lhs, cause));
  };
  function decode(_this__u8e3s4, input, max) {
    max = max === VOID ? 2147483647 : max;
    var tmp0 = fromInt(max);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = input.w1h().e1();
    var tmp$ret$0 = tmp0 <= b ? tmp0 : b;
    // Inline function 'kotlin.text.buildString' call
    var capacity = convertToInt(tmp$ret$0);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    decode_0(_this__u8e3s4, input, this_0, max);
    return this_0.toString();
  }
  function encode(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    encodeToImpl(_this__u8e3s4, builder, input, fromIndex, toIndex);
    return builder;
  }
  function TooLongLineException(message) {
    MalformedInputException.call(this, message);
    captureStack(this, TooLongLineException);
  }
  function encodeToImpl(_this__u8e3s4, destination, input, fromIndex, toIndex) {
    var start = fromIndex;
    if (start >= toIndex)
      return Unit$instance;
    $l$loop: while (true) {
      var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, destination);
      // Inline function 'kotlin.check' call
      if (!(rc >= 0)) {
        throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
      }
      start = start + rc | 0;
      if (start >= toIndex)
        break $l$loop;
    }
  }
  function canRead(_this__u8e3s4) {
    return !_this__u8e3s4.x1h();
  }
  function readBytes(_this__u8e3s4, count) {
    count = count === VOID ? convertToInt(_this__u8e3s4.e1()) : count;
    return readByteArray(_this__u8e3s4, count);
  }
  function BytePacketBuilder() {
    return new Buffer();
  }
  function writeFully_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    _this__u8e3s4.g1j(buffer, offset, offset + length | 0);
  }
  function build(_this__u8e3s4) {
    return _this__u8e3s4.w1h();
  }
  function get_size(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.w1h().e1());
  }
  var ByteReadPacketEmpty;
  function ByteReadPacket(array, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? array.length : length;
    _init_properties_ByteReadPacket_kt__28475y();
    // Inline function 'kotlin.apply' call
    var this_0 = new Buffer();
    this_0.g1j(array, offset, offset + length | 0);
    return this_0;
  }
  function get_remaining(_this__u8e3s4) {
    _init_properties_ByteReadPacket_kt__28475y();
    return _this__u8e3s4.w1h().e1();
  }
  function takeWhile(_this__u8e3s4, block) {
    _init_properties_ByteReadPacket_kt__28475y();
    while (!_this__u8e3s4.x1h() && block(_this__u8e3s4.w1h())) {
    }
  }
  function discard_0(_this__u8e3s4, count) {
    count = count === VOID ? 9223372036854775807n : count;
    _init_properties_ByteReadPacket_kt__28475y();
    _this__u8e3s4.z1h(count);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = get_remaining(_this__u8e3s4);
    var countToDiscard = count <= b ? count : b;
    _this__u8e3s4.w1h().u1i(countToDiscard);
    return countToDiscard;
  }
  var properties_initialized_ByteReadPacket_kt_hw4st4;
  function _init_properties_ByteReadPacket_kt__28475y() {
    var state = properties_initialized_ByteReadPacket_kt_hw4st4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteReadPacket_kt_hw4st4 = 0;
    try {
      ByteReadPacketEmpty = new Buffer();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteReadPacket_kt_hw4st4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readAvailable_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    var result = _this__u8e3s4.v1i(buffer, offset, offset + length | 0);
    return result === -1 ? 0 : result;
  }
  function toByteArray_0(_this__u8e3s4, charset) {
    charset = charset === VOID ? Charsets$getInstance().s2j_1 : charset;
    if (charset.equals(Charsets$getInstance().s2j_1))
      return encodeToByteArray(_this__u8e3s4);
    return encodeToByteArray_0(charset.v2j(), _this__u8e3s4, 0, _this__u8e3s4.length);
  }
  function writeText(_this__u8e3s4, text, fromIndex, toIndex, charset) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(text) : toIndex;
    charset = charset === VOID ? Charsets$getInstance().s2j_1 : charset;
    if (charset === Charsets$getInstance().s2j_1) {
      return writeString(_this__u8e3s4, toString_1(text), fromIndex, toIndex);
    }
    encodeToImpl(charset.v2j(), _this__u8e3s4, text, fromIndex, toIndex);
  }
  function get_ByteArrayPool() {
    _init_properties_ByteArrayPool_kt__kfi3uj();
    return ByteArrayPool;
  }
  var ByteArrayPool;
  function ByteArrayPool$1() {
    DefaultPool.call(this, 128);
  }
  protoOf(ByteArrayPool$1).z2j = function () {
    return new Int8Array(4096);
  };
  var properties_initialized_ByteArrayPool_kt_td6pfh;
  function _init_properties_ByteArrayPool_kt__kfi3uj() {
    var state = properties_initialized_ByteArrayPool_kt_td6pfh;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteArrayPool_kt_td6pfh = 0;
    try {
      ByteArrayPool = new ByteArrayPool$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteArrayPool_kt_td6pfh = 2;
      staticInitializationFailure(reason);
    }
  }
  function ObjectPool() {
  }
  function NoPoolImpl() {
  }
  protoOf(NoPoolImpl).h2k = function (instance) {
    return Unit$instance;
  };
  protoOf(NoPoolImpl).u1o = function () {
    return Unit$instance;
  };
  function MalformedInputException(message) {
    IOException$IOException_init_$Init$_0(message, this);
    captureStack(this, MalformedInputException);
  }
  var Charset$Companion$instance;
  function Charset$Companion() {
  }
  protoOf(Charset$Companion).i2k = function (name) {
    switch (name) {
      case 'UTF-8':
      case 'utf-8':
      case 'UTF8':
      case 'utf8':
        return Charsets$getInstance().s2j_1;
    }
    var tmp;
    switch (name) {
      case 'ISO-8859-1':
      case 'iso-8859-1':
        var tmp_0 = true;
        break;
      default:
        // Inline function 'kotlin.let' call

        var it = replace_0(name, Char$__init__impl__fq95zl(95), Char$__init__impl__fq95zl(45));
        var tmp_1;
        if (it === 'iso-8859-1') {
          tmp_1 = true;
        } else {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_1 = it.toLowerCase() === 'iso-8859-1';
        }

        tmp_0 = tmp_1;
        break;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = name === 'latin1' || name === 'Latin1';
    }
    if (tmp) {
      return Charsets$getInstance().t2j_1;
    }
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Charset ' + name + ' is not supported');
  };
  function Charset(_name) {
    this.u2j_1 = _name;
  }
  protoOf(Charset).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !(this.constructor == other.constructor))
      return false;
    if (!(other instanceof Charset))
      THROW_CCE();
    return this.u2j_1 === other.u2j_1;
  };
  protoOf(Charset).hashCode = function () {
    return getStringHashCode(this.u2j_1);
  };
  protoOf(Charset).toString = function () {
    return this.u2j_1;
  };
  function get_name(_this__u8e3s4) {
    return _this__u8e3s4.u2j_1;
  }
  var Charsets$instance;
  function Charsets$getInstance() {
    if (Charsets$instance == null)
      new Charsets();
    return Charsets$instance;
  }
  function Charsets() {
    Charsets$instance = this;
    this.s2j_1 = new CharsetImpl('UTF-8');
    this.t2j_1 = new CharsetImpl('ISO-8859-1');
  }
  function CharsetDecoder(_charset) {
    this.k2k_1 = _charset;
  }
  function forName(_this__u8e3s4, name) {
    return Charset$Companion$instance.i2k(name);
  }
  function CharsetEncoder(_charset) {
    this.l2k_1 = _charset;
  }
  function decode_0(_this__u8e3s4, input, dst, max) {
    var decoder = Decoder(get_name(get_charset(_this__u8e3s4)), true);
    input.z1h(fromInt(max));
    var tmp0 = input.w1h().e1();
    // Inline function 'kotlin.comparisons.minOf' call
    var b = fromInt(max);
    var count = tmp0 <= b ? tmp0 : b;
    var array = readByteArray(input, convertToInt(count));
    var tmp;
    try {
      // Inline function 'org.khronos.webgl.toInt8Array' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = decoder.m2k(array);
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        var tmp0_elvis_lhs = cause.message;
        throw new MalformedInputException('Failed to decode bytes: ' + (tmp0_elvis_lhs == null ? 'no cause provided' : tmp0_elvis_lhs));
      } else {
        throw $p;
      }
    }
    var result = tmp;
    dst.b1(result);
    return result.length;
  }
  function encodeImpl(_this__u8e3s4, input, fromIndex, toIndex, dst) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(fromIndex <= toIndex)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    if (get_charset_0(_this__u8e3s4).equals(Charsets$getInstance().t2j_1)) {
      return encodeISO88591(input, fromIndex, toIndex, dst);
    }
    // Inline function 'kotlin.require' call
    if (!(get_charset_0(_this__u8e3s4) === Charsets$getInstance().s2j_1)) {
      var message_0 = 'Only UTF-8 encoding is supported in JS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message_0));
    }
    var encoder = new TextEncoder();
    // Inline function 'kotlin.text.substring' call
    var tmp$ret$5 = toString_1(charSequenceSubSequence(input, fromIndex, toIndex));
    var result = encoder.encode(tmp$ret$5);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    dst.j1j(result);
    return result.length;
  }
  function encodeToByteArray_0(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    return encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex);
  }
  function CharsetImpl(name) {
    Charset.call(this, name);
  }
  protoOf(CharsetImpl).v2j = function () {
    return new CharsetEncoderImpl(this);
  };
  protoOf(CharsetImpl).j2k = function () {
    return new CharsetDecoderImpl(this);
  };
  function get_charset(_this__u8e3s4) {
    return _this__u8e3s4.k2k_1;
  }
  function get_charset_0(_this__u8e3s4) {
    return _this__u8e3s4.l2k_1;
  }
  function encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    var start = fromIndex;
    if (start >= toIndex)
      return new Int8Array(0);
    var dst = new Buffer();
    var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, dst);
    start = start + rc | 0;
    if (start === toIndex) {
      return readByteArray_0(dst);
    }
    encodeToImpl(_this__u8e3s4, dst, input, start, toIndex);
    return readByteArray_0(dst);
  }
  function CharsetEncoderImpl(charset) {
    CharsetEncoder.call(this, charset);
    this.p2k_1 = charset;
  }
  protoOf(CharsetEncoderImpl).toString = function () {
    return 'CharsetEncoderImpl(' + 'charset=' + this.p2k_1.toString() + ')';
  };
  protoOf(CharsetEncoderImpl).hashCode = function () {
    return this.p2k_1.hashCode();
  };
  protoOf(CharsetEncoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetEncoderImpl))
      return false;
    if (!this.p2k_1.equals(other.p2k_1))
      return false;
    return true;
  };
  function CharsetDecoderImpl(charset) {
    CharsetDecoder.call(this, charset);
    this.r2k_1 = charset;
  }
  protoOf(CharsetDecoderImpl).toString = function () {
    return 'CharsetDecoderImpl(' + 'charset=' + this.r2k_1.toString() + ')';
  };
  protoOf(CharsetDecoderImpl).hashCode = function () {
    return this.r2k_1.hashCode();
  };
  protoOf(CharsetDecoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetDecoderImpl))
      return false;
    if (!this.r2k_1.equals(other.r2k_1))
      return false;
    return true;
  };
  function Decoder(encoding, fatal) {
    fatal = fatal === VOID ? true : fatal;
    var tmp;
    try {
      tmp = toKtor(new TextDecoder(encoding, textDecoderOptions(fatal)));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var cause = $p;
        tmp_0 = new TextDecoderFallback(encoding, fatal);
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function toKtor(_this__u8e3s4) {
    return new toKtor$1(_this__u8e3s4);
  }
  function textDecoderOptions(fatal) {
    fatal = fatal === VOID ? false : fatal;
    // Inline function 'kotlin.apply' call
    var this_0 = new Object();
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.with' call
    this_0.fatal = fatal;
    return this_0;
  }
  function toKtor$1($this_toKtor) {
    this.s2k_1 = $this_toKtor;
  }
  protoOf(toKtor$1).m2k = function (buffer) {
    return this.s2k_1.decode(buffer);
  };
  function get_ENCODING_ALIASES() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return ENCODING_ALIASES;
  }
  var ENCODING_ALIASES;
  function get_REPLACEMENT() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return REPLACEMENT;
  }
  var REPLACEMENT;
  function TextDecoderFallback(encoding, fatal) {
    this.t2k_1 = fatal;
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var requestedEncoding = toString_1(trim(isCharSequence(encoding) ? encoding : THROW_CCE())).toLowerCase();
    // Inline function 'kotlin.check' call
    if (!get_ENCODING_ALIASES().j2(requestedEncoding)) {
      var message = encoding + ' is not supported.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
  }
  protoOf(TextDecoderFallback).m2k = function (buffer) {
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    var bytes = buffer instanceof Int8Array ? buffer : THROW_CCE();
    var inductionVariable = 0;
    var last = bytes.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'org.khronos.webgl.get' call
        // Inline function 'kotlin.js.asDynamic' call
        var byte = bytes[index];
        var point = toCodePoint(byte);
        if (point < 0) {
          // Inline function 'kotlin.check' call
          if (!!this.t2k_1) {
            var message = 'Invalid character: ' + point;
            throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
          }
          writeFully_0(builder, get_REPLACEMENT());
          continue $l$loop;
        }
        if (point > 255) {
          builder.q1j(toByte(point >> 8));
        }
        builder.q1j(toByte(point & 255));
      }
       while (inductionVariable < last);
    return decodeToString_0(readByteArray_0(builder));
  };
  function toCodePoint(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    var value = _this__u8e3s4 & 255;
    if (isASCII(value)) {
      return value;
    }
    return get_WIN1252_TABLE()[value - 128 | 0];
  }
  function isASCII(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return 0 <= _this__u8e3s4 ? _this__u8e3s4 <= 127 : false;
  }
  var properties_initialized_TextDecoderFallback_js_kt_6rekzk;
  function _init_properties_TextDecoderFallback_js_kt__an7r6m() {
    var state = properties_initialized_TextDecoderFallback_js_kt_6rekzk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_TextDecoderFallback_js_kt_6rekzk = 0;
    try {
      ENCODING_ALIASES = setOf(['ansi_x3.4-1968', 'ascii', 'cp1252', 'cp819', 'csisolatin1', 'ibm819', 'iso-8859-1', 'iso-ir-100', 'iso8859-1', 'iso88591', 'iso_8859-1', 'iso_8859-1:1987', 'l1', 'latin1', 'us-ascii', 'windows-1252', 'x-cp1252']);
      // Inline function 'kotlin.byteArrayOf' call
      REPLACEMENT = new Int8Array([-17, -65, -67]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_TextDecoderFallback_js_kt_6rekzk = 2;
      staticInitializationFailure(reason);
    }
  }
  function readText_0(_this__u8e3s4, charset, max) {
    charset = charset === VOID ? Charsets$getInstance().s2j_1 : charset;
    max = max === VOID ? 2147483647 : max;
    if (charset.equals(Charsets$getInstance().s2j_1)) {
      if (max === 2147483647)
        return readString_1(_this__u8e3s4);
      _this__u8e3s4.z1h(fromInt(max));
      var tmp0 = _this__u8e3s4.w1h().e1();
      // Inline function 'kotlin.math.min' call
      var b = fromInt(max);
      var count = tmp0 <= b ? tmp0 : b;
      return readString(_this__u8e3s4, count);
    }
    return decode(charset.j2k(), _this__u8e3s4, max);
  }
  function get_DEVELOPMENT_MODE() {
    return false;
  }
  function ioDispatcher() {
    return Dispatchers$getInstance().y1v_1;
  }
  function encodeISO88591(input, fromIndex, toIndex, dst) {
    if (fromIndex >= toIndex)
      return 0;
    var inductionVariable = fromIndex;
    if (inductionVariable < toIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(input, index);
        var character = Char$toInt_impl_972ymf(this_0);
        if (character > 255) {
          failedToMapError(character);
        }
        dst.q1j(toByte(character));
      }
       while (inductionVariable < toIndex);
    return toIndex - fromIndex | 0;
  }
  function failedToMapError(ch) {
    throw new MalformedInputException('The character with unicode point ' + ch + " couldn't be mapped to ISO-8859-1 character");
  }
  function get_WIN1252_TABLE() {
    _init_properties_Win1252Table_kt__tl0v64();
    return WIN1252_TABLE;
  }
  var WIN1252_TABLE;
  var properties_initialized_Win1252Table_kt_pkmjoq;
  function _init_properties_Win1252Table_kt__tl0v64() {
    var state = properties_initialized_Win1252Table_kt_pkmjoq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Win1252Table_kt_pkmjoq = 0;
    try {
      // Inline function 'kotlin.intArrayOf' call
      WIN1252_TABLE = new Int32Array([8364, -1, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, -1, 381, -1, -1, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, -1, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Win1252Table_kt_pkmjoq = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_Synchronized_kt_8bwsba;
  function DefaultPool(capacity) {
    this.a2k_1 = capacity;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.a2k_1;
    this.b2k_1 = Array(size);
    this.c2k_1 = 0;
  }
  protoOf(DefaultPool).d2k = function (instance) {
  };
  protoOf(DefaultPool).e2k = function (instance) {
    return instance;
  };
  protoOf(DefaultPool).f2k = function (instance) {
  };
  protoOf(DefaultPool).g2k = function () {
    if (this.c2k_1 === 0)
      return this.z2j();
    this.c2k_1 = this.c2k_1 - 1 | 0;
    var idx = this.c2k_1;
    var instance = ensureNotNull(this.b2k_1[idx]);
    this.b2k_1[idx] = null;
    return this.e2k(instance);
  };
  protoOf(DefaultPool).h2k = function (instance) {
    this.f2k(instance);
    if (this.c2k_1 === this.a2k_1) {
      this.d2k(instance);
    } else {
      var _unary__edvuaz = this.c2k_1;
      this.c2k_1 = _unary__edvuaz + 1 | 0;
      this.b2k_1[_unary__edvuaz] = instance;
    }
  };
  protoOf(DefaultPool).u1o = function () {
    var inductionVariable = 0;
    var last = this.c2k_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var instance = ensureNotNull(this.b2k_1[i]);
        this.b2k_1[i] = null;
        this.d2k(instance);
      }
       while (inductionVariable < last);
    this.c2k_1 = 0;
  };
  //region block: post-declaration
  protoOf(ByteChannel$Slot$Read).s27 = resume;
  protoOf(ByteChannel$Slot$Read).t27 = resume_0;
  protoOf(ByteChannel$Slot$Write).s27 = resume;
  protoOf(ByteChannel$Slot$Write).t27 = resume_0;
  protoOf(ByteChannel).a2a = awaitContent$default;
  protoOf(ByteReadChannel$Companion$Empty$1).a2a = awaitContent$default;
  protoOf(CountedByteReadChannel).a2a = awaitContent$default;
  protoOf(SourceByteReadChannel).a2a = awaitContent$default;
  protoOf(DefaultPool).k4 = close;
  protoOf(NoPoolImpl).k4 = close;
  //endregion
  //region block: init
  ByteChannel$Slot$Empty$instance = new ByteChannel$Slot$Empty();
  ByteChannel$Slot$static_init_state = 1;
  ByteReadChannel$static_init_state = 1;
  properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 1;
  CloseToken$Companion$instance = new CloseToken$Companion();
  properties_initialized_CloseToken_kt_lgg8zn = 1;
  LineEnding$static_init_state = 1;
  LineEndingMode$static_init_state = 1;
  properties_initialized_ByteReadPacket_kt_hw4st4 = 1;
  properties_initialized_ByteArrayPool_kt_td6pfh = 1;
  Charset$Companion$instance = new Charset$Companion();
  properties_initialized_TextDecoderFallback_js_kt_6rekzk = 1;
  properties_initialized_Win1252Table_kt_pkmjoq = 1;
  properties_initialized_Synchronized_kt_8bwsba = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = LineEndingMode$plus_impl_99mmfn;
  _.$_$.b = Charsets$getInstance;
  _.$_$.c = ByteReadChannel$Companion$getInstance;
  _.$_$.d = LineEndingMode$Companion$getInstance;
  _.$_$.e = copyTo;
  _.$_$.f = copyTo_0;
  _.$_$.g = readAvailable;
  _.$_$.h = readBuffer;
  _.$_$.i = readLineStrictTo;
  _.$_$.j = readPacket;
  _.$_$.k = readUntil;
  _.$_$.l = skipIfFound;
  _.$_$.m = toByteArray;
  _.$_$.n = writeFully;
  _.$_$.o = writePacket;
  _.$_$.p = MalformedInputException;
  _.$_$.q = decode;
  _.$_$.r = encode;
  _.$_$.s = forName;
  _.$_$.t = get_name;
  _.$_$.u = BytePacketBuilder;
  _.$_$.v = ByteReadPacket;
  _.$_$.w = build;
  _.$_$.x = canRead;
  _.$_$.y = readText_0;
  _.$_$.z = get_remaining;
  _.$_$.a1 = get_size;
  _.$_$.b1 = takeWhile;
  _.$_$.c1 = toByteArray_0;
  _.$_$.d1 = writeFully_0;
  _.$_$.e1 = writeText;
  _.$_$.f1 = get_ByteArrayPool;
  _.$_$.g1 = DefaultPool;
  _.$_$.h1 = NoPoolImpl;
  _.$_$.i1 = ByteChannel;
  _.$_$.j1 = ByteReadChannel;
  _.$_$.k1 = ByteReadChannel_1;
  _.$_$.l1 = ClosedByteChannelException;
  _.$_$.m1 = WriterScope;
  _.$_$.n1 = attachJob;
  _.$_$.o1 = attachWriterJob;
  _.$_$.p1 = cancel_0;
  _.$_$.q1 = close_0;
  _.$_$.r1 = counted;
  _.$_$.s1 = invokeOnCompletion;
  _.$_$.t1 = ioDispatcher;
  _.$_$.u1 = readText;
  _.$_$.v1 = rethrowCloseCauseIfNeeded;
  _.$_$.w1 = writer_0;
  _.$_$.x1 = writer;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-io.js.map
