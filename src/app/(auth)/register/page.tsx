'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Form, Button, Checkbox, Divider, Message, toaster } from 'rsuite';
import { useAuth } from '@/hooks/useAuth';
import styles from './register.module.scss';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const handleChange = (value: Record<string, string | boolean>) => {
    setFormData(value as typeof formData);
  };

  const handleSubmit = async () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      toaster.push(
        <Message type="error" showIcon closable>
          Please fill in all required fields
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toaster.push(
        <Message type="error" showIcon closable>
          Passwords do not match
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    if (!formData.agreeToTerms) {
      toaster.push(
        <Message type="error" showIcon closable>
          Please agree to the terms and conditions
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    const success = await register({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
    });

    if (success) {
      toaster.push(
        <Message type="success" showIcon closable>
          Account created successfully! Welcome to Furnish.
        </Message>,
        { placement: 'topCenter' }
      );
      router.push('/');
    } else {
      toaster.push(
        <Message type="error" showIcon closable>
          Failed to create account. Please try again.
        </Message>,
        { placement: 'topCenter' }
      );
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Create Account</h1>
          <p>Join Furnish and start shopping</p>
        </div>

        <Form
          formValue={formData}
          onChange={handleChange}
          fluid
          className={styles.form}
        >
          <div className={styles.formRow}>
            <Form.Group>
              <Form.ControlLabel>First Name *</Form.ControlLabel>
              <Form.Control
                name="firstName"
                placeholder="First name"
                size="lg"
              />
            </Form.Group>
            <Form.Group>
              <Form.ControlLabel>Last Name *</Form.ControlLabel>
              <Form.Control
                name="lastName"
                placeholder="Last name"
                size="lg"
              />
            </Form.Group>
          </div>

          <Form.Group>
            <Form.ControlLabel>Email *</Form.ControlLabel>
            <Form.Control
              name="email"
              type="email"
              placeholder="Enter your email"
              size="lg"
            />
          </Form.Group>

          <Form.Group>
            <Form.ControlLabel>Password *</Form.ControlLabel>
            <Form.Control
              name="password"
              type="password"
              placeholder="Create a password"
              size="lg"
              autoComplete="new-password"
            />
          </Form.Group>

          <Form.Group>
            <Form.ControlLabel>Confirm Password *</Form.ControlLabel>
            <Form.Control
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              size="lg"
              autoComplete="new-password"
            />
          </Form.Group>

          <div className={styles.terms}>
            <Checkbox
              checked={formData.agreeToTerms}
              onChange={(_, checked) =>
                setFormData({ ...formData, agreeToTerms: checked })
              }
            >
              I agree to the{' '}
              <Link href="/terms">Terms of Service</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>
            </Checkbox>
          </div>

          <Button
            appearance="primary"
            size="lg"
            block
            onClick={handleSubmit}
            loading={isLoading}
            disabled={isLoading}
          >
            Create Account
          </Button>
        </Form>

        <Divider>or sign up with</Divider>

        <div className={styles.socialButtons}>
          <Button appearance="ghost" block>
            <GoogleIcon /> Google
          </Button>
          <Button appearance="ghost" block>
            <FacebookIcon /> Facebook
          </Button>
        </div>

        <p className={styles.login}>
          Already have an account?{' '}
          <Link href="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
