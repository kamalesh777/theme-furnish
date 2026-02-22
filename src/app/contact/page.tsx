'use client';

import { useState } from 'react';
import { Form, Button, Input, Message, toaster, Grid, Row, Col } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import { siteConfig } from '@/config/site.config';
import styles from './contact.module.scss';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (value: Record<string, string>) => {
    setFormData(value as typeof formData);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toaster.push(
        <Message type="error" showIcon closable>
          Please fill in all required fields
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toaster.push(
      <Message type="success" showIcon closable>
        Thank you for your message! We will get back to you soon.
      </Message>,
      { placement: 'topCenter' }
    );

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setIsSubmitting(false);
  };

  return (
    <>
      <Breadcrumb items={[{ label: 'Contact Us' }]} />

      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <h1>Contact Us</h1>
            <p>Have a question or need assistance? We are here to help.</p>
          </div>

          <Grid fluid>
            <Row gutter={48}>
              <Col xs={24} lg={16}>
                <div className={styles.formSection}>
                  <h2>Send Us a Message</h2>
                  <Form
                    formValue={formData}
                    onChange={handleChange}
                    fluid
                    className={styles.form}
                  >
                    <Row gutter={16}>
                      <Col xs={24} md={12}>
                        <Form.Group>
                          <Form.ControlLabel>Name *</Form.ControlLabel>
                          <Form.Control name="name" placeholder="Your name" />
                        </Form.Group>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Group>
                          <Form.ControlLabel>Email *</Form.ControlLabel>
                          <Form.Control name="email" type="email" placeholder="your@email.com" />
                        </Form.Group>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col xs={24} md={12}>
                        <Form.Group>
                          <Form.ControlLabel>Phone</Form.ControlLabel>
                          <Form.Control name="phone" placeholder="Your phone number" />
                        </Form.Group>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Group>
                          <Form.ControlLabel>Subject *</Form.ControlLabel>
                          <Form.Control name="subject" placeholder="How can we help?" />
                        </Form.Group>
                      </Col>
                    </Row>
                    <Form.Group>
                      <Form.ControlLabel>Message *</Form.ControlLabel>
                      <Input
                        as="textarea"
                        rows={6}
                        name="message"
                        value={formData.message}
                        onChange={(value) => setFormData({ ...formData, message: value })}
                        placeholder="Tell us more about your inquiry..."
                      />
                    </Form.Group>
                    <Button
                      appearance="primary"
                      size="lg"
                      onClick={handleSubmit}
                      loading={isSubmitting}
                      disabled={isSubmitting}
                    >
                      Send Message
                    </Button>
                  </Form>
                </div>
              </Col>

              <Col xs={24} lg={8}>
                <div className={styles.infoSection}>
                  <div className={styles.infoCard}>
                    <h3>Visit Our Showroom</h3>
                    <p>{siteConfig.address}</p>
                    <p className={styles.hours}>
                      <strong>Hours:</strong><br />
                      Mon - Fri: 9am - 7pm<br />
                      Sat: 10am - 6pm<br />
                      Sun: 11am - 5pm
                    </p>
                  </div>

                  <div className={styles.infoCard}>
                    <h3>Get in Touch</h3>
                    <p>
                      <strong>Email:</strong><br />
                      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                    </p>
                    <p>
                      <strong>Phone:</strong><br />
                      <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
                    </p>
                  </div>

                  <div className={styles.infoCard}>
                    <h3>Customer Support</h3>
                    <p>
                      For order inquiries, returns, or product questions, our support
                      team is available 24/7.
                    </p>
                    <p>
                      <strong>Support:</strong><br />
                      <a href="mailto:support@furnish-store.com">support@furnish-store.com</a>
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
          </Grid>

          <div className={styles.map}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976385!3d40.69766374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635000000000!5m2!1sen!2s"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our location"
            />
          </div>
        </div>
      </div>
    </>
  );
}
