/**
 * 将文本复制到剪贴板
 * @description 支持现代浏览器的 Clipboard API 和传统的 execCommand 方法
 * @param {string} text - 要复制的文本内容
 * @param {Object} [options] - 配置选项
 * @param {boolean} [options.fallbackToExecCommand=true] - 当 Clipboard API 不可用时是否使用 execCommand
 * @returns {Promise<string>} 返回一个 Promise，复制成功返回复制的内容，失败时 reject
 * @example
 * // 基本使用
 * copyText('要复制的文本')
 *   .then(text => console.log('复制成功:', text))
 *   .catch(error => console.error('复制失败:', error));
 *
 * // 使用 async/await
 * try {
 *   const text = await copyText('要复制的文本');
 *   console.log('复制成功:', text);
 * } catch (error) {
 *   console.error('复制失败:', error);
 * }
 */
export declare const copyText: (text: string, options?: {
    fallbackToExecCommand?: boolean;
}) => Promise<string>;
