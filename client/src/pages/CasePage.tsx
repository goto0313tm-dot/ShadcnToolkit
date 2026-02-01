import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/ui/star-rating";
import { X } from "lucide-react";

const caseData = [
  {
    id: "case-01",
    number: "CASE 01",
    subtitle: "20代・イベント用／初オーダー",
    tags: ["#初めて", "#自然な生え際", "#毛流れ重視", "#写真映え"],
    meta: {
      duration: "制作期間：3週間",
      background: "依頼背景：イベント出演",
    },
    images: [
      {
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
        alt: "正面",
        caption: "正面",
      },
      {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
        alt: "左サイド",
        caption: "左サイド",
      },
      {
        src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
        alt: "後ろ",
        caption: "後ろ",
      },
      {
        src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
        alt: "生え際アップ",
        caption: "生え際アップ",
      },
    ],
    requests: [
      "生え際の違和感が出ないか不安",
      "長時間つけても崩れないようにしたい",
      "写真に写ったとき自然に見せたい",
      "毛流れを本人の癖に合わせて再現したい",
    ],
    proposals: [
      {
        label: "ヒアリングで確認したこと",
        detail: "日中の動き量、撮影環境、照明の色味まで確認し、光の反射で生え際が浮かないかを想定。",
      },
      {
        label: "カスタマーサポートからの提案",
        detail: "写真映えのために分け目幅をやや狭くし、顔まわりに透け感を出す配置を提案。",
      },
      {
        label: "制作で注意した点",
        detail: "根元の立ち上げを均一にし、前髪の密度を段階的に調整。",
      },
      {
        label: "こだわった点（再現ポイント）",
        detail: "もみあげの毛流れと生え際の産毛感を、太さの異なる毛束で再現。",
      },
      {
        label: "仕上がり確認（検品の観点）",
        detail: "照明下での反射チェック、左右の密度差、風を当てた際の自然さを検証。",
      },
      {
        label: "取り扱いアドバイス",
        detail: "保管時は分け目を固定しないようブラッシング方向を変えることを推奨。",
      },
    ],
    ratings: {
      overall: 5,
      finish: 5,
      support: 5,
      packaging: 4.5,
    },
    feedback:
      "生え際が本当に自然で、写真でも安心して撮影できました。事前の説明も丁寧でした。",
    costs: {
      left: [
        { label: "基本料金", amount: "¥48,000" },
        { label: "毛束", amount: "¥8,000" },
        { label: "ふかし加工", amount: "¥6,000" },
        { label: "生え際加工", amount: "¥9,000" },
      ],
      right: [
        { label: "送料", amount: "¥1,200" },
        { label: "資材", amount: "¥800" },
      ],
      total: "¥73,000",
      note: "税込／内容により変動する場合があります。",
    },
  },
  {
    id: "case-02",
    number: "CASE 02",
    subtitle: "30代・舞台用／リピート",
    tags: ["#分け目重視", "#舞台", "#ボリューム", "#長時間使用"],
    meta: {
      duration: "制作期間：4週間",
      background: "依頼背景：舞台公演",
    },
    images: [
      {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        alt: "正面",
        caption: "正面",
      },
      {
        src: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=900&q=80",
        alt: "右サイド",
        caption: "右サイド",
      },
      {
        src: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=900&q=80",
        alt: "後ろ",
        caption: "後ろ",
      },
      {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        alt: "分け目アップ",
        caption: "分け目アップ",
      },
    ],
    requests: [
      "分け目がはっきりしすぎるのは避けたい",
      "舞台照明でも自然に見せたい",
      "長時間でも痛くなりにくいようにしたい",
      "ボリュームが潰れないようにしたい",
    ],
    proposals: [
      {
        label: "ヒアリングで確認したこと",
        detail: "舞台での動きと照明色、汗の量を確認し、密度バランスを調整。",
      },
      {
        label: "カスタマーサポートからの提案",
        detail: "分け目を柔らかく見せるため、根元のハイライト毛を配置する案を提示。",
      },
      {
        label: "制作で注意した点",
        detail: "内側のベースを軽量化し、長時間装着時の負担を軽減。",
      },
      {
        label: "こだわった点（再現ポイント）",
        detail: "毛流れに合わせて段階的なボリュームを設計し、動きが出るよう仕上げ。",
      },
      {
        label: "仕上がり確認（検品の観点）",
        detail: "舞台照明想定のライト下で分け目の透け感と反射を確認。",
      },
    ],
    ratings: {
      overall: 4.5,
      finish: 4.5,
      support: 5,
      packaging: 4,
    },
    feedback:
      "舞台のライトでも分け目が自然で、ボリュームも崩れませんでした。次回もお願いします。",
    costs: {
      left: [
        { label: "基本料金", amount: "¥52,000" },
        { label: "毛束", amount: "¥10,000" },
        { label: "分け目加工", amount: "¥7,000" },
        { label: "耐熱強化", amount: "¥4,000" },
      ],
      right: [
        { label: "送料", amount: "¥1,200" },
        { label: "特急料金", amount: "¥6,000" },
      ],
      total: "¥80,200",
      note: "税込／内容により変動する場合があります。",
    },
  },
  {
    id: "case-03",
    number: "CASE 03",
    subtitle: "40代・撮影用／短納期",
    tags: ["#特急", "#ナチュラル", "#生え際", "#写真"],
    meta: {
      duration: "制作期間：10日",
      background: "依頼背景：撮影（急ぎ）",
    },
    images: [
      {
        src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=900&q=80",
        alt: "正面",
        caption: "正面",
      },
      {
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
        alt: "左サイド",
        caption: "左サイド",
      },
      {
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
        alt: "後ろ",
        caption: "後ろ",
      },
    ],
    requests: [
      "短納期でも品質は落としたくない",
      "生え際が浮くのが不安",
      "撮影でアップになるので細部を整えたい",
      "色味が浮かないようにしたい",
    ],
    proposals: [
      {
        label: "ヒアリングで確認したこと",
        detail: "撮影日程と衣装カラーを確認し、色味の調整幅を決定。",
      },
      {
        label: "カスタマーサポートからの提案",
        detail: "納期短縮のため、既存ベースを活かした加工工程を提案。",
      },
      {
        label: "制作で注意した点",
        detail: "短納期でも工程チェックを複数回行い、色味を段階調整。",
      },
      {
        label: "こだわった点（再現ポイント）",
        detail: "生え際を薄く見せるため、前列の密度を微調整。",
      },
    ],
    ratings: {
      overall: 4.5,
      finish: 4.5,
      support: 4.5,
      packaging: 4.5,
    },
    feedback:
      "急ぎの依頼でも丁寧で、撮影当日も安心できました。",
    costs: {
      left: [
        { label: "基本料金", amount: "¥48,000" },
        { label: "毛束", amount: "¥7,000" },
        { label: "生え際加工", amount: "¥8,000" },
      ],
      right: [
        { label: "送料", amount: "¥1,200" },
        { label: "特急料金", amount: "¥8,000" },
      ],
      total: "¥72,200",
      note: "税込／内容により変動する場合があります。",
    },
  },
];

const tasteFilters = ["アニメ寄せ", "実写寄せ", "ナチュラル", "クラシック"];
const focusFilters = ["生え際", "分け目", "毛流れ", "ボリューム", "色味"];
const deliveryFilters = ["特急", "通常"];

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-4">
      <h3 className="text-lg md:text-xl font-semibold text-gray-800">{title}</h3>
      <div className="mt-2 h-0.5 w-16 bg-gray-500" />
    </div>
  );
}

export function CasePage() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const anchors = useMemo(() => {
    return caseData.map(caseItem => ({
      id: caseItem.id,
      label: caseItem.number,
      subtitle: caseItem.subtitle,
    }));
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <header className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            制作ケース（お客様の要望に寄り添った実例）
          </h1>
          <p className="text-gray-600 leading-relaxed max-w-3xl">
            “要望の汲み取り”と“制作への反映”が強みであることを、実際のオーダー内容とあわせて紹介します。
            掲載事例は一部で、内容は個人が特定されない形に調整しています。
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {anchors.map(anchor => (
              <a
                key={anchor.id}
                href={`#${anchor.id}`}
                className="rounded-full border border-gray-300 px-4 py-1 text-sm text-gray-700 hover:border-gray-500"
              >
                {anchor.label}
              </a>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">テイスト</p>
              <div className="flex flex-wrap gap-2">
                {tasteFilters.map(filter => (
                  <span key={filter} className="rounded-full bg-white px-3 py-1 text-xs text-gray-600 border border-gray-200">
                    {filter}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">こだわり軸</p>
              <div className="flex flex-wrap gap-2">
                {focusFilters.map(filter => (
                  <span key={filter} className="rounded-full bg-white px-3 py-1 text-xs text-gray-600 border border-gray-200">
                    {filter}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">納期</p>
              <div className="flex flex-wrap gap-2">
                {deliveryFilters.map(filter => (
                  <span key={filter} className="rounded-full bg-white px-3 py-1 text-xs text-gray-600 border border-gray-200">
                    {filter}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {caseData.map(caseItem => (
        <section key={caseItem.id} id={caseItem.id} className="space-y-6 scroll-mt-24">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <div className="text-sm font-semibold text-gray-500">{caseItem.number}</div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">{caseItem.subtitle}</h2>
                <div className="flex flex-wrap gap-2">
                  {caseItem.tags.map(tag => (
                    <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600 space-y-1">
                <p>{caseItem.meta.duration}</p>
                <p>{caseItem.meta.background}</p>
              </div>
            </div>

            <div>
              <SectionHeading title="作品画像" />
              <div className="grid gap-4 md:grid-cols-2">
                {caseItem.images.map(image => (
                  <button
                    key={image.src + image.caption}
                    type="button"
                    onClick={() => setSelectedImage({ src: image.src, alt: image.alt })}
                    className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 text-left"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-600">
                      <span>{image.caption}</span>
                      <span className="text-gray-500">クリックで拡大</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex gap-3 overflow-x-auto md:hidden pb-2">
                {caseItem.images.map(image => (
                  <button
                    key={`${image.src}-mobile`}
                    type="button"
                    onClick={() => setSelectedImage({ src: image.src, alt: image.alt })}
                    className="min-w-[220px] rounded-xl border border-gray-200 bg-white"
                  >
                    <img src={image.src} alt={image.alt} className="h-40 w-full object-cover rounded-t-xl" />
                    <div className="px-3 py-2 text-xs text-gray-600">{image.caption}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading title="お客様からの要望" />
              <ul className="space-y-2 text-gray-700 list-disc list-inside">
                {caseItem.requests.map(request => (
                  <li key={request}>{request}</li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading title="ご提案と制作のポイント" />
              <div className="rounded-xl border border-gray-200 overflow-hidden">
                {caseItem.proposals.map((proposal, index) => (
                  <div
                    key={proposal.label}
                    className={`grid gap-2 px-4 py-3 md:grid-cols-[200px,1fr] ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <div className="text-sm font-semibold text-gray-700">{proposal.label}</div>
                    <div className="text-sm text-gray-600 leading-relaxed">{proposal.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading title="お客様からの評価" />
              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="pt-6 space-y-4">
                  <div className="grid gap-4 md:grid-cols-4">
                    {[
                      { label: "総合満足度", value: caseItem.ratings.overall },
                      { label: "仕上がり", value: caseItem.ratings.finish },
                      { label: "対応（CS）", value: caseItem.ratings.support },
                      { label: "梱包", value: caseItem.ratings.packaging },
                    ].map(rating => (
                      <div key={rating.label} className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center">
                        <div className="text-sm font-semibold text-gray-700 mb-2">{rating.label}</div>
                        <div className="flex flex-col items-center gap-2">
                          <StarRating rating={rating.value} size="sm" />
                          <span className="text-lg font-bold text-gray-700">{rating.value.toFixed(1)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-white p-4 text-sm text-gray-600 leading-relaxed">
                    {caseItem.feedback}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <SectionHeading title="費用" />
              <div className="relative rounded-2xl border border-gray-200 bg-white p-4 md:p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">ウィッグ関連</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      {caseItem.costs.left.map(item => (
                        <div key={item.label} className="flex items-center justify-between">
                          <span>{item.label}</span>
                          <span className="font-medium text-gray-700">{item.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">その他</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      {caseItem.costs.right.map(item => (
                        <div key={item.label} className="flex items-center justify-between">
                          <span>{item.label}</span>
                          <span className="font-medium text-gray-700">{item.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex flex-col items-end gap-2">
                  <span className="rounded-full bg-gray-700 px-4 py-1 text-xs font-semibold text-white">総額</span>
                  <span className="text-3xl font-bold text-gray-900">{caseItem.costs.total}</span>
                  <span className="text-xs text-gray-500">{caseItem.costs.note}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 space-y-4">
              <div className="text-sm text-gray-600">
                要望がまとまっていなくても大丈夫。ヒアリングから一緒に整理します。
              </div>
              <div className="flex flex-col gap-3 md:flex-row">
                <a
                  href="https://www.wigcut.com/contact/"
                  className="inline-flex items-center justify-center rounded-full bg-gray-800 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700"
                >
                  このケースに近い相談をする
                </a>
                <a
                  href="https://www.wigcut.com/flow/"
                  className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:border-gray-500"
                >
                  制作の流れを見る
                </a>
                <a
                  href="https://www.wigcut.com/faq/"
                  className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:border-gray-500"
                >
                  よくある質問
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="relative max-w-3xl w-full">
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 flex items-center gap-2 text-sm text-white"
            >
              <X className="h-4 w-4" />
              閉じる
            </button>
            <div className="overflow-hidden rounded-2xl bg-white">
              <img src={selectedImage.src} alt={selectedImage.alt} className="w-full object-cover" />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
