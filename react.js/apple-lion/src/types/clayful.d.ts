// clayful 2.5 SDK 는 타입 선언을 배포하지 않아, 이 앱이 실제로 호출하는 API 와 읽는 필드만 선언한다.
declare module "clayful/client-js" {
  export interface ClayfulError {
    code: string;
    message: string;
  }

  export interface ClayfulResult<T> {
    data: T;
  }

  // SDK 는 오류일 때도 같은 콜백을 부르며 그때 result 가 없다. 원래 코드가 오류 뒤에도
  // result.data 를 읽는 곳이 있어(PaymentPage) result 는 SDK 문서의 (err, result) 형태 그대로 둔다.
  export type ClayfulCallback<T> = (
    err: ClayfulError | null,
    result: ClayfulResult<T>
  ) => void;

  export interface CustomerOptions {
    customer: string | null;
  }

  export interface Price {
    raw: number;
    formatted: string;
    converted: string;
  }

  export interface Product {
    _id: string;
    name: string;
    summary: string;
    description: string;
    thumbnail: { url: string };
    price: { original: Price };
    variants: { _id: string }[];
    shipping: { methods: { _id: string }[] };
  }

  export interface CartItem {
    _id: string;
    product: Product;
    variant: { _id: string };
    shippingMethod: { _id: string };
    bundleItems: unknown[];
    quantity: { raw: number };
    price: { original: Price };
  }

  export interface Cart {
    items: CartItem[];
    total: { amount: Price };
    currency: { payment: { code: string } };
  }

  export interface Order {
    _id: string;
    total: { amount: Price };
    createdAt: { formatted: string };
  }

  export interface PaymentMethod {
    slug: string;
    name: string;
  }

  interface Clayful {
    config(options: { client: string }): void;
    install(scope: "request", plugin: unknown): void;
    Customer: {
      isAuthenticated(
        options: CustomerOptions,
        callback: ClayfulCallback<{ authenticated: boolean }>
      ): void;
      authenticate(
        payload: { email: string; password: string },
        callback: ClayfulCallback<{ customer: string; token: string }>
      ): void;
      createMe(
        payload: { email: string; password: string },
        callback: ClayfulCallback<unknown>
      ): void;
      updateMe(
        payload: object,
        options: CustomerOptions,
        callback: ClayfulCallback<unknown>
      ): void;
    };
    Product: {
      list(
        options: { query: { page: number } },
        callback: ClayfulCallback<Product[]>
      ): void;
      get(id: string, options: object, callback: ClayfulCallback<Product>): void;
    };
    Cart: {
      getForMe(
        payload: object,
        options: CustomerOptions,
        callback: ClayfulCallback<{ cart: Cart }>
      ): void;
      addItemForMe(
        payload: object,
        options: CustomerOptions,
        callback: ClayfulCallback<unknown>
      ): void;
      updateItemForMe(
        itemId: string,
        payload: { quantity: number },
        options: CustomerOptions,
        callback: ClayfulCallback<unknown>
      ): void;
      deleteItemForMe(
        itemId: string,
        options: CustomerOptions,
        callback: ClayfulCallback<unknown>
      ): void;
      checkoutForMe(
        type: "order",
        payload: object,
        options: CustomerOptions,
        callback: ClayfulCallback<unknown>
      ): void;
      emptyForMe(
        options: CustomerOptions,
        callback: ClayfulCallback<unknown>
      ): void;
    };
    Order: {
      listForMe(options: CustomerOptions, callback: ClayfulCallback<Order[]>): void;
    };
    PaymentMethod: {
      list(options: object, callback: ClayfulCallback<PaymentMethod[]>): void;
    };
  }

  const clayful: Clayful;
  export default clayful;
}

declare module "clayful/plugins/request-axios" {
  import type { AxiosStatic } from "axios";

  const requestAxios: (axios: AxiosStatic) => unknown;
  export default requestAxios;
}
