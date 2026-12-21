// src/services/tier1PinService.ts
import apiClient from './apiClient';

export interface Tier1PinVoucher {
  pin_code: string;
  serial_number?: string;
  max_uses?: number;
  remaining_uses?: number;
  times_used?: number;
}

export interface Tier1BuyPinPayload {
  quantity: number;
  payer_email: string;
  payer_phone: string;
}

export interface Tier1BuyPinResponse {
  authorization_url: string;
  access_code?: string;
  reference: string;
  total_charged?: number;
  platform_markup?: number;
}

export interface Tier1VerifyPaymentResponse {
  status: string;
  reference: string;
  paid_at?: string;
  payer_email?: string;
  total_charged?: number;
  amount_total?: number;
  platform_fee?: number;
  pins?: Tier1PinVoucher[];
}

export interface Tier1VerifyResultPayload {
  admission_number: string;
  pin_code: string;
  session: string;
  term: string;
  serial_number?: string;
}

export interface Tier1SubjectScore {
  subject_id?: string;
  subject_name: string;
  test1_score?: number | null;
  test2_score?: number | null;
  assignment_score?: number | null;
  ca_score?: number | null;
  exam_score?: number | null;
  total_score: number;
  grade: string;
  remark?: string | null;
  status?: string | null;
}

export interface Tier1ResultSheet {
  student_id?: string;
  student_name: string;
  admission_number: string;
  class_name?: string;
  photo_url?: string | null;
  session: string;
  term: string;
  term_average: number;
  class_average?: number | null;
  class_position?: string | number | null;
  total_students?: number | null;
  strongest_subject?: string | null;
  weakest_subject?: string | null;
  form_teacher_remark?: string | null;
  principal_remark?: string | null;
  pin_remaining_uses?: number | null;
  pin_serial?: string | null;
  results: Tier1SubjectScore[];
}

interface RawResultResponse {
  student_id?: string;
  student_name?: string;
  admission_number?: string;
  class_name?: string;
  session?: string;
  term?: string;
  term_average?: number;
  average_score?: number;
  class_average?: number | null;
  class_position?: string | number | null;
  position?: number | null;
  total_students?: number | null;
  strongest_subject?: string | null;
  weakest_subject?: string | null;
  form_teacher_remark?: string | null;
  principal_remark?: string | null;
  pin_remaining_uses?: number | null;
  pin_details?: {
    serial_number?: string;
    remaining_uses?: number;
  };
  student?: {
    id?: string;
    first_name?: string;
    last_name?: string;
    full_name?: string;
    admission_number?: string;
    class_name?: string;
    photo_url?: string | null;
  };
  results?: Tier1SubjectScore[];
}

function normalizeResultSheet(raw: RawResultResponse): Tier1ResultSheet {
  const fullNameFromNested = raw.student
    ? raw.student.full_name ||
      `${raw.student.first_name || ''} ${raw.student.last_name || ''}`.trim()
    : '';

  return {
    student_id: raw.student_id || raw.student?.id,
    student_name: raw.student_name || fullNameFromNested || 'Student',
    admission_number: raw.admission_number || raw.student?.admission_number || '',
    class_name: raw.class_name || raw.student?.class_name,
    photo_url: raw.student?.photo_url || null,
    session: raw.session || '',
    term: raw.term || '',
    term_average: raw.term_average ?? raw.average_score ?? 0,
    class_average: raw.class_average ?? null,
    class_position: raw.class_position ?? raw.position ?? null,
    total_students: raw.total_students ?? null,
    strongest_subject: raw.strongest_subject ?? null,
    weakest_subject: raw.weakest_subject ?? null,
    form_teacher_remark: raw.form_teacher_remark ?? null,
    principal_remark: raw.principal_remark ?? null,
    pin_remaining_uses: raw.pin_remaining_uses ?? raw.pin_details?.remaining_uses ?? null,
    pin_serial: raw.pin_details?.serial_number ?? null,
    results: Array.isArray(raw.results) ? raw.results : [],
  };
}

function triggerBlobDownload(data: BlobPart, filename: string) {
  const blob = new Blob([data], { type: 'application/pdf' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

export const tier1PinService = {
  async buyPinsOnline(payload: Tier1BuyPinPayload): Promise<Tier1BuyPinResponse> {
    const response = await apiClient.post<Tier1BuyPinResponse>('/pins/buy-online', {
      quantity: payload.quantity,
      payer_email: payload.payer_email.trim(),
      payer_phone: payload.payer_phone.trim(),
    });
    return response.data;
  },

  async verifyPayment(reference: string): Promise<Tier1VerifyPaymentResponse> {
    const response = await apiClient.get<Tier1VerifyPaymentResponse>(
      `/payments/verify/${encodeURIComponent(reference)}`
    );
    return response.data;
  },

  async verifyAndViewResult(payload: Tier1VerifyResultPayload): Promise<Tier1ResultSheet> {
    const cleanedPin = payload.pin_code.replace(/[-\s]/g, '').toUpperCase();
    const response = await apiClient.post<RawResultResponse>('/results/verify-and-view', {
      admission_number: payload.admission_number.trim().toUpperCase(),
      pin_code: cleanedPin,
      session: payload.session,
      term: payload.term,
      ...(payload.serial_number?.trim()
        ? { serial_number: payload.serial_number.trim().toUpperCase() }
        : {}),
    });
    return normalizeResultSheet(response.data);
  },

  async downloadReportCardPdf(params: {
    studentId?: string;
    admissionNumber: string;
    session: string;
    term: string;
    pinCode?: string;
  }): Promise<void> {
    const response = await apiClient.get('/results/download-pdf', {
      params: {
        ...(params.studentId ? { student_id: params.studentId } : {}),
        admission_number: params.admissionNumber,
        session: params.session,
        term: params.term,
        ...(params.pinCode ? { pin_code: params.pinCode.replace(/[-\s]/g, '').toUpperCase() } : {}),
      },
      responseType: 'blob',
    });

    const safeAdm = params.admissionNumber.replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeSession = params.session.replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeTerm = params.term.replace(/[^a-zA-Z0-9_-]/g, '_');
    triggerBlobDownload(response.data, `ReportCard_${safeAdm}_${safeSession}_${safeTerm}.pdf`);
  },

  async downloadReceiptPdf(reference: string): Promise<void> {
    const response = await apiClient.get(
      `/payments/receipts/${encodeURIComponent(reference)}/pdf`,
      { responseType: 'blob' }
    );
    triggerBlobDownload(response.data, `PIN_Receipt_${reference}.pdf`);
  },
};