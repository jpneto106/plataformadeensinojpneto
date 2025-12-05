const crypto = require('crypto');

async function test() {
    const API_URL = 'http://localhost:3001';
    const email = `test_student_${Date.now()}@escola.com`;
    const password = 'student_pass';

    console.log('--- Starting Auth Test ---');

    try {
        // 1. Test Login (Coordinator - Seeded)
        console.log('\n1. Testing Login (Coordinator)...');
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'coordenador@escola.com', password: '123456' })
        });

        if (loginRes.ok) {
            const data = await loginRes.json();
            console.log('✅ Login Coordinator Success:', data.user.email);
        } else {
            console.error('❌ Login Coordinator Failed:', await loginRes.text());
            process.exit(1);
        }

        // 2. Test Register
        console.log('\n2. Testing Register...');
        const registerRes = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test Student',
                email: email,
                password: password,
                birthDate: '2000-01-01',
                phone: '11999999999',
                address: 'Rua Teste'
            })
        });

        if (registerRes.ok) {
            const data = await registerRes.json();
            console.log('✅ Register Success:', data.user.email);
        } else {
            console.error('❌ Register Failed:', await registerRes.text());
            process.exit(1);
        }

        // 3. Test Login with New User
        console.log('\n3. Testing Login (New Student)...');
        const loginStudentRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: password })
        });

        if (loginStudentRes.ok) {
            const data = await loginStudentRes.json();
            console.log('✅ Login New Student Success:', data.user.email);
        } else {
            console.error('❌ Login New Student Failed:', await loginStudentRes.text());
            process.exit(1);
        }

        // 4. Test Forgot Password
        console.log('\n4. Testing Forgot Password...');
        const forgotRes = await fetch(`${API_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email })
        });

        if (forgotRes.ok) {
            const data = await forgotRes.json();
            console.log('✅ Forgot Password Success:', data);
        } else {
            console.error('❌ Forgot Password Failed:', await forgotRes.text());
            process.exit(1);
        }

        console.log('\n--- All Tests Passed ✅ ---');

    } catch (error) {
        console.error('❌ Test Script Error:', error);
    }
}

// Wait for server to potentially start if chained in command, but we'll run it after ensuring server is up.
setTimeout(test, 2000);
