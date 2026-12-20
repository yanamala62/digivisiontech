import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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
  newsletterSubscribers: NewsletterEntry[];
  newsletterMessage: string | null;
  contactSubmissions: ContactSubmission[];
  lastContactId: string | null;
}

const initialState: FormsState = {
  newsletterSubscribers: [],
  newsletterMessage: null,
  contactSubmissions: [],
  lastContactId: null,
};

const formsSlice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    subscribeNewsletter(state, action: PayloadAction<string>) {
      const email = action.payload.trim().toLowerCase();
      const exists = state.newsletterSubscribers.some((n) => n.email === email);
      if (!exists) {
        state.newsletterSubscribers.push({ email, subscribedAt: new Date().toISOString() });
      }
      state.newsletterMessage = `Thank you for subscribing (${email}) to Digivision Technologies updates.`;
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
  subscribeNewsletter,
  submitContactForm,
  resetContactStatus,
} = formsSlice.actions;

export default formsSlice.reducer;
