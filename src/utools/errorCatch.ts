/**
 * 通用错误捕获函数 - 适配同步/异步函数
 *
 * 使用函数重载：如果 fn 返回 Promise，则返回 Promise<[err, data]>；否则返回 [err, data]
 * 符合 Go 风格的错误处理：[err, data] = catchError(fn, ...args)
 *
 * @param fn 需要执行的函数
 * @param args 传递给函数的参数
 * @returns [err, data] 或 Promise<[err, data]>
 */
export function catchError<F extends (...args: any[]) => any>(
  fn: F,
  ...args: Parameters<F>
): [Error | null, ReturnType<F> | undefined];
export function catchError<F extends (...args: any[]) => Promise<any>>(
  fn: F,
  ...args: Parameters<F>
): Promise<[Error | null, Awaited<ReturnType<F>> | undefined]>;
export function catchError<F extends (...args: any[]) => any>(
  fn: F,
  ...args: Parameters<F>
): any {
  try {
    const result = fn(...args);
    if (result instanceof Promise) {
      return result
        .then((data) => [null, data])
        .catch((err) => [
          err instanceof Error ? err : new Error(String(err)),
          undefined,
        ]);
    } else {
      return [null, result];
    }
  } catch (err) {
    return [err instanceof Error ? err : new Error(String(err)), undefined];
  }
}

/**
 * 包装函数 - 返回一个包装后的函数
 *
 * 使用函数重载：包装后的函数调用时返回 [err, data] 或 Promise<[err, data]>，取决于原函数
 * 使用方式：[err, data] = wrappedFn(...args) 或 await [err, data] = wrappedFn(...args)
 *
 * @param fn 需要包装的函数
 * @returns 包装后的函数
 */
export function wrapCatch<F extends (...args: any[]) => any>(
  fn: F,
): (...args: Parameters<F>) => [Error | null, ReturnType<F> | undefined];
export function wrapCatch<F extends (...args: any[]) => Promise<any>>(
  fn: F,
): (...args: Parameters<F>) => Promise<[Error | null, Awaited<ReturnType<F>> | undefined]>;
export function wrapCatch<F extends (...args: any[]) => any>(
  fn: F,
): (...args: Parameters<F>) => any {
  return (...args: Parameters<F>) => catchError(fn, ...args);
}

// 类型导出（方便外部复用）
export type ErrorResult<T> = [Error | null, T | undefined];
