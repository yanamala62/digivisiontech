import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { QuickInquirySubmission } from '../../types/site';

interface NewsletterEntry {
  email: string;
  subscribedAt: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  domain: string;
  message: string;
  submittedAt: string;
}

interface FormsState {
  inquiries: QuickInquirySubmission[];
  lastInquiryId: string | null;
  newsletterSubscribers: NewsletterEntry[];
  newsletterMessage: string | null;
  contactSubmissions: ContactSubmission[];
  lastContactId: string | null;
}

const initialState: FormsState = {
  inquiries: [],
  lastInquiryId: null,
  newsletterSubscribers: [],
  newsletterMessage: null,
  contactSubmissions: [],
  lastContactId: null,
};

const formsSlice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    submitQuickInquiry(state, action: PayloadAction<Omit<QuickInquirySubmission, 'id' | 'submittedAt'>>) {
      const id = `INQ-${Date.now().toString().slice(-6)}`;
      state.inquiries.unshift({
        ...action.payload,
        id,
        submittedAt: new Date().toISOString(),
      });
      state.lastInquiryId = id;
    },
    resetQuickInquiryStatus(state) {
      state.lastInquiryId = null;
    },
    subscribeNewsletter(state, action: PayloadAction<string>) {
      const email = action.payload.trim().toLowerCase();
      const exists = state.newsletterSubscribers.some((n) => n.email === email);
      if (!exists) {
        state.newsletterSubscribers.push({ email, subscribedAt: new Date().toISOString() });
      }
      state.newsletterMessage = `Thank you for subscribing (${email}) to Digivision Technologies updates.`;
    },
    clearNewsletterMessage(state) {
      state.newsletterMessage = null;
    },
    submitContactForm(state, action: PayloadAction<Omit<ContactSubmission, 'id' | 'submittedAt'>>) {
      const id = `CNT-${Date.now().toString().slice(-6)}`;
      state.contactSubmissions.unshift({
        ...action.payload,
        id,
        submittedAt: new Date().toISOString(),
      });
      state.lastContactId = id;
    },
    resetContactStatus(state) {
      state.lastContactId = null;
    },
  },
});

export const {
  submitQuickInquiry,
  resetQuickInquiryStatus,
  subscribeNewsletter,
  clearNewsletterMessage,
  submitContactForm,
  resetContactStatus,
} = formsSlice.actions;

export default formsSlice.reducer;
