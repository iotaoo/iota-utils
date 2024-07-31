/**
 * @description: Sleep 主线程阻塞方法
 * @return {*} int 单位 ms
 */
export const sleep = (ms: number) => {
  let target = new Date().getTime() + ms;
  while (true) {
    let now = new Date().getTime();
    if (now >= target) break;
  }
};
