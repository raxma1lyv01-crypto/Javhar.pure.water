// Supabase ma'lumotlarini bu yerga yozasiz (Supabase Project Settings -> API bo'limidan olasiz)
const SUPABASE_URL = 'https://flxhvjepwvzqgmimqlrl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZseGh2amVwd3Z6cWdtaW1xbHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDc1NDcsImV4cCI6MjExMTU4MzU0N30.fDPPdKFMvkDIZwagJkIu-fT1dA0-HBALSptE4d3J40U';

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
