declare module '@paddle/paddle-js' {
  export interface Paddle {
    Checkout: any;
    PricePreview: (params: PricePreviewParams) => Promise<PricePreviewResponse>;
  }

  export interface InitializePaddleOptions {
    token: string;
    environment?: 'sandbox' | 'production';
    version?: string;
    [key: string]: any;
  }

  export interface PricePreviewParams {
    items: Array<{
      priceId: string;
      quantity?: number;
    }>;
    countryCode?: string;
    [key: string]: any;
  }

  export interface PricePreviewResponse {
    data?: {
      details?: {
        lineItems?: Array<{
          price?: {
            id?: string;
          };
          formattedTotals?: {
            subtotal?: string;
            total?: string;
          };
        }>;
      };
    };
    [key: string]: any;
  }

  export function initializePaddle(options?: InitializePaddleOptions): Promise<Paddle | undefined>;
  export function getPaddleInstance(): Paddle | undefined;
}
