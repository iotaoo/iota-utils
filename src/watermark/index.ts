// 水印配置项
export interface WatermarkOptions {
  width?: number;
  height?: number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  rotate?: number;
  zIndex?: number;
}

// 默认配置
const DEFAULT_CONFIG: Required<WatermarkOptions> = {
  width: 300,
  height: 180,
  fontSize: 15,
  fontFamily: "Vedana",
  color: "rgba(0, 0, 0, 0.1)",
  rotate: -40,
  zIndex: 100000,
};

interface WatermarkConfig {
  width?: number;
  height?: number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  rotate?: number;
  zIndex?: number;
}

class Watermark {
  private config: Required<WatermarkConfig>;
  private watermarkId!: string;

  // 默认配置
  private static defaultConfig: Required<WatermarkConfig> = {
    width: 300,
    height: 180,
    fontSize: 15,
    fontFamily: "Vedana",
    color: "rgba(0, 0, 0, 0.1)",
    rotate: -40,
    zIndex: 100000,
  };

  constructor(config?: WatermarkConfig) {
    this.config = { ...Watermark.defaultConfig, ...config };
  }

  private generateId(): string {
    const rand = () => Math.floor(Math.random() * 10000);
    return `wm_${rand()}-${rand()}-${rand()}`;
  }

  private clearAll(): void {
    const list = document.getElementsByClassName("watermarkClass");
    Array.from(list).forEach((el) => el.remove());
  }

  // 设置配置
  public setOptions(config: WatermarkConfig): void {
    this.config = { ...this.config, ...config };
  }

  // 设置水印
  public set(text: string, container?: HTMLElement | null): void {
    if (!text) return;
    this.clearAll();

    this.watermarkId = this.generateId();
    const { width, height, fontSize, fontFamily, color, rotate, zIndex } = this.config;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    ctx.translate(canvas.width / 2, canvas.height / 2); // 把中心点移到画布中间
    ctx.rotate((rotate * Math.PI) / 180); // 旋转
    ctx.translate(-canvas.width / 2, -canvas.height / 2); // 移回原点

    // 绘制样式
    ctx.font = `${fontSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = "center"; // 居中对齐
    ctx.textBaseline = "middle"; // 垂直居中
    ctx.fillText(text, canvas.width / 2, canvas.height / 2); // 居中绘制

    // 创建DOM
    const div = document.createElement("div");
    div.id = this.watermarkId;
    div.className = "watermarkClass";
    div.style.pointerEvents = "none";
    div.style.backgroundImage = `url(${canvas.toDataURL()})`;
    div.style.backgroundPosition = "left top";
    div.style.backgroundRepeat = "repeat";
    div.style.top = "3px";
    div.style.left = "0";
    div.style.zIndex = String(zIndex);
    div.style.width = "100%";
    div.style.height = "100%";

    // 挂载逻辑
    if (container) {
      div.style.position = "absolute";
      container.appendChild(div);
    } else {
      div.style.position = "fixed";
      div.style.width = document.documentElement.clientWidth + "px";
      div.style.height = document.documentElement.clientHeight + "px";
      document.body.appendChild(div);
    }
  }

  // 清除水印
  public clear(): void {
    this.clearAll();
  }

  // 销毁水印（同 clear）
  public destroy(): void {
    this.clearAll();
  }
}

// 导出单例
const watermark = new Watermark();
export { watermark };
