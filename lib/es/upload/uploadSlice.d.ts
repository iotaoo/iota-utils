type UploadConfig = {
    headers?: Record<string, string>;
    onSliceProgress?: (progress: number) => void;
};
/**
 * 上传文件并支持断点续传
 * @param file - 要上传的文件对象
 * @param sliceSize - 每片的大小（字节数）
 * @param uploadUrl - 上传接口的 URL
 * @param onProgress - 整体上传进度回调
 * @param config - 可选配置项
 */
export declare function uploadSlice(file: File, sliceSize: number, uploadUrl: string, onProgress?: (progress: number) => void, config?: UploadConfig): Promise<{
    finish: boolean;
    uploadedSlices: number[];
    failedSlices: number[];
}>;
export {};
