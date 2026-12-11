// shallow-equal 1.2 은 타입 선언을 배포하지 않아, 이 앱이 쓰는 함수만 선언한다.
declare module "shallow-equal" {
  export function shallowEqualArrays(
    arrA: unknown[] | null | undefined,
    arrB: unknown[] | null | undefined
  ): boolean;
}
