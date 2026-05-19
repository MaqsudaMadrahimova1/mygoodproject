import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const VerifyEmail = () => {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  
  // Ro'yxatdan o'tishda saqlangan emailni olish
  const email = localStorage.getItem('pending_email'); 

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const storedEmail = localStorage.getItem('pending_email');
    if (!storedEmail) {
        toast.error("Email topilmadi, iltimos qaytadan ro'yxatdan o'ting");
        return;
      }
    
    if (!email) {
      toast.error("Email topilmadi. Iltimos, qaytadan ro'yxatdan o'ting.");
      return;
    }

    if (code.length < 6) {
      toast.error("Kod 6 ta raqamdan iborat bo'lishi kerak");
      return;
    }
    if (!email || !code) {
        toast.error("Email yoki kod kiritilmagan");
        return;
      }

    setIsLoading(true);
    try {
  
        const response = await axios.post('http://localhost:4000/api/auth/verify-email', {
            email: storedEmail, // Aniq emailni yuboramiz
            code: code.toString() // Kodni string formatida yuborgan ma'qul
        },
        {
            headers: {
              'Content-Type': 'application/json'
            }
          });
    

      if (response.data) {
        toast.success("Email tasdiqlandi!");
        localStorage.removeItem('pending_email'); // Tasdiqlangach tozalaymiz
        navigate('/login');
      }
    } catch (err: any) {
        // 400 xatosi bo'lganda backend javobini ko'ramiz
        const errorMessage = err.response?.data?.message || "Kod noto'g'ri yoki muddati o'tgan";
        
        // Agar xato massiv bo'lib kelsa (Validation xatosi), birinchisini olamiz
        const finalMessage = Array.isArray(errorMessage) ? errorMessage[0] : errorMessage;
        
        toast.error(finalMessage);
        console.error("Xatolik tafsiloti:", err.response?.data);
      } finally {
        setIsLoading(false);
      }
    };

  // FAQAT BITTA RETURN BO'LISHI KERAK
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#fdfaf7]">
      <div className="p-8 bg-white rounded-2xl shadow-xl w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4 text-[#4a3728]">Emailni tasdiqlang</h1>
        <p className="text-gray-600 mb-6">
          <span className="font-semibold text-primary-600">{email}</span> pochtasiga kelgan 6 xonali kodni kiriting:
        </p>
        
        <form onSubmit={handleVerify} className="space-y-6">
          <input 
            type="text" 
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full p-4 text-center text-3xl tracking-[10px] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#bc8e5c] font-mono"
            placeholder="000000"
          />
          
          <button 
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 text-white rounded-xl font-bold transition ${
              isLoading ? 'bg-gray-400' : 'bg-[#bc8e5c] hover:bg-[#a67d50]'
            }`}
          >
            {isLoading ? "Tekshirilmoqda..." : "Tasdiqlash"}
          </button>
        </form>

        <div className="mt-6">
          <button 
            onClick={() => navigate('/register')}
            className="text-sm text-[#bc8e5c] hover:underline"
          >
            Qaytadan ro'yxatdan o'tish
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;