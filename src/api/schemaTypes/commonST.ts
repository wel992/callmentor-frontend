export interface APIReturn<T> {
    code: string;
    msg: string;
    data: T;
}
