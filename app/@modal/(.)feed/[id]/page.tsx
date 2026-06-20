"use client";

import { useRouter } from "next/navigation";
import { useEffect, use } from "react"; // 1. use 훅 추가

// 2. params의 타입을 Promise로 정의합니다.
interface FeedModalProps {
  params: Promise<{ id: string }>;
}

export default function FeedModal({ params }: FeedModalProps) {
  const router = useRouter();
  
  // 3. React.use()를 사용하여 비동기 params의 값을 읽어옵니다.
  const resolvedParams = use(params); 
  const id = resolvedParams.id;

  // 모달 오픈 시 뒷 배경 스크롤 막기
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const closeModal = () => {
    router.back(); // 뒤로가기를 하면 URL이 이전으로 돌아가며 모달이 닫힙니다.
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={closeModal}
    >
      <div 
        className="bg-white rounded-xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()} // 모달 내부 클릭 시 닫히는 것 방지
      >
        {/* 닫기 버튼 */}
        <button 
          onClick={closeModal}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"
        >
          ✕
        </button>

        {/* 모달 콘텐츠 */}
        <div className="p-8 text-center">
          <span className="text-6xl block mb-4">💡</span>
          <h2 className="text-xl font-bold mb-2">인터셉트된 모달 창</h2>
          <p className="text-gray-600 mb-6">현재 피드 ID: <span className="font-semibold text-blue-600">{id}</span></p>
          <div className="bg-gray-100 p-4 rounded-lg text-sm text-left text-gray-500">
            인스타처럼 URL은 <code className="bg-gray-200 px-1 rounded">/feed/{id}</code>로 바뀌었지만, 
            새로고침하지 않고 기존 페이지 위에 모달로 띄워진 상태입니다.
          </div>
        </div>
      </div>
    </div>
  );
}