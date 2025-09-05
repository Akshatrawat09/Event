import { Payment, PaymentFormData } from '@/types/payment';
import { Event } from '@/types/event';
import { Registration } from '@/types/registration';

// Mock Stripe integration - replace with actual Stripe implementation
export class PaymentService {
  private static instance: PaymentService;
  
  static getInstance(): PaymentService {
    if (!PaymentService.instance) {
      PaymentService.instance = new PaymentService();
    }
    return PaymentService.instance;
  }

  // Process payment for event registration
  async processPayment(
    event: Event,
    registration: Registration,
    paymentData: PaymentFormData
  ): Promise<Payment> {
    // Mock payment processing - replace with actual Stripe integration
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate payment processing
        const isSuccess = Math.random() > 0.1; // 90% success rate for demo
        
        if (isSuccess) {
          const payment: Payment = {
            id: `pay_${Date.now()}`,
            registrationId: registration.id,
            eventId: event.id,
            amount: event.price,
            currency: event.currency,
            status: 'completed',
            paymentMethod: `**** **** **** ${paymentData.cardNumber.slice(-4)}`,
            transactionId: `txn_${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          resolve(payment);
        } else {
          reject(new Error('Payment failed. Please try again.'));
        }
      }, 2000); // Simulate network delay
    });
  }

  // Validate payment form data
  validatePaymentData(paymentData: PaymentFormData): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Card number validation (basic)
    if (!paymentData.cardNumber || paymentData.cardNumber.replace(/\s/g, '').length !== 16) {
      errors.push('Please enter a valid 16-digit card number');
    }

    // Expiry date validation
    if (!paymentData.expiryDate || !/^\d{2}\/\d{2}$/.test(paymentData.expiryDate)) {
      errors.push('Please enter expiry date in MM/YY format');
    }

    // CVV validation
    if (!paymentData.cvv || !/^\d{3,4}$/.test(paymentData.cvv)) {
      errors.push('Please enter a valid CVV');
    }

    // Cardholder name validation
    if (!paymentData.cardholderName || paymentData.cardholderName.trim().length < 2) {
      errors.push('Please enter the cardholder name');
    }

    // Billing address validation
    const { billingAddress } = paymentData;
    if (!billingAddress.street || !billingAddress.city || !billingAddress.zipCode) {
      errors.push('Please complete the billing address');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  // Format card number for display
  formatCardNumber(cardNumber: string): string {
    return cardNumber.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  }

  // Get card type from number
  getCardType(cardNumber: string): string {
    const number = cardNumber.replace(/\s/g, '');
    
    if (/^4/.test(number)) return 'Visa';
    if (/^5[1-5]/.test(number)) return 'Mastercard';
    if (/^3[47]/.test(number)) return 'American Express';
    if (/^6/.test(number)) return 'Discover';
    
    return 'Unknown';
  }

  // Calculate processing fee (2.9% + $0.30 for demo)
  calculateProcessingFee(amount: number): number {
    return Math.round((amount * 0.029 + 0.30) * 100) / 100;
  }

  // Get total amount including fees
  getTotalAmount(eventPrice: number): number {
    const processingFee = this.calculateProcessingFee(eventPrice);
    return Math.round((eventPrice + processingFee) * 100) / 100;
  }
}