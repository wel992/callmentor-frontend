export interface ReturnMetaFormat {
    page: number;
    size: number;
}

export interface ReturnDataFormat<T = object, M = ReturnMetaFormat> {
    meta: M;
    data: T;
}

export interface ReturnObj<T = object, M = ReturnMetaFormat> {
    code: string;
    msg: string;
    data: ReturnDataFormat<T, M>;
}