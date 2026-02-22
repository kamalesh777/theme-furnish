'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Form, Button, Input, SelectPicker, Steps, Message, toaster, Grid, Row, Col } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/config/site.config';
import styles from './checkout.module.scss';

const stateOptions = [
  { label: 'New York', value: 'NY' },
  { label: 'California', value: 'CA' },
  { label: 'Texas', value: 'TX' },
  { label: 'Florida', value: 'FL' },
  { label: 'Illinois', value: 'IL' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, tax, shipping, total, clearCart, isLoading } = useCart();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  if (isLoading) {
    return (
      <>
        <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
        <div className={styles.page}>
          <div className="container">
            <p>Loading...</p>
          </div>
        </div>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
        <div className={styles.page}>
          <div className="container">
            <div className={styles.emptyCart}>
              <h2>Your cart is empty</h2>
              <p>Add some items to your cart before checking out.</p>
              <Button appearance="primary" as={Link} href="/products">
                Browse Products
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const handleShippingSubmit = () => {
    if (!shippingInfo.firstName || !shippingInfo.lastName || !shippingInfo.email ||
        !shippingInfo.address || !shippingInfo.city || !shippingInfo.state || !shippingInfo.zipCode) {
      toaster.push(
        <Message type="error" showIcon closable>
          Please fill in all required fields
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }
    setCurrentStep(1);
  };

  const handlePaymentSubmit = async () => {
    if (!paymentInfo.cardNumber || !paymentInfo.cardName || !paymentInfo.expiry || !paymentInfo.cvv) {
      toaster.push(
        <Message type="error" showIcon closable>
          Please fill in all payment details
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    setIsSubmitting(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    clearCart();
    setCurrentStep(2);
    setIsSubmitting(false);
  };

  if (currentStep === 2) {
    return (
      <>
        <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
        <div className={styles.page}>
          <div className="container">
            <div className={styles.success}>
              <CheckIcon />
              <h1>Order Confirmed!</h1>
              <p>Thank you for your purchase. Your order has been placed successfully.</p>
              <p className={styles.orderId}>Order ID: #FRN-{Date.now().toString().slice(-8)}</p>
              <p>A confirmation email has been sent to {shippingInfo.email}</p>
              <div className={styles.successActions}>
                <Button appearance="primary" as={Link} href="/">
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
      <div className={styles.page}>
        <div className="container">
          <h1 className={styles.title}>Checkout</h1>

          <Steps current={currentStep} className={styles.steps}>
            <Steps.Item title="Shipping" />
            <Steps.Item title="Payment" />
            <Steps.Item title="Confirmation" />
          </Steps>

          <Grid fluid>
            <Row gutter={48}>
              <Col xs={24} lg={14}>
                {currentStep === 0 && (
                  <div className={styles.stepContent}>
                    <h2>Shipping Information</h2>
                    <Form fluid>
                      <Row gutter={16}>
                        <Col xs={24} md={12}>
                          <Form.Group>
                            <Form.ControlLabel>First Name *</Form.ControlLabel>
                            <Input
                              value={shippingInfo.firstName}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, firstName: value })}
                              placeholder="First name"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Group>
                            <Form.ControlLabel>Last Name *</Form.ControlLabel>
                            <Input
                              value={shippingInfo.lastName}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, lastName: value })}
                              placeholder="Last name"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row gutter={16}>
                        <Col xs={24} md={12}>
                          <Form.Group>
                            <Form.ControlLabel>Email *</Form.ControlLabel>
                            <Input
                              type="email"
                              value={shippingInfo.email}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, email: value })}
                              placeholder="your@email.com"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Group>
                            <Form.ControlLabel>Phone</Form.ControlLabel>
                            <Input
                              value={shippingInfo.phone}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, phone: value })}
                              placeholder="Phone number"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Form.Group>
                        <Form.ControlLabel>Address *</Form.ControlLabel>
                        <Input
                          value={shippingInfo.address}
                          onChange={(value) => setShippingInfo({ ...shippingInfo, address: value })}
                          placeholder="Street address"
                        />
                      </Form.Group>
                      <Row gutter={16}>
                        <Col xs={24} md={8}>
                          <Form.Group>
                            <Form.ControlLabel>City *</Form.ControlLabel>
                            <Input
                              value={shippingInfo.city}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, city: value })}
                              placeholder="City"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Group>
                            <Form.ControlLabel>State *</Form.ControlLabel>
                            <SelectPicker
                              data={stateOptions}
                              value={shippingInfo.state}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, state: value || '' })}
                              placeholder="Select state"
                              block
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={24} md={8}>
                          <Form.Group>
                            <Form.ControlLabel>ZIP Code *</Form.ControlLabel>
                            <Input
                              value={shippingInfo.zipCode}
                              onChange={(value) => setShippingInfo({ ...shippingInfo, zipCode: value })}
                              placeholder="ZIP"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Button appearance="primary" size="lg" onClick={handleShippingSubmit}>
                        Continue to Payment
                      </Button>
                    </Form>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className={styles.stepContent}>
                    <h2>Payment Information</h2>
                    <Form fluid>
                      <Form.Group>
                        <Form.ControlLabel>Card Number *</Form.ControlLabel>
                        <Input
                          value={paymentInfo.cardNumber}
                          onChange={(value) => setPaymentInfo({ ...paymentInfo, cardNumber: value })}
                          placeholder="1234 5678 9012 3456"
                        />
                      </Form.Group>
                      <Form.Group>
                        <Form.ControlLabel>Name on Card *</Form.ControlLabel>
                        <Input
                          value={paymentInfo.cardName}
                          onChange={(value) => setPaymentInfo({ ...paymentInfo, cardName: value })}
                          placeholder="Name as it appears on card"
                        />
                      </Form.Group>
                      <Row gutter={16}>
                        <Col xs={24} md={12}>
                          <Form.Group>
                            <Form.ControlLabel>Expiry Date *</Form.ControlLabel>
                            <Input
                              value={paymentInfo.expiry}
                              onChange={(value) => setPaymentInfo({ ...paymentInfo, expiry: value })}
                              placeholder="MM/YY"
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={24} md={12}>
                          <Form.Group>
                            <Form.ControlLabel>CVV *</Form.ControlLabel>
                            <Input
                              value={paymentInfo.cvv}
                              onChange={(value) => setPaymentInfo({ ...paymentInfo, cvv: value })}
                              placeholder="123"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <div className={styles.buttonGroup}>
                        <Button appearance="ghost" onClick={() => setCurrentStep(0)}>
                          Back
                        </Button>
                        <Button
                          appearance="primary"
                          size="lg"
                          onClick={handlePaymentSubmit}
                          loading={isSubmitting}
                        >
                          Place Order - {formatPrice(total)}
                        </Button>
                      </div>
                    </Form>
                  </div>
                )}
              </Col>

              <Col xs={24} lg={10}>
                <div className={styles.summarySection}>
                  <h3>Order Summary</h3>
                  <div className={styles.orderItems}>
                    {items.map((item) => (
                      <div key={item.productId} className={styles.orderItem}>
                        <div className={styles.orderItemImage}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="60px"
                          />
                          <span className={styles.quantity}>{item.quantity}</span>
                        </div>
                        <div className={styles.orderItemInfo}>
                          <span className={styles.orderItemName}>{item.name}</span>
                        </div>
                        <span className={styles.orderItemPrice}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Tax</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className={`${styles.summaryRow} ${styles.total}`}>
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </Col>
            </Row>
          </Grid>
        </div>
      </div>
    </>
  );
}

function CheckIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#00b894" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
