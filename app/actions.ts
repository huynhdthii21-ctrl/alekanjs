'use server';

export type FormState = {
    status: 'idle' | 'success' | 'error';
    message: string;
};

export async function submitContactForm(prevState: FormState, formData: FormData): Promise<FormState> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const name = formData.get('name');
    const phone = formData.get('phone');

    // Simple server-side validation
    if (!name || !phone) {
        return {
            status: 'error',
            message: 'Пожалуйста, заполните обязательные поля (Имя и Телефон).',
        };
    }

    // In a real app, you would send an email or save to DB here.
    console.log('Form submitted:', Object.fromEntries(formData));

    return {
        status: 'success',
        message: 'Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.',
    };
}
