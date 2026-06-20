// src/app/feed/[id]/page.tsx

// Next.js 16 표준 params 타입 정의 (Promise 형태)
interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function FeedDetailPage({ params }: PageProps) {
  // 1. params 가 Promise이므로 await로 언랩합니다.
  const { id } = await params;

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 text-center">
        <span className="text-6xl block mb-4">🏠</span>
        <h1 className="text-2xl font-bold mb-2">독립된 피드 상세 페이지</h1>
        <p className="text-gray-600 mb-6">
          새로고침을 하거나 주소창에 직접 입력하여 접속하면 이 페이지가 렌더링됩니다.
        </p>
        {/* 2. 이제 id가 정상적으로 출력됩니다 */}
        <p className="text-lg font-bold text-blue-600 mb-6">현재 입력된 ID: {id}</p>
      </div>
    </div>
  );
}