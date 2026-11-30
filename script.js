// Supabase ma'lumotlarini bu yerga yozasiz (Supabase Project Settings -> API bo'limidan olasiz)
const SUPABASE_URL = 'SIZNING_SUPABASE_URL_MANZILINGIZ';
const SUPABASE_ANON_KEY = 'sb_publishable_-6b4cE-T3rQrbmXcBwq3-Q_M03RaiFL';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value.trim();

    try {
        // Supabase-dan foydalanuvchini telefon raqami bo'yicha qidiramiz
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('phone', phone)
            .single();

        if (error || !data) {
            alert('Bunday telefon raqamli foydalanuvchi topilmadi!');
            return;
        }

        // Ma'lumotlarni brauzer xotirasiga saqlaymiz
        localStorage.setItem('user', JSON.stringify(data));

        // Roliga qarab sahifaga yo'naltiramiz
        if (data.role === 'client') {
            window.location.href = 'client.html';
        } else if (data.role === 'driver') {
            window.location.href = 'driver.html';
        } else if (data.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            alert('Foydalanuvchi roli aniqlanmadi!');
        }

    } catch (err) {
        console.error('Xatolik:', err);
        alert('Tizimga kirishda xatolik yuz berdi.');
    }
});