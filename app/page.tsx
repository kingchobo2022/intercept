import Link from "next/link";

export default function HomePage() {
  // 가상의 더미 데이터
  const posts = [
    { id: "1", title: "첫 번째 멋진 사진", image: "📸" },
    { id: "2", title: "오늘의 점심 메뉴", image: "🍕" },
    { id: "3", title: "주말 한강 산책", image: "🌳" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-center">📸 Instagram Feed</h1>
      <div className="grid grid-cols-3 gap-4">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/feed/${post.id}`}
            scroll={false} // 모달을 열 때 스크롤이 맨 위로 튕기는 것을 방지
            className="aspect-square bg-white border border-gray-200 rounded-md flex flex-col items-center justify-center cursor-pointer hover:opacity-80 transition"
          >
            <span className="text-4xl mb-2">{post.image}</span>
            <span className="text-sm font-medium">{post.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}