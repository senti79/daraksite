
import React from 'react';

interface PublicationItem {
    image: string;
    alt: string;
    description: React.ReactNode;
    wrapperClassName: string;
    borderClassName: string;
    loading: 'eager' | 'lazy';
}

const publications: PublicationItem[] = [
    {
        image: 'publications_poems.jpg',
        alt: '아이들이 시인이 되는 곳 다락서원 동시집',
        description:
            '초등 저학년 아이들이 직접 쓴 동시와 그림을 모았습니다. 아이들의 순수한 마음이 종이에 그대로 담겨, 한 권의 시집이 됩니다.',
        wrapperClassName: 'max-w-2xl mx-auto',
        borderClassName: 'border-[#D35400]/10',
        loading: 'eager',
    },
    {
        image: 'publications_essays.jpg',
        alt: '아이들이 작가가 되는 곳 다락서원',
        description:
            '책을 읽고 난 뒤의 생각을 저마다의 글로 탄생시켰습니다. 어린이들은 독서록으로 책과 만난 경험을 기록했고, 청소년들은 자신의 생각과 감상을 담아 글을 완성했습니다.',
        wrapperClassName: 'max-w-2xl mx-auto',
        borderClassName: 'border-[#065F46]/15',
        loading: 'lazy',
    },
    {
        image: 'grammar_m1.jpg',
        alt: '다락서원 중등1 문법 완성',
        description: (
            <>
                중학교 1학년에 맞는 국어 문법 문제집입니다.<br />
                개념 이해, 실전 문제 풀이, 심화 문제 풀이를 통해<br />
                문법의 첫 시작인 중학교 1학년 문법을 완전히 이해합니다.
            </>
        ),
        wrapperClassName: 'max-w-[300px] sm:max-w-[360px] md:max-w-[420px] mx-auto',
        borderClassName: 'border-[#065F46]/15',
        loading: 'lazy',
    },
];

const Publications: React.FC = () => {
    const base = import.meta.env.BASE_URL;
    const cleanBase = base.endsWith('/') ? base : `${base}/`;

    return (
        <section id="publications" className="py-20 md:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3D3B3A]">
                        <span className="text-highlight">다락서원 출판 도서</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        아이들의 상상력과 글솜씨가 <br className="md:hidden" />
                        책으로 피어납니다.
                    </p>
                </div>
                <div className="space-y-16 md:space-y-24">
                    {publications.map((pub) => (
                        <div key={pub.image} className="text-center">
                            <div
                                className={`${pub.wrapperClassName} rounded-2xl shadow-xl border-2 ${pub.borderClassName} overflow-hidden bg-white`}
                            >
                                <img
                                    src={`${cleanBase}${pub.image}`}
                                    alt={pub.alt}
                                    className="w-full h-auto block"
                                    loading={pub.loading}
                                    decoding="async"
                                />
                            </div>
                            <p className="mt-6 md:mt-8 max-w-xl mx-auto text-center text-gray-600 leading-relaxed text-sm md:text-base">
                                {pub.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Publications;
