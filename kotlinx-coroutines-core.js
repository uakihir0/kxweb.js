(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-atomicfu.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-atomicfu.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-coroutines-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-coroutines-core'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-coroutines-core'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'kotlinx-coroutines-core'.");
    }
    globalThis['kotlinx-coroutines-core'] = factory(typeof globalThis['kotlinx-coroutines-core'] === 'undefined' ? {} : globalThis['kotlinx-coroutines-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-atomicfu']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_atomicfu) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.y2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.bc;
  var staticInitializationFailure = kotlin_kotlin.$_$.n9;
  var protoOf = kotlin_kotlin.$_$.ac;
  var Continuation = kotlin_kotlin.$_$.d9;
  var initMetadataForClass = kotlin_kotlin.$_$.bb;
  var VOID = kotlin_kotlin.$_$.d;
  var EmptyCoroutineContext$instance = kotlin_kotlin.$_$.c2;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.db;
  var createCoroutineUnintercepted = kotlin_kotlin.$_$.t8;
  var initMetadataForInterface = kotlin_kotlin.$_$.fb;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Create$ = kotlin_kotlin.$_$.a5;
  var toString = kotlin_kotlin.$_$.ec;
  var isInterface = kotlin_kotlin.$_$.qb;
  var THROW_CCE = kotlin_kotlin.$_$.fg;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var toString_0 = kotlin_kotlin.$_$.hh;
  var atomic$int$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.e;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var initMetadataForObject = kotlin_kotlin.$_$.hb;
  var hashCode = kotlin_kotlin.$_$.ab;
  var equals = kotlin_kotlin.$_$.ua;
  var Result$Companion$instance = kotlin_kotlin.$_$.t2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.wg;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.s3;
  var Result$exceptionOrNull_impl_zaq091 = kotlin_kotlin.$_$.q;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var AbstractCoroutineContextKey = kotlin_kotlin.$_$.z8;
  var ContinuationInterceptor$Key$instance = kotlin_kotlin.$_$.b2;
  var AbstractCoroutineContextElement = kotlin_kotlin.$_$.y8;
  var get = kotlin_kotlin.$_$.a9;
  var minusKey = kotlin_kotlin.$_$.b9;
  var ContinuationInterceptor = kotlin_kotlin.$_$.c9;
  var RuntimeException$RuntimeException_init_$Create$ = kotlin_kotlin.$_$.y4;
  var addSuppressed = kotlin_kotlin.$_$.sg;
  var getStringHashCode = kotlin_kotlin.$_$.za;
  var Enum = kotlin_kotlin.$_$.wf;
  var startCoroutine = kotlin_kotlin.$_$.k9;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.eh;
  var intercepted = kotlin_kotlin.$_$.u8;
  var Duration$isPositive_impl_ttj4hy = kotlin_kotlin.$_$.f;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.o2;
  var DurationUnit$NANOSECONDS$getInstance = kotlin_kotlin.$_$.x1;
  var toDuration = kotlin_kotlin.$_$.nf;
  var Duration$plus_impl_49wltv = kotlin_kotlin.$_$.g;
  var Duration$__get_inWholeMilliseconds__impl__2gww1a = kotlin_kotlin.$_$.e;
  var ArrayDeque$ArrayDeque_init_$Create$ = kotlin_kotlin.$_$.b3;
  var add = kotlin_kotlin.$_$.r9;
  var subtract = kotlin_kotlin.$_$.fa;
  var RuntimeException = kotlin_kotlin.$_$.eg;
  var RuntimeException$RuntimeException_init_$Init$ = kotlin_kotlin.$_$.x4;
  var captureStack = kotlin_kotlin.$_$.ka;
  var Error_0 = kotlin_kotlin.$_$.xf;
  var Error$Error_init_$Init$ = kotlin_kotlin.$_$.a4;
  var CoroutineContext$Element = kotlin_kotlin.$_$.h9;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.p9;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.c3;
  var ensureNotNull = kotlin_kotlin.$_$.xg;
  var CancellationException = kotlin_kotlin.$_$.q8;
  var ArrayList = kotlin_kotlin.$_$.d5;
  var IllegalStateException$IllegalStateException_init_$Create$_0 = kotlin_kotlin.$_$.q4;
  var plus = kotlin_kotlin.$_$.i9;
  var get_0 = kotlin_kotlin.$_$.f9;
  var fold = kotlin_kotlin.$_$.e9;
  var minusKey_0 = kotlin_kotlin.$_$.g9;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.z3;
  var anyToString = kotlin_kotlin.$_$.ia;
  var constructCallableReference = kotlin_kotlin.$_$.sa;
  var UnsupportedOperationException = kotlin_kotlin.$_$.rg;
  var CancellationException$CancellationException_init_$Init$ = kotlin_kotlin.$_$.r3;
  var DurationUnit$MILLISECONDS$getInstance = kotlin_kotlin.$_$.w1;
  var charSequenceLength = kotlin_kotlin.$_$.pa;
  var charCodeAt = kotlin_kotlin.$_$.na;
  var toString_1 = kotlin_kotlin.$_$.o;
  var substring = kotlin_kotlin.$_$.re;
  var returnIfSuspended = kotlin_kotlin.$_$.a3;
  var atomicfu$AtomicRefArray$ofNulls = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.a;
  var fromInt = kotlin_kotlin.$_$.w9;
  var multiply = kotlin_kotlin.$_$.z9;
  var divide = kotlin_kotlin.$_$.v9;
  var modulo = kotlin_kotlin.$_$.y9;
  var convertToInt = kotlin_kotlin.$_$.t9;
  var shiftRight = kotlin_kotlin.$_$.ea;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.k4;
  var atomic$long$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.c;
  var listOf = kotlin_kotlin.$_$.k7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.d3;
  var NoSuchElementException$NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var compareTo = kotlin_kotlin.$_$.ra;
  var last = kotlin_kotlin.$_$.be;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var shiftLeft = kotlin_kotlin.$_$.ca;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cb;
  var NoSuchElementException = kotlin_kotlin.$_$.bg;
  var NoSuchElementException$NoSuchElementException_init_$Init$ = kotlin_kotlin.$_$.t4;
  var IllegalStateException = kotlin_kotlin.$_$.ag;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.n4;
  var getKClass = kotlin_kotlin.$_$.vc;
  var Unit = kotlin_kotlin.$_$.qg;
  var Exception = kotlin_kotlin.$_$.yf;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.g4;
  var defineProp = kotlin_kotlin.$_$.ta;
  var toLongOrNull = kotlin_kotlin.$_$.af;
  var createCoroutineUnintercepted_0 = kotlin_kotlin.$_$.s8;
  var startCoroutineUninterceptedOrReturnNonGeneratorVersion = kotlin_kotlin.$_$.w8;
  var plus_0 = kotlin_kotlin.$_$.r7;
  var KtList = kotlin_kotlin.$_$.j5;
  var listOf_0 = kotlin_kotlin.$_$.j7;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var Exception$Exception_init_$Create$ = kotlin_kotlin.$_$.f4;
  var CancellationException$CancellationException_init_$Create$_0 = kotlin_kotlin.$_$.u3;
  var CancellationException$CancellationException_init_$Init$_0 = kotlin_kotlin.$_$.t3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.i3;
  var RuntimeException$RuntimeException_init_$Init$_0 = kotlin_kotlin.$_$.w4;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.p3;
  var stackTraceToString = kotlin_kotlin.$_$.gh;
  var removeFirstOrNull = kotlin_kotlin.$_$.t7;
  var KtMutableList = kotlin_kotlin.$_$.n5;
  var coerceIn = kotlin_kotlin.$_$.mc;
  //endregion
  //region block: pre-declaration
  function cancel$default(cause, $super) {
    cause = cause === VOID ? null : cause;
    var tmp;
    if ($super === VOID) {
      this.r1m(cause);
      tmp = Unit$instance;
    } else {
      tmp = $super.r1m.call(this, cause);
    }
    return tmp;
  }
  function invokeOnCompletion$default(onCancelling, invokeImmediately, handler, $super) {
    onCancelling = onCancelling === VOID ? false : onCancelling;
    invokeImmediately = invokeImmediately === VOID ? true : invokeImmediately;
    return $super === VOID ? this.l1m(onCancelling, invokeImmediately, handler) : $super.l1m.call(this, onCancelling, invokeImmediately, handler);
  }
  initMetadataForInterface(Job, 'Job', VOID, VOID, [CoroutineContext$Element], [0]);
  initMetadataForInterface(ParentJob, 'ParentJob', VOID, VOID, [Job], [0]);
  initMetadataForClass(JobSupport, 'JobSupport', VOID, VOID, [Job, ParentJob], [0]);
  initMetadataForInterface(CoroutineScope, 'CoroutineScope');
  initMetadataForClass(AbstractCoroutine, 'AbstractCoroutine', VOID, JobSupport, [Job, Continuation, CoroutineScope], [0]);
  initMetadataForCoroutine(DeferredCoroutine$$awaitCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DeferredCoroutine, 'DeferredCoroutine', VOID, AbstractCoroutine, [Job], [0]);
  initMetadataForClass(LazyDeferredCoroutine, 'LazyDeferredCoroutine', VOID, DeferredCoroutine, VOID, [0]);
  initMetadataForClass(StandaloneCoroutine, 'StandaloneCoroutine', VOID, AbstractCoroutine, VOID, [0]);
  initMetadataForClass(LazyStandaloneCoroutine, 'LazyStandaloneCoroutine', VOID, StandaloneCoroutine, VOID, [0]);
  initMetadataForInterface(CancellableContinuation, 'CancellableContinuation', VOID, VOID, [Continuation]);
  initMetadataForInterface(NotCompleted, 'NotCompleted');
  initMetadataForInterface(CancelHandler, 'CancelHandler', VOID, VOID, [NotCompleted]);
  initMetadataForClass(DisposeOnCancel, 'DisposeOnCancel', VOID, VOID, [CancelHandler]);
  initMetadataForClass(CancelHandler$UserSupplied, 'UserSupplied', VOID, VOID, [CancelHandler]);
  initMetadataForInterface(Runnable, 'Runnable');
  initMetadataForClass(SchedulerTask, 'SchedulerTask', VOID, VOID, [Runnable]);
  initMetadataForClass(DispatchedTask, 'DispatchedTask', VOID, SchedulerTask);
  initMetadataForInterface(Waiter, 'Waiter');
  initMetadataForClass(CancellableContinuationImpl, 'CancellableContinuationImpl', VOID, DispatchedTask, [CancellableContinuation, Waiter]);
  initMetadataForObject(Active, 'Active', VOID, VOID, [NotCompleted]);
  initMetadataForClass(CompletedContinuation, 'CompletedContinuation');
  initMetadataForClass(LockFreeLinkedListNode, 'LockFreeLinkedListNode', LockFreeLinkedListNode);
  initMetadataForInterface(DisposableHandle, 'DisposableHandle');
  initMetadataForInterface(Incomplete, 'Incomplete');
  initMetadataForClass(JobNode, 'JobNode', VOID, LockFreeLinkedListNode, [DisposableHandle, Incomplete]);
  initMetadataForClass(ChildContinuation, 'ChildContinuation', VOID, JobNode);
  initMetadataForCoroutine(CompletableDeferredImpl$$awaitCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CompletableDeferredImpl, 'CompletableDeferredImpl', VOID, JobSupport, [Job], [0]);
  initMetadataForInterface(CompletableJob, 'CompletableJob', VOID, VOID, [Job], [0]);
  initMetadataForClass(CompletedExceptionally, 'CompletedExceptionally');
  initMetadataForClass(CancelledContinuation, 'CancelledContinuation', VOID, CompletedExceptionally);
  initMetadataForObject(CoroutineDispatcher$Key, 'Key', VOID, AbstractCoroutineContextKey);
  initMetadataForClass(CoroutineDispatcher, 'CoroutineDispatcher', VOID, AbstractCoroutineContextElement, [ContinuationInterceptor]);
  initMetadataForObject(CoroutineExceptionHandler$Key, 'Key');
  initMetadataForObject(CoroutineName$Key, 'Key');
  initMetadataForClass(CoroutineName, 'CoroutineName', VOID, AbstractCoroutineContextElement);
  initMetadataForObject(GlobalScope, 'GlobalScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(CoroutineStart, 'CoroutineStart', VOID, Enum);
  initMetadataForInterface(CopyableThrowable, 'CopyableThrowable');
  function invokeOnTimeout(timeMillis, block, context) {
    return get_DefaultDelay().m1s(timeMillis, block, context);
  }
  initMetadataForInterface(Delay, 'Delay', VOID, VOID, VOID, [1]);
  initMetadataForInterface(DelayWithTimeoutDiagnostics, 'DelayWithTimeoutDiagnostics', VOID, VOID, [Delay], [1]);
  initMetadataForClass(EventLoop, 'EventLoop', VOID, CoroutineDispatcher);
  initMetadataForObject(ThreadLocalEventLoop, 'ThreadLocalEventLoop');
  initMetadataForClass(CompletionHandlerException, 'CompletionHandlerException', VOID, RuntimeException);
  initMetadataForClass(CoroutinesInternalError, 'CoroutinesInternalError', VOID, Error_0);
  initMetadataForObject(Job$Key, 'Key');
  initMetadataForObject(NonDisposableHandle, 'NonDisposableHandle', VOID, VOID, [DisposableHandle]);
  initMetadataForClass(DisposeOnCompletion, 'DisposeOnCompletion', VOID, JobNode);
  initMetadataForClass(SynchronizedObject, 'SynchronizedObject', SynchronizedObject);
  initMetadataForClass(JobSupport$Finishing, 'Finishing', VOID, SynchronizedObject, [Incomplete]);
  initMetadataForClass(JobSupport$ChildCompletion, 'ChildCompletion', VOID, JobNode);
  initMetadataForClass(JobSupport$AwaitContinuation, 'AwaitContinuation', VOID, CancellableContinuationImpl);
  initMetadataForClass(JobImpl, 'JobImpl', VOID, JobSupport, [CompletableJob], [0]);
  initMetadataForClass(Empty, 'Empty', VOID, VOID, [Incomplete]);
  initMetadataForClass(LockFreeLinkedListHead, 'LockFreeLinkedListHead', LockFreeLinkedListHead, LockFreeLinkedListNode);
  initMetadataForClass(NodeList, 'NodeList', NodeList, LockFreeLinkedListHead, [Incomplete]);
  initMetadataForClass(IncompleteStateBox, 'IncompleteStateBox');
  initMetadataForClass(InactiveNodeList, 'InactiveNodeList', VOID, VOID, [Incomplete]);
  initMetadataForClass(InvokeOnCompletion, 'InvokeOnCompletion', VOID, JobNode);
  initMetadataForClass(InvokeOnCancelling, 'InvokeOnCancelling', VOID, JobNode);
  initMetadataForClass(ResumeOnCompletion, 'ResumeOnCompletion', VOID, JobNode);
  initMetadataForClass(ChildHandleNode, 'ChildHandleNode', VOID, JobNode, [DisposableHandle]);
  initMetadataForClass(ResumeAwaitOnCompletion, 'ResumeAwaitOnCompletion', VOID, JobNode);
  initMetadataForClass(MainCoroutineDispatcher, 'MainCoroutineDispatcher', VOID, CoroutineDispatcher);
  initMetadataForClass(SupervisorJobImpl, 'SupervisorJobImpl', VOID, JobImpl, VOID, [0]);
  initMetadataForClass(TimeoutCancellationException, 'TimeoutCancellationException', VOID, CancellationException, [CopyableThrowable]);
  initMetadataForClass(ScopeCoroutine, 'ScopeCoroutine', VOID, AbstractCoroutine, VOID, [0]);
  initMetadataForClass(TimeoutCoroutine, 'TimeoutCoroutine', VOID, ScopeCoroutine, [Runnable], [0]);
  initMetadataForCoroutine($withTimeoutOrNullCOROUTINE$, CoroutineImpl);
  initMetadataForObject(Unconfined, 'Unconfined', VOID, CoroutineDispatcher);
  initMetadataForObject(YieldContext$Key, 'Key');
  initMetadataForClass(BufferOverflow, 'BufferOverflow', VOID, Enum);
  initMetadataForClass(ConcurrentLinkedListNode, 'ConcurrentLinkedListNode');
  initMetadataForClass(Segment, 'Segment', VOID, ConcurrentLinkedListNode, [NotCompleted]);
  initMetadataForClass(ChannelSegment, 'ChannelSegment', VOID, Segment);
  initMetadataForCoroutine(BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$, CoroutineImpl);
  initMetadataForClass(BufferedChannel$SendBroadcast, 'SendBroadcast', VOID, VOID, [Waiter]);
  initMetadataForClass(BufferedChannel$BufferedChannelIterator, 'BufferedChannelIterator', VOID, VOID, [Waiter], [0, 3]);
  initMetadataForCoroutine(BufferedChannel$$sendCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(BufferedChannel$$receiveCOROUTINE$, CoroutineImpl);
  function close$default(cause, $super) {
    cause = cause === VOID ? null : cause;
    return $super === VOID ? this.m22(cause) : $super.m22.call(this, cause);
  }
  initMetadataForInterface(SendChannel, 'SendChannel', VOID, VOID, VOID, [1]);
  function cancel$default_0(cause, $super) {
    cause = cause === VOID ? null : cause;
    var tmp;
    if ($super === VOID) {
      this.r1m(cause);
      tmp = Unit$instance;
    } else {
      tmp = $super.r1m.call(this, cause);
    }
    return tmp;
  }
  initMetadataForInterface(ReceiveChannel, 'ReceiveChannel', VOID, VOID, VOID, [0]);
  initMetadataForInterface(Channel, 'Channel', VOID, VOID, [SendChannel, ReceiveChannel], [1, 0]);
  initMetadataForClass(BufferedChannel, 'BufferedChannel', VOID, VOID, [Channel], [1, 4, 0, 3]);
  initMetadataForClass(WaiterEB, 'WaiterEB');
  initMetadataForClass(ReceiveCatching, 'ReceiveCatching', VOID, VOID, [Waiter]);
  initMetadataForObject(Channel$Factory, 'Factory');
  initMetadataForClass(ChannelResult$Failed, 'Failed', ChannelResult$Failed);
  initMetadataForClass(ChannelResult$Closed, 'Closed', VOID, ChannelResult$Failed);
  initMetadataForCompanion(ChannelResult$Companion);
  initMetadataForClass(ChannelResult, 'ChannelResult');
  initMetadataForClass(ClosedReceiveChannelException, 'ClosedReceiveChannelException', VOID, NoSuchElementException);
  initMetadataForClass(ClosedSendChannelException, 'ClosedSendChannelException', VOID, IllegalStateException);
  initMetadataForClass(ChannelCoroutine, 'ChannelCoroutine', VOID, AbstractCoroutine, [Channel], [1, 0]);
  initMetadataForClass(ConflatedBufferedChannel, 'ConflatedBufferedChannel', VOID, BufferedChannel, VOID, [1, 0]);
  initMetadataForInterface(ProducerScope, 'ProducerScope', VOID, VOID, [CoroutineScope, SendChannel], [1]);
  initMetadataForClass(ProducerCoroutine, 'ProducerCoroutine', VOID, ChannelCoroutine, [ProducerScope], [1, 0]);
  initMetadataForClass(SegmentOrClosed, 'SegmentOrClosed');
  initMetadataForObject(ExceptionSuccessfullyProcessed, 'ExceptionSuccessfullyProcessed', VOID, Exception);
  initMetadataForClass(DispatchedContinuation, 'DispatchedContinuation', VOID, DispatchedTask, [Continuation]);
  initMetadataForClass(DispatchException, 'DispatchException', VOID, Exception);
  initMetadataForClass(UndeliveredElementException, 'UndeliveredElementException', VOID, RuntimeException);
  initMetadataForClass(ContextScope, 'ContextScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(Symbol, 'Symbol');
  initMetadataForInterface(SelectInstance, 'SelectInstance');
  initMetadataForClass(SelectImplementation$ClauseData, 'ClauseData', VOID, VOID, VOID, [1]);
  initMetadataForClass(SelectImplementation, 'SelectImplementation', VOID, VOID, [CancelHandler, SelectInstance, Waiter], [0, 2]);
  initMetadataForClass(TrySelectDetailedResult, 'TrySelectDetailedResult', VOID, Enum);
  initMetadataForClass(MutexImpl$CancellableContinuationWithOwner, 'CancellableContinuationWithOwner', VOID, VOID, [CancellableContinuation, Waiter]);
  initMetadataForClass(SemaphoreAndMutexImpl, 'SemaphoreAndMutexImpl', VOID, VOID, VOID, [0]);
  initMetadataForClass(MutexImpl, 'MutexImpl', VOID, SemaphoreAndMutexImpl, VOID, [1, 0]);
  initMetadataForClass(SemaphoreSegment, 'SemaphoreSegment', VOID, Segment);
  initMetadataForClass(SetTimeoutBasedDispatcher, 'SetTimeoutBasedDispatcher', VOID, CoroutineDispatcher, [Delay], [1]);
  initMetadataForObject(NodeDispatcher, 'NodeDispatcher', VOID, SetTimeoutBasedDispatcher, VOID, [1]);
  initMetadataForClass(MessageQueue, 'MessageQueue', VOID, VOID, [KtMutableList]);
  initMetadataForClass(ScheduledMessageQueue, 'ScheduledMessageQueue', VOID, MessageQueue);
  initMetadataForClass(WindowMessageQueue, 'WindowMessageQueue', VOID, MessageQueue);
  initMetadataForObject(Dispatchers, 'Dispatchers');
  initMetadataForClass(JsMainDispatcher, 'JsMainDispatcher', VOID, MainCoroutineDispatcher);
  initMetadataForClass(JobCancellationException, 'JobCancellationException', VOID, CancellationException);
  initMetadataForClass(DiagnosticCoroutineContextException, 'DiagnosticCoroutineContextException', VOID, RuntimeException);
  initMetadataForClass(ListClosed, 'ListClosed', VOID, LockFreeLinkedListNode);
  initMetadataForClass(CommonThreadLocal, 'CommonThreadLocal', CommonThreadLocal);
  initMetadataForClass(UnconfinedEventLoop, 'UnconfinedEventLoop', UnconfinedEventLoop, EventLoop);
  initMetadataForObject(SetTimeoutDispatcher, 'SetTimeoutDispatcher', VOID, SetTimeoutBasedDispatcher, VOID, [1]);
  initMetadataForClass(ClearTimeout, 'ClearTimeout', VOID, VOID, [CancelHandler, DisposableHandle]);
  initMetadataForClass(WindowDispatcher$WindowClearTimeout, 'WindowClearTimeout', VOID, ClearTimeout);
  initMetadataForClass(WindowDispatcher, 'WindowDispatcher', VOID, CoroutineDispatcher, [Delay], [1]);
  //endregion
  var AbstractCoroutine$static_init_state;
  function AbstractCoroutine$static_init() {
    var state = AbstractCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractCoroutine);
    }
    AbstractCoroutine$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractCoroutine(parentContext, initParentJob, active) {
    AbstractCoroutine$static_init();
    JobSupport.call(this, active);
    if (initParentJob) {
      this.e1l(parentContext.h9(Job$Key$instance));
    }
    this.h1l_1 = parentContext.xh(this);
  }
  protoOf(AbstractCoroutine).a9 = function () {
    return this.h1l_1;
  };
  protoOf(AbstractCoroutine).i1l = function () {
    return this.h1l_1;
  };
  protoOf(AbstractCoroutine).j1l = function () {
    return protoOf(JobSupport).j1l.call(this);
  };
  protoOf(AbstractCoroutine).k1l = function (value) {
  };
  protoOf(AbstractCoroutine).l1l = function (cause, handled) {
  };
  protoOf(AbstractCoroutine).m1l = function () {
    return get_classSimpleName(this) + ' was cancelled';
  };
  protoOf(AbstractCoroutine).n1l = function (state) {
    if (state instanceof CompletedExceptionally) {
      this.l1l(state.o1l_1, state.q1l());
    } else {
      this.k1l(state);
    }
  };
  protoOf(AbstractCoroutine).f9 = function (result) {
    var state = this.r1l(toState_0(result));
    if (state === get_COMPLETING_WAITING_CHILDREN())
      return Unit$instance;
    this.s1l(state);
  };
  protoOf(AbstractCoroutine).s1l = function (state) {
    return this.t1l(state);
  };
  protoOf(AbstractCoroutine).u1l = function (exception) {
    handleCoroutineException(this.h1l_1, exception);
  };
  protoOf(AbstractCoroutine).v1l = function () {
    var tmp0_elvis_lhs = get_coroutineName(this.h1l_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return protoOf(JobSupport).v1l.call(this);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var coroutineName = tmp;
    return '"' + coroutineName + '":' + protoOf(JobSupport).v1l.call(this);
  };
  protoOf(AbstractCoroutine).w1l = function (start, receiver, block) {
    start.z1l(block, receiver, this);
  };
  function async(_this__u8e3s4, context, start, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = start.h1n() ? new LazyDeferredCoroutine(newContext, block) : new DeferredCoroutine(newContext, true);
    coroutine.w1l(start, coroutine, block);
    return coroutine;
  }
  function launch(_this__u8e3s4, context, start, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = start.h1n() ? new LazyStandaloneCoroutine(newContext, block) : new StandaloneCoroutine(newContext, true);
    coroutine.w1l(start, coroutine, block);
    return coroutine;
  }
  var DeferredCoroutine$static_init_state;
  function DeferredCoroutine$static_init() {
    var state = DeferredCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DeferredCoroutine);
    }
    DeferredCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      DeferredCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DeferredCoroutine$$awaitCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.q1n_1 = _this__u8e3s4;
  }
  protoOf(DeferredCoroutine$$awaitCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 2;
            this.u8_1 = 1;
            suspendResult = this.q1n_1.g1n(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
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
  function DeferredCoroutine(parentContext, active) {
    DeferredCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, true, active);
  }
  protoOf(DeferredCoroutine).u1n = function ($completion) {
    return (new DeferredCoroutine$$awaitCOROUTINE$(this, $completion)).c9();
  };
  var LazyDeferredCoroutine$static_init_state;
  function LazyDeferredCoroutine$static_init() {
    var state = LazyDeferredCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LazyDeferredCoroutine);
    }
    LazyDeferredCoroutine$static_init_state = 0;
    try {
      DeferredCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      LazyDeferredCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LazyDeferredCoroutine(parentContext, block) {
    LazyDeferredCoroutine$static_init();
    DeferredCoroutine.call(this, parentContext, false);
    this.y1n_1 = createCoroutineUnintercepted(block, this, this);
  }
  protoOf(LazyDeferredCoroutine).g1m = function () {
    startCoroutineCancellable_1(this.y1n_1, this);
  };
  var StandaloneCoroutine$static_init_state;
  function StandaloneCoroutine$static_init() {
    var state = StandaloneCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StandaloneCoroutine);
    }
    StandaloneCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      StandaloneCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StandaloneCoroutine(parentContext, active) {
    StandaloneCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, true, active);
  }
  protoOf(StandaloneCoroutine).e1n = function (exception) {
    handleCoroutineException(this.h1l_1, exception);
    return true;
  };
  var LazyStandaloneCoroutine$static_init_state;
  function LazyStandaloneCoroutine$static_init() {
    var state = LazyStandaloneCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LazyStandaloneCoroutine);
    }
    LazyStandaloneCoroutine$static_init_state = 0;
    try {
      StandaloneCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      LazyStandaloneCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LazyStandaloneCoroutine(parentContext, block) {
    LazyStandaloneCoroutine$static_init();
    StandaloneCoroutine.call(this, parentContext, false);
    this.f1o_1 = createCoroutineUnintercepted(block, this, this);
  }
  protoOf(LazyStandaloneCoroutine).g1m = function () {
    startCoroutineCancellable_1(this.f1o_1, this);
  };
  function CancellableContinuation() {
  }
  function invokeOnCancellation(_this__u8e3s4, handler) {
    var tmp;
    if (_this__u8e3s4 instanceof CancellableContinuationImpl) {
      _this__u8e3s4.r1o(handler);
      tmp = Unit$instance;
    } else {
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('third-party implementation of CancellableContinuation is not supported');
    }
    return tmp;
  }
  function disposeOnCancellation(_this__u8e3s4, handle) {
    return invokeOnCancellation(_this__u8e3s4, new DisposeOnCancel(handle));
  }
  function DisposeOnCancel(handle) {
    this.s1o_1 = handle;
  }
  protoOf(DisposeOnCancel).t1o = function (cause) {
    return this.s1o_1.u1o();
  };
  protoOf(DisposeOnCancel).toString = function () {
    return 'DisposeOnCancel[' + toString(this.s1o_1) + ']';
  };
  function getOrCreateCancellableContinuation(delegate) {
    if (!(delegate instanceof DispatchedContinuation)) {
      return new CancellableContinuationImpl(delegate, 1);
    }
    var tmp0_safe_receiver = delegate.b1p();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver.c1p()) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return new CancellableContinuationImpl(delegate, 2);
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    return tmp_1;
  }
  function get_RESUME_TOKEN() {
    _init_properties_CancellableContinuationImpl_kt__6rrtdd();
    return RESUME_TOKEN;
  }
  var RESUME_TOKEN;
  function CancelHandler$UserSupplied(handler) {
    this.d1p_1 = handler;
  }
  protoOf(CancelHandler$UserSupplied).t1o = function (cause) {
    this.d1p_1(cause);
  };
  protoOf(CancelHandler$UserSupplied).toString = function () {
    return 'CancelHandler.UserSupplied[' + get_classSimpleName(this.d1p_1) + '@' + get_hexAddress(this) + ']';
  };
  function CancelHandler() {
  }
  function CancellableContinuationImpl$_get_parentHandle__vcyp5m($this) {
    return $this.q1o_1.kotlinx$atomicfu$value;
  }
  function CancellableContinuationImpl$_get_stateDebugRepresentation__t336t9($this) {
    var tmp0_subject = $this.c1m();
    var tmp;
    if (!(tmp0_subject == null) && isInterface(tmp0_subject, NotCompleted)) {
      tmp = 'Active';
    } else {
      if (tmp0_subject instanceof CancelledContinuation) {
        tmp = 'Cancelled';
      } else {
        tmp = 'Completed';
      }
    }
    return tmp;
  }
  function CancellableContinuationImpl$isReusable($this) {
    var tmp;
    if (get_isReusableMode($this.f1p_1)) {
      var tmp_0 = $this.m1o_1;
      tmp = (tmp_0 instanceof DispatchedContinuation ? tmp_0 : THROW_CCE()).e1p();
    } else {
      tmp = false;
    }
    return tmp;
  }
  function CancellableContinuationImpl$cancelLater($this, cause) {
    if (!CancellableContinuationImpl$isReusable($this))
      return false;
    var tmp = $this.m1o_1;
    var dispatched = tmp instanceof DispatchedContinuation ? tmp : THROW_CCE();
    return dispatched.g1p(cause);
  }
  function CancellableContinuationImpl$callSegmentOnCancellation($this, segment, cause) {
    // Inline function 'kotlinx.coroutines.index' call
    var index = $this.o1o_1.kotlinx$atomicfu$value & 536870911;
    // Inline function 'kotlin.check' call
    if (!!(index === 536870911)) {
      var message = 'The index for Segment.onCancellation(..) is broken';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlinx.coroutines.CancellableContinuationImpl.callCancelHandlerSafely' call
    try {
      segment.l1p(index, cause, $this.a9());
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException($this.a9(), new CompletionHandlerException('Exception in invokeOnCancellation handler for ' + $this.toString(), ex));
      } else {
        throw $p;
      }
    }
  }
  function CancellableContinuationImpl$trySuspend($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.o1o_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.decision' call
      switch (cur >> 29) {
        case 0:
          // Inline function 'kotlinx.coroutines.index' call

          // Inline function 'kotlinx.coroutines.decisionAndIndex' call

          var tmp$ret$4 = (1 << 29) + (cur & 536870911) | 0;
          if ($this.o1o_1.atomicfu$compareAndSet(cur, tmp$ret$4))
            return true;
          break;
        case 2:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already suspended';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function CancellableContinuationImpl$tryResume($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.o1o_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.decision' call
      switch (cur >> 29) {
        case 0:
          // Inline function 'kotlinx.coroutines.index' call

          // Inline function 'kotlinx.coroutines.decisionAndIndex' call

          var tmp$ret$4 = (2 << 29) + (cur & 536870911) | 0;
          if ($this.o1o_1.atomicfu$compareAndSet(cur, tmp$ret$4))
            return true;
          break;
        case 1:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already resumed';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function CancellableContinuationImpl$installParentHandle($this) {
    var tmp0_elvis_lhs = $this.a9().h9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var parent = tmp;
    var handle = invokeOnCompletion(parent, VOID, new ChildContinuation($this));
    $this.q1o_1.atomicfu$compareAndSet(null, handle);
    return handle;
  }
  function CancellableContinuationImpl$invokeOnCancellationImpl($this, handler) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.p1o_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state instanceof Active) {
        if ($this.p1o_1.atomicfu$compareAndSet(state, handler))
          return Unit$instance;
      } else {
        var tmp;
        if (!(state == null) && isInterface(state, CancelHandler)) {
          tmp = true;
        } else {
          tmp = state instanceof Segment;
        }
        if (tmp) {
          CancellableContinuationImpl$multipleHandlersError($this, handler, state);
        } else {
          if (state instanceof CompletedExceptionally) {
            if (!state.u1p()) {
              CancellableContinuationImpl$multipleHandlersError($this, handler, state);
            }
            if (state instanceof CancelledContinuation) {
              var tmp1_safe_receiver = state instanceof CompletedExceptionally ? state : null;
              var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.o1l_1;
              if (isInterface(handler, CancelHandler)) {
                $this.r1p(handler, cause);
              } else {
                var segment = handler instanceof Segment ? handler : THROW_CCE();
                CancellableContinuationImpl$callSegmentOnCancellation($this, segment, cause);
              }
            }
            return Unit$instance;
          } else {
            if (state instanceof CompletedContinuation) {
              if (!(state.n1p_1 == null)) {
                CancellableContinuationImpl$multipleHandlersError($this, handler, state);
              }
              if (handler instanceof Segment)
                return Unit$instance;
              if (!isInterface(handler, CancelHandler))
                THROW_CCE();
              if (state.s1p()) {
                $this.r1p(handler, state.q1p_1);
                return Unit$instance;
              }
              var update = state.t1p(VOID, handler);
              if ($this.p1o_1.atomicfu$compareAndSet(state, update))
                return Unit$instance;
            } else {
              if (handler instanceof Segment)
                return Unit$instance;
              if (!isInterface(handler, CancelHandler))
                THROW_CCE();
              var update_0 = new CompletedContinuation(state, handler);
              if ($this.p1o_1.atomicfu$compareAndSet(state, update_0))
                return Unit$instance;
            }
          }
        }
      }
    }
  }
  function CancellableContinuationImpl$multipleHandlersError($this, handler, state) {
    // Inline function 'kotlin.error' call
    var message = "It's prohibited to register multiple handlers, tried to register " + toString(handler) + ', already has ' + toString_0(state);
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function CancellableContinuationImpl$dispatchResume($this, mode) {
    if (CancellableContinuationImpl$tryResume($this))
      return Unit$instance;
    dispatch($this, mode);
  }
  function CancellableContinuationImpl$resumedState($this, state, proposedUpdate, resumeMode, onCancellation, idempotent) {
    var tmp;
    if (proposedUpdate instanceof CompletedExceptionally) {
      // Inline function 'kotlinx.coroutines.assert' call
      // Inline function 'kotlinx.coroutines.assert' call
      tmp = proposedUpdate;
    } else {
      if (!get_isCancellableMode(resumeMode) && idempotent == null) {
        tmp = proposedUpdate;
      } else {
        var tmp_0;
        var tmp_1;
        if (!(onCancellation == null)) {
          tmp_1 = true;
        } else {
          tmp_1 = isInterface(state, CancelHandler);
        }
        if (tmp_1) {
          tmp_0 = true;
        } else {
          tmp_0 = !(idempotent == null);
        }
        if (tmp_0) {
          tmp = new CompletedContinuation(proposedUpdate, isInterface(state, CancelHandler) ? state : null, onCancellation, idempotent);
        } else {
          tmp = proposedUpdate;
        }
      }
    }
    return tmp;
  }
  function CancellableContinuationImpl$tryResumeImpl($this, proposedUpdate, idempotent, onCancellation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.p1o_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(tmp0 == null) && isInterface(tmp0, NotCompleted)) {
          var update = CancellableContinuationImpl$resumedState($this, tmp0, proposedUpdate, $this.f1p_1, onCancellation, idempotent);
          if (!$this.p1o_1.atomicfu$compareAndSet(tmp0, update)) {
            break $l$block;
          }
          CancellableContinuationImpl$detachChildIfNonReusable($this);
          return get_RESUME_TOKEN();
        } else {
          if (tmp0 instanceof CompletedContinuation) {
            var tmp;
            if (!(idempotent == null) && tmp0.p1p_1 === idempotent) {
              // Inline function 'kotlinx.coroutines.assert' call
              tmp = get_RESUME_TOKEN();
            } else {
              tmp = null;
            }
            return tmp;
          } else {
            return null;
          }
        }
      }
    }
  }
  function CancellableContinuationImpl$alreadyResumedError($this, proposedUpdate) {
    // Inline function 'kotlin.error' call
    var message = 'Already resumed, but proposed with update ' + toString_0(proposedUpdate);
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function CancellableContinuationImpl$detachChildIfNonReusable($this) {
    if (!CancellableContinuationImpl$isReusable($this)) {
      $this.v1p();
    }
  }
  function CancellableContinuationImpl$CancellableContinuationImpl$resume$lambda($onCancellation) {
    return function (cause, _unused_var__etf5q3, _unused_var__etf5q3_0) {
      $onCancellation(cause);
      return Unit$instance;
    };
  }
  function CancellableContinuationImpl(delegate, resumeMode) {
    DispatchedTask.call(this, resumeMode);
    this.m1o_1 = delegate;
    // Inline function 'kotlinx.coroutines.assert' call
    this.n1o_1 = this.m1o_1.a9();
    // Inline function 'kotlinx.coroutines.decisionAndIndex' call
    var tmp$ret$1 = (0 << 29) + 536870911 | 0;
    this.o1o_1 = atomic$int$1(tmp$ret$1);
    this.p1o_1 = atomic$ref$1(Active$instance);
    this.q1o_1 = atomic$ref$1(null);
  }
  protoOf(CancellableContinuationImpl).w1p = function () {
    return this.m1o_1;
  };
  protoOf(CancellableContinuationImpl).a9 = function () {
    return this.n1o_1;
  };
  protoOf(CancellableContinuationImpl).c1m = function () {
    return this.p1o_1.kotlinx$atomicfu$value;
  };
  protoOf(CancellableContinuationImpl).d1m = function () {
    var tmp = this.c1m();
    return !(!(tmp == null) && isInterface(tmp, NotCompleted));
  };
  protoOf(CancellableContinuationImpl).e1m = function () {
    return this.c1m() instanceof CancelledContinuation;
  };
  protoOf(CancellableContinuationImpl).x1p = function () {
    var tmp0_elvis_lhs = CancellableContinuationImpl$installParentHandle(this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var handle = tmp;
    if (this.d1m()) {
      handle.u1o();
      this.q1o_1.kotlinx$atomicfu$value = NonDisposableHandle$instance;
    }
  };
  protoOf(CancellableContinuationImpl).c1p = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var state = this.p1o_1.kotlinx$atomicfu$value;
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp;
    if (state instanceof CompletedContinuation) {
      tmp = !(state.p1p_1 == null);
    } else {
      tmp = false;
    }
    if (tmp) {
      this.v1p();
      return false;
    }
    // Inline function 'kotlinx.coroutines.decisionAndIndex' call
    this.o1o_1.kotlinx$atomicfu$value = (0 << 29) + 536870911 | 0;
    this.p1o_1.kotlinx$atomicfu$value = Active$instance;
    return true;
  };
  protoOf(CancellableContinuationImpl).y1p = function () {
    return this.c1m();
  };
  protoOf(CancellableContinuationImpl).z1p = function (takenState, cause) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.p1o_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (!(state == null) && isInterface(state, NotCompleted)) {
        // Inline function 'kotlin.error' call
        var message = 'Not completed';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        if (state instanceof CompletedExceptionally)
          return Unit$instance;
        else {
          if (state instanceof CompletedContinuation) {
            // Inline function 'kotlin.check' call
            if (!!state.s1p()) {
              var message_0 = 'Must be called at most once';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
            }
            var update = state.t1p(VOID, VOID, VOID, VOID, cause);
            if (this.p1o_1.atomicfu$compareAndSet(state, update)) {
              state.a1q(this, cause);
              return Unit$instance;
            }
          } else {
            if (this.p1o_1.atomicfu$compareAndSet(state, new CompletedContinuation(state, VOID, VOID, VOID, cause))) {
              return Unit$instance;
            }
          }
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(CancellableContinuationImpl).b1q = function (cause) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.p1o_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(!(tmp0 == null) && isInterface(tmp0, NotCompleted)))
          return false;
        var tmp;
        if (isInterface(tmp0, CancelHandler)) {
          tmp = true;
        } else {
          tmp = tmp0 instanceof Segment;
        }
        var update = new CancelledContinuation(this, cause, tmp);
        if (!this.p1o_1.atomicfu$compareAndSet(tmp0, update)) {
          break $l$block;
        }
        if (isInterface(tmp0, CancelHandler)) {
          this.r1p(tmp0, cause);
        } else {
          if (tmp0 instanceof Segment) {
            CancellableContinuationImpl$callSegmentOnCancellation(this, tmp0, cause);
          }
        }
        CancellableContinuationImpl$detachChildIfNonReusable(this);
        CancellableContinuationImpl$dispatchResume(this, this.f1p_1);
        return true;
      }
    }
  };
  protoOf(CancellableContinuationImpl).c1q = function (cause) {
    if (CancellableContinuationImpl$cancelLater(this, cause))
      return Unit$instance;
    this.b1q(cause);
    CancellableContinuationImpl$detachChildIfNonReusable(this);
  };
  protoOf(CancellableContinuationImpl).r1p = function (handler, cause) {
    // Inline function 'kotlinx.coroutines.CancellableContinuationImpl.callCancelHandlerSafely' call
    try {
      handler.t1o(cause);
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException(this.a9(), new CompletionHandlerException('Exception in invokeOnCancellation handler for ' + this.toString(), ex));
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  };
  protoOf(CancellableContinuationImpl).d1q = function (onCancellation, cause, value) {
    try {
      onCancellation(cause, value, this.a9());
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException(this.a9(), new CompletionHandlerException('Exception in resume onCancellation handler for ' + this.toString(), ex));
      } else {
        throw $p;
      }
    }
  };
  protoOf(CancellableContinuationImpl).e1q = function (parent) {
    return parent.h1m();
  };
  protoOf(CancellableContinuationImpl).f1q = function () {
    var isReusable = CancellableContinuationImpl$isReusable(this);
    if (CancellableContinuationImpl$trySuspend(this)) {
      if (CancellableContinuationImpl$_get_parentHandle__vcyp5m(this) == null) {
        CancellableContinuationImpl$installParentHandle(this);
      }
      if (isReusable) {
        this.g1q();
      }
      return get_COROUTINE_SUSPENDED();
    }
    if (isReusable) {
      this.g1q();
    }
    var state = this.c1m();
    if (state instanceof CompletedExceptionally)
      throw recoverStackTrace(state.o1l_1, this);
    if (get_isCancellableMode(this.f1p_1)) {
      var job = this.a9().h9(Job$Key$instance);
      if (!(job == null) && !job.j1l()) {
        var cause = job.h1m();
        this.z1p(state, cause);
        throw recoverStackTrace(cause, this);
      }
    }
    return this.h1q(state);
  };
  protoOf(CancellableContinuationImpl).g1q = function () {
    var tmp = this.m1o_1;
    var tmp0_safe_receiver = tmp instanceof DispatchedContinuation ? tmp : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.i1q(this);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var cancellationCause = tmp_0;
    this.v1p();
    this.b1q(cancellationCause);
  };
  protoOf(CancellableContinuationImpl).f9 = function (result) {
    return this.j1q(toState(result, this), this.f1p_1);
  };
  protoOf(CancellableContinuationImpl).k1q = function (value, onCancellation) {
    var tmp = this.f1p_1;
    var tmp_0;
    if (onCancellation == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = CancellableContinuationImpl$CancellableContinuationImpl$resume$lambda(onCancellation);
    }
    return this.l1q(value, tmp, tmp_0);
  };
  protoOf(CancellableContinuationImpl).k1o = function (value, onCancellation) {
    return this.l1q(value, this.f1p_1, onCancellation);
  };
  protoOf(CancellableContinuationImpl).m1q = function (segment, index) {
    var tmp0 = this.o1o_1;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.index' call
        // Inline function 'kotlin.check' call
        if (!((cur & 536870911) === 536870911)) {
          var message = 'invokeOnCancellation should be called at most once';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
        // Inline function 'kotlinx.coroutines.decision' call
        // Inline function 'kotlinx.coroutines.decisionAndIndex' call
        var upd = (cur >> 29 << 29) + index | 0;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          break $l$block;
        }
      }
    }
    CancellableContinuationImpl$invokeOnCancellationImpl(this, segment);
  };
  protoOf(CancellableContinuationImpl).i1o = function (handler) {
    return invokeOnCancellation(this, new CancelHandler$UserSupplied(handler));
  };
  protoOf(CancellableContinuationImpl).r1o = function (handler) {
    return CancellableContinuationImpl$invokeOnCancellationImpl(this, handler);
  };
  protoOf(CancellableContinuationImpl).l1q = function (proposedUpdate, resumeMode, onCancellation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.p1o_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(tmp0 == null) && isInterface(tmp0, NotCompleted)) {
          var update = CancellableContinuationImpl$resumedState(this, tmp0, proposedUpdate, resumeMode, onCancellation, null);
          if (!this.p1o_1.atomicfu$compareAndSet(tmp0, update)) {
            break $l$block;
          }
          CancellableContinuationImpl$detachChildIfNonReusable(this);
          CancellableContinuationImpl$dispatchResume(this, resumeMode);
          return Unit$instance;
        } else {
          if (tmp0 instanceof CancelledContinuation) {
            if (tmp0.q1q()) {
              if (onCancellation == null)
                null;
              else {
                // Inline function 'kotlin.let' call
                this.d1q(onCancellation, tmp0.o1l_1, proposedUpdate);
              }
              return Unit$instance;
            }
          }
        }
        CancellableContinuationImpl$alreadyResumedError(this, proposedUpdate);
      }
    }
  };
  protoOf(CancellableContinuationImpl).j1q = function (proposedUpdate, resumeMode, onCancellation, $super) {
    onCancellation = onCancellation === VOID ? null : onCancellation;
    var tmp;
    if ($super === VOID) {
      this.l1q(proposedUpdate, resumeMode, onCancellation);
      tmp = Unit$instance;
    } else {
      tmp = $super.l1q.call(this, proposedUpdate, resumeMode, onCancellation);
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).v1p = function () {
    var tmp0_elvis_lhs = CancellableContinuationImpl$_get_parentHandle__vcyp5m(this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var handle = tmp;
    handle.u1o();
    this.q1o_1.kotlinx$atomicfu$value = NonDisposableHandle$instance;
  };
  protoOf(CancellableContinuationImpl).g1o = function (value, idempotent, onCancellation) {
    return CancellableContinuationImpl$tryResumeImpl(this, value, idempotent, onCancellation);
  };
  protoOf(CancellableContinuationImpl).h1o = function (token) {
    // Inline function 'kotlinx.coroutines.assert' call
    CancellableContinuationImpl$dispatchResume(this, this.f1p_1);
  };
  protoOf(CancellableContinuationImpl).j1o = function (_this__u8e3s4, value) {
    var tmp = this.m1o_1;
    var dc = tmp instanceof DispatchedContinuation ? tmp : null;
    var tmp_0;
    if ((dc == null ? null : dc.w1o_1) === _this__u8e3s4) {
      tmp_0 = 4;
    } else {
      tmp_0 = this.f1p_1;
    }
    this.j1q(value, tmp_0);
  };
  protoOf(CancellableContinuationImpl).h1q = function (state) {
    var tmp;
    if (state instanceof CompletedContinuation) {
      tmp = state.m1p_1;
    } else {
      tmp = state;
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).r1q = function (state) {
    var tmp0_safe_receiver = protoOf(DispatchedTask).r1q.call(this, state);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = recoverStackTrace(tmp0_safe_receiver, this.m1o_1);
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).toString = function () {
    return this.s1q() + '(' + toDebugString(this.m1o_1) + '){' + CancellableContinuationImpl$_get_stateDebugRepresentation__t336t9(this) + '}@' + get_hexAddress(this);
  };
  protoOf(CancellableContinuationImpl).s1q = function () {
    return 'CancellableContinuation';
  };
  function NotCompleted() {
  }
  var Active$instance;
  function Active() {
  }
  protoOf(Active).toString = function () {
    return 'Active';
  };
  function CompletedContinuation(result, cancelHandler, onCancellation, idempotentResume, cancelCause) {
    cancelHandler = cancelHandler === VOID ? null : cancelHandler;
    onCancellation = onCancellation === VOID ? null : onCancellation;
    idempotentResume = idempotentResume === VOID ? null : idempotentResume;
    cancelCause = cancelCause === VOID ? null : cancelCause;
    this.m1p_1 = result;
    this.n1p_1 = cancelHandler;
    this.o1p_1 = onCancellation;
    this.p1p_1 = idempotentResume;
    this.q1p_1 = cancelCause;
  }
  protoOf(CompletedContinuation).s1p = function () {
    return !(this.q1p_1 == null);
  };
  protoOf(CompletedContinuation).a1q = function (cont, cause) {
    var tmp0_safe_receiver = this.n1p_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      cont.r1p(tmp0_safe_receiver, cause);
    }
    var tmp1_safe_receiver = this.o1p_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      cont.d1q(tmp1_safe_receiver, cause, this.m1p_1);
    }
  };
  protoOf(CompletedContinuation).v1q = function (result, cancelHandler, onCancellation, idempotentResume, cancelCause) {
    return new CompletedContinuation(result, cancelHandler, onCancellation, idempotentResume, cancelCause);
  };
  protoOf(CompletedContinuation).t1p = function (result, cancelHandler, onCancellation, idempotentResume, cancelCause, $super) {
    result = result === VOID ? this.m1p_1 : result;
    cancelHandler = cancelHandler === VOID ? this.n1p_1 : cancelHandler;
    onCancellation = onCancellation === VOID ? this.o1p_1 : onCancellation;
    idempotentResume = idempotentResume === VOID ? this.p1p_1 : idempotentResume;
    cancelCause = cancelCause === VOID ? this.q1p_1 : cancelCause;
    return $super === VOID ? this.v1q(result, cancelHandler, onCancellation, idempotentResume, cancelCause) : $super.v1q.call(this, result, cancelHandler, onCancellation, idempotentResume, cancelCause);
  };
  protoOf(CompletedContinuation).toString = function () {
    return 'CompletedContinuation(' + 'result=' + toString_0(this.m1p_1) + ', ' + 'cancelHandler=' + toString_0(this.n1p_1) + ', ' + 'onCancellation=' + toString_0(this.o1p_1) + ', ' + 'idempotentResume=' + toString_0(this.p1p_1) + ', ' + 'cancelCause=' + toString_0(this.q1p_1) + ')';
  };
  protoOf(CompletedContinuation).hashCode = function () {
    var result = this.m1p_1 == null ? 0 : hashCode(this.m1p_1);
    result = imul(result, 31) + (this.n1p_1 == null ? 0 : hashCode(this.n1p_1)) | 0;
    result = imul(result, 31) + (this.o1p_1 == null ? 0 : hashCode(this.o1p_1)) | 0;
    result = imul(result, 31) + (this.p1p_1 == null ? 0 : hashCode(this.p1p_1)) | 0;
    result = imul(result, 31) + (this.q1p_1 == null ? 0 : hashCode(this.q1p_1)) | 0;
    return result;
  };
  protoOf(CompletedContinuation).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CompletedContinuation))
      return false;
    if (!equals(this.m1p_1, other.m1p_1))
      return false;
    if (!equals(this.n1p_1, other.n1p_1))
      return false;
    if (!equals(this.o1p_1, other.o1p_1))
      return false;
    if (!equals(this.p1p_1, other.p1p_1))
      return false;
    if (!equals(this.q1p_1, other.q1p_1))
      return false;
    return true;
  };
  function ChildContinuation(child) {
    JobNode.call(this);
    this.a1r_1 = child;
  }
  protoOf(ChildContinuation).b1r = function () {
    return true;
  };
  protoOf(ChildContinuation).t1o = function (cause) {
    this.a1r_1.c1q(this.a1r_1.e1q(this.g1r()));
  };
  var properties_initialized_CancellableContinuationImpl_kt_xtzb03;
  function _init_properties_CancellableContinuationImpl_kt__6rrtdd() {
    var state = properties_initialized_CancellableContinuationImpl_kt_xtzb03;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 0;
    try {
      RESUME_TOKEN = new Symbol('RESUME_TOKEN');
    } catch ($p) {
      var reason = $p;
      properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 2;
      staticInitializationFailure(reason);
    }
  }
  function CompletableDeferred(parent) {
    parent = parent === VOID ? null : parent;
    return new CompletableDeferredImpl(parent);
  }
  var CompletableDeferredImpl$static_init_state;
  function CompletableDeferredImpl$static_init() {
    var state = CompletableDeferredImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CompletableDeferredImpl);
    }
    CompletableDeferredImpl$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      CompletableDeferredImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CompletableDeferredImpl$$awaitCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w1r_1 = _this__u8e3s4;
  }
  protoOf(CompletableDeferredImpl$$awaitCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 2;
            this.u8_1 = 1;
            suspendResult = this.w1r_1.g1n(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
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
  function CompletableDeferredImpl(parent) {
    CompletableDeferredImpl$static_init();
    JobSupport.call(this, true);
    this.e1l(parent);
  }
  protoOf(CompletableDeferredImpl).q1m = function () {
    return true;
  };
  protoOf(CompletableDeferredImpl).u1n = function ($completion) {
    return (new CompletableDeferredImpl$$awaitCOROUTINE$(this, $completion)).c9();
  };
  protoOf(CompletableDeferredImpl).z1r = function (value) {
    return this.z1m(value);
  };
  protoOf(CompletableDeferredImpl).a1s = function (exception) {
    return this.z1m(new CompletedExceptionally(exception));
  };
  function CompletableJob() {
  }
  function recoverResult(state, uCont) {
    var tmp;
    if (state instanceof CompletedExceptionally) {
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(state.o1l_1, uCont);
      tmp = Result$__init__impl__6qmjmw(createFailure(exception));
    } else {
      // Inline function 'kotlin.Result$Companion.success' call
      tmp = Result$__init__impl__6qmjmw(state);
    }
    return tmp;
  }
  function CompletedExceptionally(cause, handled) {
    handled = handled === VOID ? false : handled;
    this.o1l_1 = cause;
    this.p1l_1 = atomic$boolean$1(handled);
  }
  protoOf(CompletedExceptionally).q1l = function () {
    return this.p1l_1.kotlinx$atomicfu$value;
  };
  protoOf(CompletedExceptionally).u1p = function () {
    return this.p1l_1.atomicfu$compareAndSet(false, true);
  };
  protoOf(CompletedExceptionally).toString = function () {
    return get_classSimpleName(this) + '[' + this.o1l_1.toString() + ']';
  };
  function CancelledContinuation(continuation, cause, handled) {
    CompletedExceptionally.call(this, cause == null ? CancellationException$CancellationException_init_$Create$('Continuation ' + toString(continuation) + ' was cancelled normally') : cause, handled);
    this.p1q_1 = atomic$boolean$1(false);
  }
  protoOf(CancelledContinuation).q1q = function () {
    return this.p1q_1.atomicfu$compareAndSet(false, true);
  };
  function toState(_this__u8e3s4, caller) {
    // Inline function 'kotlin.getOrElse' call
    var exception = Result$exceptionOrNull_impl_zaq091(_this__u8e3s4);
    var tmp;
    if (exception == null) {
      tmp = Result$__get_value__impl__988e58(_this__u8e3s4);
    } else {
      tmp = new CompletedExceptionally(recoverStackTrace(exception, caller));
    }
    return tmp;
  }
  function toState_0(_this__u8e3s4) {
    // Inline function 'kotlin.getOrElse' call
    var exception = Result$exceptionOrNull_impl_zaq091(_this__u8e3s4);
    var tmp;
    if (exception == null) {
      tmp = Result$__get_value__impl__988e58(_this__u8e3s4);
    } else {
      tmp = new CompletedExceptionally(exception);
    }
    return tmp;
  }
  var CoroutineDispatcher$Key$instance;
  function CoroutineDispatcher$Key$getInstance() {
    CoroutineDispatcher$static_init();
    return CoroutineDispatcher$Key$instance;
  }
  function CoroutineDispatcher$Key$CoroutineDispatcher$Key$_init_$lambda_qwfvtn(it) {
    return it instanceof CoroutineDispatcher ? it : null;
  }
  var CoroutineDispatcher$static_init_state;
  function CoroutineDispatcher$static_init() {
    var state = CoroutineDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CoroutineDispatcher);
    }
    CoroutineDispatcher$static_init_state = 0;
    try {
      if (CoroutineDispatcher$Key$instance == null)
        new CoroutineDispatcher$Key();
    } catch ($p) {
      var reason = $p;
      CoroutineDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CoroutineDispatcher$Key() {
    CoroutineDispatcher$Key$instance = this;
    AbstractCoroutineContextKey.call(this, ContinuationInterceptor$Key$instance, CoroutineDispatcher$Key$CoroutineDispatcher$Key$_init_$lambda_qwfvtn);
  }
  function CoroutineDispatcher() {
    CoroutineDispatcher$Key$getInstance();
    CoroutineDispatcher$static_init();
    AbstractCoroutineContextElement.call(this, ContinuationInterceptor$Key$instance);
  }
  protoOf(CoroutineDispatcher).d1s = function (context) {
    return true;
  };
  protoOf(CoroutineDispatcher).i9 = function (continuation) {
    return new DispatchedContinuation(this, continuation);
  };
  protoOf(CoroutineDispatcher).j9 = function (continuation) {
    var dispatched = continuation instanceof DispatchedContinuation ? continuation : THROW_CCE();
    dispatched.f1s();
  };
  protoOf(CoroutineDispatcher).toString = function () {
    return get_classSimpleName(this) + '@' + get_hexAddress(this);
  };
  var CoroutineExceptionHandler$Key$instance;
  function CoroutineExceptionHandler$Key() {
  }
  function handleCoroutineException(context, exception) {
    var tmp;
    if (exception instanceof DispatchException) {
      tmp = exception.g1s_1;
    } else {
      tmp = exception;
    }
    var reportException = tmp;
    try {
      var tmp0_safe_receiver = context.h9(CoroutineExceptionHandler$Key$instance);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        tmp0_safe_receiver.h1s(context, reportException);
        return Unit$instance;
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var t = $p;
        handleUncaughtCoroutineException(context, handlerException(reportException, t));
        return Unit$instance;
      } else {
        throw $p;
      }
    }
    handleUncaughtCoroutineException(context, reportException);
  }
  function handlerException(originalException, thrownException) {
    if (originalException === thrownException)
      return originalException;
    // Inline function 'kotlin.apply' call
    var this_0 = RuntimeException$RuntimeException_init_$Create$('Exception while trying to handle coroutine exception', thrownException);
    addSuppressed(this_0, originalException);
    return this_0;
  }
  var CoroutineName$Key$instance;
  function CoroutineName$Key() {
  }
  function CoroutineName(name) {
    AbstractCoroutineContextElement.call(this, CoroutineName$Key$instance);
    this.j1s_1 = name;
  }
  protoOf(CoroutineName).toString = function () {
    return 'CoroutineName(' + this.j1s_1 + ')';
  };
  protoOf(CoroutineName).hashCode = function () {
    return getStringHashCode(this.j1s_1);
  };
  protoOf(CoroutineName).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CoroutineName))
      return false;
    if (!(this.j1s_1 === other.j1s_1))
      return false;
    return true;
  };
  function CoroutineScope() {
  }
  function cancel(_this__u8e3s4, cause) {
    cause = cause === VOID ? null : cause;
    var tmp0_elvis_lhs = _this__u8e3s4.i1l().h9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Scope cannot be cancelled because it does not have a job: ' + toString(_this__u8e3s4);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var job = tmp;
    job.r1m(cause);
  }
  function cancel_0(_this__u8e3s4, message, cause) {
    cause = cause === VOID ? null : cause;
    return cancel(_this__u8e3s4, CancellationException_0(message, cause));
  }
  var GlobalScope$instance;
  function GlobalScope() {
  }
  protoOf(GlobalScope).i1l = function () {
    return EmptyCoroutineContext$instance;
  };
  function CoroutineScope_0(context) {
    return new ContextScope(!(context.h9(Job$Key$instance) == null) ? context : context.xh(Job_0()));
  }
  var CoroutineStart$static_init_state;
  function CoroutineStart$static_init() {
    var state = CoroutineStart$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CoroutineStart);
    }
    CoroutineStart$static_init_state = 0;
    try {
      CoroutineStart$DEFAULT$instance = new CoroutineStart('DEFAULT', 0);
      CoroutineStart$LAZY$instance = new CoroutineStart('LAZY', 1);
      CoroutineStart$ATOMIC$instance = new CoroutineStart('ATOMIC', 2);
      CoroutineStart$UNDISPATCHED$instance = new CoroutineStart('UNDISPATCHED', 3);
    } catch ($p) {
      var reason = $p;
      CoroutineStart$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var CoroutineStart$DEFAULT$instance;
  var CoroutineStart$LAZY$instance;
  var CoroutineStart$ATOMIC$instance;
  var CoroutineStart$UNDISPATCHED$instance;
  function CoroutineStart$DEFAULT$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$DEFAULT$instance;
  }
  function CoroutineStart$LAZY$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$LAZY$instance;
  }
  function CoroutineStart$UNDISPATCHED$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$UNDISPATCHED$instance;
  }
  function CoroutineStart(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  protoOf(CoroutineStart).z1l = function (block, receiver, completion) {
    switch (this.a1_1) {
      case 0:
        startCoroutineCancellable_0(block, receiver, completion);
        var tmp = Unit$instance;
        break;
      case 2:
        startCoroutine(block, receiver, completion);
        tmp = Unit$instance;
        break;
      case 3:
        startCoroutineUndispatched(block, receiver, completion);
        tmp = Unit$instance;
        break;
      case 1:
        tmp = Unit$instance;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(CoroutineStart).h1n = function () {
    return this === CoroutineStart$LAZY$getInstance();
  };
  function CopyableThrowable() {
  }
  function delay(timeMillis, $completion) {
    if (timeMillis <= 0n)
      return Unit$instance;
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.x1p();
    if (timeMillis < 9223372036854775807n) {
      get_delay(cancellable.a9()).l1s(timeMillis, cancellable);
    }
    return cancellable.f1q();
  }
  function delay_0(duration, $completion) {
    return delay(toDelayMillis(duration), $completion);
  }
  function Delay() {
  }
  function get_delay(_this__u8e3s4) {
    var tmp = _this__u8e3s4.h9(ContinuationInterceptor$Key$instance);
    var tmp0_elvis_lhs = !(tmp == null) && isInterface(tmp, Delay) ? tmp : null;
    return tmp0_elvis_lhs == null ? get_DefaultDelay() : tmp0_elvis_lhs;
  }
  function toDelayMillis(_this__u8e3s4) {
    switch (Duration$isPositive_impl_ttj4hy(_this__u8e3s4)) {
      case true:
        // Inline function 'kotlin.time.Duration$Companion.nanoseconds' call

        Duration$Companion$getInstance();
        var tmp$ret$0 = toDuration(999999n, DurationUnit$NANOSECONDS$getInstance());
        var tmp = Duration$__get_inWholeMilliseconds__impl__2gww1a(Duration$plus_impl_49wltv(_this__u8e3s4, tmp$ret$0));
        break;
      case false:
        tmp = 0n;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function DelayWithTimeoutDiagnostics() {
  }
  var EventLoop$static_init_state;
  function EventLoop$static_init() {
    var state = EventLoop$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EventLoop);
    }
    EventLoop$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      EventLoop$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function EventLoop$delta($this, unconfined) {
    return unconfined ? 4294967296n : 1n;
  }
  function EventLoop() {
    EventLoop$static_init();
    CoroutineDispatcher.call(this);
    this.p1s_1 = 0n;
    this.q1s_1 = false;
    this.r1s_1 = null;
  }
  protoOf(EventLoop).s1s = function () {
    var tmp0_elvis_lhs = this.r1s_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var queue = tmp;
    var tmp1_elvis_lhs = queue.wf();
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var task = tmp_0;
    task.t1q();
    return true;
  };
  protoOf(EventLoop).t1s = function (task) {
    var tmp0_elvis_lhs = this.r1s_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = ArrayDeque$ArrayDeque_init_$Create$();
      this.r1s_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var queue = tmp;
    queue.uf(task);
  };
  protoOf(EventLoop).u1s = function () {
    return this.p1s_1 >= EventLoop$delta(this, true);
  };
  protoOf(EventLoop).v1s = function () {
    var tmp0_safe_receiver = this.r1s_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r();
    return tmp1_elvis_lhs == null ? true : tmp1_elvis_lhs;
  };
  protoOf(EventLoop).w1s = function (unconfined) {
    this.p1s_1 = add(this.p1s_1, EventLoop$delta(this, unconfined));
    if (!unconfined)
      this.q1s_1 = true;
  };
  protoOf(EventLoop).x1s = function (unconfined) {
    this.p1s_1 = subtract(this.p1s_1, EventLoop$delta(this, unconfined));
    if (this.p1s_1 > 0n)
      return Unit$instance;
    // Inline function 'kotlinx.coroutines.assert' call
    if (this.q1s_1) {
      this.y1s();
    }
  };
  protoOf(EventLoop).y1s = function () {
  };
  var ThreadLocalEventLoop$instance;
  function ThreadLocalEventLoop$getInstance() {
    if (ThreadLocalEventLoop$instance == null)
      new ThreadLocalEventLoop();
    return ThreadLocalEventLoop$instance;
  }
  function ThreadLocalEventLoop() {
    ThreadLocalEventLoop$instance = this;
    this.z1s_1 = commonThreadLocal(new Symbol('ThreadLocalEventLoop'));
  }
  protoOf(ThreadLocalEventLoop).a1t = function () {
    var tmp0_elvis_lhs = this.z1s_1.c1t();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = createEventLoop();
      ThreadLocalEventLoop$getInstance().z1s_1.d1t(this_0);
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  function CompletionHandlerException(message, cause) {
    RuntimeException$RuntimeException_init_$Init$(message, cause, this);
    captureStack(this, CompletionHandlerException);
  }
  function CoroutinesInternalError(message, cause) {
    Error$Error_init_$Init$(message, cause, this);
    captureStack(this, CoroutinesInternalError);
  }
  function DisposableHandle() {
  }
  var Job$Key$instance;
  function Job$Key() {
  }
  function Job() {
  }
  function Job_0(parent) {
    parent = parent === VOID ? null : parent;
    return new JobImpl(parent);
  }
  function get_job(_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4.h9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = "Current context doesn't contain Job in it: " + toString(_this__u8e3s4);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function cancel_1(_this__u8e3s4, message, cause) {
    cause = cause === VOID ? null : cause;
    return _this__u8e3s4.r1m(CancellationException_0(message, cause));
  }
  function cancel_2(_this__u8e3s4, cause) {
    cause = cause === VOID ? null : cause;
    var tmp0_safe_receiver = _this__u8e3s4.h9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.r1m(cause);
    }
  }
  function invokeOnCompletion(_this__u8e3s4, invokeImmediately, handler) {
    invokeImmediately = invokeImmediately === VOID ? true : invokeImmediately;
    var tmp;
    if (_this__u8e3s4 instanceof JobSupport) {
      tmp = _this__u8e3s4.n1m(invokeImmediately, handler);
    } else {
      var tmp_0 = handler.b1r();
      tmp = _this__u8e3s4.l1m(tmp_0, invokeImmediately, JobNode$invoke$ref(handler));
    }
    return tmp;
  }
  function ensureActive(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.h9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      ensureActive_0(tmp0_safe_receiver);
    }
  }
  var NonDisposableHandle$instance;
  function NonDisposableHandle() {
  }
  protoOf(NonDisposableHandle).u1o = function () {
  };
  protoOf(NonDisposableHandle).v1m = function (cause) {
    return false;
  };
  protoOf(NonDisposableHandle).toString = function () {
    return 'NonDisposableHandle';
  };
  function ensureActive_0(_this__u8e3s4) {
    if (!_this__u8e3s4.j1l())
      throw _this__u8e3s4.h1m();
  }
  function ParentJob() {
  }
  function disposeOnCompletion(_this__u8e3s4, handle) {
    return invokeOnCompletion(_this__u8e3s4, VOID, new DisposeOnCompletion(handle));
  }
  function DisposeOnCompletion(handle) {
    JobNode.call(this);
    this.i1t_1 = handle;
  }
  protoOf(DisposeOnCompletion).b1r = function () {
    return false;
  };
  protoOf(DisposeOnCompletion).t1o = function (cause) {
    return this.i1t_1.u1o();
  };
  function get_COMPLETING_ALREADY() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_ALREADY;
  }
  var COMPLETING_ALREADY;
  function get_COMPLETING_WAITING_CHILDREN() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_WAITING_CHILDREN;
  }
  var COMPLETING_WAITING_CHILDREN;
  function get_COMPLETING_RETRY() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_RETRY;
  }
  var COMPLETING_RETRY;
  function get_TOO_LATE_TO_CANCEL() {
    _init_properties_JobSupport_kt__68f172();
    return TOO_LATE_TO_CANCEL;
  }
  var TOO_LATE_TO_CANCEL;
  function get_SEALED() {
    _init_properties_JobSupport_kt__68f172();
    return SEALED;
  }
  var SEALED;
  function get_EMPTY_NEW() {
    _init_properties_JobSupport_kt__68f172();
    return EMPTY_NEW;
  }
  var EMPTY_NEW;
  function get_EMPTY_ACTIVE() {
    _init_properties_JobSupport_kt__68f172();
    return EMPTY_ACTIVE;
  }
  var EMPTY_ACTIVE;
  function JobNode() {
    LockFreeLinkedListNode.call(this);
  }
  protoOf(JobNode).g1r = function () {
    var tmp = this.f1r_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('job');
    }
  };
  protoOf(JobNode).j1l = function () {
    return true;
  };
  protoOf(JobNode).h1r = function () {
    return null;
  };
  protoOf(JobNode).u1o = function () {
    return this.g1r().p1m(this);
  };
  protoOf(JobNode).toString = function () {
    return get_classSimpleName(this) + '@' + get_hexAddress(this) + '[job@' + get_hexAddress(this.g1r()) + ']';
  };
  function unboxState(_this__u8e3s4) {
    _init_properties_JobSupport_kt__68f172();
    var tmp0_safe_receiver = _this__u8e3s4 instanceof IncompleteStateBox ? _this__u8e3s4 : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j1t_1;
    return tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
  }
  function JobSupport$Finishing$_set_exceptionsHolder__n8dkwi($this, value) {
    $this.n1t_1.kotlinx$atomicfu$value = value;
  }
  function JobSupport$Finishing$_get_exceptionsHolder__5uqo6a($this) {
    return $this.n1t_1.kotlinx$atomicfu$value;
  }
  function JobSupport$Finishing$allocateList($this) {
    return ArrayList$ArrayList_init_$Create$(4);
  }
  var JobSupport$static_init_state;
  function JobSupport$static_init() {
    var state = JobSupport$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JobSupport);
    }
    JobSupport$static_init_state = 0;
  }
  function JobSupport$finalizeFinishingState($this, state, proposedUpdate) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_safe_receiver = proposedUpdate instanceof CompletedExceptionally ? proposedUpdate : null;
    var proposedException = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1l_1;
    var wasCancelling;
    // Inline function 'kotlinx.coroutines.internal.synchronized' call
    // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
    wasCancelling = state.o1t();
    var exceptions = state.p1t(proposedException);
    var finalCause = JobSupport$getFinalRootCause($this, state, exceptions);
    if (!(finalCause == null)) {
      JobSupport$addSuppressedExceptions($this, finalCause, exceptions);
    }
    var finalException = finalCause;
    var finalState = finalException == null ? proposedUpdate : finalException === proposedException ? proposedUpdate : new CompletedExceptionally(finalException);
    if (!(finalException == null)) {
      var handled = JobSupport$cancelParent($this, finalException) || $this.e1n(finalException);
      if (handled) {
        var tmp = ensureNotNull(finalState);
        (tmp instanceof CompletedExceptionally ? tmp : THROW_CCE()).u1p();
      }
    }
    if (!wasCancelling) {
      $this.b1n(finalException);
    }
    $this.n1l(finalState);
    var casSuccess = $this.c1l_1.atomicfu$compareAndSet(state, boxIncomplete(finalState));
    // Inline function 'kotlinx.coroutines.assert' call
    JobSupport$completeStateFinalization($this, state, finalState);
    return finalState;
  }
  function JobSupport$getFinalRootCause($this, state, exceptions) {
    if (exceptions.r()) {
      if (state.o1t()) {
        // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
        return new JobCancellationException(null == null ? $this.m1l() : null, null, $this);
      }
      return null;
    }
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = exceptions.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (!(element instanceof CancellationException)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var firstNonCancellation = tmp$ret$1;
    if (!(firstNonCancellation == null))
      return firstNonCancellation;
    var first = exceptions.d1(0);
    if (first instanceof TimeoutCancellationException) {
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_0 = exceptions.t();
        while (_iterator__ex2g4s_0.u()) {
          var element_0 = _iterator__ex2g4s_0.v();
          var tmp;
          if (!(element_0 === first)) {
            tmp = element_0 instanceof TimeoutCancellationException;
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var detailedTimeoutException = tmp$ret$3;
      if (!(detailedTimeoutException == null))
        return detailedTimeoutException;
    }
    return first;
  }
  function JobSupport$addSuppressedExceptions($this, rootCause, exceptions) {
    if (exceptions.e1() <= 1)
      return Unit$instance;
    var seenExceptions = identitySet(exceptions.e1());
    var unwrappedCause = unwrap(rootCause);
    var _iterator__ex2g4s = exceptions.t();
    while (_iterator__ex2g4s.u()) {
      var exception = _iterator__ex2g4s.v();
      var unwrapped = unwrap(exception);
      var tmp;
      var tmp_0;
      if (!(unwrapped === rootCause) && !(unwrapped === unwrappedCause)) {
        tmp_0 = !(unwrapped instanceof CancellationException);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = seenExceptions.c1(unwrapped);
      } else {
        tmp = false;
      }
      if (tmp) {
        addSuppressed(rootCause, unwrapped);
      }
    }
  }
  function JobSupport$tryFinalizeSimpleState($this, state, update) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    if (!$this.c1l_1.atomicfu$compareAndSet(state, boxIncomplete(update)))
      return false;
    $this.b1n(null);
    $this.n1l(update);
    JobSupport$completeStateFinalization($this, state, update);
    return true;
  }
  function JobSupport$completeStateFinalization($this, state, update) {
    var tmp0_safe_receiver = $this.b1m();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      tmp0_safe_receiver.u1o();
      $this.a1m(NonDisposableHandle$instance);
    }
    var tmp1_safe_receiver = update instanceof CompletedExceptionally ? update : null;
    var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.o1l_1;
    if (state instanceof JobNode) {
      try {
        state.t1o(cause);
      } catch ($p) {
        if ($p instanceof Error) {
          var ex = $p;
          $this.u1l(new CompletionHandlerException('Exception in completion handler ' + state.toString() + ' for ' + $this.toString(), ex));
        } else {
          throw $p;
        }
      }
    } else {
      var tmp2_safe_receiver = state.h1r();
      if (tmp2_safe_receiver == null)
        null;
      else {
        JobSupport$notifyCompletion($this, tmp2_safe_receiver, cause);
      }
    }
  }
  function JobSupport$notifyCancelling($this, list, cause) {
    $this.b1n(cause);
    list.q1t(4);
    // Inline function 'kotlinx.coroutines.JobSupport.notifyHandlers' call
    var exception = null;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = list.i1r_1;
    while (!equals(cur, list)) {
      var node = cur;
      var tmp;
      if (node instanceof JobNode) {
        tmp = node.b1r();
      } else {
        tmp = false;
      }
      if (tmp) {
        try {
          node.t1o(cause);
        } catch ($p) {
          if ($p instanceof Error) {
            var ex = $p;
            var tmp0_safe_receiver = exception;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.apply' call
              addSuppressed(tmp0_safe_receiver, ex);
              tmp_0 = tmp0_safe_receiver;
            }
            if (tmp_0 == null) {
              // Inline function 'kotlin.run' call
              exception = new CompletionHandlerException('Exception in completion handler ' + node.toString() + ' for ' + $this.toString(), ex);
            }
          } else {
            throw $p;
          }
        }
      }
      cur = cur.i1r_1;
    }
    var tmp0_safe_receiver_0 = exception;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.u1l(tmp0_safe_receiver_0);
    }
    JobSupport$cancelParent($this, cause);
  }
  function JobSupport$cancelParent($this, cause) {
    if ($this.c1n())
      return true;
    var isCancellation = cause instanceof CancellationException;
    var parent = $this.b1m();
    if (parent === null || parent === NonDisposableHandle$instance) {
      return isCancellation;
    }
    return parent.v1m(cause) || isCancellation;
  }
  function JobSupport$notifyCompletion($this, $receiver, cause) {
    $receiver.q1t(1);
    // Inline function 'kotlinx.coroutines.JobSupport.notifyHandlers' call
    var exception = null;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = $receiver.i1r_1;
    while (!equals(cur, $receiver)) {
      var node = cur;
      var tmp;
      if (node instanceof JobNode) {
        tmp = true;
      } else {
        tmp = false;
      }
      if (tmp) {
        try {
          node.t1o(cause);
        } catch ($p) {
          if ($p instanceof Error) {
            var ex = $p;
            var tmp0_safe_receiver = exception;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.apply' call
              addSuppressed(tmp0_safe_receiver, ex);
              tmp_0 = tmp0_safe_receiver;
            }
            if (tmp_0 == null) {
              // Inline function 'kotlin.run' call
              exception = new CompletionHandlerException('Exception in completion handler ' + node.toString() + ' for ' + $this.toString(), ex);
            }
          } else {
            throw $p;
          }
        }
      }
      cur = cur.i1r_1;
    }
    var tmp0_safe_receiver_0 = exception;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.u1l(tmp0_safe_receiver_0);
    }
  }
  function JobSupport$startInternal($this, state) {
    if (state instanceof Empty) {
      if (state.s1t_1)
        return 0;
      if (!$this.c1l_1.atomicfu$compareAndSet(state, get_EMPTY_ACTIVE()))
        return -1;
      $this.g1m();
      return 1;
    } else {
      if (state instanceof InactiveNodeList) {
        if (!$this.c1l_1.atomicfu$compareAndSet(state, state.r1t_1))
          return -1;
        $this.g1m();
        return 1;
      } else {
        return 0;
      }
    }
  }
  function JobSupport$promoteEmptyToNodeList($this, state) {
    var list = new NodeList();
    var update = state.s1t_1 ? list : new InactiveNodeList(list);
    $this.c1l_1.atomicfu$compareAndSet(state, update);
  }
  function JobSupport$promoteSingleToNodeList($this, state) {
    state.n1r(new NodeList());
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.nextNode' call
    var list = state.i1r_1;
    $this.c1l_1.atomicfu$compareAndSet(state, list);
  }
  function JobSupport$joinInternal($this) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = $this.c1m();
      if (!(!(state == null) && isInterface(state, Incomplete)))
        return false;
      if (JobSupport$startInternal($this, state) >= 0)
        return true;
    }
  }
  function JobSupport$joinSuspend($this, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.x1p();
    disposeOnCancellation(cancellable, invokeOnCompletion($this, VOID, new ResumeOnCompletion(cancellable)));
    return cancellable.f1q();
  }
  function JobSupport$cancelMakeCompleting($this, cause) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = $this.c1m();
      var tmp;
      if (!(!(state == null) && isInterface(state, Incomplete))) {
        tmp = true;
      } else {
        var tmp_0;
        if (state instanceof JobSupport$Finishing) {
          tmp_0 = state.t1t();
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      }
      if (tmp) {
        return get_COMPLETING_ALREADY();
      }
      var proposedUpdate = new CompletedExceptionally(JobSupport$createCauseException($this, cause));
      var finalState = JobSupport$tryMakeCompleting($this, state, proposedUpdate);
      if (!(finalState === get_COMPLETING_RETRY()))
        return finalState;
    }
  }
  function JobSupport$createCauseException($this, cause) {
    var tmp;
    if (cause == null || cause instanceof Error) {
      var tmp_0;
      if (cause == null) {
        // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
        tmp_0 = new JobCancellationException(null == null ? $this.m1l() : null, null, $this);
      } else {
        tmp_0 = cause;
      }
      tmp = tmp_0;
    } else {
      tmp = (isInterface(cause, ParentJob) ? cause : THROW_CCE()).y1m();
    }
    return tmp;
  }
  function JobSupport$makeCancelling($this, cause) {
    var causeExceptionCache = null;
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = $this.c1m();
      $l$block: {
        if (tmp0 instanceof JobSupport$Finishing) {
          // Inline function 'kotlinx.coroutines.internal.synchronized' call
          // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
          if (tmp0.u1t())
            return get_TOO_LATE_TO_CANCEL();
          var wasCancelling = tmp0.o1t();
          if (!(cause == null) || !wasCancelling) {
            var tmp0_elvis_lhs = causeExceptionCache;
            var tmp;
            if (tmp0_elvis_lhs == null) {
              // Inline function 'kotlin.also' call
              var this_0 = JobSupport$createCauseException($this, cause);
              causeExceptionCache = this_0;
              tmp = this_0;
            } else {
              tmp = tmp0_elvis_lhs;
            }
            var causeException = tmp;
            tmp0.v1t(causeException);
          }
          // Inline function 'kotlin.takeIf' call
          var this_1 = tmp0.w1t();
          var tmp_0;
          if (!wasCancelling) {
            tmp_0 = this_1;
          } else {
            tmp_0 = null;
          }
          var notifyRootCause = tmp_0;
          if (notifyRootCause == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            JobSupport$notifyCancelling($this, tmp0.k1t_1, notifyRootCause);
          }
          return get_COMPLETING_ALREADY();
        } else {
          if (!(tmp0 == null) && isInterface(tmp0, Incomplete)) {
            var tmp2_elvis_lhs = causeExceptionCache;
            var tmp_1;
            if (tmp2_elvis_lhs == null) {
              // Inline function 'kotlin.also' call
              var this_2 = JobSupport$createCauseException($this, cause);
              causeExceptionCache = this_2;
              tmp_1 = this_2;
            } else {
              tmp_1 = tmp2_elvis_lhs;
            }
            var causeException_0 = tmp_1;
            if (tmp0.j1l()) {
              if (JobSupport$tryMakeCancelling($this, tmp0, causeException_0))
                return get_COMPLETING_ALREADY();
            } else {
              var finalState = JobSupport$tryMakeCompleting($this, tmp0, new CompletedExceptionally(causeException_0));
              if (finalState === get_COMPLETING_ALREADY()) {
                // Inline function 'kotlin.error' call
                var message = 'Cannot happen in ' + toString(tmp0);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              } else if (finalState === get_COMPLETING_RETRY()) {
                break $l$block;
              } else
                return finalState;
            }
          } else {
            return get_TOO_LATE_TO_CANCEL();
          }
        }
      }
    }
  }
  function JobSupport$getOrPromoteCancellingList($this, state) {
    var tmp0_elvis_lhs = state.h1r();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (state instanceof Empty) {
        tmp_0 = new NodeList();
      } else {
        if (state instanceof JobNode) {
          JobSupport$promoteSingleToNodeList($this, state);
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State should have list: ' + toString(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
      tmp = tmp_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function JobSupport$tryMakeCancelling($this, state, rootCause) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_elvis_lhs = JobSupport$getOrPromoteCancellingList($this, state);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var list = tmp;
    var cancelling = new JobSupport$Finishing(list, false, rootCause);
    if (!$this.c1l_1.atomicfu$compareAndSet(state, cancelling))
      return false;
    JobSupport$notifyCancelling($this, list, rootCause);
    return true;
  }
  function JobSupport$tryMakeCompleting($this, state, proposedUpdate) {
    if (!(!(state == null) && isInterface(state, Incomplete)))
      return get_COMPLETING_ALREADY();
    var tmp;
    var tmp_0;
    var tmp_1;
    if (state instanceof Empty) {
      tmp_1 = true;
    } else {
      tmp_1 = state instanceof JobNode;
    }
    if (tmp_1) {
      tmp_0 = !(state instanceof ChildHandleNode);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !(proposedUpdate instanceof CompletedExceptionally);
    } else {
      tmp = false;
    }
    if (tmp) {
      if (JobSupport$tryFinalizeSimpleState($this, state, proposedUpdate)) {
        return proposedUpdate;
      }
      return get_COMPLETING_RETRY();
    }
    return JobSupport$tryMakeCompletingSlowPath($this, state, proposedUpdate);
  }
  function JobSupport$tryMakeCompletingSlowPath($this, state, proposedUpdate) {
    var tmp0_elvis_lhs = JobSupport$getOrPromoteCancellingList($this, state);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return get_COMPLETING_RETRY();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var list = tmp;
    var tmp1_elvis_lhs = state instanceof JobSupport$Finishing ? state : null;
    var finishing = tmp1_elvis_lhs == null ? new JobSupport$Finishing(list, false, null) : tmp1_elvis_lhs;
    var notifyRootCause;
    // Inline function 'kotlinx.coroutines.internal.synchronized' call
    // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
    if (finishing.t1t())
      return get_COMPLETING_ALREADY();
    finishing.x1t(true);
    if (!(finishing === state)) {
      if (!$this.c1l_1.atomicfu$compareAndSet(state, finishing))
        return get_COMPLETING_RETRY();
    }
    // Inline function 'kotlinx.coroutines.assert' call
    var wasCancelling = finishing.o1t();
    var tmp0_safe_receiver = proposedUpdate instanceof CompletedExceptionally ? proposedUpdate : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      finishing.v1t(tmp0_safe_receiver.o1l_1);
    }
    // Inline function 'kotlin.takeIf' call
    var this_0 = finishing.w1t();
    var tmp_0;
    if (!wasCancelling) {
      tmp_0 = this_0;
    } else {
      tmp_0 = null;
    }
    notifyRootCause = tmp_0;
    if (notifyRootCause == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      JobSupport$notifyCancelling($this, list, notifyRootCause);
    }
    var child = JobSupport$nextChild($this, list);
    if (!(child == null) && JobSupport$tryWaitForChild($this, finishing, child, proposedUpdate))
      return get_COMPLETING_WAITING_CHILDREN();
    list.q1t(2);
    var anotherChild = JobSupport$nextChild($this, list);
    if (!(anotherChild == null) && JobSupport$tryWaitForChild($this, finishing, anotherChild, proposedUpdate))
      return get_COMPLETING_WAITING_CHILDREN();
    return JobSupport$finalizeFinishingState($this, finishing, proposedUpdate);
  }
  function JobSupport$_get_exceptionOrNull__ik0h1i($this, $receiver) {
    var tmp0_safe_receiver = $receiver instanceof CompletedExceptionally ? $receiver : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1l_1;
  }
  function JobSupport$tryWaitForChild($this, state, child, proposedUpdate) {
    var $this_0 = $this;
    var state_0 = state;
    var child_0 = child;
    var proposedUpdate_0 = proposedUpdate;
    $l$1: do {
      $l$0: do {
        var handle = invokeOnCompletion(child_0.c1u_1, false, new JobSupport$ChildCompletion($this_0, state_0, child_0, proposedUpdate_0));
        if (!(handle === NonDisposableHandle$instance))
          return true;
        var tmp0_elvis_lhs = JobSupport$nextChild($this_0, child_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          return false;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var nextChild = tmp;
        var tmp0 = $this_0;
        var tmp1 = state_0;
        var tmp3 = proposedUpdate_0;
        $this_0 = tmp0;
        state_0 = tmp1;
        child_0 = nextChild;
        proposedUpdate_0 = tmp3;
        continue $l$0;
      }
       while (false);
    }
     while (true);
  }
  function JobSupport$continueCompleting($this, state, lastChild, proposedUpdate) {
    // Inline function 'kotlinx.coroutines.assert' call
    var waitChild = JobSupport$nextChild($this, lastChild);
    if (!(waitChild == null) && JobSupport$tryWaitForChild($this, state, waitChild, proposedUpdate))
      return Unit$instance;
    state.k1t_1.q1t(2);
    var waitChildAgain = JobSupport$nextChild($this, lastChild);
    if (!(waitChildAgain == null) && JobSupport$tryWaitForChild($this, state, waitChildAgain, proposedUpdate)) {
      return Unit$instance;
    }
    var finalState = JobSupport$finalizeFinishingState($this, state, proposedUpdate);
    $this.t1l(finalState);
  }
  function JobSupport$nextChild($this, $receiver) {
    var cur = $receiver;
    $l$loop: while (true) {
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.isRemoved' call
      if (!cur.k1r_1) {
        break $l$loop;
      }
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.prevNode' call
      cur = cur.j1r_1;
    }
    $l$loop_0: while (true) {
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.nextNode' call
      cur = cur.i1r_1;
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.isRemoved' call
      if (cur.k1r_1)
        continue $l$loop_0;
      if (cur instanceof ChildHandleNode)
        return cur;
      if (cur instanceof NodeList)
        return null;
    }
  }
  function JobSupport$stateString($this, state) {
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      tmp = state.o1t() ? 'Cancelling' : state.t1t() ? 'Completing' : 'Active';
    } else {
      if (!(state == null) && isInterface(state, Incomplete)) {
        tmp = state.j1l() ? 'Active' : 'New';
      } else {
        if (state instanceof CompletedExceptionally) {
          tmp = 'Cancelled';
        } else {
          tmp = 'Completed';
        }
      }
    }
    return tmp;
  }
  function JobSupport$Finishing(list, isCompleting, rootCause) {
    SynchronizedObject.call(this);
    this.k1t_1 = list;
    this.l1t_1 = atomic$boolean$1(isCompleting);
    this.m1t_1 = atomic$ref$1(rootCause);
    this.n1t_1 = atomic$ref$1(null);
  }
  protoOf(JobSupport$Finishing).h1r = function () {
    return this.k1t_1;
  };
  protoOf(JobSupport$Finishing).x1t = function (value) {
    this.l1t_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport$Finishing).t1t = function () {
    return this.l1t_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport$Finishing).d1u = function (value) {
    this.m1t_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport$Finishing).w1t = function () {
    return this.m1t_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport$Finishing).u1t = function () {
    return JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this) === get_SEALED();
  };
  protoOf(JobSupport$Finishing).o1t = function () {
    return !(this.w1t() == null);
  };
  protoOf(JobSupport$Finishing).j1l = function () {
    return this.w1t() == null;
  };
  protoOf(JobSupport$Finishing).p1t = function (proposedException) {
    var eh = JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this);
    var tmp;
    if (eh == null) {
      tmp = JobSupport$Finishing$allocateList(this);
    } else {
      if (eh instanceof Error) {
        // Inline function 'kotlin.also' call
        var this_0 = JobSupport$Finishing$allocateList(this);
        this_0.c1(eh);
        tmp = this_0;
      } else {
        if (eh instanceof ArrayList) {
          tmp = eh instanceof ArrayList ? eh : THROW_CCE();
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State is ' + toString(eh);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    var list = tmp;
    var rootCause = this.w1t();
    if (rootCause == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      list.y2(0, rootCause);
    }
    if (!(proposedException == null) && !equals(proposedException, rootCause)) {
      list.c1(proposedException);
    }
    JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, get_SEALED());
    return list;
  };
  protoOf(JobSupport$Finishing).v1t = function (exception) {
    var rootCause = this.w1t();
    if (rootCause == null) {
      this.d1u(exception);
      return Unit$instance;
    }
    if (exception === rootCause)
      return Unit$instance;
    var eh = JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this);
    if (eh == null) {
      JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, exception);
    } else {
      if (eh instanceof Error) {
        if (exception === eh)
          return Unit$instance;
        // Inline function 'kotlin.apply' call
        var this_0 = JobSupport$Finishing$allocateList(this);
        this_0.c1(eh);
        this_0.c1(exception);
        JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, this_0);
      } else {
        if (eh instanceof ArrayList) {
          (eh instanceof ArrayList ? eh : THROW_CCE()).c1(exception);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State is ' + toString(eh);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
  };
  protoOf(JobSupport$Finishing).toString = function () {
    return 'Finishing[cancelling=' + this.o1t() + ', completing=' + this.t1t() + ', rootCause=' + toString_0(this.w1t()) + ', exceptions=' + toString_0(JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this)) + ', list=' + this.k1t_1.toString() + ']';
  };
  function JobSupport$ChildCompletion(parent, state, child, proposedUpdate) {
    JobNode.call(this);
    this.i1u_1 = parent;
    this.j1u_1 = state;
    this.k1u_1 = child;
    this.l1u_1 = proposedUpdate;
  }
  protoOf(JobSupport$ChildCompletion).b1r = function () {
    return false;
  };
  protoOf(JobSupport$ChildCompletion).t1o = function (cause) {
    JobSupport$continueCompleting(this.i1u_1, this.j1u_1, this.k1u_1, this.l1u_1);
  };
  function JobSupport$AwaitContinuation(delegate, job) {
    CancellableContinuationImpl.call(this, delegate, 1);
    this.s1u_1 = job;
  }
  protoOf(JobSupport$AwaitContinuation).e1q = function (parent) {
    var state = this.s1u_1.c1m();
    if (state instanceof JobSupport$Finishing) {
      var tmp0_safe_receiver = state.w1t();
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return tmp0_safe_receiver;
      }
    }
    if (state instanceof CompletedExceptionally)
      return state.o1l_1;
    return parent.h1m();
  };
  protoOf(JobSupport$AwaitContinuation).s1q = function () {
    return 'AwaitContinuation';
  };
  function JobSupport$awaitSuspend($this, $completion) {
    var cont = new JobSupport$AwaitContinuation(intercepted($completion), $this);
    cont.x1p();
    disposeOnCancellation(cont, invokeOnCompletion($this, VOID, new ResumeAwaitOnCompletion(cont)));
    return cont.f1q();
  }
  function JobSupport(active) {
    JobSupport$static_init();
    this.c1l_1 = atomic$ref$1(active ? get_EMPTY_ACTIVE() : get_EMPTY_NEW());
    this.d1l_1 = atomic$ref$1(null);
  }
  protoOf(JobSupport).m1 = function () {
    return Job$Key$instance;
  };
  protoOf(JobSupport).a1m = function (value) {
    this.d1l_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport).b1m = function () {
    return this.d1l_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport).e1l = function (parent) {
    // Inline function 'kotlinx.coroutines.assert' call
    if (parent == null) {
      this.a1m(NonDisposableHandle$instance);
      return Unit$instance;
    }
    parent.f1m();
    var handle = parent.a1n(this);
    this.a1m(handle);
    if (this.d1m()) {
      handle.u1o();
      this.a1m(NonDisposableHandle$instance);
    }
  };
  protoOf(JobSupport).c1m = function () {
    return this.c1l_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport).j1l = function () {
    var state = this.c1m();
    var tmp;
    if (!(state == null) && isInterface(state, Incomplete)) {
      tmp = state.j1l();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JobSupport).d1m = function () {
    var tmp = this.c1m();
    return !(!(tmp == null) && isInterface(tmp, Incomplete));
  };
  protoOf(JobSupport).e1m = function () {
    var state = this.c1m();
    var tmp;
    if (state instanceof CompletedExceptionally) {
      tmp = true;
    } else {
      var tmp_0;
      if (state instanceof JobSupport$Finishing) {
        tmp_0 = state.o1t();
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(JobSupport).f1m = function () {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = this.c1m();
      var tmp0_subject = JobSupport$startInternal(this, state);
      if (tmp0_subject === 0)
        return false;
      else if (tmp0_subject === 1)
        return true;
    }
  };
  protoOf(JobSupport).g1m = function () {
  };
  protoOf(JobSupport).h1m = function () {
    var state = this.c1m();
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      var tmp0_safe_receiver = state.w1t();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : this.i1m(tmp0_safe_receiver, get_classSimpleName(this) + ' is cancelling');
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Job is still new or active: ' + this.toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      if (!(state == null) && isInterface(state, Incomplete)) {
        // Inline function 'kotlin.error' call
        var message_0 = 'Job is still new or active: ' + this.toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      } else {
        if (state instanceof CompletedExceptionally) {
          tmp = this.j1m(state.o1l_1);
        } else {
          tmp = new JobCancellationException(get_classSimpleName(this) + ' has completed normally', null, this);
        }
      }
    }
    return tmp;
  };
  protoOf(JobSupport).i1m = function (_this__u8e3s4, message) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof CancellationException ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(message == null ? this.m1l() : message, _this__u8e3s4, this);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(JobSupport).j1m = function (_this__u8e3s4, message, $super) {
    message = message === VOID ? null : message;
    return $super === VOID ? this.i1m(_this__u8e3s4, message) : $super.i1m.call(this, _this__u8e3s4, message);
  };
  protoOf(JobSupport).k1m = function (handler) {
    return this.n1m(true, new InvokeOnCompletion(handler));
  };
  protoOf(JobSupport).l1m = function (onCancelling, invokeImmediately, handler) {
    var tmp;
    if (onCancelling) {
      tmp = new InvokeOnCancelling(handler);
    } else {
      tmp = new InvokeOnCompletion(handler);
    }
    return this.n1m(invokeImmediately, tmp);
  };
  protoOf(JobSupport).n1m = function (invokeImmediately, node) {
    node.f1r_1 = this;
    var tmp$ret$0;
    $l$block_1: {
      // Inline function 'kotlinx.coroutines.JobSupport.tryPutNodeIntoList' call
      // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
      while (true) {
        var state = this.c1m();
        if (state instanceof Empty) {
          if (state.s1t_1) {
            if (this.c1l_1.atomicfu$compareAndSet(state, node)) {
              tmp$ret$0 = true;
              break $l$block_1;
            }
          } else {
            JobSupport$promoteEmptyToNodeList(this, state);
          }
        } else {
          if (!(state == null) && isInterface(state, Incomplete)) {
            var list = state.h1r();
            if (list == null) {
              JobSupport$promoteSingleToNodeList(this, state instanceof JobNode ? state : THROW_CCE());
            } else {
              var tmp;
              if (node.b1r()) {
                var tmp0_safe_receiver = state instanceof JobSupport$Finishing ? state : null;
                var rootCause = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.w1t();
                var tmp_0;
                if (rootCause == null) {
                  tmp_0 = list.l1r(node, 5);
                } else {
                  if (invokeImmediately) {
                    node.t1o(rootCause);
                  }
                  return NonDisposableHandle$instance;
                }
                tmp = tmp_0;
              } else {
                tmp = list.l1r(node, 1);
              }
              if (tmp) {
                tmp$ret$0 = true;
                break $l$block_1;
              }
            }
          } else {
            tmp$ret$0 = false;
            break $l$block_1;
          }
        }
      }
    }
    var added = tmp$ret$0;
    if (added)
      return node;
    else if (invokeImmediately) {
      var tmp_1 = this.c1m();
      var tmp0_safe_receiver_0 = tmp_1 instanceof CompletedExceptionally ? tmp_1 : null;
      node.t1o(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.o1l_1);
    }
    return NonDisposableHandle$instance;
  };
  protoOf(JobSupport).o1m = function ($completion) {
    if (!JobSupport$joinInternal(this)) {
      // Inline function 'kotlin.js.getCoroutineContext' call
      var tmp$ret$0 = $completion.a9();
      ensureActive(tmp$ret$0);
      return Unit$instance;
    }
    return JobSupport$joinSuspend(this, $completion);
  };
  protoOf(JobSupport).p1m = function (node) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = this.c1m();
      if (state instanceof JobNode) {
        if (!(state === node))
          return Unit$instance;
        if (this.c1l_1.atomicfu$compareAndSet(state, get_EMPTY_ACTIVE()))
          return Unit$instance;
      } else {
        if (!(state == null) && isInterface(state, Incomplete)) {
          if (!(state.h1r() == null)) {
            node.m1r();
          }
          return Unit$instance;
        } else {
          return Unit$instance;
        }
      }
    }
  };
  protoOf(JobSupport).q1m = function () {
    return false;
  };
  protoOf(JobSupport).r1m = function (cause) {
    var tmp;
    if (cause == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(null == null ? this.m1l() : null, null, this);
    } else {
      tmp = cause;
    }
    this.t1m(tmp);
  };
  protoOf(JobSupport).m1l = function () {
    return 'Job was cancelled';
  };
  protoOf(JobSupport).t1m = function (cause) {
    this.x1m(cause);
  };
  protoOf(JobSupport).u1m = function (parentJob) {
    this.x1m(parentJob);
  };
  protoOf(JobSupport).v1m = function (cause) {
    if (cause instanceof CancellationException)
      return true;
    return this.x1m(cause) && this.d1n();
  };
  protoOf(JobSupport).w1m = function (cause) {
    return this.x1m(cause);
  };
  protoOf(JobSupport).x1m = function (cause) {
    var finalState = get_COMPLETING_ALREADY();
    if (this.q1m()) {
      finalState = JobSupport$cancelMakeCompleting(this, cause);
      if (finalState === get_COMPLETING_WAITING_CHILDREN())
        return true;
    }
    if (finalState === get_COMPLETING_ALREADY()) {
      finalState = JobSupport$makeCancelling(this, cause);
    }
    var tmp;
    if (finalState === get_COMPLETING_ALREADY()) {
      tmp = true;
    } else if (finalState === get_COMPLETING_WAITING_CHILDREN()) {
      tmp = true;
    } else if (finalState === get_TOO_LATE_TO_CANCEL()) {
      tmp = false;
    } else {
      this.t1l(finalState);
      tmp = true;
    }
    return tmp;
  };
  protoOf(JobSupport).y1m = function () {
    var state = this.c1m();
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      tmp = state.w1t();
    } else {
      if (state instanceof CompletedExceptionally) {
        tmp = state.o1l_1;
      } else {
        if (!(state == null) && isInterface(state, Incomplete)) {
          // Inline function 'kotlin.error' call
          var message = 'Cannot be cancelling child in this state: ' + toString(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        } else {
          tmp = null;
        }
      }
    }
    var rootCause = tmp;
    var tmp1_elvis_lhs = rootCause instanceof CancellationException ? rootCause : null;
    return tmp1_elvis_lhs == null ? new JobCancellationException('Parent job is ' + JobSupport$stateString(this, state), rootCause, this) : tmp1_elvis_lhs;
  };
  protoOf(JobSupport).z1m = function (proposedUpdate) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = this.c1m();
      $l$block: {
        var finalState = JobSupport$tryMakeCompleting(this, tmp0, proposedUpdate);
        if (finalState === get_COMPLETING_ALREADY())
          return false;
        else if (finalState === get_COMPLETING_WAITING_CHILDREN())
          return true;
        else if (finalState === get_COMPLETING_RETRY()) {
          break $l$block;
        } else {
          this.t1l(finalState);
          return true;
        }
      }
    }
  };
  protoOf(JobSupport).r1l = function (proposedUpdate) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = this.c1m();
      $l$block: {
        var finalState = JobSupport$tryMakeCompleting(this, tmp0, proposedUpdate);
        if (finalState === get_COMPLETING_ALREADY())
          throw IllegalStateException$IllegalStateException_init_$Create$_0('Job ' + this.toString() + ' is already complete or completing, ' + ('but is being completed with ' + toString_0(proposedUpdate)), JobSupport$_get_exceptionOrNull__ik0h1i(this, proposedUpdate));
        else if (finalState === get_COMPLETING_RETRY()) {
          break $l$block;
        } else
          return finalState;
      }
    }
  };
  protoOf(JobSupport).a1n = function (child) {
    // Inline function 'kotlin.also' call
    var this_0 = new ChildHandleNode(child);
    this_0.f1r_1 = this;
    var node = this_0;
    var tmp$ret$2;
    $l$block_1: {
      // Inline function 'kotlinx.coroutines.JobSupport.tryPutNodeIntoList' call
      // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
      while (true) {
        var state = this.c1m();
        if (state instanceof Empty) {
          if (state.s1t_1) {
            if (this.c1l_1.atomicfu$compareAndSet(state, node)) {
              tmp$ret$2 = true;
              break $l$block_1;
            }
          } else {
            JobSupport$promoteEmptyToNodeList(this, state);
          }
        } else {
          if (!(state == null) && isInterface(state, Incomplete)) {
            var list = state.h1r();
            if (list == null) {
              JobSupport$promoteSingleToNodeList(this, state instanceof JobNode ? state : THROW_CCE());
            } else {
              var addedBeforeCancellation = list.l1r(node, 7);
              var tmp;
              if (addedBeforeCancellation) {
                tmp = true;
              } else {
                var addedBeforeCompletion = list.l1r(node, 3);
                var latestState = this.c1m();
                var tmp_0;
                if (latestState instanceof JobSupport$Finishing) {
                  tmp_0 = latestState.w1t();
                } else {
                  // Inline function 'kotlinx.coroutines.assert' call
                  var tmp0_safe_receiver = latestState instanceof CompletedExceptionally ? latestState : null;
                  tmp_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1l_1;
                }
                var rootCause = tmp_0;
                node.t1o(rootCause);
                var tmp_1;
                if (addedBeforeCompletion) {
                  // Inline function 'kotlinx.coroutines.assert' call
                  tmp_1 = true;
                } else {
                  return NonDisposableHandle$instance;
                }
                tmp = tmp_1;
              }
              if (tmp) {
                tmp$ret$2 = true;
                break $l$block_1;
              }
            }
          } else {
            tmp$ret$2 = false;
            break $l$block_1;
          }
        }
      }
    }
    var added = tmp$ret$2;
    if (added)
      return node;
    var tmp_2 = this.c1m();
    var tmp0_safe_receiver_0 = tmp_2 instanceof CompletedExceptionally ? tmp_2 : null;
    node.t1o(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.o1l_1);
    return NonDisposableHandle$instance;
  };
  protoOf(JobSupport).u1l = function (exception) {
    throw exception;
  };
  protoOf(JobSupport).b1n = function (cause) {
  };
  protoOf(JobSupport).c1n = function () {
    return false;
  };
  protoOf(JobSupport).d1n = function () {
    return true;
  };
  protoOf(JobSupport).e1n = function (exception) {
    return false;
  };
  protoOf(JobSupport).n1l = function (state) {
  };
  protoOf(JobSupport).t1l = function (state) {
  };
  protoOf(JobSupport).toString = function () {
    return this.f1n() + '@' + get_hexAddress(this);
  };
  protoOf(JobSupport).f1n = function () {
    return this.v1l() + '{' + JobSupport$stateString(this, this.c1m()) + '}';
  };
  protoOf(JobSupport).v1l = function () {
    return get_classSimpleName(this);
  };
  protoOf(JobSupport).g1n = function ($completion) {
    $l$loop: while (true) {
      var state = this.c1m();
      if (!(!(state == null) && isInterface(state, Incomplete))) {
        if (state instanceof CompletedExceptionally) {
          // Inline function 'kotlinx.coroutines.internal.recoverAndThrow' call
          throw state.o1l_1;
        }
        return unboxState(state);
      }
      if (JobSupport$startInternal(this, state) >= 0)
        break $l$loop;
    }
    return JobSupport$awaitSuspend(this, $completion);
  };
  var JobImpl$static_init_state;
  function JobImpl$static_init() {
    var state = JobImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JobImpl);
    }
    JobImpl$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      JobImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function handlesExceptionF($this) {
    var tmp = $this.b1m();
    var tmp0_safe_receiver = tmp instanceof ChildHandleNode ? tmp : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.g1r();
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var parentJob = tmp_0;
    while (true) {
      if (parentJob.d1n())
        return true;
      var tmp_1 = parentJob.b1m();
      var tmp2_safe_receiver = tmp_1 instanceof ChildHandleNode ? tmp_1 : null;
      var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.g1r();
      var tmp_2;
      if (tmp3_elvis_lhs == null) {
        return false;
      } else {
        tmp_2 = tmp3_elvis_lhs;
      }
      parentJob = tmp_2;
    }
  }
  function JobImpl(parent) {
    JobImpl$static_init();
    JobSupport.call(this, true);
    this.e1l(parent);
    this.v1u_1 = handlesExceptionF(this);
  }
  protoOf(JobImpl).q1m = function () {
    return true;
  };
  protoOf(JobImpl).d1n = function () {
    return this.v1u_1;
  };
  protoOf(JobImpl).b1s = function () {
    return this.z1m(Unit$instance);
  };
  protoOf(JobImpl).a1s = function (exception) {
    return this.z1m(new CompletedExceptionally(exception));
  };
  function Empty(isActive) {
    this.s1t_1 = isActive;
  }
  protoOf(Empty).j1l = function () {
    return this.s1t_1;
  };
  protoOf(Empty).h1r = function () {
    return null;
  };
  protoOf(Empty).toString = function () {
    return 'Empty{' + (this.s1t_1 ? 'Active' : 'New') + '}';
  };
  function Incomplete() {
  }
  function NodeList() {
    LockFreeLinkedListHead.call(this);
  }
  protoOf(NodeList).j1l = function () {
    return true;
  };
  protoOf(NodeList).h1r = function () {
    return this;
  };
  protoOf(NodeList).z1u = function (state) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    this_0.q('List{');
    this_0.q(state);
    this_0.q('}[');
    var first = true;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = this.i1r_1;
    while (!equals(cur, this)) {
      var node = cur;
      if (node instanceof JobNode) {
        if (first) {
          first = false;
        } else
          this_0.q(', ');
        this_0.w(node);
      }
      cur = cur.i1r_1;
    }
    this_0.q(']');
    return this_0.toString();
  };
  protoOf(NodeList).toString = function () {
    return get_DEBUG() ? this.z1u('Active') : protoOf(LockFreeLinkedListHead).toString.call(this);
  };
  function IncompleteStateBox(state) {
    this.j1t_1 = state;
  }
  function boxIncomplete(_this__u8e3s4) {
    _init_properties_JobSupport_kt__68f172();
    var tmp;
    if (!(_this__u8e3s4 == null) && isInterface(_this__u8e3s4, Incomplete)) {
      tmp = new IncompleteStateBox(_this__u8e3s4);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function InactiveNodeList(list) {
    this.r1t_1 = list;
  }
  protoOf(InactiveNodeList).h1r = function () {
    return this.r1t_1;
  };
  protoOf(InactiveNodeList).j1l = function () {
    return false;
  };
  protoOf(InactiveNodeList).toString = function () {
    return get_DEBUG() ? this.r1t_1.z1u('New') : anyToString(this);
  };
  function InvokeOnCompletion(handler) {
    JobNode.call(this);
    this.e1v_1 = handler;
  }
  protoOf(InvokeOnCompletion).b1r = function () {
    return false;
  };
  protoOf(InvokeOnCompletion).t1o = function (cause) {
    return this.e1v_1(cause);
  };
  function InvokeOnCancelling(handler) {
    JobNode.call(this);
    this.j1v_1 = handler;
    this.k1v_1 = atomic$boolean$1(false);
  }
  protoOf(InvokeOnCancelling).b1r = function () {
    return true;
  };
  protoOf(InvokeOnCancelling).t1o = function (cause) {
    if (this.k1v_1.atomicfu$compareAndSet(false, true))
      this.j1v_1(cause);
  };
  function ResumeOnCompletion(continuation) {
    JobNode.call(this);
    this.p1v_1 = continuation;
  }
  protoOf(ResumeOnCompletion).b1r = function () {
    return false;
  };
  protoOf(ResumeOnCompletion).t1o = function (cause) {
    // Inline function 'kotlin.coroutines.resume' call
    var this_0 = this.p1v_1;
    // Inline function 'kotlin.Result$Companion.success' call
    var tmp$ret$1 = Result$__init__impl__6qmjmw(Unit$instance);
    this_0.f9(tmp$ret$1);
    return Unit$instance;
  };
  function ChildHandleNode(childJob) {
    JobNode.call(this);
    this.c1u_1 = childJob;
  }
  protoOf(ChildHandleNode).b1r = function () {
    return true;
  };
  protoOf(ChildHandleNode).t1o = function (cause) {
    return this.c1u_1.u1m(this.g1r());
  };
  protoOf(ChildHandleNode).v1m = function (cause) {
    return this.g1r().v1m(cause);
  };
  function ResumeAwaitOnCompletion(continuation) {
    JobNode.call(this);
    this.u1v_1 = continuation;
  }
  protoOf(ResumeAwaitOnCompletion).b1r = function () {
    return false;
  };
  protoOf(ResumeAwaitOnCompletion).t1o = function (cause) {
    var state = this.g1r().c1m();
    // Inline function 'kotlinx.coroutines.assert' call
    if (state instanceof CompletedExceptionally) {
      var tmp0 = this.u1v_1;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = state.o1l_1;
      var tmp$ret$2 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.f9(tmp$ret$2);
    } else {
      var tmp0_0 = this.u1v_1;
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var value = unboxState(state);
      var tmp$ret$4 = Result$__init__impl__6qmjmw(value);
      tmp0_0.f9(tmp$ret$4);
    }
  };
  var properties_initialized_JobSupport_kt_5iq8a4;
  function _init_properties_JobSupport_kt__68f172() {
    var state = properties_initialized_JobSupport_kt_5iq8a4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JobSupport_kt_5iq8a4 = 0;
    try {
      COMPLETING_ALREADY = new Symbol('COMPLETING_ALREADY');
      COMPLETING_WAITING_CHILDREN = new Symbol('COMPLETING_WAITING_CHILDREN');
      COMPLETING_RETRY = new Symbol('COMPLETING_RETRY');
      TOO_LATE_TO_CANCEL = new Symbol('TOO_LATE_TO_CANCEL');
      SEALED = new Symbol('SEALED');
      EMPTY_NEW = new Empty(false);
      EMPTY_ACTIVE = new Empty(true);
    } catch ($p) {
      var reason = $p;
      properties_initialized_JobSupport_kt_5iq8a4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function JobNode$invoke$ref(p0) {
    return constructCallableReference(function (p0_0) {
      p0.t1o(p0_0);
      return Unit$instance;
    }, 1, 0, 11, 'invoke', [p0]);
  }
  var MainCoroutineDispatcher$static_init_state;
  function MainCoroutineDispatcher$static_init() {
    var state = MainCoroutineDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MainCoroutineDispatcher);
    }
    MainCoroutineDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      MainCoroutineDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MainCoroutineDispatcher() {
    MainCoroutineDispatcher$static_init();
    CoroutineDispatcher.call(this);
  }
  protoOf(MainCoroutineDispatcher).toString = function () {
    var tmp0_elvis_lhs = this.x1v();
    return tmp0_elvis_lhs == null ? get_classSimpleName(this) + '@' + get_hexAddress(this) : tmp0_elvis_lhs;
  };
  protoOf(MainCoroutineDispatcher).x1v = function () {
    var main = Dispatchers$getInstance().c1w();
    if (this === main)
      return 'Dispatchers.Main';
    var tmp;
    try {
      tmp = main.w1v();
    } catch ($p) {
      var tmp_0;
      if ($p instanceof UnsupportedOperationException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var immediate = tmp;
    if (this === immediate)
      return 'Dispatchers.Main.immediate';
    return null;
  };
  function SupervisorJob(parent) {
    parent = parent === VOID ? null : parent;
    return new SupervisorJobImpl(parent);
  }
  var SupervisorJobImpl$static_init_state;
  function SupervisorJobImpl$static_init() {
    var state = SupervisorJobImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SupervisorJobImpl);
    }
    SupervisorJobImpl$static_init_state = 0;
    try {
      JobImpl$static_init();
    } catch ($p) {
      var reason = $p;
      SupervisorJobImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SupervisorJobImpl(parent) {
    SupervisorJobImpl$static_init();
    JobImpl.call(this, parent);
  }
  protoOf(SupervisorJobImpl).v1m = function (cause) {
    return false;
  };
  function withTimeoutOrNull(timeMillis, block, $completion) {
    return (new $withTimeoutOrNullCOROUTINE$(timeMillis, block, $completion)).c9();
  }
  function TimeoutCancellationException(message, coroutine) {
    CancellationException$CancellationException_init_$Init$(message, this);
    captureStack(this, TimeoutCancellationException);
    this.r1w_1 = coroutine;
  }
  protoOf(TimeoutCancellationException).k1s = function () {
    var tmp0_elvis_lhs = this.message;
    // Inline function 'kotlin.also' call
    var this_0 = new TimeoutCancellationException(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, this.r1w_1);
    initCause(this_0, this);
    return this_0;
  };
  var TimeoutCoroutine$static_init_state;
  function TimeoutCoroutine$static_init() {
    var state = TimeoutCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TimeoutCoroutine);
    }
    TimeoutCoroutine$static_init_state = 0;
    try {
      ScopeCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      TimeoutCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function TimeoutCoroutine(time, uCont) {
    TimeoutCoroutine$static_init();
    ScopeCoroutine.call(this, uCont.a9(), uCont);
    this.w1w_1 = time;
  }
  protoOf(TimeoutCoroutine).t1q = function () {
    var delay = get_delay(this.h1l_1);
    var tmp0_safe_receiver = this.h1l_1.h9(CoroutineName$Key$instance);
    var name = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j1s_1;
    this.w1m(TimeoutCancellationException_0(this.w1w_1, delay, this, name));
  };
  protoOf(TimeoutCoroutine).v1l = function () {
    return protoOf(ScopeCoroutine).v1l.call(this) + '(timeMillis=' + this.w1w_1.toString() + ')';
  };
  function setupTimeout(coroutine, block) {
    var cont = coroutine.a1x_1;
    var context = cont.a9();
    disposeOnCompletion(coroutine, get_delay(context).m1s(coroutine.w1w_1, coroutine, coroutine.h1l_1));
    return startUndispatchedOrReturnIgnoreTimeout(coroutine, coroutine, block);
  }
  function TimeoutCancellationException_0(time, delay, coroutine, coroutineName) {
    var tmp0_safe_receiver = isInterface(delay, DelayWithTimeoutDiagnostics) ? delay : null;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.time.Duration$Companion.milliseconds' call
      Duration$Companion$getInstance();
      var tmp$ret$0 = toDuration(time, DurationUnit$MILLISECONDS$getInstance());
      tmp = tmp0_safe_receiver.n1s(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp;
    var baseMessage = tmp1_elvis_lhs == null ? 'Timed out waiting for ' + time.toString() + ' ms' : tmp1_elvis_lhs;
    var tmp_0;
    if (!(coroutineName == null)) {
      // Inline function 'kotlin.text.replaceFirstChar' call
      var tmp_1;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(baseMessage) > 0) {
        // Inline function 'kotlin.text.lowercaseChar' call
        // Inline function 'kotlin.text.lowercase' call
        var this_0 = charCodeAt(baseMessage, 0);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$5 = toString_1(this_0).toLowerCase();
        var tmp0 = charCodeAt(tmp$ret$5, 0);
        // Inline function 'kotlin.text.plus' call
        var other = substring(baseMessage, 1);
        tmp_1 = toString_1(tmp0) + other;
      } else {
        tmp_1 = baseMessage;
      }
      tmp_0 = 'Coroutine "' + coroutineName + '" ' + tmp_1;
    } else {
      tmp_0 = baseMessage;
    }
    var message = tmp_0;
    return new TimeoutCancellationException(message, coroutine);
  }
  function $withTimeoutOrNullCOROUTINE$(timeMillis, block, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o1w_1 = timeMillis;
    this.p1w_1 = block;
  }
  protoOf($withTimeoutOrNullCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 3;
            if (this.o1w_1 <= 0n)
              return null;
            this.q1w_1 = {_v: null};
            this.v8_1 = 2;
            this.u8_1 = 1;
            var timeoutCoroutine = new TimeoutCoroutine(this.o1w_1, this);
            this.q1w_1._v = timeoutCoroutine;
            suspendResult = returnIfSuspended(setupTimeout(timeoutCoroutine, this.p1w_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            this.v8_1 = 3;
            if (this.x8_1 instanceof TimeoutCancellationException) {
              var e = this.x8_1;
              if (e.r1w_1 === this.q1w_1._v) {
                return null;
              }
              throw e;
            } else {
              throw this.x8_1;
            }

          case 3:
            throw this.x8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.v8_1 === 3) {
          throw e_0;
        } else {
          this.u8_1 = this.v8_1;
          this.x8_1 = e_0;
        }
      }
     while (true);
  };
  var Unconfined$static_init_state;
  function Unconfined$static_init() {
    var state = Unconfined$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Unconfined);
    }
    Unconfined$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      Unconfined$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Unconfined$instance;
  function Unconfined$getInstance() {
    Unconfined$static_init();
    if (Unconfined$instance == null)
      new Unconfined();
    return Unconfined$instance;
  }
  function Unconfined() {
    Unconfined$instance = this;
    Unconfined$static_init();
    CoroutineDispatcher.call(this);
  }
  protoOf(Unconfined).d1s = function (context) {
    return false;
  };
  protoOf(Unconfined).e1s = function (context, block) {
    var yieldContext = context.h9(YieldContext$Key$instance);
    if (!(yieldContext == null)) {
      yieldContext.e1x_1 = true;
      return Unit$instance;
    }
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('Dispatchers.Unconfined.dispatch function can only be used by the yield function. If you wrap Unconfined dispatcher in your code, make sure you properly delegate isDispatchNeeded and dispatch calls.');
  };
  protoOf(Unconfined).toString = function () {
    return 'Dispatchers.Unconfined';
  };
  var YieldContext$Key$instance;
  function YieldContext$Key() {
  }
  function Waiter() {
  }
  var BufferOverflow$static_init_state;
  function BufferOverflow$static_init() {
    var state = BufferOverflow$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(BufferOverflow);
    }
    BufferOverflow$static_init_state = 0;
    try {
      BufferOverflow$SUSPEND$instance = new BufferOverflow('SUSPEND', 0);
      BufferOverflow$DROP_OLDEST$instance = new BufferOverflow('DROP_OLDEST', 1);
      BufferOverflow$DROP_LATEST$instance = new BufferOverflow('DROP_LATEST', 2);
    } catch ($p) {
      var reason = $p;
      BufferOverflow$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var BufferOverflow$SUSPEND$instance;
  var BufferOverflow$DROP_OLDEST$instance;
  var BufferOverflow$DROP_LATEST$instance;
  function BufferOverflow$SUSPEND$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$SUSPEND$instance;
  }
  function BufferOverflow$DROP_OLDEST$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$DROP_OLDEST$instance;
  }
  function BufferOverflow$DROP_LATEST$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$DROP_LATEST$instance;
  }
  function BufferOverflow(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function get_NULL_SEGMENT() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NULL_SEGMENT;
  }
  var NULL_SEGMENT;
  function get_SEGMENT_SIZE() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SEGMENT_SIZE;
  }
  var SEGMENT_SIZE;
  function get_EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS;
  }
  var EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS;
  function get_BUFFERED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return BUFFERED;
  }
  var BUFFERED;
  function get_IN_BUFFER() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return IN_BUFFER;
  }
  var IN_BUFFER;
  function get_RESUMING_BY_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return RESUMING_BY_RCV;
  }
  var RESUMING_BY_RCV;
  function get_RESUMING_BY_EB() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return RESUMING_BY_EB;
  }
  var RESUMING_BY_EB;
  function get_POISONED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return POISONED;
  }
  var POISONED;
  function get_DONE_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return DONE_RCV;
  }
  var DONE_RCV;
  function get_INTERRUPTED_SEND() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return INTERRUPTED_SEND;
  }
  var INTERRUPTED_SEND;
  function get_INTERRUPTED_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return INTERRUPTED_RCV;
  }
  var INTERRUPTED_RCV;
  function get_CHANNEL_CLOSED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CHANNEL_CLOSED;
  }
  var CHANNEL_CLOSED;
  function get_SUSPEND() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SUSPEND;
  }
  var SUSPEND;
  function get_SUSPEND_NO_WAITER() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SUSPEND_NO_WAITER;
  }
  var SUSPEND_NO_WAITER;
  function get_FAILED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return FAILED;
  }
  var FAILED;
  function get_NO_RECEIVE_RESULT() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NO_RECEIVE_RESULT;
  }
  var NO_RECEIVE_RESULT;
  function get_CLOSE_HANDLER_CLOSED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CLOSE_HANDLER_CLOSED;
  }
  var CLOSE_HANDLER_CLOSED;
  function get_CLOSE_HANDLER_INVOKED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CLOSE_HANDLER_INVOKED;
  }
  var CLOSE_HANDLER_INVOKED;
  function get_NO_CLOSE_CAUSE() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NO_CLOSE_CAUSE;
  }
  var NO_CLOSE_CAUSE;
  function ChannelSegment$setElementLazy($this, index, value) {
    // Inline function 'kotlinx.atomicfu.AtomicRef.lazySet' call
    $this.k1x_1.atomicfu$get(imul(index, 2)).kotlinx$atomicfu$value = value;
  }
  function ChannelSegment(id, prev, channel, pointers) {
    Segment.call(this, id, prev, pointers);
    this.j1x_1 = channel;
    this.k1x_1 = atomicfu$AtomicRefArray$ofNulls(imul(get_SEGMENT_SIZE(), 2));
  }
  protoOf(ChannelSegment).l1x = function () {
    return ensureNotNull(this.j1x_1);
  };
  protoOf(ChannelSegment).m1x = function () {
    return get_SEGMENT_SIZE();
  };
  protoOf(ChannelSegment).n1x = function (index, element) {
    ChannelSegment$setElementLazy(this, index, element);
  };
  protoOf(ChannelSegment).o1x = function (index) {
    return this.k1x_1.atomicfu$get(imul(index, 2)).kotlinx$atomicfu$value;
  };
  protoOf(ChannelSegment).p1x = function (index) {
    // Inline function 'kotlin.also' call
    var this_0 = this.o1x(index);
    this.q1x(index);
    return this_0;
  };
  protoOf(ChannelSegment).q1x = function (index) {
    ChannelSegment$setElementLazy(this, index, null);
  };
  protoOf(ChannelSegment).r1x = function (index) {
    return this.k1x_1.atomicfu$get(imul(index, 2) + 1 | 0).kotlinx$atomicfu$value;
  };
  protoOf(ChannelSegment).s1x = function (index, value) {
    this.k1x_1.atomicfu$get(imul(index, 2) + 1 | 0).kotlinx$atomicfu$value = value;
  };
  protoOf(ChannelSegment).t1x = function (index, from, to) {
    return this.k1x_1.atomicfu$get(imul(index, 2) + 1 | 0).atomicfu$compareAndSet(from, to);
  };
  protoOf(ChannelSegment).u1x = function (index, update) {
    return this.k1x_1.atomicfu$get(imul(index, 2) + 1 | 0).atomicfu$getAndSet(update);
  };
  protoOf(ChannelSegment).l1p = function (index, cause, context) {
    var isSender = index >= get_SEGMENT_SIZE();
    var index_0 = isSender ? index - get_SEGMENT_SIZE() | 0 : index;
    var element = this.o1x(index_0);
    $l$loop: while (true) {
      var cur = this.r1x(index_0);
      var tmp;
      if (!(cur == null) && isInterface(cur, Waiter)) {
        tmp = true;
      } else {
        tmp = cur instanceof WaiterEB;
      }
      if (tmp) {
        var update = isSender ? get_INTERRUPTED_SEND() : get_INTERRUPTED_RCV();
        if (this.t1x(index_0, cur, update)) {
          this.q1x(index_0);
          this.h1y(index_0, !isSender);
          if (isSender) {
            var tmp0_safe_receiver = this.l1x().w1x_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              callUndeliveredElement(tmp0_safe_receiver, element, context);
            }
          }
          return Unit$instance;
        }
      } else {
        if (cur === get_INTERRUPTED_SEND() || cur === get_INTERRUPTED_RCV()) {
          this.q1x(index_0);
          if (isSender) {
            var tmp1_safe_receiver = this.l1x().w1x_1;
            if (tmp1_safe_receiver == null)
              null;
            else {
              callUndeliveredElement(tmp1_safe_receiver, element, context);
            }
          }
          return Unit$instance;
        } else {
          if (cur === get_RESUMING_BY_EB() || cur === get_RESUMING_BY_RCV())
            continue $l$loop;
          else {
            if (cur === get_DONE_RCV() || cur === get_BUFFERED())
              return Unit$instance;
            else {
              if (cur === get_CHANNEL_CLOSED())
                return Unit$instance;
              else {
                // Inline function 'kotlin.error' call
                var message = 'unexpected state: ' + toString_0(cur);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }
        }
      }
    }
  };
  protoOf(ChannelSegment).h1y = function (index, receiver) {
    if (receiver) {
      var tmp = this.l1x();
      var tmp0 = this.j1p_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      // Inline function 'kotlin.Long.plus' call
      var this_0 = multiply(tmp0, fromInt(other));
      var tmp$ret$1 = add(this_0, fromInt(index));
      tmp.i1y(tmp$ret$1);
    }
    this.j1y();
  };
  function BufferedChannel$BufferedChannelIterator$onClosedHasNext($this) {
    $this.v1y_1 = get_CHANNEL_CLOSED();
    var tmp0_elvis_lhs = $this.x1y_1.y1y();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var cause = tmp;
    throw recoverStackTrace_0(cause);
  }
  function BufferedChannel$BufferedChannelIterator$hasNextOnNoWaiterSuspend($this, segment, index, r, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      $this.w1y_1 = cancellable;
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImplOnNoWaiter' call
      var this_0 = $this.x1y_1;
      var updCellResult = BufferedChannel$updateCellReceive(this_0, segment, index, r, $this);
      if (updCellResult === get_SUSPEND()) {
        BufferedChannel$prepareReceiverForSuspension(this_0, $this, segment, index);
      } else if (updCellResult === get_FAILED()) {
        if (r < this_0.z1y()) {
          segment.t1y();
        }
        $l$block_0: {
          // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImpl' call
          var segment_0 = this_0.c1y_1.kotlinx$atomicfu$value;
          $l$loop_0: while (true) {
            if (this_0.a1z()) {
              BufferedChannel$BufferedChannelIterator$onClosedHasNextNoWaiterSuspend($this);
              break $l$block_0;
            }
            var r_0 = this_0.y1x_1.atomicfu$getAndIncrement$long();
            // Inline function 'kotlin.Long.div' call
            var other = get_SEGMENT_SIZE();
            var id = divide(r_0, fromInt(other));
            // Inline function 'kotlin.Long.rem' call
            var other_0 = get_SEGMENT_SIZE();
            var tmp$ret$6 = modulo(r_0, fromInt(other_0));
            var i = convertToInt(tmp$ret$6);
            if (!(segment_0.j1p_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this_0, id, segment_0);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                continue $l$loop_0;
              } else {
                tmp = tmp0_elvis_lhs;
              }
              segment_0 = tmp;
            }
            var updCellResult_0 = BufferedChannel$updateCellReceive(this_0, segment_0, i, r_0, $this);
            if (updCellResult_0 === get_SUSPEND()) {
              var tmp1_safe_receiver = !($this == null) && isInterface($this, Waiter) ? $this : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this_0, tmp1_safe_receiver, segment_0, i);
              }
            } else if (updCellResult_0 === get_FAILED()) {
              if (r_0 < this_0.z1y()) {
                segment_0.t1y();
              }
              continue $l$loop_0;
            } else if (updCellResult_0 === get_SUSPEND_NO_WAITER()) {
              // Inline function 'kotlin.error' call
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              segment_0.t1y();
              $this.v1y_1 = updCellResult_0;
              $this.w1y_1 = null;
              var tmp0_safe_receiver = $this.x1y_1.w1x_1;
              cancellable.k1o(true, tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun($this.x1y_1, tmp0_safe_receiver, updCellResult_0));
            }
            break $l$block_0;
          }
        }
      } else {
        segment.t1y();
        $this.v1y_1 = updCellResult;
        $this.w1y_1 = null;
        var tmp0_safe_receiver_0 = $this.x1y_1.w1x_1;
        cancellable.k1o(true, tmp0_safe_receiver_0 == null ? null : BufferedChannel$bindCancellationFun($this.x1y_1, tmp0_safe_receiver_0, updCellResult));
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.g1q();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.f1q();
  }
  function BufferedChannel$BufferedChannelIterator$onClosedHasNextNoWaiterSuspend($this) {
    var cont = ensureNotNull($this.w1y_1);
    $this.w1y_1 = null;
    $this.v1y_1 = get_CHANNEL_CLOSED();
    var cause = $this.x1y_1.y1y();
    if (cause == null) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      cont.f9(tmp$ret$1);
    } else {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(cause, cont);
      var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
      cont.f9(tmp$ret$3);
    }
  }
  function BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j1z_1 = _this__u8e3s4;
  }
  protoOf(BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 8;
            if (!(this.j1z_1.v1y_1 === get_NO_RECEIVE_RESULT()) && !(this.j1z_1.v1y_1 === get_CHANNEL_CLOSED())) {
              this.k1z_1 = true;
              this.u8_1 = 11;
              continue $sm;
            } else {
              this.u1z_1 = this.j1z_1.x1y_1;
              this.t1z_1 = null;
              this.u8_1 = 1;
              continue $sm;
            }

          case 1:
            this.q1z_1 = this.u1z_1;
            this.r1z_1 = this.t1z_1;
            this.n1z_1 = this.q1z_1.c1y_1.kotlinx$atomicfu$value;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.u8_1 = 9;
              continue $sm;
            }

            if (this.q1z_1.a1z()) {
              this.l1z_1 = BufferedChannel$BufferedChannelIterator$onClosedHasNext(this.j1z_1);
              this.u8_1 = 10;
              continue $sm;
            } else {
              this.u8_1 = 3;
              continue $sm;
            }

          case 3:
            this.o1z_1 = this.q1z_1.y1x_1.atomicfu$getAndIncrement$long();
            var tmp0 = this.o1z_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.o1z_1;
            var other_0 = get_SEGMENT_SIZE();
            this.p1z_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!(this.n1z_1.j1p_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this.q1z_1, id, this.n1z_1);
              if (tmp0_elvis_lhs == null) {
                this.u8_1 = 2;
                continue $sm;
              } else {
                this.s1z_1 = tmp0_elvis_lhs;
                this.u8_1 = 4;
                continue $sm;
              }
            } else {
              this.u8_1 = 5;
              continue $sm;
            }

          case 4:
            this.n1z_1 = this.s1z_1;
            this.u8_1 = 5;
            continue $sm;
          case 5:
            var updCellResult = BufferedChannel$updateCellReceive(this.q1z_1, this.n1z_1, this.p1z_1, this.o1z_1, this.r1z_1);
            if (updCellResult === get_SUSPEND()) {
              var tmp_0 = this.r1z_1;
              var tmp1_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this.q1z_1, tmp1_safe_receiver, this.n1z_1, this.p1z_1);
              }
              this.n1z_1;
              this.p1z_1;
              this.o1z_1;
              var message = 'unreachable';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              if (updCellResult === get_FAILED()) {
                if (this.o1z_1 < this.q1z_1.z1y()) {
                  this.n1z_1.t1y();
                }
                this.u8_1 = 2;
                continue $sm;
              } else {
                if (updCellResult === get_SUSPEND_NO_WAITER()) {
                  var tmp0_1 = this.n1z_1;
                  var tmp2 = this.p1z_1;
                  var r = this.o1z_1;
                  this.u8_1 = 6;
                  suspendResult = BufferedChannel$BufferedChannelIterator$hasNextOnNoWaiterSuspend(this.j1z_1, tmp0_1, tmp2, r, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.n1z_1.t1y();
                  this.j1z_1.v1y_1 = updCellResult;
                  this.m1z_1 = true;
                  this.u8_1 = 7;
                  continue $sm;
                }
              }
            }

          case 6:
            return suspendResult;
          case 7:
            this.l1z_1 = this.m1z_1;
            this.u8_1 = 10;
            continue $sm;
          case 8:
            throw this.x8_1;
          case 9:
            if (false) {
              this.u8_1 = 1;
              continue $sm;
            }

            this.u8_1 = 10;
            continue $sm;
          case 10:
            this.k1z_1 = this.l1z_1;
            this.u8_1 = 11;
            continue $sm;
          case 11:
            return this.k1z_1;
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
  function BufferedChannel$_get_bufferEndCounter__5q9ugm($this) {
    return $this.z1x_1.kotlinx$atomicfu$value;
  }
  function BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this) {
    // Inline function 'kotlin.let' call
    var it = BufferedChannel$_get_bufferEndCounter__5q9ugm($this);
    return it === 0n || it === 9223372036854775807n;
  }
  function BufferedChannel$onClosedSend($this, element, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.x1p();
    $l$block: {
      var tmp0_safe_receiver = $this.w1x_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        addSuppressed(tmp1_safe_receiver, $this.v1z());
        // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = recoverStackTrace(tmp1_safe_receiver, cancellable);
        var tmp$ret$5 = Result$__init__impl__6qmjmw(createFailure(exception));
        cancellable.f9(tmp$ret$5);
        break $l$block;
      }
      // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
      var exception_0 = $this.v1z();
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception_1 = recoverStackTrace(exception_0, cancellable);
      var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(exception_1));
      cancellable.f9(tmp$ret$7);
    }
    return cancellable.f1q();
  }
  function BufferedChannel$sendOnNoWaiterSuspend($this, segment, index, element, s, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImplOnNoWaiter' call
      switch (BufferedChannel$updateCellSend($this, segment, index, element, s, cancellable, false)) {
        case 0:
          segment.t1y();
          // Inline function 'kotlin.coroutines.resume' call

          // Inline function 'kotlin.Result$Companion.success' call

          var tmp$ret$5 = Result$__init__impl__6qmjmw(Unit$instance);
          cancellable.f9(tmp$ret$5);
          break;
        case 1:
          // Inline function 'kotlin.coroutines.resume' call

          // Inline function 'kotlin.Result$Companion.success' call

          var tmp$ret$8 = Result$__init__impl__6qmjmw(Unit$instance);
          cancellable.f9(tmp$ret$8);
          break;
        case 2:
          BufferedChannel$prepareSenderForSuspension($this, cancellable, segment, index);
          break;
        case 4:
          if (s < $this.w1z()) {
            segment.t1y();
          }

          BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
          break;
        case 5:
          segment.t1y();
          $l$block_5: {
            // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
            var segment_0 = BufferedChannel$access$_get_sendSegment__wdza2u($this).kotlinx$atomicfu$value;
            $l$loop_0: while (true) {
              var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this).atomicfu$getAndIncrement$long();
              // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
              var s_0 = sendersAndCloseStatusCur & 1152921504606846975n;
              var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, sendersAndCloseStatusCur);
              // Inline function 'kotlin.Long.div' call
              var other = get_SEGMENT_SIZE();
              var id = divide(s_0, fromInt(other));
              // Inline function 'kotlin.Long.rem' call
              var other_0 = get_SEGMENT_SIZE();
              var tmp$ret$13 = modulo(s_0, fromInt(other_0));
              var i = convertToInt(tmp$ret$13);
              if (!(segment_0.j1p_1 === id)) {
                var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend($this, id, segment_0);
                var tmp;
                if (tmp0_elvis_lhs == null) {
                  if (closed) {
                    BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                    break $l$block_5;
                  } else {
                    continue $l$loop_0;
                  }
                } else {
                  tmp = tmp0_elvis_lhs;
                }
                segment_0 = tmp;
              }
              switch (BufferedChannel$access$updateCellSend($this, segment_0, i, element, s_0, cancellable, closed)) {
                case 0:
                  segment_0.t1y();
                  // Inline function 'kotlin.coroutines.resume' call

                  // Inline function 'kotlin.Result$Companion.success' call

                  var tmp$ret$17 = Result$__init__impl__6qmjmw(Unit$instance);
                  cancellable.f9(tmp$ret$17);
                  break $l$block_5;
                case 1:
                  // Inline function 'kotlin.coroutines.resume' call

                  // Inline function 'kotlin.Result$Companion.success' call

                  var tmp$ret$20 = Result$__init__impl__6qmjmw(Unit$instance);
                  cancellable.f9(tmp$ret$20);
                  break $l$block_5;
                case 2:
                  if (closed) {
                    segment_0.j1y();
                    BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                    break $l$block_5;
                  }

                  var tmp2_safe_receiver = !(cancellable == null) && isInterface(cancellable, Waiter) ? cancellable : null;
                  if (tmp2_safe_receiver == null)
                    null;
                  else {
                    BufferedChannel$access$prepareSenderForSuspension($this, tmp2_safe_receiver, segment_0, i);
                  }

                  break $l$block_5;
                case 4:
                  if (s_0 < $this.w1z()) {
                    segment_0.t1y();
                  }

                  BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                  break $l$block_5;
                case 5:
                  segment_0.t1y();
                  continue $l$loop_0;
                case 3:
                  // Inline function 'kotlin.error' call

                  var message = 'unexpected';
                  throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }

          break;
        default:
          // Inline function 'kotlin.error' call

          var message_0 = 'unexpected';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.g1q();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.f1q();
  }
  function BufferedChannel$prepareSenderForSuspension($this, $receiver, segment, index) {
    $receiver.m1q(segment, index + get_SEGMENT_SIZE() | 0);
  }
  function BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cont) {
    var tmp0_safe_receiver = $this.w1x_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      callUndeliveredElement(tmp0_safe_receiver, element, cont.a9());
    }
    // Inline function 'kotlin.coroutines.resumeWithException' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var exception = recoverStackTrace($this.v1z(), cont);
    var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
    cont.f9(tmp$ret$1);
  }
  function BufferedChannel$SendBroadcast() {
  }
  function BufferedChannel$updateCellSend($this, segment, index, element, s, waiter, closed) {
    segment.n1x(index, element);
    if (closed)
      return BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed);
    var state = segment.r1x(index);
    if (state === null) {
      if (BufferedChannel$bufferOrRendezvousSend($this, s)) {
        if (segment.t1x(index, null, get_BUFFERED())) {
          return 1;
        }
      } else {
        if (waiter == null) {
          return 3;
        } else {
          if (segment.t1x(index, null, waiter))
            return 2;
        }
      }
    } else {
      if (isInterface(state, Waiter)) {
        segment.q1x(index);
        var tmp;
        if (BufferedChannel$tryResumeReceiver($this, state, element)) {
          segment.s1x(index, get_DONE_RCV());
          $this.x1z();
          tmp = 0;
        } else {
          if (!(segment.u1x(index, get_INTERRUPTED_RCV()) === get_INTERRUPTED_RCV())) {
            segment.h1y(index, true);
          }
          tmp = 5;
        }
        return tmp;
      }
    }
    return BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed);
  }
  function BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed) {
    while (true) {
      var state = segment.r1x(index);
      if (state === null) {
        if (BufferedChannel$bufferOrRendezvousSend($this, s) && !closed) {
          if (segment.t1x(index, null, get_BUFFERED())) {
            return 1;
          }
        } else {
          if (closed) {
            if (segment.t1x(index, null, get_INTERRUPTED_SEND())) {
              segment.h1y(index, false);
              return 4;
            }
          } else if (waiter == null)
            return 3;
          else if (segment.t1x(index, null, waiter))
            return 2;
        }
      } else if (state === get_IN_BUFFER()) {
        if (segment.t1x(index, state, get_BUFFERED())) {
          return 1;
        }
      } else if (state === get_INTERRUPTED_RCV()) {
        segment.q1x(index);
        return 5;
      } else if (state === get_POISONED()) {
        segment.q1x(index);
        return 5;
      } else if (state === get_CHANNEL_CLOSED()) {
        segment.q1x(index);
        BufferedChannel$completeCloseOrCancel($this);
        return 4;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        segment.q1x(index);
        var tmp;
        if (state instanceof WaiterEB) {
          tmp = state.y1z_1;
        } else {
          tmp = state;
        }
        var receiver = tmp;
        var tmp_0;
        if (BufferedChannel$tryResumeReceiver($this, receiver, element)) {
          segment.s1x(index, get_DONE_RCV());
          $this.x1z();
          tmp_0 = 0;
        } else {
          if (!(segment.u1x(index, get_INTERRUPTED_RCV()) === get_INTERRUPTED_RCV())) {
            segment.h1y(index, true);
          }
          tmp_0 = 5;
        }
        return tmp_0;
      }
    }
  }
  function shouldSendSuspend0($this, curSendersAndCloseStatus) {
    if (BufferedChannel$_get_isClosedForSend0__oalsbu($this, curSendersAndCloseStatus))
      return false;
    // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
    var tmp$ret$0 = curSendersAndCloseStatus & 1152921504606846975n;
    return !BufferedChannel$bufferOrRendezvousSend($this, tmp$ret$0);
  }
  function BufferedChannel$bufferOrRendezvousSend($this, curSenders) {
    var tmp;
    if (curSenders < BufferedChannel$_get_bufferEndCounter__5q9ugm($this)) {
      tmp = true;
    } else {
      var tmp0 = $this.w1z();
      // Inline function 'kotlin.Long.plus' call
      var other = $this.v1x_1;
      tmp = curSenders < add(tmp0, fromInt(other));
    }
    return tmp;
  }
  function BufferedChannel$tryResumeReceiver($this, $receiver, element) {
    var tmp;
    if (isInterface($receiver, SelectInstance)) {
      tmp = $receiver.d20($this, element);
    } else {
      if ($receiver instanceof ReceiveCatching) {
        if (!($receiver instanceof ReceiveCatching))
          THROW_CCE();
        var tmp_0 = ChannelResult$Companion$getInstance().b20(element);
        var tmp1_safe_receiver = $this.w1x_1;
        tmp = tryResume0($receiver.c20_1, new ChannelResult(tmp_0), tmp1_safe_receiver == null ? null : BufferedChannel$bindCancellationFunResult($this, tmp1_safe_receiver));
      } else {
        if ($receiver instanceof BufferedChannel$BufferedChannelIterator) {
          if (!($receiver instanceof BufferedChannel$BufferedChannelIterator))
            THROW_CCE();
          tmp = $receiver.z1z(element);
        } else {
          if (isInterface($receiver, CancellableContinuation)) {
            if (!isInterface($receiver, CancellableContinuation))
              THROW_CCE();
            var tmp2_safe_receiver = $this.w1x_1;
            tmp = tryResume0($receiver, element, tmp2_safe_receiver == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp2_safe_receiver));
          } else {
            // Inline function 'kotlin.error' call
            var message = 'Unexpected receiver type: ' + toString($receiver);
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
          }
        }
      }
    }
    return tmp;
  }
  function BufferedChannel$receiveOnNoWaiterSuspend($this, segment, index, r, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImplOnNoWaiter' call
      var updCellResult = BufferedChannel$updateCellReceive($this, segment, index, r, cancellable);
      if (updCellResult === get_SUSPEND()) {
        BufferedChannel$prepareReceiverForSuspension($this, cancellable, segment, index);
      } else if (updCellResult === get_FAILED()) {
        if (r < $this.z1y()) {
          segment.t1y();
        }
        $l$block_0: {
          // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImpl' call
          var segment_0 = $this.c1y_1.kotlinx$atomicfu$value;
          $l$loop_0: while (true) {
            if ($this.a1z()) {
              BufferedChannel$onClosedReceiveOnNoWaiterSuspend($this, cancellable);
              break $l$block_0;
            }
            var r_0 = $this.y1x_1.atomicfu$getAndIncrement$long();
            // Inline function 'kotlin.Long.div' call
            var other = get_SEGMENT_SIZE();
            var id = divide(r_0, fromInt(other));
            // Inline function 'kotlin.Long.rem' call
            var other_0 = get_SEGMENT_SIZE();
            var tmp$ret$6 = modulo(r_0, fromInt(other_0));
            var i = convertToInt(tmp$ret$6);
            if (!(segment_0.j1p_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive($this, id, segment_0);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                continue $l$loop_0;
              } else {
                tmp = tmp0_elvis_lhs;
              }
              segment_0 = tmp;
            }
            var updCellResult_0 = BufferedChannel$updateCellReceive($this, segment_0, i, r_0, cancellable);
            if (updCellResult_0 === get_SUSPEND()) {
              var tmp1_safe_receiver = !(cancellable == null) && isInterface(cancellable, Waiter) ? cancellable : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension($this, tmp1_safe_receiver, segment_0, i);
              }
            } else if (updCellResult_0 === get_FAILED()) {
              if (r_0 < $this.z1y()) {
                segment_0.t1y();
              }
              continue $l$loop_0;
            } else if (updCellResult_0 === get_SUSPEND_NO_WAITER()) {
              // Inline function 'kotlin.error' call
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              segment_0.t1y();
              var tmp0_safe_receiver = $this.w1x_1;
              var onCancellation = tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp0_safe_receiver);
              cancellable.k1o(updCellResult_0, onCancellation);
            }
            break $l$block_0;
          }
        }
      } else {
        segment.t1y();
        var tmp0_safe_receiver_0 = $this.w1x_1;
        var onCancellation_0 = tmp0_safe_receiver_0 == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp0_safe_receiver_0);
        cancellable.k1o(updCellResult, onCancellation_0);
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.g1q();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.f1q();
  }
  function BufferedChannel$prepareReceiverForSuspension($this, $receiver, segment, index) {
    $this.e20();
    $receiver.m1q(segment, index);
  }
  function BufferedChannel$onClosedReceiveOnNoWaiterSuspend($this, cont) {
    // Inline function 'kotlin.coroutines.resumeWithException' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var exception = BufferedChannel$_get_receiveException__j1u4e9($this);
    var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
    cont.f9(tmp$ret$1);
  }
  function BufferedChannel$updateCellReceive($this, segment, index, r, waiter) {
    var state = segment.r1x(index);
    if (state === null) {
      // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
      var senders = $this.x1x_1.kotlinx$atomicfu$value & 1152921504606846975n;
      if (r >= senders) {
        if (waiter === null) {
          return get_SUSPEND_NO_WAITER();
        }
        if (segment.t1x(index, state, waiter)) {
          BufferedChannel$expandBuffer($this);
          return get_SUSPEND();
        }
      }
    } else if (state === get_BUFFERED())
      if (segment.t1x(index, state, get_DONE_RCV())) {
        BufferedChannel$expandBuffer($this);
        return segment.p1x(index);
      }
    return BufferedChannel$updateCellReceiveSlow($this, segment, index, r, waiter);
  }
  function BufferedChannel$updateCellReceiveSlow($this, segment, index, r, waiter) {
    $l$loop: while (true) {
      var state = segment.r1x(index);
      if (state === null || state === get_IN_BUFFER()) {
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var senders = $this.x1x_1.kotlinx$atomicfu$value & 1152921504606846975n;
        if (r < senders) {
          if (segment.t1x(index, state, get_POISONED())) {
            BufferedChannel$expandBuffer($this);
            return get_FAILED();
          }
        } else {
          if (waiter === null) {
            return get_SUSPEND_NO_WAITER();
          }
          if (segment.t1x(index, state, waiter)) {
            BufferedChannel$expandBuffer($this);
            return get_SUSPEND();
          }
        }
      } else if (state === get_BUFFERED()) {
        if (segment.t1x(index, state, get_DONE_RCV())) {
          BufferedChannel$expandBuffer($this);
          return segment.p1x(index);
        }
      } else if (state === get_INTERRUPTED_SEND())
        return get_FAILED();
      else if (state === get_POISONED())
        return get_FAILED();
      else if (state === get_CHANNEL_CLOSED()) {
        BufferedChannel$expandBuffer($this);
        return get_FAILED();
      } else if (state === get_RESUMING_BY_EB())
        continue $l$loop;
      else {
        if (segment.t1x(index, state, get_RESUMING_BY_RCV())) {
          var helpExpandBuffer = state instanceof WaiterEB;
          var tmp;
          if (state instanceof WaiterEB) {
            tmp = state.y1z_1;
          } else {
            tmp = state;
          }
          var sender = tmp;
          var tmp_0;
          if (BufferedChannel$tryResumeSender($this, sender, segment, index)) {
            segment.s1x(index, get_DONE_RCV());
            BufferedChannel$expandBuffer($this);
            tmp_0 = segment.p1x(index);
          } else {
            segment.s1x(index, get_INTERRUPTED_SEND());
            segment.h1y(index, false);
            if (helpExpandBuffer) {
              BufferedChannel$expandBuffer($this);
            }
            tmp_0 = get_FAILED();
          }
          return tmp_0;
        }
      }
    }
  }
  function BufferedChannel$tryResumeSender($this, $receiver, segment, index) {
    var tmp;
    if (isInterface($receiver, CancellableContinuation)) {
      if (!isInterface($receiver, CancellableContinuation))
        THROW_CCE();
      tmp = tryResume0($receiver, Unit$instance);
    } else {
      if (isInterface($receiver, SelectInstance)) {
        if (!($receiver instanceof SelectImplementation))
          THROW_CCE();
        var trySelectResult = $receiver.j20($this, Unit$instance);
        if (trySelectResult === TrySelectDetailedResult$REREGISTER$getInstance()) {
          segment.q1x(index);
        }
        tmp = trySelectResult === TrySelectDetailedResult$SUCCESSFUL$getInstance();
      } else {
        if ($receiver instanceof BufferedChannel$SendBroadcast) {
          tmp = tryResume0($receiver.f20_1, true);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'Unexpected waiter: ' + toString($receiver);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp;
  }
  function BufferedChannel$expandBuffer($this) {
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this))
      return Unit$instance;
    var segment = $this.d1y_1.kotlinx$atomicfu$value;
    try_again: while (true) {
      var b = $this.z1x_1.atomicfu$getAndIncrement$long();
      // Inline function 'kotlin.Long.div' call
      var other = get_SEGMENT_SIZE();
      var id = divide(b, fromInt(other));
      var s = $this.z1y();
      if (s <= b) {
        if (segment.j1p_1 < id && !(segment.p1y() == null)) {
          BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, segment);
        }
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        return Unit$instance;
      }
      if (!(segment.j1p_1 === id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentBufferEnd($this, id, segment, b);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue try_again;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      // Inline function 'kotlin.Long.rem' call
      var other_0 = get_SEGMENT_SIZE();
      var tmp$ret$1 = modulo(b, fromInt(other_0));
      var i = convertToInt(tmp$ret$1);
      if (BufferedChannel$updateCellExpandBuffer($this, segment, i, b)) {
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        return Unit$instance;
      } else {
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        continue try_again;
      }
    }
  }
  function BufferedChannel$updateCellExpandBuffer($this, segment, index, b) {
    var state = segment.r1x(index);
    if (!(state == null) && isInterface(state, Waiter)) {
      if (b >= $this.y1x_1.kotlinx$atomicfu$value) {
        if (segment.t1x(index, state, get_RESUMING_BY_EB())) {
          var tmp;
          if (BufferedChannel$tryResumeSender($this, state, segment, index)) {
            segment.s1x(index, get_BUFFERED());
            tmp = true;
          } else {
            segment.s1x(index, get_INTERRUPTED_SEND());
            segment.h1y(index, false);
            tmp = false;
          }
          return tmp;
        }
      }
    }
    return BufferedChannel$updateCellExpandBufferSlow($this, segment, index, b);
  }
  function BufferedChannel$updateCellExpandBufferSlow($this, segment, index, b) {
    $l$loop: while (true) {
      var state = segment.r1x(index);
      if (!(state == null) && isInterface(state, Waiter)) {
        if (b < $this.y1x_1.kotlinx$atomicfu$value) {
          if (segment.t1x(index, state, new WaiterEB(state)))
            return true;
        } else {
          if (segment.t1x(index, state, get_RESUMING_BY_EB())) {
            var tmp;
            if (BufferedChannel$tryResumeSender($this, state, segment, index)) {
              segment.s1x(index, get_BUFFERED());
              tmp = true;
            } else {
              segment.s1x(index, get_INTERRUPTED_SEND());
              segment.h1y(index, false);
              tmp = false;
            }
            return tmp;
          }
        }
      } else {
        if (state === get_INTERRUPTED_SEND())
          return false;
        else {
          if (state === null) {
            if (segment.t1x(index, state, get_IN_BUFFER()))
              return true;
          } else {
            if (state === get_BUFFERED())
              return true;
            else {
              if (state === get_POISONED() || state === get_DONE_RCV() || state === get_INTERRUPTED_RCV())
                return true;
              else {
                if (state === get_CHANNEL_CLOSED())
                  return true;
                else {
                  if (state === get_RESUMING_BY_RCV())
                    continue $l$loop;
                  else {
                    // Inline function 'kotlin.error' call
                    var message = 'Unexpected cell state: ' + toString(state);
                    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  function BufferedChannel$incCompletedExpandBufferAttempts($this, nAttempts) {
    nAttempts = nAttempts === VOID ? 1n : nAttempts;
    // Inline function 'kotlin.also' call
    // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
    if (!(($this.a1y_1.atomicfu$addAndGet$long(nAttempts) & 4611686018427387904n) === 0n)) {
      $l$loop: while (true) {
        // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
        if (!!(($this.a1y_1.kotlinx$atomicfu$value & 4611686018427387904n) === 0n)) {
          break $l$loop;
        }
      }
    }
  }
  function BufferedChannel$BufferedChannelIterator($outer) {
    this.x1y_1 = $outer;
    this.v1y_1 = get_NO_RECEIVE_RESULT();
    this.w1y_1 = null;
  }
  protoOf(BufferedChannel$BufferedChannelIterator).k20 = function ($completion) {
    return (new BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$(this, $completion)).c9();
  };
  protoOf(BufferedChannel$BufferedChannelIterator).m1q = function (segment, index) {
    var tmp0_safe_receiver = this.w1y_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.m1q(segment, index);
    }
  };
  protoOf(BufferedChannel$BufferedChannelIterator).v = function () {
    var result = this.v1y_1;
    // Inline function 'kotlin.check' call
    if (!!(result === get_NO_RECEIVE_RESULT())) {
      var message = '`hasNext()` has not been invoked';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    this.v1y_1 = get_NO_RECEIVE_RESULT();
    if (result === get_CHANNEL_CLOSED())
      throw recoverStackTrace_0(BufferedChannel$_get_receiveException__j1u4e9(this.x1y_1));
    return result;
  };
  protoOf(BufferedChannel$BufferedChannelIterator).z1z = function (element) {
    var cont = ensureNotNull(this.w1y_1);
    this.w1y_1 = null;
    this.v1y_1 = element;
    var tmp0_safe_receiver = this.x1y_1.w1x_1;
    return tryResume0(cont, true, tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun(this.x1y_1, tmp0_safe_receiver, element));
  };
  protoOf(BufferedChannel$BufferedChannelIterator).l20 = function () {
    var cont = ensureNotNull(this.w1y_1);
    this.w1y_1 = null;
    this.v1y_1 = get_CHANNEL_CLOSED();
    var cause = this.x1y_1.y1y();
    if (cause == null) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      cont.f9(tmp$ret$1);
    } else {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(cause, cont);
      var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
      cont.f9(tmp$ret$3);
    }
  };
  function BufferedChannel$_get_receiveException__j1u4e9($this) {
    var tmp0_elvis_lhs = $this.y1y();
    return tmp0_elvis_lhs == null ? new ClosedReceiveChannelException('Channel was closed') : tmp0_elvis_lhs;
  }
  function BufferedChannel$invokeCloseHandler($this) {
    var tmp0 = $this.g1y_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.getAndUpdate' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        var tmp;
        if (cur === null) {
          tmp = get_CLOSE_HANDLER_CLOSED();
        } else {
          tmp = get_CLOSE_HANDLER_INVOKED();
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = cur;
          break $l$block;
        }
      }
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var closeHandler = tmp_0;
    if (typeof closeHandler !== 'function')
      THROW_CCE();
    closeHandler($this.y1y());
  }
  function BufferedChannel$markClosed($this) {
    var tmp0 = $this.x1x_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
        switch (convertToInt(shiftRight(cur, 60))) {
          case 0:
            // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

            var tmp$ret$3 = cur & 1152921504606846975n;
            var tmp = constructSendersAndCloseStatus(tmp$ret$3, 2);
            break;
          case 1:
            // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

            var tmp$ret$4 = cur & 1152921504606846975n;
            tmp = constructSendersAndCloseStatus(tmp$ret$4, 3);
            break;
          default:
            return Unit$instance;
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$markCancelled($this) {
    var tmp0 = $this.x1x_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var tmp$ret$2 = cur & 1152921504606846975n;
        var upd = constructSendersAndCloseStatus(tmp$ret$2, 3);
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$markCancellationStarted($this) {
    var tmp0 = $this.x1x_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        var tmp;
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
        if (convertToInt(shiftRight(cur, 60)) === 0) {
          // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
          var tmp$ret$3 = cur & 1152921504606846975n;
          tmp = constructSendersAndCloseStatus(tmp$ret$3, 1);
        } else {
          return Unit$instance;
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$completeCloseOrCancel($this) {
    $this.m20();
  }
  function BufferedChannel$completeClose($this, sendersCur) {
    var lastSegment = BufferedChannel$closeLinkedList($this);
    if ($this.o20()) {
      var lastBufferedCellGlobalIndex = BufferedChannel$markAllEmptyCellsAsClosed($this, lastSegment);
      if (!(lastBufferedCellGlobalIndex === -1n)) {
        $this.n20(lastBufferedCellGlobalIndex);
      }
    }
    BufferedChannel$cancelSuspendedReceiveRequests($this, lastSegment, sendersCur);
    return lastSegment;
  }
  function BufferedChannel$completeCancel($this, sendersCur) {
    var lastSegment = BufferedChannel$completeClose($this, sendersCur);
    BufferedChannel$removeUnprocessedElements($this, lastSegment);
  }
  function BufferedChannel$closeLinkedList($this) {
    var lastSegment = $this.d1y_1.kotlinx$atomicfu$value;
    // Inline function 'kotlin.let' call
    var it = $this.b1y_1.kotlinx$atomicfu$value;
    if (it.j1p_1 > lastSegment.j1p_1)
      lastSegment = it;
    // Inline function 'kotlin.let' call
    var it_0 = $this.c1y_1.kotlinx$atomicfu$value;
    if (it_0.j1p_1 > lastSegment.j1p_1)
      lastSegment = it_0;
    return close(lastSegment);
  }
  function BufferedChannel$markAllEmptyCellsAsClosed($this, lastSegment) {
    var segment = lastSegment;
    while (true) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.j1p_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var globalIndex = add(this_0, fromInt(index));
          if (globalIndex < $this.w1z())
            return -1n;
          cell_update: while (true) {
            var state = segment.r1x(index);
            if (state === null || state === get_IN_BUFFER()) {
              if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                segment.j1y();
                break cell_update;
              }
            } else if (state === get_BUFFERED())
              return globalIndex;
            else
              break cell_update;
          }
        }
         while (0 <= inductionVariable);
      var tmp0_elvis_lhs = segment.s1y();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return -1n;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      segment = tmp;
    }
  }
  function BufferedChannel$removeUnprocessedElements($this, lastSegment) {
    var onUndeliveredElement = $this.w1x_1;
    var undeliveredElementException = null;
    var suspendedSenders = InlineList$__init__impl__o68toy();
    var segment = lastSegment;
    process_segments: while (true) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.j1p_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var globalIndex = add(this_0, fromInt(index));
          update_cell: while (true) {
            var state = segment.r1x(index);
            if (state === get_DONE_RCV())
              break process_segments;
            else {
              if (state === get_BUFFERED()) {
                if (globalIndex < $this.w1z())
                  break process_segments;
                if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                  if (!(onUndeliveredElement == null)) {
                    var element = segment.o1x(index);
                    undeliveredElementException = callUndeliveredElementCatchingException(onUndeliveredElement, element, undeliveredElementException);
                  }
                  segment.q1x(index);
                  segment.j1y();
                  break update_cell;
                }
              } else {
                if (state === get_IN_BUFFER() || state === null) {
                  if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                    segment.j1y();
                    break update_cell;
                  }
                } else {
                  var tmp;
                  if (isInterface(state, Waiter)) {
                    tmp = true;
                  } else {
                    tmp = state instanceof WaiterEB;
                  }
                  if (tmp) {
                    if (globalIndex < $this.w1z())
                      break process_segments;
                    var tmp_0;
                    if (state instanceof WaiterEB) {
                      tmp_0 = state.y1z_1;
                    } else {
                      tmp_0 = isInterface(state, Waiter) ? state : THROW_CCE();
                    }
                    var sender = tmp_0;
                    if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                      if (!(onUndeliveredElement == null)) {
                        var element_0 = segment.o1x(index);
                        undeliveredElementException = callUndeliveredElementCatchingException(onUndeliveredElement, element_0, undeliveredElementException);
                      }
                      suspendedSenders = InlineList$plus_impl_rekzju(suspendedSenders, sender);
                      segment.q1x(index);
                      segment.j1y();
                      break update_cell;
                    }
                  } else {
                    if (state === get_RESUMING_BY_EB() || state === get_RESUMING_BY_RCV())
                      break process_segments;
                    else {
                      if (state === get_RESUMING_BY_EB())
                        continue update_cell;
                      else {
                        break update_cell;
                      }
                    }
                  }
                }
              }
            }
          }
        }
         while (0 <= inductionVariable);
      var tmp0_elvis_lhs = segment.s1y();
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        break process_segments;
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      segment = tmp_1;
    }
    var tmp0_0 = suspendedSenders;
    $l$block: {
      // Inline function 'kotlinx.coroutines.internal.InlineList.forEachReversed' call
      var tmp0_subject = InlineList$access$_get_holder__h2fieq(tmp0_0);
      if (tmp0_subject == null) {
        break $l$block;
      } else {
        if (!(tmp0_subject instanceof ArrayList)) {
          var tmp_2 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var it = !(tmp_2 == null) ? tmp_2 : THROW_CCE();
          BufferedChannel$resumeSenderOnCancelledChannel($this, it);
        } else {
          var tmp_3 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var list = tmp_3 instanceof ArrayList ? tmp_3 : THROW_CCE();
          var inductionVariable_0 = list.e1() - 1 | 0;
          if (0 <= inductionVariable_0)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              var it_0 = list.d1(i);
              BufferedChannel$resumeSenderOnCancelledChannel($this, it_0);
            }
             while (0 <= inductionVariable_0);
        }
      }
    }
    var tmp1_safe_receiver = undeliveredElementException;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp1_safe_receiver;
    }
  }
  function BufferedChannel$cancelSuspendedReceiveRequests($this, lastSegment, sendersCounter) {
    var suspendedReceivers = InlineList$__init__impl__o68toy();
    var segment = lastSegment;
    process_segments: while (!(segment == null)) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.j1p_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          if (add(this_0, fromInt(index)) < sendersCounter)
            break process_segments;
          cell_update: while (true) {
            var state = segment.r1x(index);
            if (state === null || state === get_IN_BUFFER()) {
              if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                segment.j1y();
                break cell_update;
              }
            } else {
              if (state instanceof WaiterEB) {
                if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                  suspendedReceivers = InlineList$plus_impl_rekzju(suspendedReceivers, state.y1z_1);
                  segment.h1y(index, true);
                  break cell_update;
                }
              } else {
                if (isInterface(state, Waiter)) {
                  if (segment.t1x(index, state, get_CHANNEL_CLOSED())) {
                    suspendedReceivers = InlineList$plus_impl_rekzju(suspendedReceivers, state);
                    segment.h1y(index, true);
                    break cell_update;
                  }
                } else {
                  break cell_update;
                }
              }
            }
          }
        }
         while (0 <= inductionVariable);
      segment = segment.s1y();
    }
    var tmp0_0 = suspendedReceivers;
    $l$block: {
      // Inline function 'kotlinx.coroutines.internal.InlineList.forEachReversed' call
      var tmp0_subject = InlineList$access$_get_holder__h2fieq(tmp0_0);
      if (tmp0_subject == null) {
        break $l$block;
      } else {
        if (!(tmp0_subject instanceof ArrayList)) {
          var tmp = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var it = !(tmp == null) ? tmp : THROW_CCE();
          BufferedChannel$resumeReceiverOnClosedChannel($this, it);
        } else {
          var tmp_0 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var list = tmp_0 instanceof ArrayList ? tmp_0 : THROW_CCE();
          var inductionVariable_0 = list.e1() - 1 | 0;
          if (0 <= inductionVariable_0)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              var it_0 = list.d1(i);
              BufferedChannel$resumeReceiverOnClosedChannel($this, it_0);
            }
             while (0 <= inductionVariable_0);
        }
      }
    }
  }
  function BufferedChannel$resumeReceiverOnClosedChannel($this, $receiver) {
    return BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, true);
  }
  function BufferedChannel$resumeSenderOnCancelledChannel($this, $receiver) {
    return BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, false);
  }
  function BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, receiver) {
    if ($receiver instanceof BufferedChannel$SendBroadcast) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $receiver.f20_1;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      this_0.f9(tmp$ret$1);
    } else {
      if (isInterface($receiver, CancellableContinuation)) {
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = receiver ? BufferedChannel$_get_receiveException__j1u4e9($this) : $this.v1z();
        var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
        $receiver.f9(tmp$ret$3);
      } else {
        if ($receiver instanceof ReceiveCatching) {
          var tmp0 = $receiver.c20_1;
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Result$Companion.success' call
          var value = new ChannelResult(ChannelResult$Companion$getInstance().p20($this.y1y()));
          var tmp$ret$5 = Result$__init__impl__6qmjmw(value);
          tmp0.f9(tmp$ret$5);
        } else {
          if ($receiver instanceof BufferedChannel$BufferedChannelIterator) {
            $receiver.l20();
          } else {
            if (isInterface($receiver, SelectInstance))
              $receiver.d20($this, get_CHANNEL_CLOSED());
            else {
              // Inline function 'kotlin.error' call
              var message = 'Unexpected waiter: ' + toString($receiver);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }
          }
        }
      }
    }
  }
  function BufferedChannel$_get_isClosedForSend0__oalsbu($this, $receiver) {
    return BufferedChannel$isClosed($this, $receiver, false);
  }
  function BufferedChannel$_get_isClosedForReceive0__eb7y4v($this, $receiver) {
    return BufferedChannel$isClosed($this, $receiver, true);
  }
  function BufferedChannel$isClosed($this, sendersAndCloseStatusCur, isClosedForReceive) {
    // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
    switch (convertToInt(shiftRight(sendersAndCloseStatusCur, 60))) {
      case 0:
        var tmp = false;
        break;
      case 1:
        tmp = false;
        break;
      case 2:
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

        var tmp$ret$1 = sendersAndCloseStatusCur & 1152921504606846975n;
        BufferedChannel$completeClose($this, tmp$ret$1);
        tmp = isClosedForReceive ? !$this.q20() : true;
        break;
      case 3:
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

        var tmp$ret$2 = sendersAndCloseStatusCur & 1152921504606846975n;
        BufferedChannel$completeCancel($this, tmp$ret$2);
        tmp = true;
        break;
      default:
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call

        // Inline function 'kotlin.error' call

        var message = 'unexpected close status: ' + convertToInt(shiftRight(sendersAndCloseStatusCur, 60));
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function BufferedChannel$isCellNonEmpty($this, segment, index, globalIndex) {
    while (true) {
      var state = segment.r1x(index);
      if (state === null || state === get_IN_BUFFER()) {
        if (segment.t1x(index, state, get_POISONED())) {
          BufferedChannel$expandBuffer($this);
          return false;
        }
      } else if (state === get_BUFFERED())
        return true;
      else if (state === get_INTERRUPTED_SEND())
        return false;
      else if (state === get_CHANNEL_CLOSED())
        return false;
      else if (state === get_DONE_RCV())
        return false;
      else if (state === get_POISONED())
        return false;
      else if (state === get_RESUMING_BY_EB())
        return true;
      else if (state === get_RESUMING_BY_RCV())
        return false;
      else
        return globalIndex === $this.w1z();
    }
  }
  function BufferedChannel$findSegmentSend($this, id, startFrom) {
    var tmp0 = $this.b1y_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.j1p_1 >= tmp2.j1p_1) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.l1y()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.m1y()) {
                  cur.m4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.m1y()) {
                tmp2.m4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      var tmp0_0 = startFrom.j1p_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      if (multiply(tmp0_0, fromInt(other)) < $this.w1z()) {
        startFrom.t1y();
      }
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (segment.j1p_1 > id) {
        var tmp0_1 = segment.j1p_1;
        // Inline function 'kotlin.Long.times' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$7 = multiply(tmp0_1, fromInt(other_0));
        BufferedChannel$updateSendersCounterIfLower($this, tmp$ret$7);
        var tmp0_2 = segment.j1p_1;
        // Inline function 'kotlin.Long.times' call
        var other_1 = get_SEGMENT_SIZE();
        if (multiply(tmp0_2, fromInt(other_1)) < $this.w1z()) {
          segment.t1y();
        }
        tmp_1 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_1 = segment;
      }
      tmp_0 = tmp_1;
    }
    return tmp_0;
  }
  function BufferedChannel$findSegmentReceive($this, id, startFrom) {
    var tmp0 = $this.c1y_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.j1p_1 >= tmp2.j1p_1) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.l1y()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.m1y()) {
                  cur.m4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.m1y()) {
                tmp2.m4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      var tmp0_0 = startFrom.j1p_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      if (multiply(tmp0_0, fromInt(other)) < $this.z1y()) {
        startFrom.t1y();
      }
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (!BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this)) {
        var tmp0_1 = BufferedChannel$_get_bufferEndCounter__5q9ugm($this);
        // Inline function 'kotlin.Long.div' call
        var other_0 = get_SEGMENT_SIZE();
        tmp_1 = id <= divide(tmp0_1, fromInt(other_0));
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        var tmp0_2 = $this.d1y_1;
        $l$block_5: {
          // Inline function 'kotlinx.coroutines.internal.moveForward' call
          // Inline function 'kotlinx.atomicfu.loop' call
          while (true) {
            var cur_0 = tmp0_2.kotlinx$atomicfu$value;
            if (cur_0.j1p_1 >= segment.j1p_1) {
              break $l$block_5;
            }
            if (!segment.l1y()) {
              break $l$block_5;
            }
            if (tmp0_2.atomicfu$compareAndSet(cur_0, segment)) {
              if (cur_0.m1y()) {
                cur_0.m4();
              }
              break $l$block_5;
            }
            if (segment.m1y()) {
              segment.m4();
            }
          }
        }
      }
      var tmp_2;
      if (segment.j1p_1 > id) {
        var tmp0_3 = segment.j1p_1;
        // Inline function 'kotlin.Long.times' call
        var other_1 = get_SEGMENT_SIZE();
        var tmp$ret$11 = multiply(tmp0_3, fromInt(other_1));
        BufferedChannel$updateReceiversCounterIfLower($this, tmp$ret$11);
        var tmp0_4 = segment.j1p_1;
        // Inline function 'kotlin.Long.times' call
        var other_2 = get_SEGMENT_SIZE();
        if (multiply(tmp0_4, fromInt(other_2)) < $this.z1y()) {
          segment.t1y();
        }
        tmp_2 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_2 = segment;
      }
      tmp_0 = tmp_2;
    }
    return tmp_0;
  }
  function BufferedChannel$findSegmentBufferEnd($this, id, startFrom, currentBufferEndCounter) {
    var tmp0 = $this.d1y_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.j1p_1 >= tmp2.j1p_1) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.l1y()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.m1y()) {
                  cur.m4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.m1y()) {
                tmp2.m4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, startFrom);
      BufferedChannel$incCompletedExpandBufferAttempts($this);
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (segment.j1p_1 > id) {
        // Inline function 'kotlin.Long.plus' call
        var tmp_2 = add(currentBufferEndCounter, fromInt(1));
        var tmp0_0 = segment.j1p_1;
        // Inline function 'kotlin.Long.times' call
        var other = get_SEGMENT_SIZE();
        var tmp$ret$7 = multiply(tmp0_0, fromInt(other));
        if ($this.z1x_1.atomicfu$compareAndSet(tmp_2, tmp$ret$7)) {
          var tmp0_1 = segment.j1p_1;
          // Inline function 'kotlin.Long.times' call
          var other_0 = get_SEGMENT_SIZE();
          var tmp$ret$8 = multiply(tmp0_1, fromInt(other_0));
          BufferedChannel$incCompletedExpandBufferAttempts($this, subtract(tmp$ret$8, currentBufferEndCounter));
        } else {
          BufferedChannel$incCompletedExpandBufferAttempts($this);
        }
        tmp_1 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_1 = segment;
      }
      tmp_0 = tmp_1;
    }
    return tmp_0;
  }
  function BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, startFrom) {
    var segment = startFrom;
    $l$loop: while (segment.j1p_1 < id) {
      var tmp0_elvis_lhs = segment.p1y();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$loop;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      segment = tmp;
    }
    while (true) {
      $l$loop_0: while (segment.k1y()) {
        var tmp1_elvis_lhs = segment.p1y();
        var tmp_0;
        if (tmp1_elvis_lhs == null) {
          break $l$loop_0;
        } else {
          tmp_0 = tmp1_elvis_lhs;
        }
        segment = tmp_0;
      }
      var tmp0 = $this.d1y_1;
      var tmp2 = segment;
      var tmp$ret$0;
      $l$block_1: {
        // Inline function 'kotlinx.coroutines.internal.moveForward' call
        var tmp$ret$1;
        // Inline function 'kotlinx.atomicfu.loop' call
        while (true) {
          var cur = tmp0.kotlinx$atomicfu$value;
          if (cur.j1p_1 >= tmp2.j1p_1) {
            tmp$ret$0 = true;
            break $l$block_1;
          }
          if (!tmp2.l1y()) {
            tmp$ret$0 = false;
            break $l$block_1;
          }
          if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
            if (cur.m1y()) {
              cur.m4();
            }
            tmp$ret$0 = true;
            break $l$block_1;
          }
          if (tmp2.m1y()) {
            tmp2.m4();
          }
        }
        tmp$ret$0 = tmp$ret$1;
      }
      if (tmp$ret$0)
        return Unit$instance;
    }
  }
  function BufferedChannel$updateSendersCounterIfLower($this, value) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.x1x_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
      var curCounter = cur & 1152921504606846975n;
      if (curCounter >= value)
        return Unit$instance;
      // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
      var tmp$ret$3 = convertToInt(shiftRight(cur, 60));
      var update = constructSendersAndCloseStatus(curCounter, tmp$ret$3);
      if ($this.x1x_1.atomicfu$compareAndSet(cur, update))
        return Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$updateReceiversCounterIfLower($this, value) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.y1x_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      if (cur >= value)
        return Unit$instance;
      if ($this.y1x_1.atomicfu$compareAndSet(cur, value))
        return Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$bindCancellationFunResult($this, $receiver) {
    return BufferedChannel$BufferedChannel$onCancellationChannelResultImplDoNotCall$ref($this);
  }
  function BufferedChannel$onCancellationChannelResultImplDoNotCall($this, cause, element, context) {
    callUndeliveredElement(ensureNotNull($this.w1x_1), ensureNotNull(ChannelResult$getOrNull_impl_wuf2zz(element)), context);
  }
  function BufferedChannel$bindCancellationFun($this, $receiver, element) {
    return BufferedChannel$BufferedChannel$bindCancellationFun$lambda($receiver, element);
  }
  function BufferedChannel$bindCancellationFun_0($this, $receiver) {
    return BufferedChannel$BufferedChannel$onCancellationImplDoNotCall$ref($this);
  }
  function BufferedChannel$onCancellationImplDoNotCall($this, cause, element, context) {
    callUndeliveredElement(ensureNotNull($this.w1x_1), element, context);
  }
  function BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this) {
    return $this.x1x_1;
  }
  function BufferedChannel$access$_get_sendSegment__wdza2u($this) {
    return $this.b1y_1;
  }
  function BufferedChannel$access$prepareSenderForSuspension($this, $receiver, segment, index) {
    return BufferedChannel$prepareSenderForSuspension($this, $receiver, segment, index);
  }
  function BufferedChannel$access$updateCellSend($this, segment, index, element, s, waiter, closed) {
    return BufferedChannel$updateCellSend($this, segment, index, element, s, waiter, closed);
  }
  function BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, $receiver) {
    return BufferedChannel$_get_isClosedForSend0__oalsbu($this, $receiver);
  }
  function BufferedChannel$access$findSegmentSend($this, id, startFrom) {
    return BufferedChannel$findSegmentSend($this, id, startFrom);
  }
  function BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda$lambda($element, this$0, $select) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
      if (!($element === get_CHANNEL_CLOSED())) {
        callUndeliveredElement(this$0.w1x_1, $element, $select.a9());
      }
      return Unit$instance;
    };
  }
  function BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda(this$0) {
    return function (select, _unused_var__etf5q3, element) {
      return BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda$lambda(element, this$0, select);
    };
  }
  function BufferedChannel$BufferedChannel$onCancellationChannelResultImplDoNotCall$ref(p0) {
    return constructCallableReference(function (p0_0, p1, p2) {
      var tmp0 = p0;
      BufferedChannel$onCancellationChannelResultImplDoNotCall(tmp0, p0_0, p1.s20_1, p2);
      return Unit$instance;
    }, 3, 0, 12, 'onCancellationChannelResultImplDoNotCall', [p0]);
  }
  function BufferedChannel$BufferedChannel$bindCancellationFun$lambda($this_bindCancellationFun, $element) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, context) {
      callUndeliveredElement($this_bindCancellationFun, $element, context);
      return Unit$instance;
    };
  }
  function BufferedChannel$BufferedChannel$onCancellationImplDoNotCall$ref(p0) {
    return constructCallableReference(function (p0_0, p1, p2) {
      var tmp0 = p0;
      BufferedChannel$onCancellationImplDoNotCall(tmp0, p0_0, p1, p2);
      return Unit$instance;
    }, 3, 0, 13, 'onCancellationImplDoNotCall', [p0]);
  }
  function BufferedChannel$$sendCOROUTINE$(_this__u8e3s4, element, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b21_1 = _this__u8e3s4;
    this.c21_1 = element;
  }
  protoOf(BufferedChannel$$sendCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 11;
            this.n21_1 = this.b21_1;
            this.m21_1 = this.c21_1;
            this.l21_1 = null;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            this.f21_1 = this.n21_1;
            this.i21_1 = this.m21_1;
            this.g21_1 = this.l21_1;
            this.e21_1 = BufferedChannel$access$_get_sendSegment__wdza2u(this.f21_1).kotlinx$atomicfu$value;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.u8_1 = 12;
              continue $sm;
            }

            var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds(this.f21_1).atomicfu$getAndIncrement$long();
            this.h21_1 = sendersAndCloseStatusCur & 1152921504606846975n;
            this.j21_1 = BufferedChannel$access$_get_isClosedForSend0__v4n7ai(this.f21_1, sendersAndCloseStatusCur);
            var tmp0 = this.h21_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.h21_1;
            var other_0 = get_SEGMENT_SIZE();
            this.d21_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!(this.e21_1.j1p_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend(this.f21_1, id, this.e21_1);
              if (tmp0_elvis_lhs == null) {
                if (this.j21_1) {
                  this.u8_1 = 10;
                  suspendResult = BufferedChannel$onClosedSend(this.b21_1, this.c21_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.u8_1 = 2;
                  continue $sm;
                }
              } else {
                this.k21_1 = tmp0_elvis_lhs;
                this.u8_1 = 3;
                continue $sm;
              }
            } else {
              this.u8_1 = 4;
              continue $sm;
            }

          case 3:
            this.e21_1 = this.k21_1;
            this.u8_1 = 4;
            continue $sm;
          case 4:
            var tmp1_subject = BufferedChannel$access$updateCellSend(this.f21_1, this.e21_1, this.d21_1, this.i21_1, this.h21_1, this.g21_1, this.j21_1);
            if (tmp1_subject === 0) {
              this.e21_1.t1y();
              this.u8_1 = 13;
              continue $sm;
            } else {
              if (tmp1_subject === 1) {
                this.u8_1 = 13;
                continue $sm;
              } else {
                if (tmp1_subject === 2) {
                  if (this.j21_1) {
                    this.e21_1.j1y();
                    this.u8_1 = 9;
                    suspendResult = BufferedChannel$onClosedSend(this.b21_1, this.c21_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    this.u8_1 = 8;
                    continue $sm;
                  }
                } else {
                  if (tmp1_subject === 4) {
                    if (this.h21_1 < this.f21_1.w1z()) {
                      this.e21_1.t1y();
                    }
                    this.u8_1 = 7;
                    suspendResult = BufferedChannel$onClosedSend(this.b21_1, this.c21_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp1_subject === 5) {
                      this.e21_1.t1y();
                      this.u8_1 = 2;
                      continue $sm;
                    } else {
                      if (tmp1_subject === 3) {
                        var tmp0_1 = this.e21_1;
                        var tmp2 = this.d21_1;
                        var tmp4 = this.i21_1;
                        var s = this.h21_1;
                        this.u8_1 = 6;
                        suspendResult = BufferedChannel$sendOnNoWaiterSuspend(this.b21_1, tmp0_1, tmp2, tmp4, s, this);
                        if (suspendResult === get_COROUTINE_SUSPENDED()) {
                          return suspendResult;
                        }
                        continue $sm;
                      } else {
                        this.u8_1 = 5;
                        continue $sm;
                      }
                    }
                  }
                }
              }
            }

          case 5:
            this.u8_1 = 2;
            continue $sm;
          case 6:
            this.u8_1 = 13;
            continue $sm;
          case 7:
            this.u8_1 = 13;
            continue $sm;
          case 8:
            var tmp_0 = this.g21_1;
            var tmp2_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension(this.f21_1, tmp2_safe_receiver, this.e21_1, this.d21_1);
            }

            this.e21_1;
            this.d21_1;
            this.u8_1 = 13;
            continue $sm;
          case 9:
            this.u8_1 = 13;
            continue $sm;
          case 10:
            this.u8_1 = 13;
            continue $sm;
          case 11:
            throw this.x8_1;
          case 12:
            if (false) {
              this.u8_1 = 1;
              continue $sm;
            }

            this.u8_1 = 13;
            continue $sm;
          case 13:
            return Unit$instance;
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
  function BufferedChannel$$receiveCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w21_1 = _this__u8e3s4;
  }
  protoOf(BufferedChannel$$receiveCOROUTINE$).c9 = function () {
    var suspendResult = this.w8_1;
    $sm: do
      try {
        var tmp = this.u8_1;
        switch (tmp) {
          case 0:
            this.v8_1 = 8;
            this.g22_1 = this.w21_1;
            this.f22_1 = null;
            this.u8_1 = 1;
            continue $sm;
          case 1:
            this.c22_1 = this.g22_1;
            this.d22_1 = this.f22_1;
            this.z21_1 = this.c22_1.c1y_1.kotlinx$atomicfu$value;
            this.u8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.u8_1 = 9;
              continue $sm;
            }

            if (this.c22_1.a1z()) {
              throw recoverStackTrace_0(BufferedChannel$_get_receiveException__j1u4e9(this.w21_1));
            } else {
              this.u8_1 = 3;
              continue $sm;
            }

          case 3:
            this.a22_1 = this.c22_1.y1x_1.atomicfu$getAndIncrement$long();
            var tmp0 = this.a22_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.a22_1;
            var other_0 = get_SEGMENT_SIZE();
            this.b22_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!(this.z21_1.j1p_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this.c22_1, id, this.z21_1);
              if (tmp0_elvis_lhs == null) {
                this.u8_1 = 2;
                continue $sm;
              } else {
                this.e22_1 = tmp0_elvis_lhs;
                this.u8_1 = 4;
                continue $sm;
              }
            } else {
              this.u8_1 = 5;
              continue $sm;
            }

          case 4:
            this.z21_1 = this.e22_1;
            this.u8_1 = 5;
            continue $sm;
          case 5:
            var updCellResult = BufferedChannel$updateCellReceive(this.c22_1, this.z21_1, this.b22_1, this.a22_1, this.d22_1);
            if (updCellResult === get_SUSPEND()) {
              var tmp_0 = this.d22_1;
              var tmp1_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this.c22_1, tmp1_safe_receiver, this.z21_1, this.b22_1);
              }
              this.z21_1;
              this.b22_1;
              this.a22_1;
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              if (updCellResult === get_FAILED()) {
                if (this.a22_1 < this.c22_1.z1y()) {
                  this.z21_1.t1y();
                }
                this.u8_1 = 2;
                continue $sm;
              } else {
                if (updCellResult === get_SUSPEND_NO_WAITER()) {
                  var tmp0_1 = this.z21_1;
                  var tmp2 = this.b22_1;
                  var r = this.a22_1;
                  this.u8_1 = 6;
                  suspendResult = BufferedChannel$receiveOnNoWaiterSuspend(this.w21_1, tmp0_1, tmp2, r, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.z21_1.t1y();
                  return updCellResult;
                }
              }
            }

          case 6:
            this.y21_1 = suspendResult;
            this.u8_1 = 7;
            continue $sm;
          case 7:
            this.x21_1 = this.y21_1;
            this.u8_1 = 10;
            continue $sm;
          case 8:
            throw this.x8_1;
          case 9:
            if (false) {
              this.u8_1 = 1;
              continue $sm;
            }

            this.u8_1 = 10;
            continue $sm;
          case 10:
            return this.x21_1;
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
  function BufferedChannel(capacity, onUndeliveredElement) {
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    this.v1x_1 = capacity;
    this.w1x_1 = onUndeliveredElement;
    // Inline function 'kotlin.require' call
    if (!(this.v1x_1 >= 0)) {
      var message = 'Invalid channel capacity: ' + this.v1x_1 + ', should be >=0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    this.x1x_1 = atomic$long$1(0n);
    this.y1x_1 = atomic$long$1(0n);
    this.z1x_1 = atomic$long$1(initialBufferEnd(this.v1x_1));
    this.a1y_1 = atomic$long$1(BufferedChannel$_get_bufferEndCounter__5q9ugm(this));
    var firstSegment = new ChannelSegment(0n, null, this, 3);
    this.b1y_1 = atomic$ref$1(firstSegment);
    this.c1y_1 = atomic$ref$1(firstSegment);
    var tmp;
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u(this)) {
      var tmp_0 = get_NULL_SEGMENT();
      tmp = tmp_0 instanceof ChannelSegment ? tmp_0 : THROW_CCE();
    } else {
      tmp = firstSegment;
    }
    this.d1y_1 = atomic$ref$1(tmp);
    var tmp_1;
    if (this.w1x_1 == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda(this);
    }
    this.e1y_1 = tmp_1;
    this.f1y_1 = atomic$ref$1(get_NO_CLOSE_CAUSE());
    this.g1y_1 = atomic$ref$1(null);
  }
  protoOf(BufferedChannel).z1y = function () {
    // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
    return this.x1x_1.kotlinx$atomicfu$value & 1152921504606846975n;
  };
  protoOf(BufferedChannel).w1z = function () {
    return this.y1x_1.kotlinx$atomicfu$value;
  };
  protoOf(BufferedChannel).h22 = function (element, $completion) {
    return (new BufferedChannel$$sendCOROUTINE$(this, element, $completion)).c9();
  };
  protoOf(BufferedChannel).i22 = function (element) {
    if (shouldSendSuspend0(this, this.x1x_1.kotlinx$atomicfu$value))
      return ChannelResult$Companion$getInstance().j22();
    var tmp4 = get_INTERRUPTED_SEND();
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
      var segment = BufferedChannel$access$_get_sendSegment__wdza2u(this).kotlinx$atomicfu$value;
      $l$loop_0: while (true) {
        var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds(this).atomicfu$getAndIncrement$long();
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var s = sendersAndCloseStatusCur & 1152921504606846975n;
        var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai(this, sendersAndCloseStatusCur);
        // Inline function 'kotlin.Long.div' call
        var other = get_SEGMENT_SIZE();
        var id = divide(s, fromInt(other));
        // Inline function 'kotlin.Long.rem' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$3 = modulo(s, fromInt(other_0));
        var i = convertToInt(tmp$ret$3);
        if (!(segment.j1p_1 === id)) {
          var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend(this, id, segment);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            if (closed) {
              tmp$ret$0 = ChannelResult$Companion$getInstance().p20(this.v1z());
              break $l$block_5;
            } else {
              continue $l$loop_0;
            }
          } else {
            tmp = tmp0_elvis_lhs;
          }
          segment = tmp;
        }
        switch (BufferedChannel$access$updateCellSend(this, segment, i, element, s, tmp4, closed)) {
          case 0:
            segment.t1y();
            tmp$ret$0 = ChannelResult$Companion$getInstance().b20(Unit$instance);
            break $l$block_5;
          case 1:
            tmp$ret$0 = ChannelResult$Companion$getInstance().b20(Unit$instance);
            break $l$block_5;
          case 2:
            if (closed) {
              segment.j1y();
              tmp$ret$0 = ChannelResult$Companion$getInstance().p20(this.v1z());
              break $l$block_5;
            }

            var tmp2_safe_receiver = !(tmp4 == null) && isInterface(tmp4, Waiter) ? tmp4 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension(this, tmp2_safe_receiver, segment, i);
            }

            segment.j1y();
            tmp$ret$0 = ChannelResult$Companion$getInstance().j22();
            break $l$block_5;
          case 4:
            if (s < this.w1z()) {
              segment.t1y();
            }

            tmp$ret$0 = ChannelResult$Companion$getInstance().p20(this.v1z());
            break $l$block_5;
          case 5:
            segment.t1y();
            continue $l$loop_0;
          case 3:
            // Inline function 'kotlin.error' call

            var message = 'unexpected';
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(BufferedChannel).e20 = function () {
  };
  protoOf(BufferedChannel).x1z = function () {
  };
  protoOf(BufferedChannel).k22 = function ($completion) {
    return (new BufferedChannel$$receiveCOROUTINE$(this, $completion)).c9();
  };
  protoOf(BufferedChannel).n20 = function (globalCellIndex) {
    // Inline function 'kotlinx.coroutines.assert' call
    var segment = this.c1y_1.kotlinx$atomicfu$value;
    $l$loop_0: while (true) {
      var r = this.y1x_1.kotlinx$atomicfu$value;
      // Inline function 'kotlin.Long.plus' call
      var other = this.v1x_1;
      var tmp0 = add(r, fromInt(other));
      // Inline function 'kotlin.math.max' call
      var b = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
      if (globalCellIndex < (tmp0 >= b ? tmp0 : b))
        return Unit$instance;
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$3 = add(r, fromInt(1));
      if (!this.y1x_1.atomicfu$compareAndSet(r, tmp$ret$3))
        continue $l$loop_0;
      // Inline function 'kotlin.Long.div' call
      var other_0 = get_SEGMENT_SIZE();
      var id = divide(r, fromInt(other_0));
      // Inline function 'kotlin.Long.rem' call
      var other_1 = get_SEGMENT_SIZE();
      var tmp$ret$5 = modulo(r, fromInt(other_1));
      var i = convertToInt(tmp$ret$5);
      if (!(segment.j1p_1 === id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this, id, segment);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop_0;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      var updCellResult = BufferedChannel$updateCellReceive(this, segment, i, r, null);
      if (updCellResult === get_FAILED()) {
        if (r < this.z1y()) {
          segment.t1y();
        }
      } else {
        segment.t1y();
        var tmp1_safe_receiver = this.w1x_1;
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp1_safe_receiver, updCellResult);
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          throw tmp2_safe_receiver;
        }
      }
    }
  };
  protoOf(BufferedChannel).i1y = function (globalIndex) {
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u(this))
      return Unit$instance;
    while (BufferedChannel$_get_bufferEndCounter__5q9ugm(this) <= globalIndex) {
    }
    // Inline function 'kotlin.repeat' call
    var times = get_EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS();
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
        // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
        var ebCompleted = this.a1y_1.kotlinx$atomicfu$value & 4611686018427387903n;
        if (b === ebCompleted && b === BufferedChannel$_get_bufferEndCounter__5q9ugm(this))
          return Unit$instance;
      }
       while (inductionVariable < times);
    var tmp0 = this.a1y_1;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
        var tmp$ret$5 = cur & 4611686018427387903n;
        var upd = constructEBCompletedAndPauseFlag(tmp$ret$5, true);
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          break $l$block;
        }
      }
    }
    while (true) {
      var b_0 = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
      var ebCompletedAndBit = this.a1y_1.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
      var ebCompleted_0 = ebCompletedAndBit & 4611686018427387903n;
      // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
      var pauseExpandBuffers = !((ebCompletedAndBit & 4611686018427387904n) === 0n);
      if (b_0 === ebCompleted_0 && b_0 === BufferedChannel$_get_bufferEndCounter__5q9ugm(this)) {
        var tmp0_0 = this.a1y_1;
        $l$block_0: {
          // Inline function 'kotlinx.atomicfu.update' call
          while (true) {
            var cur_0 = tmp0_0.kotlinx$atomicfu$value;
            // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
            var tmp$ret$10 = cur_0 & 4611686018427387903n;
            var upd_0 = constructEBCompletedAndPauseFlag(tmp$ret$10, false);
            if (tmp0_0.atomicfu$compareAndSet(cur_0, upd_0)) {
              break $l$block_0;
            }
          }
        }
        return Unit$instance;
      }
      if (!pauseExpandBuffers) {
        this.a1y_1.atomicfu$compareAndSet(ebCompletedAndBit, constructEBCompletedAndPauseFlag(ebCompleted_0, true));
      }
    }
  };
  protoOf(BufferedChannel).t = function () {
    return new BufferedChannel$BufferedChannelIterator(this);
  };
  protoOf(BufferedChannel).y1y = function () {
    var tmp = this.f1y_1.kotlinx$atomicfu$value;
    return tmp == null || tmp instanceof Error ? tmp : THROW_CCE();
  };
  protoOf(BufferedChannel).v1z = function () {
    var tmp0_elvis_lhs = this.y1y();
    return tmp0_elvis_lhs == null ? new ClosedSendChannelException('Channel was closed') : tmp0_elvis_lhs;
  };
  protoOf(BufferedChannel).l22 = function () {
  };
  protoOf(BufferedChannel).m22 = function (cause) {
    return this.n22(cause, false);
  };
  protoOf(BufferedChannel).r1m = function (cause) {
    this.p22(cause);
  };
  protoOf(BufferedChannel).p22 = function (cause) {
    return this.n22(cause == null ? CancellationException$CancellationException_init_$Create$('Channel was cancelled') : cause, true);
  };
  protoOf(BufferedChannel).n22 = function (cause, cancel) {
    if (cancel) {
      BufferedChannel$markCancellationStarted(this);
    }
    var closedByThisOperation = this.f1y_1.atomicfu$compareAndSet(get_NO_CLOSE_CAUSE(), cause);
    if (cancel) {
      BufferedChannel$markCancelled(this);
    } else {
      BufferedChannel$markClosed(this);
    }
    BufferedChannel$completeCloseOrCancel(this);
    // Inline function 'kotlin.also' call
    this.l22();
    if (closedByThisOperation) {
      BufferedChannel$invokeCloseHandler(this);
    }
    return closedByThisOperation;
  };
  protoOf(BufferedChannel).o20 = function () {
    return false;
  };
  protoOf(BufferedChannel).m20 = function () {
    return BufferedChannel$_get_isClosedForSend0__oalsbu(this, this.x1x_1.kotlinx$atomicfu$value);
  };
  protoOf(BufferedChannel).a1z = function () {
    return BufferedChannel$_get_isClosedForReceive0__eb7y4v(this, this.x1x_1.kotlinx$atomicfu$value);
  };
  protoOf(BufferedChannel).q20 = function () {
    $l$loop: while (true) {
      var segment = this.c1y_1.kotlinx$atomicfu$value;
      var r = this.w1z();
      var s = this.z1y();
      if (s <= r)
        return false;
      // Inline function 'kotlin.Long.div' call
      var other = get_SEGMENT_SIZE();
      var id = divide(r, fromInt(other));
      if (!(segment.j1p_1 === id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this, id, segment);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          if (this.c1y_1.kotlinx$atomicfu$value.j1p_1 < id) {
            return false;
          } else {
            continue $l$loop;
          }
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      segment.t1y();
      // Inline function 'kotlin.Long.rem' call
      var other_0 = get_SEGMENT_SIZE();
      var tmp$ret$1 = modulo(r, fromInt(other_0));
      var i = convertToInt(tmp$ret$1);
      if (BufferedChannel$isCellNonEmpty(this, segment, i, r))
        return true;
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$2 = add(r, fromInt(1));
      this.y1x_1.atomicfu$compareAndSet(r, tmp$ret$2);
    }
  };
  protoOf(BufferedChannel).toString = function () {
    var sb = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
    var this_0 = this.x1x_1.kotlinx$atomicfu$value;
    var tmp0_subject = convertToInt(shiftRight(this_0, 60));
    if (tmp0_subject === 2) {
      sb.q('closed,');
    } else if (tmp0_subject === 3) {
      sb.q('cancelled,');
    }
    sb.q('capacity=' + this.v1x_1 + ',');
    sb.q('data=[');
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = listOf([this.c1y_1.kotlinx$atomicfu$value, this.b1y_1.kotlinx$atomicfu$value, this.d1y_1.kotlinx$atomicfu$value]);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!(element === get_NULL_SEGMENT())) {
        destination.c1(element);
      }
    }
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.minBy' call
      var iterator = destination.t();
      if (!iterator.u())
        throw NoSuchElementException$NoSuchElementException_init_$Create$();
      var minElem = iterator.v();
      if (!iterator.u()) {
        tmp$ret$4 = minElem;
        break $l$block;
      }
      var minValue = minElem.j1p_1;
      do {
        var e = iterator.v();
        var v = e.j1p_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.u());
      tmp$ret$4 = minElem;
    }
    var firstSegment = tmp$ret$4;
    var r = this.w1z();
    var s = this.z1y();
    var segment = firstSegment;
    append_elements: while (true) {
      var inductionVariable = 0;
      var last_0 = get_SEGMENT_SIZE();
      if (inductionVariable < last_0)
        process_cell: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_0 = segment.j1p_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_1 = multiply(tmp0_0, fromInt(other));
          var globalCellIndex = add(this_1, fromInt(i));
          if (globalCellIndex >= s && globalCellIndex >= r)
            break append_elements;
          var cellState = segment.r1x(i);
          var element_0 = segment.o1x(i);
          var tmp;
          if (!(cellState == null) && isInterface(cellState, CancellableContinuation)) {
            tmp = (s <= globalCellIndex ? globalCellIndex < r : false) ? 'receive' : (r <= globalCellIndex ? globalCellIndex < s : false) ? 'send' : 'cont';
          } else {
            if (!(cellState == null) && isInterface(cellState, SelectInstance)) {
              tmp = (s <= globalCellIndex ? globalCellIndex < r : false) ? 'onReceive' : (r <= globalCellIndex ? globalCellIndex < s : false) ? 'onSend' : 'select';
            } else {
              if (cellState instanceof ReceiveCatching) {
                tmp = 'receiveCatching';
              } else {
                if (cellState instanceof BufferedChannel$SendBroadcast) {
                  tmp = 'sendBroadcast';
                } else {
                  if (cellState instanceof WaiterEB) {
                    tmp = 'EB(' + cellState.toString() + ')';
                  } else {
                    if (equals(cellState, get_RESUMING_BY_RCV()) || equals(cellState, get_RESUMING_BY_EB())) {
                      tmp = 'resuming_sender';
                    } else {
                      if (cellState == null || (equals(cellState, get_IN_BUFFER()) || equals(cellState, get_DONE_RCV())) || (equals(cellState, get_POISONED()) || equals(cellState, get_INTERRUPTED_RCV()) || (equals(cellState, get_INTERRUPTED_SEND()) || equals(cellState, get_CHANNEL_CLOSED())))) {
                        continue process_cell;
                      } else {
                        tmp = toString(cellState);
                      }
                    }
                  }
                }
              }
            }
          }
          var cellStateString = tmp;
          if (!(element_0 == null)) {
            sb.q('(' + cellStateString + ',' + toString(element_0) + '),');
          } else {
            sb.q(cellStateString + ',');
          }
        }
         while (inductionVariable < last_0);
      var tmp4_elvis_lhs = segment.p1y();
      var tmp_0;
      if (tmp4_elvis_lhs == null) {
        break append_elements;
      } else {
        tmp_0 = tmp4_elvis_lhs;
      }
      segment = tmp_0;
    }
    if (last(sb) === Char$__init__impl__fq95zl(44)) {
      sb.tc(sb.a() - 1 | 0);
    }
    sb.q(']');
    return sb.toString();
  };
  function WaiterEB(waiter) {
    this.y1z_1 = waiter;
  }
  protoOf(WaiterEB).toString = function () {
    return 'WaiterEB(' + toString(this.y1z_1) + ')';
  };
  function initialBufferEnd(capacity) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    switch (capacity) {
      case 0:
        return 0n;
      case 2147483647:
        return 9223372036854775807n;
      default:
        return fromInt(capacity);
    }
  }
  function ReceiveCatching() {
  }
  function tryResume0(_this__u8e3s4, value, onCancellation) {
    onCancellation = onCancellation === VOID ? null : onCancellation;
    _init_properties_BufferedChannel_kt__d6uc4y();
    // Inline function 'kotlin.let' call
    var token = _this__u8e3s4.g1o(value, null, onCancellation);
    var tmp;
    if (!(token == null)) {
      _this__u8e3s4.h1o(token);
      tmp = true;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function constructEBCompletedAndPauseFlag(counter, pauseEB) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return add(pauseEB ? 4611686018427387904n : 0n, counter);
  }
  function constructSendersAndCloseStatus(counter, closeStatus) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return add(shiftLeft(fromInt(closeStatus), 60), counter);
  }
  function createSegmentFunction() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return createSegment$ref();
  }
  function createSegment(id, prev) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return new ChannelSegment(id, prev, prev.l1x(), 0);
  }
  function createSegment$ref() {
    return constructCallableReference(function (p0, p1) {
      return createSegment(p0, p1);
    }, 2, 0, 14, 'createSegment');
  }
  var properties_initialized_BufferedChannel_kt_58tjvw;
  function _init_properties_BufferedChannel_kt__d6uc4y() {
    var state = properties_initialized_BufferedChannel_kt_58tjvw;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_BufferedChannel_kt_58tjvw = 0;
    try {
      NULL_SEGMENT = new ChannelSegment(-1n, null, null, 0);
      SEGMENT_SIZE = systemProp('kotlinx.coroutines.bufferedChannel.segmentSize', 32);
      EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS = systemProp('kotlinx.coroutines.bufferedChannel.expandBufferCompletionWaitIterations', 10000);
      BUFFERED = new Symbol('BUFFERED');
      IN_BUFFER = new Symbol('SHOULD_BUFFER');
      RESUMING_BY_RCV = new Symbol('S_RESUMING_BY_RCV');
      RESUMING_BY_EB = new Symbol('RESUMING_BY_EB');
      POISONED = new Symbol('POISONED');
      DONE_RCV = new Symbol('DONE_RCV');
      INTERRUPTED_SEND = new Symbol('INTERRUPTED_SEND');
      INTERRUPTED_RCV = new Symbol('INTERRUPTED_RCV');
      CHANNEL_CLOSED = new Symbol('CHANNEL_CLOSED');
      SUSPEND = new Symbol('SUSPEND');
      SUSPEND_NO_WAITER = new Symbol('SUSPEND_NO_WAITER');
      FAILED = new Symbol('FAILED');
      NO_RECEIVE_RESULT = new Symbol('NO_RECEIVE_RESULT');
      CLOSE_HANDLER_CLOSED = new Symbol('CLOSE_HANDLER_CLOSED');
      CLOSE_HANDLER_INVOKED = new Symbol('CLOSE_HANDLER_INVOKED');
      NO_CLOSE_CAUSE = new Symbol('NO_CLOSE_CAUSE');
    } catch ($p) {
      var reason = $p;
      properties_initialized_BufferedChannel_kt_58tjvw = 2;
      staticInitializationFailure(reason);
    }
  }
  var Channel$Factory$instance;
  function Channel$Factory$getInstance() {
    Channel$static_init();
    return Channel$Factory$instance;
  }
  var Channel$static_init_state;
  function Channel$static_init() {
    var state = Channel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Channel);
    }
    Channel$static_init_state = 0;
    try {
      if (Channel$Factory$instance == null)
        new Channel$Factory();
    } catch ($p) {
      var reason = $p;
      Channel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Channel$Factory() {
    Channel$Factory$instance = this;
    this.r22_1 = 2147483647;
    this.s22_1 = 0;
    this.t22_1 = -1;
    this.u22_1 = -2;
    this.v22_1 = -3;
    this.w22_1 = 'kotlinx.coroutines.channels.defaultBuffer';
    this.x22_1 = systemProp('kotlinx.coroutines.channels.defaultBuffer', 64, 1, 2147483646);
  }
  function Channel() {
  }
  function ReceiveChannel() {
  }
  function SendChannel() {
  }
  var ChannelResult$Companion$instance;
  function ChannelResult$Companion$getInstance() {
    ChannelResult$static_init();
    return ChannelResult$Companion$instance;
  }
  var ChannelResult$static_init_state;
  function ChannelResult$static_init() {
    var state = ChannelResult$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelResult);
    }
    ChannelResult$static_init_state = 0;
    try {
      if (ChannelResult$Companion$instance == null)
        new ChannelResult$Companion();
    } catch ($p) {
      var reason = $p;
      ChannelResult$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelResult$__init__impl__l10mez(holder) {
    ChannelResult$static_init();
    return holder;
  }
  function ChannelResult$__get_holder__impl__df50ig($this) {
    return $this;
  }
  function ChannelResult$__get_isSuccess__impl__hfis29($this) {
    return !(ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Failed);
  }
  function ChannelResult$__get_isClosed__impl__kdsl42($this) {
    return ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Closed;
  }
  function ChannelResult$getOrNull_impl_wuf2zz($this) {
    var tmp;
    if (!(ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Failed)) {
      tmp = ChannelResult$__get_holder__impl__df50ig($this);
    } else {
      tmp = null;
    }
    return tmp;
  }
  function ChannelResult$exceptionOrNull_impl_s0ay60($this) {
    var tmp = ChannelResult$__get_holder__impl__df50ig($this);
    var tmp0_safe_receiver = tmp instanceof ChannelResult$Closed ? tmp : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y22_1;
  }
  function ChannelResult$Failed() {
  }
  protoOf(ChannelResult$Failed).toString = function () {
    return 'Failed';
  };
  function ChannelResult$Closed(cause) {
    ChannelResult$Failed.call(this);
    this.y22_1 = cause;
  }
  protoOf(ChannelResult$Closed).equals = function (other) {
    var tmp;
    if (other instanceof ChannelResult$Closed) {
      tmp = equals(this.y22_1, other.y22_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ChannelResult$Closed).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.y22_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(ChannelResult$Closed).toString = function () {
    return 'Closed(' + toString_0(this.y22_1) + ')';
  };
  function ChannelResult$Companion() {
    ChannelResult$Companion$instance = this;
    this.a20_1 = new ChannelResult$Failed();
  }
  protoOf(ChannelResult$Companion).b20 = function (value) {
    return ChannelResult$__init__impl__l10mez(value);
  };
  protoOf(ChannelResult$Companion).j22 = function () {
    return ChannelResult$__init__impl__l10mez(this.a20_1);
  };
  protoOf(ChannelResult$Companion).p20 = function (cause) {
    return ChannelResult$__init__impl__l10mez(new ChannelResult$Closed(cause));
  };
  function ChannelResult$toString_impl_1t8moz($this) {
    var tmp;
    if (ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Closed) {
      tmp = ChannelResult$__get_holder__impl__df50ig($this).toString();
    } else {
      tmp = 'Value(' + toString_0(ChannelResult$__get_holder__impl__df50ig($this)) + ')';
    }
    return tmp;
  }
  function ChannelResult$hashCode_impl_nkejhu($this) {
    return $this == null ? 0 : hashCode($this);
  }
  function ChannelResult$equals_impl_8ya4pi($this, other) {
    if (!(other instanceof ChannelResult))
      return false;
    var tmp0_other_with_cast = other.s20_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ChannelResult(holder) {
    ChannelResult$Companion$getInstance();
    this.s20_1 = holder;
  }
  protoOf(ChannelResult).toString = function () {
    return ChannelResult$toString_impl_1t8moz(this.s20_1);
  };
  protoOf(ChannelResult).hashCode = function () {
    return ChannelResult$hashCode_impl_nkejhu(this.s20_1);
  };
  protoOf(ChannelResult).equals = function (other) {
    return ChannelResult$equals_impl_8ya4pi(this.s20_1, other);
  };
  function ClosedReceiveChannelException(message) {
    NoSuchElementException$NoSuchElementException_init_$Init$(message, this);
    captureStack(this, ClosedReceiveChannelException);
  }
  function ClosedSendChannelException(message) {
    IllegalStateException$IllegalStateException_init_$Init$(message, this);
    captureStack(this, ClosedSendChannelException);
  }
  function Channel_0(capacity, onBufferOverflow, onUndeliveredElement) {
    capacity = capacity === VOID ? 0 : capacity;
    onBufferOverflow = onBufferOverflow === VOID ? BufferOverflow$SUSPEND$getInstance() : onBufferOverflow;
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    switch (capacity) {
      case 0:
        var tmp = onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance()) ? new BufferedChannel(0, onUndeliveredElement) : new ConflatedBufferedChannel(1, onBufferOverflow, onUndeliveredElement);
        break;
      case -1:
        // Inline function 'kotlin.require' call

        if (!onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance())) {
          var message = 'CONFLATED capacity cannot be used with non-default onBufferOverflow';
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
        }

        tmp = new ConflatedBufferedChannel(1, BufferOverflow$DROP_OLDEST$getInstance(), onUndeliveredElement);
        break;
      case 2147483647:
        tmp = new BufferedChannel(2147483647, onUndeliveredElement);
        break;
      case -2:
        tmp = onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance()) ? new BufferedChannel(Channel$Factory$getInstance().x22_1, onUndeliveredElement) : new ConflatedBufferedChannel(1, onBufferOverflow, onUndeliveredElement);
        break;
      default:
        tmp = onBufferOverflow === BufferOverflow$SUSPEND$getInstance() ? new BufferedChannel(capacity, onUndeliveredElement) : new ConflatedBufferedChannel(capacity, onBufferOverflow, onUndeliveredElement);
        break;
    }
    return tmp;
  }
  var ChannelCoroutine$static_init_state;
  function ChannelCoroutine$static_init() {
    var state = ChannelCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelCoroutine);
    }
    ChannelCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ChannelCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelCoroutine(parentContext, _channel, initParentJob, active) {
    ChannelCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, initParentJob, active);
    this.c23_1 = _channel;
  }
  protoOf(ChannelCoroutine).r1m = function (cause) {
    if (this.e1m())
      return Unit$instance;
    var tmp;
    if (cause == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(null == null ? this.m1l() : null, null, this);
    } else {
      tmp = cause;
    }
    this.t1m(tmp);
  };
  protoOf(ChannelCoroutine).q22 = function (cause, $super) {
    return this.s1m(cause, $super == null || $super instanceof ChannelCoroutine ? $super : THROW_CCE());
  };
  protoOf(ChannelCoroutine).t1m = function (cause) {
    var exception = this.j1m(cause);
    this.c23_1.r1m(exception);
    this.w1m(exception);
  };
  protoOf(ChannelCoroutine).m20 = function () {
    return this.c23_1.m20();
  };
  protoOf(ChannelCoroutine).h22 = function (element, $completion) {
    return this.c23_1.h22(element, $completion);
  };
  protoOf(ChannelCoroutine).i22 = function (element) {
    return this.c23_1.i22(element);
  };
  protoOf(ChannelCoroutine).m22 = function (cause) {
    return this.c23_1.m22(cause);
  };
  protoOf(ChannelCoroutine).k22 = function ($completion) {
    return this.c23_1.k22($completion);
  };
  protoOf(ChannelCoroutine).t = function () {
    return this.c23_1.t();
  };
  function cancelConsumed(_this__u8e3s4, cause) {
    var tmp;
    if (cause == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_elvis_lhs = cause instanceof CancellationException ? cause : null;
      tmp = tmp0_elvis_lhs == null ? CancellationException_0('Channel was consumed, consumer had failed', cause) : tmp0_elvis_lhs;
    }
    _this__u8e3s4.r1m(tmp);
  }
  function ConflatedBufferedChannel$trySendImpl($this, element, isSendOp) {
    return $this.q23_1 === BufferOverflow$DROP_LATEST$getInstance() ? ConflatedBufferedChannel$trySendDropLatest($this, element, isSendOp) : ConflatedBufferedChannel$trySendDropOldest($this, element);
  }
  function ConflatedBufferedChannel$trySendDropLatest($this, element, isSendOp) {
    var result = protoOf(BufferedChannel).i22.call($this, element);
    if (ChannelResult$__get_isSuccess__impl__hfis29(result) || ChannelResult$__get_isClosed__impl__kdsl42(result))
      return result;
    if (isSendOp) {
      var tmp0_safe_receiver = $this.w1x_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        throw tmp1_safe_receiver;
      }
    }
    return ChannelResult$Companion$getInstance().b20(Unit$instance);
  }
  function ConflatedBufferedChannel$trySendDropOldest($this, element) {
    var tmp4 = get_BUFFERED();
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
      var segment = BufferedChannel$access$_get_sendSegment__wdza2u($this).kotlinx$atomicfu$value;
      $l$loop_0: while (true) {
        var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this).atomicfu$getAndIncrement$long();
        var s = sendersAndCloseStatusCur & 1152921504606846975n;
        var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, sendersAndCloseStatusCur);
        // Inline function 'kotlin.Long.div' call
        var other = get_SEGMENT_SIZE();
        var id = divide(s, fromInt(other));
        // Inline function 'kotlin.Long.rem' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$3 = modulo(s, fromInt(other_0));
        var i = convertToInt(tmp$ret$3);
        if (!(segment.j1p_1 === id)) {
          var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend($this, id, segment);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            if (closed) {
              return ChannelResult$Companion$getInstance().p20($this.v1z());
            } else {
              continue $l$loop_0;
            }
          } else {
            tmp = tmp0_elvis_lhs;
          }
          segment = tmp;
        }
        switch (BufferedChannel$access$updateCellSend($this, segment, i, element, s, tmp4, closed)) {
          case 0:
            segment.t1y();
            return ChannelResult$Companion$getInstance().b20(Unit$instance);
          case 1:
            return ChannelResult$Companion$getInstance().b20(Unit$instance);
          case 2:
            if (closed) {
              segment.j1y();
              return ChannelResult$Companion$getInstance().p20($this.v1z());
            }

            var tmp2_safe_receiver = !(tmp4 == null) && isInterface(tmp4, Waiter) ? tmp4 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension($this, tmp2_safe_receiver, segment, i);
            }

            var tmp0 = segment.j1p_1;
            // Inline function 'kotlin.Long.times' call

            var other_1 = get_SEGMENT_SIZE();
            // Inline function 'kotlin.Long.plus' call

            var this_0 = multiply(tmp0, fromInt(other_1));
            var tmp$ret$10 = add(this_0, fromInt(i));
            $this.n20(tmp$ret$10);
            return ChannelResult$Companion$getInstance().b20(Unit$instance);
          case 4:
            if (s < $this.w1z()) {
              segment.t1y();
            }

            return ChannelResult$Companion$getInstance().p20($this.v1z());
          case 5:
            segment.t1y();
            continue $l$loop_0;
          case 3:
            // Inline function 'kotlin.error' call

            var message = 'unexpected';
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp$ret$0;
  }
  function ConflatedBufferedChannel(capacity, onBufferOverflow, onUndeliveredElement) {
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    BufferedChannel.call(this, capacity, onUndeliveredElement);
    this.p23_1 = capacity;
    this.q23_1 = onBufferOverflow;
    // Inline function 'kotlin.require' call
    if (!!(this.q23_1 === BufferOverflow$SUSPEND$getInstance())) {
      var message = 'This implementation does not support suspension for senders, use ' + getKClass(BufferedChannel).o() + ' instead';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.p23_1 >= 1)) {
      var message_0 = 'Buffered channel capacity must be at least 1, but ' + this.p23_1 + ' was specified';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(ConflatedBufferedChannel).o20 = function () {
    return this.q23_1.equals(BufferOverflow$DROP_OLDEST$getInstance());
  };
  protoOf(ConflatedBufferedChannel).h22 = function (element, $completion) {
    // Inline function 'kotlinx.coroutines.channels.onClosed' call
    var this_0 = ConflatedBufferedChannel$trySendImpl(this, element, true);
    if (ChannelResult$__get_holder__impl__df50ig(this_0) instanceof ChannelResult$Closed) {
      ChannelResult$exceptionOrNull_impl_s0ay60(this_0);
      var tmp0_safe_receiver = this.w1x_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        addSuppressed(tmp1_safe_receiver, this.v1z());
        throw tmp1_safe_receiver;
      }
      throw this.v1z();
    }
    return Unit$instance;
  };
  protoOf(ConflatedBufferedChannel).i22 = function (element) {
    return ConflatedBufferedChannel$trySendImpl(this, element, false);
  };
  function produce(_this__u8e3s4, context, capacity, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    capacity = capacity === VOID ? 0 : capacity;
    return produce_0(_this__u8e3s4, context, capacity, BufferOverflow$SUSPEND$getInstance(), CoroutineStart$DEFAULT$getInstance(), null, block);
  }
  function ProducerScope() {
  }
  function produce_0(_this__u8e3s4, context, capacity, onBufferOverflow, start, onCompletion, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    capacity = capacity === VOID ? 0 : capacity;
    onBufferOverflow = onBufferOverflow === VOID ? BufferOverflow$SUSPEND$getInstance() : onBufferOverflow;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    onCompletion = onCompletion === VOID ? null : onCompletion;
    var channel = Channel_0(capacity, onBufferOverflow);
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = new ProducerCoroutine(newContext, channel);
    if (!(onCompletion == null)) {
      coroutine.k1m(onCompletion);
    }
    coroutine.w1l(start, coroutine, block);
    return coroutine;
  }
  var ProducerCoroutine$static_init_state;
  function ProducerCoroutine$static_init() {
    var state = ProducerCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ProducerCoroutine);
    }
    ProducerCoroutine$static_init_state = 0;
    try {
      ChannelCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ProducerCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ProducerCoroutine(parentContext, channel) {
    ProducerCoroutine$static_init();
    ChannelCoroutine.call(this, parentContext, channel, true, true);
  }
  protoOf(ProducerCoroutine).j1l = function () {
    return protoOf(ChannelCoroutine).j1l.call(this);
  };
  protoOf(ProducerCoroutine).v23 = function (value) {
    this.c23_1.o22();
  };
  protoOf(ProducerCoroutine).k1l = function (value) {
    var tmp = ensureNotNull(value);
    return this.v23(tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(ProducerCoroutine).l1l = function (cause, handled) {
    var processed = this.c23_1.m22(cause);
    if (!processed && !handled) {
      handleCoroutineException(this.h1l_1, cause);
    }
  };
  protoOf(ProducerCoroutine).q22 = function (cause, $super) {
    return this.s1m(cause, $super == null || $super instanceof ProducerCoroutine ? $super : THROW_CCE());
  };
  function get_CLOSED() {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    return CLOSED;
  }
  var CLOSED;
  function Segment(id, prev, pointers) {
    ConcurrentLinkedListNode.call(this, prev);
    this.j1p_1 = id;
    this.k1p_1 = atomic$int$1(pointers << 16);
  }
  protoOf(Segment).k1y = function () {
    return this.k1p_1.kotlinx$atomicfu$value === this.m1x() && !this.r1y();
  };
  protoOf(Segment).l1y = function () {
    var tmp0 = this.k1p_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlinx.coroutines.internal.addConditionally' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        if (!(!(cur === this.m1x()) || this.r1y())) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        if (tmp0.atomicfu$compareAndSet(cur, cur + 65536 | 0)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(Segment).m1y = function () {
    return this.k1p_1.atomicfu$addAndGet(-65536) === this.m1x() && !this.r1y();
  };
  protoOf(Segment).j1y = function () {
    if (this.k1p_1.atomicfu$incrementAndGet() === this.m1x()) {
      this.m4();
    }
  };
  function close(_this__u8e3s4) {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    var cur = _this__u8e3s4;
    while (true) {
      // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
      var this_0 = cur;
      // Inline function 'kotlin.let' call
      var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this_0);
      var tmp;
      if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
        return cur;
      } else {
        tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
      }
      var next = tmp;
      if (next === null) {
        if (cur.u1y())
          return cur;
      } else {
        cur = next;
      }
    }
  }
  function SegmentOrClosed$__init__impl__70wtqb(value) {
    return value;
  }
  function SegmentOrClosed$_get_value__yn4urm($this) {
    return $this;
  }
  function SegmentOrClosed$__get_isClosed__impl__begusg($this) {
    return SegmentOrClosed$_get_value__yn4urm($this) === get_CLOSED();
  }
  function SegmentOrClosed$__get_segment__impl__76qqdx($this) {
    var tmp;
    if (SegmentOrClosed$_get_value__yn4urm($this) === get_CLOSED()) {
      // Inline function 'kotlin.error' call
      var message = 'Does not contain segment';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      var tmp_0 = ensureNotNull(SegmentOrClosed$_get_value__yn4urm($this));
      tmp = tmp_0 instanceof Segment ? tmp_0 : THROW_CCE();
    }
    return tmp;
  }
  function SegmentOrClosed$toString_impl_tv62u9($this) {
    return 'SegmentOrClosed(' + 'value=' + toString_0($this) + ')';
  }
  function SegmentOrClosed$hashCode_impl_jes2c0($this) {
    return $this == null ? 0 : hashCode($this);
  }
  function SegmentOrClosed$equals_impl_vlht7w($this, other) {
    if (!(other instanceof SegmentOrClosed))
      return false;
    var tmp0_other_with_cast = other.r20_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function SegmentOrClosed(value) {
    this.r20_1 = value;
  }
  protoOf(SegmentOrClosed).toString = function () {
    return SegmentOrClosed$toString_impl_tv62u9(this.r20_1);
  };
  protoOf(SegmentOrClosed).hashCode = function () {
    return SegmentOrClosed$hashCode_impl_jes2c0(this.r20_1);
  };
  protoOf(SegmentOrClosed).equals = function (other) {
    return SegmentOrClosed$equals_impl_vlht7w(this.r20_1, other);
  };
  function ConcurrentLinkedListNode$_get_nextOrClosed__46i2wz($this) {
    return $this.n1y_1.kotlinx$atomicfu$value;
  }
  function ConcurrentLinkedListNode$_get_aliveSegmentLeft__fmgsgi($this) {
    var cur = $this.s1y();
    while (!(cur === null) && cur.k1y())
      cur = cur.o1y_1.kotlinx$atomicfu$value;
    return cur;
  }
  function ConcurrentLinkedListNode$_get_aliveSegmentRight__9yujg9($this) {
    // Inline function 'kotlinx.coroutines.assert' call
    var cur = ensureNotNull($this.p1y());
    while (cur.k1y()) {
      var tmp0_elvis_lhs = cur.p1y();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return cur;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      cur = tmp;
    }
    return cur;
  }
  function ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9($this) {
    return ConcurrentLinkedListNode$_get_nextOrClosed__46i2wz($this);
  }
  function ConcurrentLinkedListNode(prev) {
    this.n1y_1 = atomic$ref$1(null);
    this.o1y_1 = atomic$ref$1(prev);
  }
  protoOf(ConcurrentLinkedListNode).p1y = function () {
    // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
    // Inline function 'kotlin.let' call
    var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this);
    var tmp;
    if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
      return null;
    } else {
      tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
    }
    return tmp;
  };
  protoOf(ConcurrentLinkedListNode).q1y = function (value) {
    return this.n1y_1.atomicfu$compareAndSet(null, value);
  };
  protoOf(ConcurrentLinkedListNode).r1y = function () {
    return this.p1y() == null;
  };
  protoOf(ConcurrentLinkedListNode).s1y = function () {
    return this.o1y_1.kotlinx$atomicfu$value;
  };
  protoOf(ConcurrentLinkedListNode).t1y = function () {
    // Inline function 'kotlinx.atomicfu.AtomicRef.lazySet' call
    this.o1y_1.kotlinx$atomicfu$value = null;
  };
  protoOf(ConcurrentLinkedListNode).u1y = function () {
    return this.n1y_1.atomicfu$compareAndSet(null, get_CLOSED());
  };
  protoOf(ConcurrentLinkedListNode).m4 = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    if (this.r1y())
      return Unit$instance;
    $l$loop_0: while (true) {
      var prev = ConcurrentLinkedListNode$_get_aliveSegmentLeft__fmgsgi(this);
      var next = ConcurrentLinkedListNode$_get_aliveSegmentRight__9yujg9(this);
      var tmp0 = next.o1y_1;
      $l$block: {
        // Inline function 'kotlinx.atomicfu.update' call
        while (true) {
          var cur = tmp0.kotlinx$atomicfu$value;
          var upd = cur === null ? null : prev;
          if (tmp0.atomicfu$compareAndSet(cur, upd)) {
            break $l$block;
          }
        }
      }
      if (!(prev === null))
        prev.n1y_1.kotlinx$atomicfu$value = next;
      if (next.k1y() && !next.r1y())
        continue $l$loop_0;
      if (!(prev === null) && prev.k1y())
        continue $l$loop_0;
      return Unit$instance;
    }
  };
  function findSegmentInternal(_this__u8e3s4, id, createNewSegment) {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    var cur = _this__u8e3s4;
    $l$loop: while (cur.j1p_1 < id || cur.k1y()) {
      // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
      var this_0 = cur;
      // Inline function 'kotlin.let' call
      var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this_0);
      var tmp;
      if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
        return SegmentOrClosed$__init__impl__70wtqb(get_CLOSED());
      } else {
        tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
      }
      var next = tmp;
      if (!(next == null)) {
        cur = next;
        continue $l$loop;
      }
      // Inline function 'kotlin.Long.plus' call
      var this_1 = cur.j1p_1;
      var newTail = createNewSegment(add(this_1, fromInt(1)), cur);
      if (cur.q1y(newTail)) {
        if (cur.k1y()) {
          cur.m4();
        }
        cur = newTail;
      }
    }
    return SegmentOrClosed$__init__impl__70wtqb(cur);
  }
  function access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy() {
    return get_CLOSED();
  }
  var properties_initialized_ConcurrentLinkedList_kt_kwt434;
  function _init_properties_ConcurrentLinkedList_kt__5gcgzy() {
    var state = properties_initialized_ConcurrentLinkedList_kt_kwt434;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ConcurrentLinkedList_kt_kwt434 = 0;
    try {
      CLOSED = new Symbol('CLOSED');
    } catch ($p) {
      var reason = $p;
      properties_initialized_ConcurrentLinkedList_kt_kwt434 = 2;
      staticInitializationFailure(reason);
    }
  }
  function handleUncaughtCoroutineException(context, exception) {
    var _iterator__ex2g4s = get_platformExceptionHandlers().t();
    while (_iterator__ex2g4s.u()) {
      var handler = _iterator__ex2g4s.v();
      try {
        handler.h1s(context, exception);
      } catch ($p) {
        if ($p instanceof ExceptionSuccessfullyProcessed) {
          var _unused_var__etf5q3 = $p;
          return Unit$instance;
        } else {
          if ($p instanceof Error) {
            var t = $p;
            propagateExceptionFinalResort(handlerException(exception, t));
          } else {
            throw $p;
          }
        }
      }
    }
    try {
      addSuppressed(exception, new DiagnosticCoroutineContextException(context));
    } catch ($p_0) {
      if ($p_0 instanceof Error) {
        var e = $p_0;
      } else {
        throw $p_0;
      }
    }
    propagateExceptionFinalResort(exception);
  }
  function ExceptionSuccessfullyProcessed() {
  }
  function get_UNDEFINED() {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    return UNDEFINED;
  }
  var UNDEFINED;
  function get_REUSABLE_CLAIMED() {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    return REUSABLE_CLAIMED;
  }
  var REUSABLE_CLAIMED;
  function resumeCancellableWithInternal(_this__u8e3s4, result) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    var tmp;
    if (_this__u8e3s4 instanceof DispatchedContinuation) {
      // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeCancellableWith' call
      var state = toState_0(result);
      if (safeIsDispatchNeeded(_this__u8e3s4.w1o_1, _this__u8e3s4.a9())) {
        _this__u8e3s4.y1o_1 = state;
        _this__u8e3s4.f1p_1 = 1;
        safeDispatch(_this__u8e3s4.w1o_1, _this__u8e3s4.a9(), _this__u8e3s4);
      } else {
        $l$block: {
          // Inline function 'kotlinx.coroutines.internal.executeUnconfined' call
          // Inline function 'kotlinx.coroutines.assert' call
          var eventLoop = ThreadLocalEventLoop$getInstance().a1t();
          if (false && eventLoop.v1s()) {
            break $l$block;
          }
          if (eventLoop.u1s()) {
            _this__u8e3s4.y1o_1 = state;
            _this__u8e3s4.f1p_1 = 1;
            eventLoop.t1s(_this__u8e3s4);
          } else {
            // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
            eventLoop.w1s(true);
            try {
              var tmp$ret$5;
              $l$block_0: {
                // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeCancelled' call
                var job = _this__u8e3s4.a9().h9(Job$Key$instance);
                if (!(job == null) && !job.j1l()) {
                  var cause = job.h1m();
                  _this__u8e3s4.z1p(state, cause);
                  // Inline function 'kotlin.coroutines.resumeWithException' call
                  // Inline function 'kotlin.Result$Companion.failure' call
                  var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(cause));
                  _this__u8e3s4.f9(tmp$ret$7);
                  tmp$ret$5 = true;
                  break $l$block_0;
                }
                tmp$ret$5 = false;
              }
              if (!tmp$ret$5) {
                // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeUndispatchedWith' call
                _this__u8e3s4.x1o_1;
                // Inline function 'kotlinx.coroutines.withContinuationContext' call
                _this__u8e3s4.z1o_1;
                _this__u8e3s4.x1o_1.f9(result);
              }
              while (!!eventLoop.s1s()) {
              }
            } catch ($p) {
              if ($p instanceof Error) {
                var e = $p;
                _this__u8e3s4.u1q(e);
              } else {
                throw $p;
              }
            }
            finally {
              eventLoop.x1s(true);
            }
          }
        }
      }
      tmp = Unit$instance;
    } else {
      _this__u8e3s4.f9(result);
      tmp = Unit$instance;
    }
    return tmp;
  }
  function DispatchedContinuation$_get_reusableCancellableContinuation__77pdvf($this) {
    var tmp = $this.a1p_1.kotlinx$atomicfu$value;
    return tmp instanceof CancellableContinuationImpl ? tmp : null;
  }
  function DispatchedContinuation(dispatcher, continuation) {
    DispatchedTask.call(this, -1);
    this.w1o_1 = dispatcher;
    this.x1o_1 = continuation;
    this.y1o_1 = get_UNDEFINED();
    this.z1o_1 = threadContextElements(this.a9());
    this.a1p_1 = atomic$ref$1(null);
  }
  protoOf(DispatchedContinuation).e1p = function () {
    return !(this.a1p_1.kotlinx$atomicfu$value == null);
  };
  protoOf(DispatchedContinuation).w23 = function () {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1p_1;
    while (true) {
      if (!(this_0.kotlinx$atomicfu$value === get_REUSABLE_CLAIMED()))
        return Unit$instance;
    }
  };
  protoOf(DispatchedContinuation).f1s = function () {
    this.w23();
    var tmp0_safe_receiver = DispatchedContinuation$_get_reusableCancellableContinuation__77pdvf(this);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.v1p();
    }
  };
  protoOf(DispatchedContinuation).b1p = function () {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1p_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state === null) {
        this.a1p_1.kotlinx$atomicfu$value = get_REUSABLE_CLAIMED();
        return null;
      } else {
        if (state instanceof CancellableContinuationImpl) {
          if (this.a1p_1.atomicfu$compareAndSet(state, get_REUSABLE_CLAIMED())) {
            return state instanceof CancellableContinuationImpl ? state : THROW_CCE();
          }
        } else {
          if (state !== get_REUSABLE_CLAIMED()) {
            if (!(state instanceof Error)) {
              // Inline function 'kotlin.error' call
              var message = 'Inconsistent state ' + toString(state);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }
          }
        }
      }
    }
  };
  protoOf(DispatchedContinuation).i1q = function (continuation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1p_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state === get_REUSABLE_CLAIMED()) {
        if (this.a1p_1.atomicfu$compareAndSet(get_REUSABLE_CLAIMED(), continuation))
          return null;
      } else {
        if (state instanceof Error) {
          // Inline function 'kotlin.require' call
          // Inline function 'kotlin.require' call
          if (!this.a1p_1.atomicfu$compareAndSet(state, null)) {
            var message = 'Failed requirement.';
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
          }
          return state;
        } else {
          // Inline function 'kotlin.error' call
          var message_0 = 'Inconsistent state ' + toString_0(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
        }
      }
    }
  };
  protoOf(DispatchedContinuation).g1p = function (cause) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1p_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (equals(state, get_REUSABLE_CLAIMED())) {
        if (this.a1p_1.atomicfu$compareAndSet(get_REUSABLE_CLAIMED(), cause))
          return true;
      } else {
        if (state instanceof Error)
          return true;
        else {
          if (this.a1p_1.atomicfu$compareAndSet(state, null))
            return false;
        }
      }
    }
  };
  protoOf(DispatchedContinuation).y1p = function () {
    var state = this.y1o_1;
    // Inline function 'kotlinx.coroutines.assert' call
    this.y1o_1 = get_UNDEFINED();
    return state;
  };
  protoOf(DispatchedContinuation).w1p = function () {
    return this;
  };
  protoOf(DispatchedContinuation).f9 = function (result) {
    var state = toState_0(result);
    if (safeIsDispatchNeeded(this.w1o_1, this.a9())) {
      this.y1o_1 = state;
      this.f1p_1 = 0;
      safeDispatch(this.w1o_1, this.a9(), this);
    } else {
      $l$block: {
        // Inline function 'kotlinx.coroutines.internal.executeUnconfined' call
        // Inline function 'kotlinx.coroutines.assert' call
        var eventLoop = ThreadLocalEventLoop$getInstance().a1t();
        if (false && eventLoop.v1s()) {
          break $l$block;
        }
        if (eventLoop.u1s()) {
          this.y1o_1 = state;
          this.f1p_1 = 0;
          eventLoop.t1s(this);
        } else {
          // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
          eventLoop.w1s(true);
          try {
            this.a9();
            // Inline function 'kotlinx.coroutines.withCoroutineContext' call
            this.z1o_1;
            this.x1o_1.f9(result);
            while (!!eventLoop.s1s()) {
            }
          } catch ($p) {
            if ($p instanceof Error) {
              var e = $p;
              this.u1q(e);
            } else {
              throw $p;
            }
          }
          finally {
            eventLoop.x1s(true);
          }
        }
      }
    }
  };
  protoOf(DispatchedContinuation).toString = function () {
    return 'DispatchedContinuation[' + this.w1o_1.toString() + ', ' + toDebugString(this.x1o_1) + ']';
  };
  protoOf(DispatchedContinuation).a9 = function () {
    return this.x1o_1.a9();
  };
  function safeDispatch(_this__u8e3s4, context, runnable) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    try {
      _this__u8e3s4.e1s(context, runnable);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        throw new DispatchException(e, _this__u8e3s4, context);
      } else {
        throw $p;
      }
    }
  }
  function safeIsDispatchNeeded(_this__u8e3s4, context) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    try {
      return _this__u8e3s4.d1s(context);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        throw new DispatchException(e, _this__u8e3s4, context);
      } else {
        throw $p;
      }
    }
  }
  var properties_initialized_DispatchedContinuation_kt_2siadq;
  function _init_properties_DispatchedContinuation_kt__tnmqc0() {
    var state = properties_initialized_DispatchedContinuation_kt_2siadq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DispatchedContinuation_kt_2siadq = 0;
    try {
      UNDEFINED = new Symbol('UNDEFINED');
      REUSABLE_CLAIMED = new Symbol('REUSABLE_CLAIMED');
    } catch ($p) {
      var reason = $p;
      properties_initialized_DispatchedContinuation_kt_2siadq = 2;
      staticInitializationFailure(reason);
    }
  }
  function DispatchedTask(resumeMode) {
    SchedulerTask.call(this);
    this.f1p_1 = resumeMode;
  }
  protoOf(DispatchedTask).z1p = function (takenState, cause) {
  };
  protoOf(DispatchedTask).h1q = function (state) {
    return state;
  };
  protoOf(DispatchedTask).r1q = function (state) {
    var tmp0_safe_receiver = state instanceof CompletedExceptionally ? state : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1l_1;
  };
  protoOf(DispatchedTask).t1q = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    try {
      var tmp = this.w1p();
      var delegate = tmp instanceof DispatchedContinuation ? tmp : THROW_CCE();
      var continuation = delegate.x1o_1;
      // Inline function 'kotlinx.coroutines.withContinuationContext' call
      delegate.z1o_1;
      var context = continuation.a9();
      var state = this.y1p();
      var exception = this.r1q(state);
      var job = exception == null && get_isCancellableMode(this.f1p_1) ? context.h9(Job$Key$instance) : null;
      if (!(job == null) && !job.j1l()) {
        var cause = job.h1m();
        this.z1p(state, cause);
        // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception_0 = recoverStackTrace(cause, continuation);
        var tmp$ret$4 = Result$__init__impl__6qmjmw(createFailure(exception_0));
        continuation.f9(tmp$ret$4);
      } else {
        if (!(exception == null)) {
          // Inline function 'kotlin.coroutines.resumeWithException' call
          // Inline function 'kotlin.Result$Companion.failure' call
          var tmp$ret$6 = Result$__init__impl__6qmjmw(createFailure(exception));
          continuation.f9(tmp$ret$6);
        } else {
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Result$Companion.success' call
          var value = this.h1q(state);
          var tmp$ret$8 = Result$__init__impl__6qmjmw(value);
          continuation.f9(tmp$ret$8);
        }
      }
    } catch ($p) {
      if ($p instanceof DispatchException) {
        var e = $p;
        handleCoroutineException(this.w1p().a9(), e.g1s_1);
      } else {
        if ($p instanceof Error) {
          var e_0 = $p;
          this.u1q(e_0);
        } else {
          throw $p;
        }
      }
    }
  };
  protoOf(DispatchedTask).u1q = function (exception) {
    var reason = new CoroutinesInternalError('Fatal exception in coroutines machinery for ' + toString(this) + '. ' + "Please read KDoc to 'handleFatalException' method and report this incident to maintainers", exception);
    handleCoroutineException(this.w1p().a9(), reason);
  };
  function get_isReusableMode(_this__u8e3s4) {
    return _this__u8e3s4 === 2;
  }
  function get_isCancellableMode(_this__u8e3s4) {
    return _this__u8e3s4 === 1 || _this__u8e3s4 === 2;
  }
  function dispatch(_this__u8e3s4, mode) {
    // Inline function 'kotlinx.coroutines.assert' call
    var delegate = _this__u8e3s4.w1p();
    var undispatched = mode === 4;
    var tmp;
    var tmp_0;
    if (!undispatched) {
      tmp_0 = delegate instanceof DispatchedContinuation;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = get_isCancellableMode(mode) === get_isCancellableMode(_this__u8e3s4.f1p_1);
    } else {
      tmp = false;
    }
    if (tmp) {
      var dispatcher = delegate.w1o_1;
      var context = delegate.a9();
      if (safeIsDispatchNeeded(dispatcher, context)) {
        safeDispatch(dispatcher, context, _this__u8e3s4);
      } else {
        resumeUnconfined(_this__u8e3s4);
      }
    } else {
      resume(_this__u8e3s4, delegate, undispatched);
    }
  }
  function DispatchException(cause, dispatcher, context) {
    Exception$Exception_init_$Init$('Coroutine dispatcher ' + dispatcher.toString() + ' threw an exception, context = ' + toString(context), cause, this);
    captureStack(this, DispatchException);
    this.g1s_1 = cause;
    delete this.cause;
  }
  protoOf(DispatchException).f = function () {
    return this.g1s_1;
  };
  function resumeUnconfined(_this__u8e3s4) {
    var eventLoop = ThreadLocalEventLoop$getInstance().a1t();
    if (eventLoop.u1s()) {
      eventLoop.t1s(_this__u8e3s4);
    } else {
      // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
      eventLoop.w1s(true);
      try {
        resume(_this__u8e3s4, _this__u8e3s4.w1p(), true);
        while (!!eventLoop.s1s()) {
        }
      } catch ($p) {
        if ($p instanceof Error) {
          var e = $p;
          _this__u8e3s4.u1q(e);
        } else {
          throw $p;
        }
      }
      finally {
        eventLoop.x1s(true);
      }
    }
  }
  function resume(_this__u8e3s4, delegate, undispatched) {
    var state = _this__u8e3s4.y1p();
    var exception = _this__u8e3s4.r1q(state);
    var tmp;
    if (!(exception == null)) {
      // Inline function 'kotlin.Result$Companion.failure' call
      tmp = Result$__init__impl__6qmjmw(createFailure(exception));
    } else {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = _this__u8e3s4.h1q(state);
      tmp = Result$__init__impl__6qmjmw(value);
    }
    var result = tmp;
    if (undispatched) {
      // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeUndispatchedWith' call
      var this_0 = delegate instanceof DispatchedContinuation ? delegate : THROW_CCE();
      this_0.x1o_1;
      // Inline function 'kotlinx.coroutines.withContinuationContext' call
      this_0.z1o_1;
      this_0.x1o_1.f9(result);
    } else {
      delegate.f9(result);
    }
  }
  function InlineList$__init__impl__o68toy(holder) {
    holder = holder === VOID ? null : holder;
    return holder;
  }
  function InlineList$_get_holder__kpzvro($this) {
    return $this;
  }
  function InlineList$plus_impl_rekzju($this, element) {
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_subject = InlineList$_get_holder__kpzvro($this);
    var tmp;
    if (tmp0_subject == null) {
      tmp = InlineList$__init__impl__o68toy(element);
    } else {
      if (tmp0_subject instanceof ArrayList) {
        var tmp_0 = InlineList$_get_holder__kpzvro($this);
        (tmp_0 instanceof ArrayList ? tmp_0 : THROW_CCE()).c1(element);
        tmp = InlineList$__init__impl__o68toy(InlineList$_get_holder__kpzvro($this));
      } else {
        var list = ArrayList$ArrayList_init_$Create$(4);
        list.c1(InlineList$_get_holder__kpzvro($this));
        list.c1(element);
        tmp = InlineList$__init__impl__o68toy(list);
      }
    }
    return tmp;
  }
  function InlineList$access$_get_holder__h2fieq($this) {
    return InlineList$_get_holder__kpzvro($this);
  }
  function callUndeliveredElement(_this__u8e3s4, element, context) {
    var tmp0_safe_receiver = callUndeliveredElementCatchingException(_this__u8e3s4, element, null);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      handleCoroutineException(context, tmp0_safe_receiver);
    }
  }
  function UndeliveredElementException(message, cause) {
    RuntimeException$RuntimeException_init_$Init$(message, cause, this);
    captureStack(this, UndeliveredElementException);
  }
  function callUndeliveredElementCatchingException(_this__u8e3s4, element, undeliveredElementException) {
    undeliveredElementException = undeliveredElementException === VOID ? null : undeliveredElementException;
    try {
      _this__u8e3s4(element);
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        if (!(undeliveredElementException == null) && !(undeliveredElementException.cause === ex)) {
          addSuppressed(undeliveredElementException, ex);
        } else {
          return new UndeliveredElementException('Exception in undelivered element handler for ' + toString_0(element), ex);
        }
      } else {
        throw $p;
      }
    }
    return undeliveredElementException;
  }
  var ScopeCoroutine$static_init_state;
  function ScopeCoroutine$static_init() {
    var state = ScopeCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ScopeCoroutine);
    }
    ScopeCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ScopeCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ScopeCoroutine(context, uCont) {
    ScopeCoroutine$static_init();
    AbstractCoroutine.call(this, context, true, true);
    this.a1x_1 = uCont;
  }
  protoOf(ScopeCoroutine).c1n = function () {
    return true;
  };
  protoOf(ScopeCoroutine).t1l = function (state) {
    resumeCancellableWithInternal(intercepted(this.a1x_1), recoverResult(state, this.a1x_1));
  };
  protoOf(ScopeCoroutine).b1x = function () {
  };
  protoOf(ScopeCoroutine).s1l = function (state) {
    this.a1x_1.f9(recoverResult(state, this.a1x_1));
  };
  function ContextScope(context) {
    this.x23_1 = context;
  }
  protoOf(ContextScope).i1l = function () {
    return this.x23_1;
  };
  protoOf(ContextScope).toString = function () {
    return 'CoroutineScope(coroutineContext=' + toString(this.x23_1) + ')';
  };
  function Symbol(symbol) {
    this.y23_1 = symbol;
  }
  protoOf(Symbol).toString = function () {
    return '<' + this.y23_1 + '>';
  };
  function systemProp(propertyName, defaultValue, minValue, maxValue) {
    minValue = minValue === VOID ? 1 : minValue;
    maxValue = maxValue === VOID ? 2147483647 : maxValue;
    return convertToInt(systemProp_0(propertyName, fromInt(defaultValue), fromInt(minValue), fromInt(maxValue)));
  }
  function systemProp_0(propertyName, defaultValue, minValue, maxValue) {
    minValue = minValue === VOID ? 1n : minValue;
    maxValue = maxValue === VOID ? 9223372036854775807n : maxValue;
    var tmp0_elvis_lhs = systemProp_1(propertyName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return defaultValue;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var value = tmp;
    var tmp1_elvis_lhs = toLongOrNull(value);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = "System property '" + propertyName + "' has unrecognized value '" + value + "'";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var parsed = tmp_0;
    if (!(minValue <= parsed ? parsed <= maxValue : false)) {
      // Inline function 'kotlin.error' call
      var message_0 = "System property '" + propertyName + "' should be in range " + minValue.toString() + '..' + maxValue.toString() + ", but is '" + parsed.toString() + "'";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    return parsed;
  }
  function startCoroutineCancellable(_this__u8e3s4, completion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(createCoroutineUnintercepted_0(_this__u8e3s4, completion));
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(completion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function startCoroutineCancellable_0(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(createCoroutineUnintercepted(_this__u8e3s4, receiver, completion));
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(completion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function startCoroutineCancellable_1(_this__u8e3s4, fatalCompletion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(_this__u8e3s4);
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(fatalCompletion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function dispatcherFailure(completion, e) {
    var tmp;
    if (e instanceof DispatchException) {
      tmp = e.g1s_1;
    } else {
      tmp = e;
    }
    var reportException = tmp;
    // Inline function 'kotlin.Result$Companion.failure' call
    var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(reportException));
    completion.f9(tmp$ret$0);
    throw reportException;
  }
  function startCoroutineUndispatched(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlinx.coroutines.internal.probeCoroutineCreated' call
    var actualCompletion = completion;
    var tmp;
    try {
      // Inline function 'kotlinx.coroutines.withCoroutineContext' call
      actualCompletion.a9();
      // Inline function 'kotlinx.coroutines.internal.probeCoroutineResumed' call
      // Inline function 'kotlin.coroutines.intrinsics.startCoroutineUninterceptedOrReturn' call
      tmp = startCoroutineUninterceptedOrReturnNonGeneratorVersion(_this__u8e3s4, receiver, actualCompletion);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        var tmp_0;
        if (e instanceof DispatchException) {
          tmp_0 = e.g1s_1;
        } else {
          tmp_0 = e;
        }
        var reportException = tmp_0;
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var tmp$ret$6 = Result$__init__impl__6qmjmw(createFailure(reportException));
        actualCompletion.f9(tmp$ret$6);
        return Unit$instance;
      } else {
        throw $p;
      }
    }
    var value = tmp;
    if (!(value === get_COROUTINE_SUSPENDED())) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$8 = Result$__init__impl__6qmjmw(value);
      actualCompletion.f9(tmp$ret$8);
    }
  }
  function startUndispatchedOrReturnIgnoreTimeout(_this__u8e3s4, receiver, block) {
    return startUndispatched(_this__u8e3s4, false, receiver, block);
  }
  function startUndispatched(_this__u8e3s4, alwaysRethrow, receiver, block) {
    var tmp;
    try {
      // Inline function 'kotlin.coroutines.intrinsics.startCoroutineUninterceptedOrReturn' call
      tmp = startCoroutineUninterceptedOrReturnNonGeneratorVersion(block, receiver, _this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof DispatchException) {
        var e = $p;
        dispatchExceptionAndMakeCompleting(_this__u8e3s4, e);
      } else {
        if ($p instanceof Error) {
          var e_0 = $p;
          tmp_0 = new CompletedExceptionally(e_0);
        } else {
          throw $p;
        }
      }
      tmp = tmp_0;
    }
    var result = tmp;
    if (result === get_COROUTINE_SUSPENDED())
      return get_COROUTINE_SUSPENDED();
    var state = _this__u8e3s4.r1l(result);
    if (state === get_COMPLETING_WAITING_CHILDREN())
      return get_COROUTINE_SUSPENDED();
    _this__u8e3s4.b1x();
    var tmp_1;
    if (state instanceof CompletedExceptionally) {
      var tmp_2;
      if (alwaysRethrow || notOwnTimeout(_this__u8e3s4, state.o1l_1)) {
        throw recoverStackTrace(state.o1l_1, _this__u8e3s4.a1x_1);
      } else {
        if (result instanceof CompletedExceptionally) {
          throw recoverStackTrace(result.o1l_1, _this__u8e3s4.a1x_1);
        } else {
          tmp_2 = result;
        }
      }
      tmp_1 = tmp_2;
    } else {
      tmp_1 = unboxState(state);
    }
    return tmp_1;
  }
  function dispatchExceptionAndMakeCompleting(_this__u8e3s4, e) {
    _this__u8e3s4.z1m(new CompletedExceptionally(e.g1s_1));
    throw recoverStackTrace(e.g1s_1, _this__u8e3s4.a1x_1);
  }
  function notOwnTimeout(_this__u8e3s4, cause) {
    var tmp;
    if (!(cause instanceof TimeoutCancellationException)) {
      tmp = true;
    } else {
      tmp = !(cause.r1w_1 === _this__u8e3s4);
    }
    return tmp;
  }
  var DUMMY_PROCESS_RESULT_FUNCTION;
  function get_STATE_REG() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_REG;
  }
  var STATE_REG;
  function get_STATE_COMPLETED() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_COMPLETED;
  }
  var STATE_COMPLETED;
  function get_STATE_CANCELLED() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_CANCELLED;
  }
  var STATE_CANCELLED;
  function get_NO_RESULT() {
    _init_properties_Select_kt__zhm2jg();
    return NO_RESULT;
  }
  var NO_RESULT;
  var PARAM_CLAUSE_0;
  function SelectInstance() {
  }
  function SelectImplementation$trySelectInternal($this, clauseObject, internalResult) {
    $l$loop: while (true) {
      var curState = $this.g20_1.kotlinx$atomicfu$value;
      if (isInterface(curState, CancellableContinuation)) {
        var tmp0_elvis_lhs = SelectImplementation$findClause($this, clauseObject);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var clause = tmp;
        var onCancellation = clause.d24($this, internalResult);
        if ($this.g20_1.atomicfu$compareAndSet(curState, clause)) {
          var cont = isInterface(curState, CancellableContinuation) ? curState : THROW_CCE();
          $this.i20_1 = internalResult;
          if (tryResume(cont, onCancellation))
            return 0;
          $this.i20_1 = get_NO_RESULT();
          return 2;
        }
      } else {
        var tmp_0;
        if (equals(curState, get_STATE_COMPLETED())) {
          tmp_0 = true;
        } else {
          tmp_0 = curState instanceof SelectImplementation$ClauseData;
        }
        if (tmp_0)
          return 3;
        else {
          if (equals(curState, get_STATE_CANCELLED()))
            return 2;
          else {
            if (equals(curState, get_STATE_REG())) {
              if ($this.g20_1.atomicfu$compareAndSet(curState, listOf_0(clauseObject)))
                return 1;
            } else {
              if (isInterface(curState, KtList)) {
                if ($this.g20_1.atomicfu$compareAndSet(curState, plus_0(curState, clauseObject)))
                  return 1;
              } else {
                // Inline function 'kotlin.error' call
                var message = 'Unexpected state: ' + toString(curState);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }
        }
      }
    }
  }
  function SelectImplementation$findClause($this, clauseObject) {
    var tmp0_elvis_lhs = $this.h20_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var clauses = tmp;
    // Inline function 'kotlin.collections.find' call
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = clauses.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (element.a24_1 === clauseObject) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Clause with object ' + toString(clauseObject) + ' is not found';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    return tmp_0;
  }
  function SelectImplementation$ClauseData() {
  }
  protoOf(SelectImplementation$ClauseData).d24 = function (select, internalResult) {
    var tmp0_safe_receiver = this.c24_1;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver(select, this.b24_1, internalResult);
  };
  function SelectImplementation() {
  }
  protoOf(SelectImplementation).j20 = function (clauseObject, result) {
    return TrySelectDetailedResult_0(SelectImplementation$trySelectInternal(this, clauseObject, result));
  };
  var TrySelectDetailedResult$static_init_state;
  function TrySelectDetailedResult$static_init() {
    var state = TrySelectDetailedResult$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TrySelectDetailedResult);
    }
    TrySelectDetailedResult$static_init_state = 0;
    try {
      TrySelectDetailedResult$SUCCESSFUL$instance = new TrySelectDetailedResult('SUCCESSFUL', 0);
      TrySelectDetailedResult$REREGISTER$instance = new TrySelectDetailedResult('REREGISTER', 1);
      TrySelectDetailedResult$CANCELLED$instance = new TrySelectDetailedResult('CANCELLED', 2);
      TrySelectDetailedResult$ALREADY_SELECTED$instance = new TrySelectDetailedResult('ALREADY_SELECTED', 3);
    } catch ($p) {
      var reason = $p;
      TrySelectDetailedResult$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var TrySelectDetailedResult$SUCCESSFUL$instance;
  var TrySelectDetailedResult$REREGISTER$instance;
  var TrySelectDetailedResult$CANCELLED$instance;
  var TrySelectDetailedResult$ALREADY_SELECTED$instance;
  function TrySelectDetailedResult$SUCCESSFUL$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$SUCCESSFUL$instance;
  }
  function TrySelectDetailedResult$REREGISTER$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$REREGISTER$instance;
  }
  function TrySelectDetailedResult$CANCELLED$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$CANCELLED$instance;
  }
  function TrySelectDetailedResult$ALREADY_SELECTED$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$ALREADY_SELECTED$instance;
  }
  function TrySelectDetailedResult(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function TrySelectDetailedResult_0(trySelectInternalResult) {
    _init_properties_Select_kt__zhm2jg();
    switch (trySelectInternalResult) {
      case 0:
        var tmp = TrySelectDetailedResult$SUCCESSFUL$getInstance();
        break;
      case 1:
        tmp = TrySelectDetailedResult$REREGISTER$getInstance();
        break;
      case 2:
        tmp = TrySelectDetailedResult$CANCELLED$getInstance();
        break;
      case 3:
        tmp = TrySelectDetailedResult$ALREADY_SELECTED$getInstance();
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unexpected internal result: ' + trySelectInternalResult;
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function tryResume(_this__u8e3s4, onCancellation) {
    _init_properties_Select_kt__zhm2jg();
    var tmp0_elvis_lhs = _this__u8e3s4.g1o(Unit$instance, null, onCancellation);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var token = tmp;
    _this__u8e3s4.h1o(token);
    return true;
  }
  function DUMMY_PROCESS_RESULT_FUNCTION$lambda(_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
    _init_properties_Select_kt__zhm2jg();
    return null;
  }
  var properties_initialized_Select_kt_7rpl36;
  function _init_properties_Select_kt__zhm2jg() {
    var state = properties_initialized_Select_kt_7rpl36;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Select_kt_7rpl36 = 0;
    try {
      DUMMY_PROCESS_RESULT_FUNCTION = DUMMY_PROCESS_RESULT_FUNCTION$lambda;
      STATE_REG = new Symbol('STATE_REG');
      STATE_COMPLETED = new Symbol('STATE_COMPLETED');
      STATE_CANCELLED = new Symbol('STATE_CANCELLED');
      NO_RESULT = new Symbol('NO_RESULT');
      PARAM_CLAUSE_0 = new Symbol('PARAM_CLAUSE_0');
    } catch ($p) {
      var reason = $p;
      properties_initialized_Select_kt_7rpl36 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_NO_OWNER() {
    _init_properties_Mutex_kt__jod56b();
    return NO_OWNER;
  }
  var NO_OWNER;
  var ON_LOCK_ALREADY_LOCKED_BY_OWNER;
  function Mutex(locked) {
    locked = locked === VOID ? false : locked;
    _init_properties_Mutex_kt__jod56b();
    return new MutexImpl(locked);
  }
  function MutexImpl$CancellableContinuationWithOwner$MutexImpl$CancellableContinuationWithOwner$tryResume$lambda(this$0, this$1) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
      // Inline function 'kotlinx.coroutines.assert' call
      this$0.l24_1.kotlinx$atomicfu$value = this$1.o24_1;
      this$0.q24(this$1.o24_1);
      return Unit$instance;
    };
  }
  function MutexImpl$CancellableContinuationWithOwner$MutexImpl$CancellableContinuationWithOwner$resume$lambda(this$0, this$1) {
    return function (it) {
      this$0.q24(this$1.o24_1);
      return Unit$instance;
    };
  }
  function MutexImpl$holdsLockImpl($this, owner) {
    $l$loop: while (true) {
      if (!$this.r24())
        return 0;
      var curOwner = $this.l24_1.kotlinx$atomicfu$value;
      if (curOwner === get_NO_OWNER())
        continue $l$loop;
      return curOwner === owner ? 1 : 2;
    }
  }
  function MutexImpl$lockSuspend($this, owner, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      var contWithOwner = new MutexImpl$CancellableContinuationWithOwner($this, cancellable, owner);
      $this.acquireCont(contWithOwner);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.g1q();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.f1q();
  }
  function MutexImpl$tryLockImpl($this, owner) {
    $l$loop: while (true) {
      if ($this.z24()) {
        // Inline function 'kotlinx.coroutines.assert' call
        $this.l24_1.kotlinx$atomicfu$value = owner;
        return 0;
      } else {
        if (owner == null)
          return 1;
        switch (MutexImpl$holdsLockImpl($this, owner)) {
          case 1:
            return 2;
          case 2:
            return 1;
          case 0:
            continue $l$loop;
        }
      }
    }
  }
  function MutexImpl$CancellableContinuationWithOwner($outer, cont, owner) {
    this.p24_1 = $outer;
    this.n24_1 = cont;
    this.o24_1 = owner;
  }
  protoOf(MutexImpl$CancellableContinuationWithOwner).a25 = function (value, idempotent, onCancellation) {
    // Inline function 'kotlinx.coroutines.assert' call
    var token = this.n24_1.g1o(value, idempotent, MutexImpl$CancellableContinuationWithOwner$MutexImpl$CancellableContinuationWithOwner$tryResume$lambda(this.p24_1, this));
    if (!(token == null)) {
      // Inline function 'kotlinx.coroutines.assert' call
      this.p24_1.l24_1.kotlinx$atomicfu$value = this.o24_1;
    }
    return token;
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).g1o = function (value, idempotent, onCancellation) {
    var tmp = ensureNotNull(value);
    return this.a25(tmp instanceof Unit ? tmp : THROW_CCE(), idempotent, onCancellation);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).b25 = function (value, onCancellation) {
    // Inline function 'kotlinx.coroutines.assert' call
    this.p24_1.l24_1.kotlinx$atomicfu$value = this.o24_1;
    this.n24_1.k1q(Unit$instance, MutexImpl$CancellableContinuationWithOwner$MutexImpl$CancellableContinuationWithOwner$resume$lambda(this.p24_1, this));
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).k1o = function (value, onCancellation) {
    var tmp = ensureNotNull(value);
    return this.b25(tmp instanceof Unit ? tmp : THROW_CCE(), onCancellation);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).e1m = function () {
    return this.n24_1.e1m();
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).h1o = function (token) {
    this.n24_1.h1o(token);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).i1o = function (handler) {
    this.n24_1.i1o(handler);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).m1q = function (segment, index) {
    this.n24_1.m1q(segment, index);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).c25 = function (_this__u8e3s4, value) {
    this.n24_1.j1o(_this__u8e3s4, Unit$instance);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).j1o = function (_this__u8e3s4, value) {
    var tmp = ensureNotNull(value);
    return this.c25(_this__u8e3s4, tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).ah = function (result) {
    this.n24_1.f9(result);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).f9 = function (result) {
    return this.ah(result);
  };
  protoOf(MutexImpl$CancellableContinuationWithOwner).a9 = function () {
    return this.n24_1.a9();
  };
  function MutexImpl$MutexImpl$onSelectCancellationUnlockConstructor$lambda$lambda(this$0, $owner) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
      this$0.q24($owner);
      return Unit$instance;
    };
  }
  function MutexImpl$MutexImpl$onSelectCancellationUnlockConstructor$lambda(this$0) {
    return function (_unused_var__etf5q3, owner, _unused_var__etf5q3_0) {
      return MutexImpl$MutexImpl$onSelectCancellationUnlockConstructor$lambda$lambda(this$0, owner);
    };
  }
  function MutexImpl(locked) {
    SemaphoreAndMutexImpl.call(this, 1, locked ? 1 : 0);
    this.l24_1 = atomic$ref$1(locked ? null : get_NO_OWNER());
    this.m24_1 = MutexImpl$MutexImpl$onSelectCancellationUnlockConstructor$lambda(this);
  }
  protoOf(MutexImpl).r24 = function () {
    return this.d25() === 0;
  };
  protoOf(MutexImpl).e25 = function (owner, $completion) {
    if (this.f25(owner))
      return Unit$instance;
    return MutexImpl$lockSuspend(this, owner, $completion);
  };
  protoOf(MutexImpl).f25 = function (owner) {
    switch (MutexImpl$tryLockImpl(this, owner)) {
      case 0:
        var tmp = true;
        break;
      case 1:
        tmp = false;
        break;
      case 2:
        // Inline function 'kotlin.error' call

        var message = 'This mutex is already locked by the specified owner: ' + toString_0(owner);
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      default:
        // Inline function 'kotlin.error' call

        var message_0 = 'unexpected';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    return tmp;
  };
  protoOf(MutexImpl).q24 = function (owner) {
    $l$loop_0: while (true) {
      // Inline function 'kotlin.check' call
      if (!this.r24()) {
        var message = 'This mutex is not locked';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
      var curOwner = this.l24_1.kotlinx$atomicfu$value;
      if (curOwner === get_NO_OWNER())
        continue $l$loop_0;
      // Inline function 'kotlin.check' call
      if (!(curOwner === owner || owner == null)) {
        var message_0 = 'This mutex is locked by ' + toString_0(curOwner) + ', but ' + toString_0(owner) + ' is expected';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      }
      if (!this.l24_1.atomicfu$compareAndSet(curOwner, get_NO_OWNER()))
        continue $l$loop_0;
      this.g25();
      return Unit$instance;
    }
  };
  protoOf(MutexImpl).toString = function () {
    return 'Mutex@' + get_hexAddress(this) + '[isLocked=' + this.r24() + ',owner=' + toString_0(this.l24_1.kotlinx$atomicfu$value) + ']';
  };
  var properties_initialized_Mutex_kt_yv4p3j;
  function _init_properties_Mutex_kt__jod56b() {
    var state = properties_initialized_Mutex_kt_yv4p3j;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Mutex_kt_yv4p3j = 0;
    try {
      NO_OWNER = new Symbol('NO_OWNER');
      ON_LOCK_ALREADY_LOCKED_BY_OWNER = new Symbol('ALREADY_LOCKED_BY_OWNER');
    } catch ($p) {
      var reason = $p;
      properties_initialized_Mutex_kt_yv4p3j = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_MAX_SPIN_CYCLES() {
    _init_properties_Semaphore_kt__t514r6();
    return MAX_SPIN_CYCLES;
  }
  var MAX_SPIN_CYCLES;
  function get_PERMIT() {
    _init_properties_Semaphore_kt__t514r6();
    return PERMIT;
  }
  var PERMIT;
  function get_TAKEN() {
    _init_properties_Semaphore_kt__t514r6();
    return TAKEN;
  }
  var TAKEN;
  function get_BROKEN() {
    _init_properties_Semaphore_kt__t514r6();
    return BROKEN;
  }
  var BROKEN;
  function get_CANCELLED() {
    _init_properties_Semaphore_kt__t514r6();
    return CANCELLED;
  }
  var CANCELLED;
  function get_SEGMENT_SIZE_0() {
    _init_properties_Semaphore_kt__t514r6();
    return SEGMENT_SIZE_0;
  }
  var SEGMENT_SIZE_0;
  function SemaphoreAndMutexImpl$decPermits($this) {
    $l$loop: while (true) {
      var p = $this.x24_1.atomicfu$getAndDecrement();
      if (p > $this.s24_1)
        continue $l$loop;
      return p;
    }
  }
  function SemaphoreAndMutexImpl$coerceAvailablePermitsAtMaximum($this) {
    $l$loop_0: while (true) {
      var cur = $this.x24_1.kotlinx$atomicfu$value;
      if (cur <= $this.s24_1)
        break $l$loop_0;
      if ($this.x24_1.atomicfu$compareAndSet(cur, $this.s24_1))
        break $l$loop_0;
    }
  }
  function SemaphoreAndMutexImpl$addAcquireToQueue($this, waiter) {
    var curTail = $this.v24_1.kotlinx$atomicfu$value;
    var enqIdx = $this.w24_1.atomicfu$getAndIncrement$long();
    var createNewSegment = SemaphoreAndMutexImpl$createSegment$ref();
    var tmp0 = $this.v24_1;
    // Inline function 'kotlin.Long.div' call
    var other = get_SEGMENT_SIZE_0();
    var tmp2 = divide(enqIdx, fromInt(other));
    var tmp$ret$1;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(curTail, tmp2, createNewSegment);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2_0 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$2;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$3;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.j1p_1 >= tmp2_0.j1p_1) {
                tmp$ret$2 = true;
                break $l$block_1;
              }
              if (!tmp2_0.l1y()) {
                tmp$ret$2 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2_0)) {
                if (cur.m1y()) {
                  cur.m4();
                }
                tmp$ret$2 = true;
                break $l$block_1;
              }
              if (tmp2_0.m1y()) {
                tmp2_0.m4();
              }
            }
            tmp$ret$2 = tmp$ret$3;
          }
          tmp = tmp$ret$2;
        }
        if (tmp) {
          tmp$ret$1 = s;
          break $l$block_2;
        }
      }
    }
    var segment = SegmentOrClosed$__get_segment__impl__76qqdx(tmp$ret$1);
    // Inline function 'kotlin.Long.rem' call
    var other_0 = get_SEGMENT_SIZE_0();
    var tmp$ret$5 = modulo(enqIdx, fromInt(other_0));
    var i = convertToInt(tmp$ret$5);
    // Inline function 'kotlinx.coroutines.sync.SemaphoreSegment.cas' call
    if (segment.l25_1.atomicfu$get(i).atomicfu$compareAndSet(null, waiter)) {
      waiter.m1q(segment, i);
      return true;
    }
    var tmp4 = get_PERMIT();
    // Inline function 'kotlinx.coroutines.sync.SemaphoreSegment.cas' call
    var value = get_TAKEN();
    if (segment.l25_1.atomicfu$get(i).atomicfu$compareAndSet(tmp4, value)) {
      if (isInterface(waiter, CancellableContinuation)) {
        if (!isInterface(waiter, CancellableContinuation))
          THROW_CCE();
        waiter.k1o(Unit$instance, $this.y24_1);
      } else {
        if (isInterface(waiter, SelectInstance)) {
          waiter.z23(Unit$instance);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'unexpected: ' + toString(waiter);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
      return true;
    }
    // Inline function 'kotlinx.coroutines.assert' call
    return false;
  }
  function SemaphoreAndMutexImpl$tryResumeNextFromQueue($this) {
    var curHead = $this.t24_1.kotlinx$atomicfu$value;
    var deqIdx = $this.u24_1.atomicfu$getAndIncrement$long();
    // Inline function 'kotlin.Long.div' call
    var other = get_SEGMENT_SIZE_0();
    var id = divide(deqIdx, fromInt(other));
    var createNewSegment = SemaphoreAndMutexImpl$createSegment$ref();
    var tmp0 = $this.t24_1;
    var tmp$ret$1;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(curHead, id, createNewSegment);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$2;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$3;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.j1p_1 >= tmp2.j1p_1) {
                tmp$ret$2 = true;
                break $l$block_1;
              }
              if (!tmp2.l1y()) {
                tmp$ret$2 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.m1y()) {
                  cur.m4();
                }
                tmp$ret$2 = true;
                break $l$block_1;
              }
              if (tmp2.m1y()) {
                tmp2.m4();
              }
            }
            tmp$ret$2 = tmp$ret$3;
          }
          tmp = tmp$ret$2;
        }
        if (tmp) {
          tmp$ret$1 = s;
          break $l$block_2;
        }
      }
    }
    var segment = SegmentOrClosed$__get_segment__impl__76qqdx(tmp$ret$1);
    segment.t1y();
    if (segment.j1p_1 > id)
      return false;
    // Inline function 'kotlin.Long.rem' call
    var other_0 = get_SEGMENT_SIZE_0();
    var tmp$ret$5 = modulo(deqIdx, fromInt(other_0));
    var i = convertToInt(tmp$ret$5);
    // Inline function 'kotlinx.coroutines.sync.SemaphoreSegment.getAndSet' call
    var value = get_PERMIT();
    var cellState = segment.l25_1.atomicfu$get(i).atomicfu$getAndSet(value);
    if (cellState === null) {
      // Inline function 'kotlin.repeat' call
      var times = get_MAX_SPIN_CYCLES();
      var inductionVariable = 0;
      if (inductionVariable < times)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlinx.coroutines.sync.SemaphoreSegment.get' call
          if (segment.l25_1.atomicfu$get(i).kotlinx$atomicfu$value === get_TAKEN())
            return true;
        }
         while (inductionVariable < times);
      var tmp4 = get_PERMIT();
      // Inline function 'kotlinx.coroutines.sync.SemaphoreSegment.cas' call
      var value_0 = get_BROKEN();
      return !segment.l25_1.atomicfu$get(i).atomicfu$compareAndSet(tmp4, value_0);
    } else if (cellState === get_CANCELLED())
      return false;
    else
      return SemaphoreAndMutexImpl$tryResumeAcquire($this, cellState);
  }
  function SemaphoreAndMutexImpl$tryResumeAcquire($this, $receiver) {
    var tmp;
    if (isInterface($receiver, CancellableContinuation)) {
      if (!isInterface($receiver, CancellableContinuation))
        THROW_CCE();
      var token = $receiver.g1o(Unit$instance, null, $this.y24_1);
      var tmp_0;
      if (!(token == null)) {
        $receiver.h1o(token);
        tmp_0 = true;
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      if (isInterface($receiver, SelectInstance)) {
        tmp = $receiver.d20($this, Unit$instance);
      } else {
        // Inline function 'kotlin.error' call
        var message = 'unexpected: ' + toString($receiver);
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
    return tmp;
  }
  function SemaphoreAndMutexImpl$SemaphoreAndMutexImpl$onCancellationRelease$lambda(this$0) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
      this$0.g25();
      return Unit$instance;
    };
  }
  function SemaphoreAndMutexImpl$createSegment$ref() {
    return constructCallableReference(function (p0, p1) {
      return createSegment_0(p0, p1);
    }, 2, 0, 15, 'createSegment');
  }
  function SemaphoreAndMutexImpl(permits, acquiredPermits) {
    this.s24_1 = permits;
    this.u24_1 = atomic$long$1(0n);
    this.w24_1 = atomic$long$1(0n);
    // Inline function 'kotlin.require' call
    if (!(this.s24_1 > 0)) {
      var message = 'Semaphore should have at least 1 permit, but had ' + this.s24_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(0 <= acquiredPermits ? acquiredPermits <= this.s24_1 : false)) {
      var message_0 = 'The number of acquired permits should be in 0..' + this.s24_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var s = new SemaphoreSegment(0n, null, 2);
    this.t24_1 = atomic$ref$1(s);
    this.v24_1 = atomic$ref$1(s);
    this.x24_1 = atomic$int$1(this.s24_1 - acquiredPermits | 0);
    this.y24_1 = SemaphoreAndMutexImpl$SemaphoreAndMutexImpl$onCancellationRelease$lambda(this);
  }
  protoOf(SemaphoreAndMutexImpl).d25 = function () {
    // Inline function 'kotlin.math.max' call
    var a = this.x24_1.kotlinx$atomicfu$value;
    return Math.max(a, 0);
  };
  protoOf(SemaphoreAndMutexImpl).z24 = function () {
    $l$loop: while (true) {
      var p = this.x24_1.kotlinx$atomicfu$value;
      if (p > this.s24_1) {
        SemaphoreAndMutexImpl$coerceAvailablePermitsAtMaximum(this);
        continue $l$loop;
      }
      if (p <= 0)
        return false;
      if (this.x24_1.atomicfu$compareAndSet(p, p - 1 | 0))
        return true;
    }
  };
  protoOf(SemaphoreAndMutexImpl).acquireCont = function (waiter) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlinx.coroutines.sync.SemaphoreAndMutexImpl.acquire' call
      while (true) {
        var p = SemaphoreAndMutexImpl$decPermits(this);
        if (p > 0) {
          waiter.k1o(Unit$instance, this.y24_1);
          tmp$ret$0 = Unit$instance;
          break $l$block_0;
        }
        if (SemaphoreAndMutexImpl$addAcquireToQueue(this, isInterface(waiter, Waiter) ? waiter : THROW_CCE())) {
          tmp$ret$0 = Unit$instance;
          break $l$block_0;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  };
  protoOf(SemaphoreAndMutexImpl).g25 = function () {
    while (true) {
      var p = this.x24_1.atomicfu$getAndIncrement();
      if (p >= this.s24_1) {
        SemaphoreAndMutexImpl$coerceAvailablePermitsAtMaximum(this);
        // Inline function 'kotlin.error' call
        var message = 'The number of released permits cannot be greater than ' + this.s24_1;
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
      if (p >= 0)
        return Unit$instance;
      if (SemaphoreAndMutexImpl$tryResumeNextFromQueue(this))
        return Unit$instance;
    }
  };
  function SemaphoreSegment(id, prev, pointers) {
    Segment.call(this, id, prev, pointers);
    this.l25_1 = atomicfu$AtomicRefArray$ofNulls(get_SEGMENT_SIZE_0());
  }
  protoOf(SemaphoreSegment).m1x = function () {
    return get_SEGMENT_SIZE_0();
  };
  protoOf(SemaphoreSegment).l1p = function (index, cause, context) {
    // Inline function 'kotlinx.coroutines.sync.SemaphoreSegment.set' call
    var value = get_CANCELLED();
    this.l25_1.atomicfu$get(index).kotlinx$atomicfu$value = value;
    this.j1y();
  };
  protoOf(SemaphoreSegment).toString = function () {
    return 'SemaphoreSegment[id=' + this.j1p_1.toString() + ', hashCode=' + hashCode(this) + ']';
  };
  function createSegment_0(id, prev) {
    _init_properties_Semaphore_kt__t514r6();
    return new SemaphoreSegment(id, prev, 0);
  }
  var properties_initialized_Semaphore_kt_uqcwok;
  function _init_properties_Semaphore_kt__t514r6() {
    var state = properties_initialized_Semaphore_kt_uqcwok;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Semaphore_kt_uqcwok = 0;
    try {
      MAX_SPIN_CYCLES = systemProp('kotlinx.coroutines.semaphore.maxSpinCycles', 100);
      PERMIT = new Symbol('PERMIT');
      TAKEN = new Symbol('TAKEN');
      BROKEN = new Symbol('BROKEN');
      CANCELLED = new Symbol('CANCELLED');
      SEGMENT_SIZE_0 = systemProp('kotlinx.coroutines.semaphore.segmentSize', 16);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Semaphore_kt_uqcwok = 2;
      staticInitializationFailure(reason);
    }
  }
  function createDefaultDispatcher() {
    var tmp;
    if (isJsdom()) {
      tmp = NodeDispatcher$getInstance();
    } else {
      var tmp_0;
      var tmp_1;
      if (!(typeof window === 'undefined')) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp_1 = window != null;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = !(typeof window.addEventListener === 'undefined');
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = asCoroutineDispatcher(window);
      } else {
        if (typeof process === 'undefined' || typeof process.nextTick === 'undefined') {
          tmp = SetTimeoutDispatcher$getInstance();
        } else {
          tmp = NodeDispatcher$getInstance();
        }
      }
    }
    return tmp;
  }
  function isJsdom() {
    return !(typeof navigator === 'undefined') && navigator != null && navigator.userAgent != null && !(typeof navigator.userAgent === 'undefined') && !(typeof navigator.userAgent.match === 'undefined') && navigator.userAgent.match('\\bjsdom\\b');
  }
  var counter;
  function get_DEBUG() {
    return DEBUG;
  }
  var DEBUG;
  function get_classSimpleName(_this__u8e3s4) {
    var tmp0_elvis_lhs = getKClassFromExpression(_this__u8e3s4).o();
    return tmp0_elvis_lhs == null ? 'Unknown' : tmp0_elvis_lhs;
  }
  function get_hexAddress(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var result = _this__u8e3s4.__debug_counter;
    if (!(typeof result === 'number')) {
      counter = counter + 1 | 0;
      result = counter;
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.__debug_counter = result;
    }
    var tmp = ensureNotNull(result);
    return (typeof tmp === 'number' ? tmp : THROW_CCE()).toString();
  }
  var NodeDispatcher$static_init_state;
  function NodeDispatcher$static_init() {
    var state = NodeDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NodeDispatcher);
    }
    NodeDispatcher$static_init_state = 0;
    try {
      SetTimeoutBasedDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      NodeDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var NodeDispatcher$instance;
  function NodeDispatcher$getInstance() {
    NodeDispatcher$static_init();
    if (NodeDispatcher$instance == null)
      new NodeDispatcher();
    return NodeDispatcher$instance;
  }
  function NodeDispatcher() {
    NodeDispatcher$instance = this;
    NodeDispatcher$static_init();
    SetTimeoutBasedDispatcher.call(this);
  }
  protoOf(NodeDispatcher).o25 = function () {
    process.nextTick(this.v25_1.t25_1);
  };
  function ScheduledMessageQueue$ScheduledMessageQueue$processQueue$lambda(this$0) {
    return function () {
      this$0.z25();
      return Unit$instance;
    };
  }
  function ScheduledMessageQueue(dispatcher) {
    MessageQueue.call(this);
    this.s25_1 = dispatcher;
    this.t25_1 = ScheduledMessageQueue$ScheduledMessageQueue$processQueue$lambda(this);
  }
  protoOf(ScheduledMessageQueue).a26 = function () {
    this.s25_1.o25();
  };
  protoOf(ScheduledMessageQueue).b26 = function () {
    setTimeout(this.t25_1, 0);
  };
  protoOf(ScheduledMessageQueue).c26 = function (timeout) {
    setTimeout(this.t25_1, timeout);
  };
  function w3cSetTimeout(handler, timeout) {
    return setTimeout(handler, timeout);
  }
  function WindowMessageQueue$WindowMessageQueue$lambda(this$0) {
    return function (event) {
      if (event.source == this$0.p26_1 && event.data == this$0.q26_1) {
        event.stopPropagation();
        this$0.z25();
      }
      return Unit$instance;
    };
  }
  function WindowMessageQueue$WindowMessageQueue$schedule$lambda(this$0) {
    return function (it) {
      this$0.z25();
      return Unit$instance;
    };
  }
  function WindowMessageQueue(window_0) {
    MessageQueue.call(this);
    this.p26_1 = window_0;
    this.q26_1 = 'dispatchCoroutine';
    this.p26_1.addEventListener('message', WindowMessageQueue$WindowMessageQueue$lambda(this), true);
  }
  protoOf(WindowMessageQueue).a26 = function () {
    Promise.resolve(Unit$instance).then(WindowMessageQueue$WindowMessageQueue$schedule$lambda(this));
  };
  protoOf(WindowMessageQueue).b26 = function () {
    this.p26_1.postMessage(this.q26_1, '*');
  };
  function w3cSetTimeout_0(window_0, handler, timeout) {
    return setTimeout_0(window_0, handler, timeout);
  }
  function w3cClearTimeout(window_0, handle) {
    return window_0.clearTimeout(handle);
  }
  function w3cClearTimeout_0(handle) {
    return clearTimeout(handle);
  }
  function setTimeout_0(window_0, handler, timeout) {
    return window_0.setTimeout(handler, timeout);
  }
  function toThrowable(_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof Error ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? Exception$Exception_init_$Create$("Promise resolved with a non-Throwable exception '" + _this__u8e3s4.toString() + "' (type " + toString(getKClassFromExpression(_this__u8e3s4)) + ')') : tmp0_elvis_lhs;
  }
  function asCoroutineDispatcher(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_elvis_lhs = _this__u8e3s4.coroutineDispatcher;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new WindowDispatcher(_this__u8e3s4);
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.coroutineDispatcher = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function newCoroutineContext(_this__u8e3s4, context) {
    var combined = _this__u8e3s4.i1l().xh(context);
    return !(combined === Dispatchers$getInstance().y1v_1) && combined.h9(ContinuationInterceptor$Key$instance) == null ? combined.xh(Dispatchers$getInstance().y1v_1) : combined;
  }
  function toDebugString(_this__u8e3s4) {
    return toString(_this__u8e3s4);
  }
  function get_DefaultDelay() {
    var tmp = Dispatchers$getInstance().y1v_1;
    return isInterface(tmp, Delay) ? tmp : THROW_CCE();
  }
  function get_coroutineName(_this__u8e3s4) {
    return null;
  }
  var Dispatchers$instance;
  function Dispatchers$getInstance() {
    if (Dispatchers$instance == null)
      new Dispatchers();
    return Dispatchers$instance;
  }
  function Dispatchers() {
    Dispatchers$instance = this;
    this.y1v_1 = createDefaultDispatcher();
    this.z1v_1 = Unconfined$getInstance();
    this.a1w_1 = new JsMainDispatcher(this.y1v_1, false);
    this.b1w_1 = null;
  }
  protoOf(Dispatchers).c1w = function () {
    var tmp0_elvis_lhs = this.b1w_1;
    return tmp0_elvis_lhs == null ? this.a1w_1 : tmp0_elvis_lhs;
  };
  var JsMainDispatcher$static_init_state;
  function JsMainDispatcher$static_init() {
    var state = JsMainDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsMainDispatcher);
    }
    JsMainDispatcher$static_init_state = 0;
    try {
      MainCoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      JsMainDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsMainDispatcher(delegate, invokeImmediately) {
    JsMainDispatcher$static_init();
    MainCoroutineDispatcher.call(this);
    this.s26_1 = delegate;
    this.t26_1 = invokeImmediately;
    this.u26_1 = this.t26_1 ? this : new JsMainDispatcher(this.s26_1, true);
  }
  protoOf(JsMainDispatcher).w1v = function () {
    return this.u26_1;
  };
  protoOf(JsMainDispatcher).d1s = function (context) {
    return !this.t26_1;
  };
  protoOf(JsMainDispatcher).e1s = function (context, block) {
    return this.s26_1.e1s(context, block);
  };
  protoOf(JsMainDispatcher).toString = function () {
    var tmp0_elvis_lhs = this.x1v();
    return tmp0_elvis_lhs == null ? this.s26_1.toString() : tmp0_elvis_lhs;
  };
  function CancellationException_0(message, cause) {
    return CancellationException$CancellationException_init_$Create$_0(message, cause);
  }
  function JobCancellationException(message, cause, job) {
    CancellationException$CancellationException_init_$Init$_0(message, cause, this);
    captureStack(this, JobCancellationException);
    this.v26_1 = job;
  }
  protoOf(JobCancellationException).toString = function () {
    return protoOf(CancellationException).toString.call(this) + '; job=' + toString(this.v26_1);
  };
  protoOf(JobCancellationException).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      var tmp_1;
      var tmp_2;
      if (other instanceof JobCancellationException) {
        tmp_2 = other.message == this.message;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp_1 = equals(other.v26_1, this.v26_1);
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = equals(other.cause, this.cause);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(JobCancellationException).hashCode = function () {
    var tmp = imul(imul(getStringHashCode(ensureNotNull(this.message)), 31) + hashCode(this.v26_1) | 0, 31);
    var tmp0_safe_receiver = this.cause;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    return tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  };
  function Runnable() {
  }
  function WindowDispatcher$Runnable$run$ref(p0) {
    return constructCallableReference(function () {
      p0.t1q();
      return Unit$instance;
    }, 0, 0, 16, 'run', [p0]);
  }
  function SchedulerTask() {
  }
  function identitySet(expectedSize) {
    return HashSet$HashSet_init_$Create$(expectedSize);
  }
  function get_platformExceptionHandlers_() {
    _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf();
    return platformExceptionHandlers_;
  }
  var platformExceptionHandlers_;
  function get_platformExceptionHandlers() {
    _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf();
    return get_platformExceptionHandlers_();
  }
  function DiagnosticCoroutineContextException(context) {
    RuntimeException$RuntimeException_init_$Init$_0(toString(context), this);
    captureStack(this, DiagnosticCoroutineContextException);
  }
  var properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx;
  function _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf() {
    var state = properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 0;
    try {
      // Inline function 'kotlin.collections.mutableSetOf' call
      platformExceptionHandlers_ = LinkedHashSet$LinkedHashSet_init_$Create$();
    } catch ($p) {
      var reason = $p;
      properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 2;
      staticInitializationFailure(reason);
    }
  }
  function LockFreeLinkedListNode() {
    this.i1r_1 = this;
    this.j1r_1 = this;
    this.k1r_1 = false;
  }
  protoOf(LockFreeLinkedListNode).l1r = function (node, permissionsBitmask) {
    var prev = this.j1r_1;
    var tmp;
    if (prev instanceof ListClosed) {
      tmp = ((prev.z26_1 & permissionsBitmask) === 0 && prev.l1r(node, permissionsBitmask));
    } else {
      node.i1r_1 = this;
      node.j1r_1 = prev;
      prev.i1r_1 = node;
      this.j1r_1 = node;
      tmp = true;
    }
    return tmp;
  };
  protoOf(LockFreeLinkedListNode).q1t = function (forbiddenElementsBit) {
    this.l1r(new ListClosed(forbiddenElementsBit), forbiddenElementsBit);
  };
  protoOf(LockFreeLinkedListNode).m1r = function () {
    if (this.k1r_1)
      return false;
    var prev = this.j1r_1;
    var next = this.i1r_1;
    prev.i1r_1 = next;
    next.j1r_1 = prev;
    this.k1r_1 = true;
    return true;
  };
  protoOf(LockFreeLinkedListNode).n1r = function (node) {
    if (!(this.i1r_1 === this))
      return false;
    this.l1r(node, -2147483648);
    return true;
  };
  function LockFreeLinkedListHead() {
    LockFreeLinkedListNode.call(this);
  }
  function ListClosed(forbiddenElementsBitmask) {
    LockFreeLinkedListNode.call(this);
    this.z26_1 = forbiddenElementsBitmask;
  }
  function recoverStackTrace(exception, continuation) {
    return exception;
  }
  function unwrap(exception) {
    return exception;
  }
  function initCause(_this__u8e3s4, cause) {
  }
  function recoverStackTrace_0(exception) {
    return exception;
  }
  function SynchronizedObject() {
  }
  function systemProp_1(propertyName) {
    return null;
  }
  function threadContextElements(context) {
    return 0;
  }
  function CommonThreadLocal() {
    this.b1t_1 = null;
  }
  protoOf(CommonThreadLocal).c1t = function () {
    return this.b1t_1;
  };
  protoOf(CommonThreadLocal).d1t = function (value) {
    this.b1t_1 = value;
  };
  function commonThreadLocal(name) {
    return new CommonThreadLocal();
  }
  function createEventLoop() {
    return new UnconfinedEventLoop();
  }
  var UnconfinedEventLoop$static_init_state;
  function UnconfinedEventLoop$static_init() {
    var state = UnconfinedEventLoop$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UnconfinedEventLoop);
    }
    UnconfinedEventLoop$static_init_state = 0;
    try {
      EventLoop$static_init();
    } catch ($p) {
      var reason = $p;
      UnconfinedEventLoop$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function UnconfinedEventLoop() {
    UnconfinedEventLoop$static_init();
    EventLoop.call(this);
  }
  protoOf(UnconfinedEventLoop).e1s = function (context, block) {
    unsupported();
  };
  function unsupported() {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('runBlocking event loop is not supported');
  }
  function await_0(_this__u8e3s4, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.x1p();
    var tmp = await$lambda(cancellable);
    _this__u8e3s4.then(tmp, await$lambda_0(cancellable));
    return cancellable.f1q();
  }
  function await$lambda($cont) {
    return function (it) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $cont;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(it);
      this_0.f9(tmp$ret$1);
      return null;
    };
  }
  function await$lambda_0($cont) {
    return function (it) {
      var tmp0 = $cont;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = toThrowable(it);
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.f9(tmp$ret$1);
      return null;
    };
  }
  function propagateExceptionFinalResort(exception) {
    // Inline function 'kotlin.with' call
    throwAsyncJsError(exception.message, getKClassFromExpression(exception).o(), stackTraceToString(exception));
    return Unit$instance;
  }
  function throwAsyncJsError(message, className, stack) {
    var error = new Error();
    error.message = message;
    error.name = className;
    error.stack = stack;
    if (typeof globalThis.reportError === 'function') {
      // Up-to-date browsers and some non-browser JS runtimes (Deno, Bun)
      globalThis.reportError(error);
    } else {
      // Fallback for old browsers (pre-2022), Node.js
      setTimeout(function () {
        throw error;
      }, 0);
    }
  }
  var SetTimeoutDispatcher$static_init_state;
  function SetTimeoutDispatcher$static_init() {
    var state = SetTimeoutDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SetTimeoutDispatcher);
    }
    SetTimeoutDispatcher$static_init_state = 0;
    try {
      SetTimeoutBasedDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      SetTimeoutDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var SetTimeoutDispatcher$instance;
  function SetTimeoutDispatcher$getInstance() {
    SetTimeoutDispatcher$static_init();
    if (SetTimeoutDispatcher$instance == null)
      new SetTimeoutDispatcher();
    return SetTimeoutDispatcher$instance;
  }
  function SetTimeoutDispatcher() {
    SetTimeoutDispatcher$instance = this;
    SetTimeoutDispatcher$static_init();
    SetTimeoutBasedDispatcher.call(this);
  }
  protoOf(SetTimeoutDispatcher).o25 = function () {
    this.v25_1.c26(0);
  };
  var SetTimeoutBasedDispatcher$static_init_state;
  function SetTimeoutBasedDispatcher$static_init() {
    var state = SetTimeoutBasedDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SetTimeoutBasedDispatcher);
    }
    SetTimeoutBasedDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      SetTimeoutBasedDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$invokeOnTimeout$lambda($block) {
    return function () {
      $block.t1q();
      return Unit$instance;
    };
  }
  function SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$scheduleResumeAfterDelay$lambda($continuation, this$0) {
    return function () {
      // Inline function 'kotlin.with' call
      $continuation.j1o(this$0, Unit$instance);
      return Unit$instance;
    };
  }
  function SetTimeoutBasedDispatcher() {
    SetTimeoutBasedDispatcher$static_init();
    CoroutineDispatcher.call(this);
    this.v25_1 = new ScheduledMessageQueue(this);
  }
  protoOf(SetTimeoutBasedDispatcher).e1s = function (context, block) {
    this.v25_1.d26(block);
  };
  protoOf(SetTimeoutBasedDispatcher).m1s = function (timeMillis, block, context) {
    var handle = w3cSetTimeout(SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$invokeOnTimeout$lambda(block), delayToInt(timeMillis));
    return new ClearTimeout(handle);
  };
  protoOf(SetTimeoutBasedDispatcher).l1s = function (timeMillis, continuation) {
    var handle = w3cSetTimeout(SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$scheduleResumeAfterDelay$lambda(continuation, this), delayToInt(timeMillis));
    invokeOnCancellation(continuation, new ClearTimeout(handle));
  };
  function MessageQueue() {
    this.w25_1 = ArrayDeque$ArrayDeque_init_$Create$();
    this.x25_1 = 16;
    this.y25_1 = false;
  }
  protoOf(MessageQueue).d26 = function (element) {
    this.e26(element);
    if (!this.y25_1) {
      this.y25_1 = true;
      this.a26();
    }
  };
  protoOf(MessageQueue).z25 = function () {
    try {
      // Inline function 'kotlin.repeat' call
      var times = this.x25_1;
      var inductionVariable = 0;
      if (inductionVariable < times)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_elvis_lhs = removeFirstOrNull(this);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            return Unit$instance;
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var element = tmp;
          element.t1q();
        }
         while (inductionVariable < times);
    }finally {
      if (this.r()) {
        this.y25_1 = false;
      } else {
        this.b26();
      }
    }
  };
  protoOf(MessageQueue).e26 = function (element) {
    return this.w25_1.c1(element);
  };
  protoOf(MessageQueue).c1 = function (element) {
    var tmp = ensureNotNull(element);
    return this.e26(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).f26 = function (index, element) {
    this.w25_1.y2(index, element);
  };
  protoOf(MessageQueue).y2 = function (index, element) {
    var tmp = ensureNotNull(element);
    return this.f26(index, isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).g26 = function (elements) {
    return this.w25_1.j1(elements);
  };
  protoOf(MessageQueue).j1 = function (elements) {
    return this.g26(elements);
  };
  protoOf(MessageQueue).w2 = function () {
    this.w25_1.w2();
  };
  protoOf(MessageQueue).h26 = function (index, element) {
    return this.w25_1.x2(index, element);
  };
  protoOf(MessageQueue).x2 = function (index, element) {
    var tmp = ensureNotNull(element);
    return this.h26(index, isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).z2 = function (index) {
    return this.w25_1.z2(index);
  };
  protoOf(MessageQueue).o2 = function () {
    return this.w25_1.o2();
  };
  protoOf(MessageQueue).f1 = function (index) {
    return this.w25_1.f1(index);
  };
  protoOf(MessageQueue).p2 = function (fromIndex, toIndex) {
    return this.w25_1.p2(fromIndex, toIndex);
  };
  protoOf(MessageQueue).r = function () {
    return this.w25_1.r();
  };
  protoOf(MessageQueue).i26 = function (element) {
    return this.w25_1.j2(element);
  };
  protoOf(MessageQueue).j2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return false;
    var tmp = ensureNotNull(element);
    return this.i26(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).t = function () {
    return this.w25_1.t();
  };
  protoOf(MessageQueue).j26 = function (elements) {
    return this.w25_1.k2(elements);
  };
  protoOf(MessageQueue).k2 = function (elements) {
    return this.j26(elements);
  };
  protoOf(MessageQueue).d1 = function (index) {
    return this.w25_1.d1(index);
  };
  protoOf(MessageQueue).k26 = function (element) {
    return this.w25_1.m2(element);
  };
  protoOf(MessageQueue).m2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return -1;
    var tmp = ensureNotNull(element);
    return this.k26(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).l26 = function (element) {
    return this.w25_1.n2(element);
  };
  protoOf(MessageQueue).n2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return -1;
    var tmp = ensureNotNull(element);
    return this.l26(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).asJsReadonlyArrayView = function () {
    return this.w25_1.asJsReadonlyArrayView();
  };
  protoOf(MessageQueue).e1 = function () {
    return this.w25_1.qf_1;
  };
  var WindowDispatcher$static_init_state;
  function WindowDispatcher$static_init() {
    var state = WindowDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WindowDispatcher);
    }
    WindowDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      WindowDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WindowDispatcher$WindowClearTimeout($outer, handle) {
    this.h27_1 = $outer;
    ClearTimeout.call(this, handle);
  }
  protoOf(WindowDispatcher$WindowClearTimeout).u1o = function () {
    w3cClearTimeout(this.h27_1.j27_1, this.l27_1);
  };
  function WindowDispatcher$WindowDispatcher$scheduleResumeAfterDelay$lambda($continuation, this$0) {
    return function () {
      // Inline function 'kotlin.with' call
      $continuation.j1o(this$0, Unit$instance);
      return Unit$instance;
    };
  }
  function WindowDispatcher(window_0) {
    WindowDispatcher$static_init();
    CoroutineDispatcher.call(this);
    this.j27_1 = window_0;
    this.k27_1 = new WindowMessageQueue(this.j27_1);
  }
  protoOf(WindowDispatcher).e1s = function (context, block) {
    return this.k27_1.d26(block);
  };
  protoOf(WindowDispatcher).l1s = function (timeMillis, continuation) {
    var handle = w3cSetTimeout_0(this.j27_1, WindowDispatcher$WindowDispatcher$scheduleResumeAfterDelay$lambda(continuation, this), delayToInt(timeMillis));
    invokeOnCancellation(continuation, new WindowDispatcher$WindowClearTimeout(this, handle));
  };
  protoOf(WindowDispatcher).m1s = function (timeMillis, block, context) {
    var handle = w3cSetTimeout_0(this.j27_1, WindowDispatcher$Runnable$run$ref(block), delayToInt(timeMillis));
    return new WindowDispatcher$WindowClearTimeout(this, handle);
  };
  function delayToInt(timeMillis) {
    return convertToInt(coerceIn(timeMillis, 0n, 2147483647n));
  }
  function ClearTimeout(handle) {
    this.l27_1 = handle;
  }
  protoOf(ClearTimeout).u1o = function () {
    w3cClearTimeout_0(this.l27_1);
  };
  protoOf(ClearTimeout).t1o = function (cause) {
    this.u1o();
  };
  protoOf(ClearTimeout).toString = function () {
    return 'ClearTimeout[' + this.l27_1 + ']';
  };
  //region block: post-declaration
  protoOf(JobSupport).m1m = invokeOnCompletion$default;
  protoOf(JobSupport).s1m = cancel$default;
  protoOf(JobSupport).xh = plus;
  protoOf(JobSupport).h9 = get_0;
  protoOf(JobSupport).wh = fold;
  protoOf(JobSupport).vh = minusKey_0;
  protoOf(CoroutineDispatcher).h9 = get;
  protoOf(CoroutineDispatcher).vh = minusKey;
  protoOf(BufferedChannel).o22 = close$default;
  protoOf(BufferedChannel).q22 = cancel$default_0;
  protoOf(ChannelCoroutine).o22 = close$default;
  defineProp(protoOf(DispatchException), 'cause', function () {
    return this.f();
  });
  //endregion
  //region block: init
  AbstractCoroutine$static_init_state = 1;
  DeferredCoroutine$static_init_state = 1;
  LazyDeferredCoroutine$static_init_state = 1;
  StandaloneCoroutine$static_init_state = 1;
  LazyStandaloneCoroutine$static_init_state = 1;
  Active$instance = new Active();
  properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 1;
  CompletableDeferredImpl$static_init_state = 1;
  CoroutineDispatcher$static_init_state = 1;
  CoroutineExceptionHandler$Key$instance = new CoroutineExceptionHandler$Key();
  CoroutineName$Key$instance = new CoroutineName$Key();
  GlobalScope$instance = new GlobalScope();
  CoroutineStart$static_init_state = 1;
  EventLoop$static_init_state = 1;
  Job$Key$instance = new Job$Key();
  NonDisposableHandle$instance = new NonDisposableHandle();
  JobSupport$static_init_state = 1;
  JobImpl$static_init_state = 1;
  properties_initialized_JobSupport_kt_5iq8a4 = 1;
  MainCoroutineDispatcher$static_init_state = 1;
  SupervisorJobImpl$static_init_state = 1;
  TimeoutCoroutine$static_init_state = 1;
  Unconfined$static_init_state = 1;
  YieldContext$Key$instance = new YieldContext$Key();
  BufferOverflow$static_init_state = 1;
  properties_initialized_BufferedChannel_kt_58tjvw = 1;
  Channel$static_init_state = 1;
  ChannelResult$static_init_state = 1;
  ChannelCoroutine$static_init_state = 1;
  ProducerCoroutine$static_init_state = 1;
  properties_initialized_ConcurrentLinkedList_kt_kwt434 = 1;
  properties_initialized_DispatchedContinuation_kt_2siadq = 1;
  ScopeCoroutine$static_init_state = 1;
  TrySelectDetailedResult$static_init_state = 1;
  properties_initialized_Select_kt_7rpl36 = 1;
  properties_initialized_Mutex_kt_yv4p3j = 1;
  properties_initialized_Semaphore_kt_uqcwok = 1;
  counter = 0;
  DEBUG = false;
  NodeDispatcher$static_init_state = 1;
  JsMainDispatcher$static_init_state = 1;
  properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 1;
  UnconfinedEventLoop$static_init_state = 1;
  SetTimeoutDispatcher$static_init_state = 1;
  SetTimeoutBasedDispatcher$static_init_state = 1;
  WindowDispatcher$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = ChannelResult$__get_isClosed__impl__kdsl42;
  _.$_$.b = ChannelResult$__get_isSuccess__impl__hfis29;
  _.$_$.c = BufferOverflow$DROP_OLDEST$getInstance;
  _.$_$.d = BufferOverflow$SUSPEND$getInstance;
  _.$_$.e = CoroutineStart$UNDISPATCHED$getInstance;
  _.$_$.f = Channel$Factory$getInstance;
  _.$_$.g = CoroutineExceptionHandler$Key$instance;
  _.$_$.h = Dispatchers$getInstance;
  _.$_$.i = GlobalScope$instance;
  _.$_$.j = Job$Key$instance;
  _.$_$.k = await_0;
  _.$_$.l = delay;
  _.$_$.m = delay_0;
  _.$_$.n = withTimeoutOrNull;
  _.$_$.o = cancel$default_0;
  _.$_$.p = close$default;
  _.$_$.q = ChannelResult;
  _.$_$.r = Channel_0;
  _.$_$.s = Channel;
  _.$_$.t = ClosedReceiveChannelException;
  _.$_$.u = ClosedSendChannelException;
  _.$_$.v = ProducerScope;
  _.$_$.w = cancelConsumed;
  _.$_$.x = produce;
  _.$_$.y = recoverStackTrace;
  _.$_$.z = startCoroutineCancellable;
  _.$_$.a1 = Mutex;
  _.$_$.b1 = CancellableContinuationImpl;
  _.$_$.c1 = CancellationException_0;
  _.$_$.d1 = CompletableDeferred;
  _.$_$.e1 = CompletableJob;
  _.$_$.f1 = CopyableThrowable;
  _.$_$.g1 = CoroutineDispatcher;
  _.$_$.h1 = CoroutineName;
  _.$_$.i1 = CoroutineScope_0;
  _.$_$.j1 = CoroutineScope;
  _.$_$.k1 = DisposableHandle;
  _.$_$.l1 = Job_0;
  _.$_$.m1 = SupervisorJob;
  _.$_$.n1 = async;
  _.$_$.o1 = cancel;
  _.$_$.p1 = cancel_2;
  _.$_$.q1 = cancel_0;
  _.$_$.r1 = cancel_1;
  _.$_$.s1 = get_job;
  _.$_$.t1 = launch;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-coroutines-core.js.map
