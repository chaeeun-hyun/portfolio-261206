import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  GraduationCap, 
  Briefcase, 
  Globe, 
  ChevronRight,
  ArrowUpRight,
  X,
  Sparkles
} from "lucide-react";


const skills = [
  { category: "AI", icon: "🤖", items: ["Gemini", "Claude", "Cursor"] },
  { category: "Data & Analytics", icon: "📊", items: ["Tableau", "SQL (SQL Developer)"] },
  { category: "Content & Design", icon: "🎨", items: ["Adobe Lightroom", "Photoshop", "Premiere Pro"] },
  { category: "Productivity", icon: "⚡️", items: ["Notion", "Microsoft Office"] }
];

const languages = [
  { name: "English", level: "Fluent" },
  { name: "Korean", level: "Native" }
];

const workExperiences = [
  {
    company: "안랩",
    role: "인사팀 인턴",
    period: "2026.06 - 재직중",
    desc: ["경력직 채용 Full Cycle 운영 (다이렉트 소싱)", "채용 데이터 관리 및 분석 · 2026 대규모 공채 운영"],
    projects: [
      {
        title: "경력직 채용 Full Cycle 운영 (다이렉트 소싱)",
        goal: "IT·보안·비즈니스 전 직군 다이렉트 소싱 및 현업 협업을 통한 채용 전 과정 운영",
        pillars: [
          {
            title: "담당 직군",
            items: [
              "연구소: SW·웹·서버 개발, ML·MLOps",
              "연구·컨설팅: 보안 분석, 디지털 포렌식, 보안컨설팅",
              "사업/Staff: 영업, 프리세일즈, 마케팅, HR"
            ]
          },
          {
            title: "Full Cycle 운영",
            items: [
              "현업 조직 협업을 통한 채용 요구사항 및 JD 고도화",
              "후보자 발굴부터 포지션 제안, 전형 커뮤니케이션, 면접 운영, 현업 조율까지 전 과정 운영"
            ]
          },
          {
            title: "채용 성과",
            items: [
              "20여 개 포지션 소싱 및 파이프라인 구축",
              "최종 입사 4건 성사 (Windows 시스템 SW 개발, 글로벌 Pre-sales, Web 개발, Server 개발)"
            ]
          }
        ],
        summary: "핵심 기술·비즈니스 직군에 대한 End-to-End 소싱 및 전형 운영으로 최종 입사 4건 달성"
      },
      {
        title: "채용 데이터 · 지원자 DB 관리",
        goal: "Tableau 대시보드 기반 퍼널 분석과 생성형 AI 도구를 활용한 데이터 중심 채용 효율화",
        pillars: [
          {
            title: "대시보드 및 병목 분석",
            items: [
              "Tableau 채용 대시보드 제작 및 후보자 DB 정합성 관리",
              "직군·포지션·채널별 전환율 분석으로 병목 구간 도출 및 프로세스 개선"
            ]
          },
          {
            title: "인재풀 관리 및 AI 효율화",
            items: [
              "전형별 반려·불합격 사유 데이터화, 인재풀 관리 및 향후 채용 연계",
              "생성형 AI로 서류 검토 보조 도구 개발 및 후보자당 1차 검토 시간 단축"
            ]
          }
        ],
        summary: "데이터 기반 의사결정 및 효율성 극대화"
      },
      {
        title: "2026 대규모 공채 운영 지원",
        goal: "전 직군 대규모 신입 공채 운영과 온·오프라인 채용 접점 기획을 통한 지원자 경험 강화",
        pillars: [
          {
            title: "공채 운영 및 콘텐츠 제작",
            items: [
              "전 직군 대규모 신입 채용 전형 운영 지원",
              "채용 키비주얼 및 공고문·홍보 콘텐츠 제작"
            ]
          },
          {
            title: "채용박람회 및 설명회",
            items: [
              "채용박람회 채용담당자 참석 (회사 소개 및 직무 상담)",
              "캐치카페 채용설명회 기획 및 운영 지원"
            ]
          }
        ],
        image: "https://raw.githubusercontent.com/chaeeun-hyun/portfolio-261206/b666c929a064d7ec20b6ae306f6eb1e8c944324f/public/ahnlab_keyvisual.png",
      }
    ]
  },
  {
    company: "CJ올리브네트웍스",
    role: "인재채용팀 인턴",
    period: "2024.08 - 2024.12",
    desc: ["2024 하반기 신입 채용 운영 지원", "채용 브랜딩 콘텐츠 및 행사 기획·실행"],
    images: [
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/%EA%B5%90%EC%9C%A1.webp",
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/%EB%B3%B5%EB%A6%AC%ED%9B%84%EC%83%9D.webp",
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/%EC%82%AC%EB%82%B4%EB%8F%99%ED%98%B8%ED%9A%8C.webp",
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/%EC%98%A4%ED%94%BC%EC%8A%A4%EC%86%8C%EA%B0%9C.webp",
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/%EC%A1%B0%EC%A7%81%EB%AC%B8%ED%99%94.webp"
    ],
    secondaryImages: [
      "https://github.com/chaeeun-hyun/portfolio/raw/2ef78854d055e9bf6ff40f64fc17dc6b1b2e72f5/onsday1.webp",
      "https://github.com/chaeeun-hyun/portfolio/raw/2ef78854d055e9bf6ff40f64fc17dc6b1b2e72f5/onsday4.webp",
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/interview.png",
      "https://github.com/chaeeun-hyun/portfolio/raw/cdb1ba43b16dca275f205611982c192b9feb8920/interview2.png",
      "https://github.com/chaeeun-hyun/portfolio/raw/2ef78854d055e9bf6ff40f64fc17dc6b1b2e72f5/interview3.png"
    ],
    projects: [
      {
        title: "신입 채용 프로세스 운영 지원",
        goal: "안정적이고 체계적인 채용 운영을 통해 긍정적인 지원자 경험 제공",
        pillars: [
          {
            title: "Process Management",
            items: [
              "채용 전형 일정 관리 및 프로세스 운영",
              "채용 시스템 세팅 및 평가 프로세스 지원",
              "면접 Timetable 설계 및 온라인 면접 환경(ZEP) 운영"
            ]
          },
          {
            title: "Communication",
            items: [
              "지원자 면접 일정 조율 및 전형 안내",
              "현업 면접관–지원자 간 커뮤니케이션 지원"
            ]
          },
          {
            title: "Detail Orientation",
            items: [
              "지원자/입사 서류 관리 및 데이터 정리",
              "면접 가이드 및 안내 자료 제작"
            ]
          }
        ],
        summary: "채용 전 과정의 안정적 운영으로 일정 지연 없이 프로세스 완료, 명확한 커뮤니케이션과 가이드 제공을 통해 지원자 경험 개선"
      },
      {
        title: "채용브랜딩 프로젝트 주도",
        goal: "일관된 채용 메시지 전달 및 지원자 접점 중심의 채용 경험 개선",
        pillars: [
          {
            title: "문제 인식",
            items: ["채용 접점별 메시지 일관성 부족", "채용/직무 정보 및 접근성 부족"]
          },
          {
            title: "전략 및 실행",
            items: ["EVP 기반 채용 브랜딩 전략 설계", "지원자 접점 중심 채용 경험 개선"]
          },
          {
            title: "구체적 실행 업무",
            items: [
              "회사 EVP 정립 및 채용 콘텐츠 제작",
              "현직자 직무 인터뷰 및 직무 인사이트 제공",
              "채용 블로그 리뉴얼"
            ]
          }
        ],
        summary: "일관된 채용 메시지 전달을 통한 브랜드 경험 강화"
      },
      {
        title: "채용 행사 및 지원자 접점 관리",
        goal: "지원자 접점에서의 긍정적 경험 설계 및 채용 브랜드 인지도 강화",
        pillars: [
          {
            title: "Key Tasks",
            items: [
              "ONS DAY 및 온라인 설명회 기획/운영 지원",
              "행사 홍보, 디자인물(PPT/배너 등) 및 콘텐츠 제작",
              "실시간 운영 및 현장 커뮤니케이션 관리"
            ]
          }
        ],
        summary: "온·오프라인 채용 행사 안정적 운영으로 긍정적 지원자 경험 형성"
      }
    ]
  }
];

const BentoCard = ({ 
  children, 
  className = "", 
  title, 
  icon: Icon,
  delay = 0,
  id
}: { 
  children: React.ReactNode, 
  className?: string, 
  title?: string, 
  icon?: any,
  delay?: number,
  id?: string
}) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={`bg-white rounded-[2.5rem] border border-zinc-100 p-8 shadow-sm hover:shadow-xl hover:shadow-accent/5 transition-all duration-500 ${className}`}
  >
    {title && (
      <div className="flex items-center gap-3 mb-6">
        {Icon && <div className="p-2 bg-accent/5 rounded-xl"><Icon className="w-5 h-5 text-accent" /></div>}
        <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">{title}</h2>
      </div>
    )}
    {children}
  </motion.div>
);

export default function App() {
  const [selectedExperience, setSelectedExperience] = useState<typeof workExperiences[0] | null>(null);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [zoomedImageUrl, setZoomedImageUrl] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 selection:bg-accent/30">
      <AnimatePresence>
        {selectedExperience && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExperience(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedExperience(null)}
                className="absolute top-8 right-8 p-2 hover:bg-zinc-100 rounded-full transition-colors z-10"
              >
                <X className="w-6 h-6 text-zinc-400" />
              </button>
              
              <div className="space-y-12">
                  <div className="space-y-4">
                    <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                      <Briefcase className="w-7 h-7 text-accent" />
                    </div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="text-3xl font-bold tracking-tight">{selectedExperience.company}</h3>
                      <span className="text-xl text-zinc-500 font-medium">· {selectedExperience.role}</span>
                    </div>
                    <p className="text-sm font-bold uppercase tracking-widest text-zinc-400">{selectedExperience.period}</p>
                  </div>

                  {(selectedExperience as any).images && (
                    <div className="pb-4">
                      <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2 snap-x scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent">
                        {(selectedExperience as any).images.map((img: string, i: number) => (
                          <div 
                            key={i} 
                            className={`flex-shrink-0 ${
                              selectedExperience.company === "CJ올리브네트웍스" 
                                ? "w-48 aspect-[3/4]" 
                                : "w-48 h-48"
                            } rounded-2xl overflow-hidden border border-zinc-100 snap-start shadow-sm`}
                          >
                            <img 
                              src={img} 
                              alt={`Content Thumbnail ${i + 1}`} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {(selectedExperience as any).secondaryImages && (
                    <div className="pb-4">
                      <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2 snap-x scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent">
                        {(selectedExperience as any).secondaryImages.map((img: string, i: number) => (
                          <div 
                            key={i} 
                            onClick={() => {
                              setZoomedImageUrl(img);
                              setIsImageZoomed(true);
                            }}
                            className="flex-shrink-0 w-56 aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-100 snap-start shadow-sm cursor-zoom-in group relative"
                          >
                            <img 
                              src={img} 
                              alt={`Secondary Content ${i + 1}`} 
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <Sparkles className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-16">
                    {selectedExperience.projects?.map((project, idx) => (
                      <div key={idx} className="space-y-8 relative">
                        {selectedExperience.projects!.length > 1 && (
                          <div className="flex items-center gap-4 mb-6">
                            <div className="px-3 py-1 bg-accent text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
                              Project {idx + 1}
                            </div>
                            <div className="h-[1px] flex-1 bg-zinc-100"></div>
                          </div>
                        )}
                        
                        {(project as any).image && (
                          <div className="flex flex-col items-center">
                            <div
                              onClick={() => {
                                setZoomedImageUrl((project as any).image);
                                setIsImageZoomed(true);
                              }}
                              className="relative group cursor-zoom-in rounded-2xl overflow-hidden border border-zinc-100 shadow-sm w-full max-w-[260px] mx-auto"
                            >
                              <img
                                src={(project as any).image}
                                alt={project.title}
                                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="space-y-4">
                          <h4 className="text-2xl font-bold text-zinc-900">{project.title}</h4>
                          {project.goal && (
                            <div className="p-6 bg-accent/5 rounded-2xl border border-accent/10 text-center">
                              <p className="text-lg font-bold text-accent">{project.goal}</p>
                            </div>
                          )}
                        </div>

                        {project.pillars && (
                          <div className={`grid grid-cols-1 ${
                            project.pillars.length === 1 ? 'md:grid-cols-1' : 
                            project.pillars.length === 2 ? 'md:grid-cols-2' : 
                            'md:grid-cols-3'
                          } gap-4`}>
                            {project.pillars.map((pillar, i) => (
                              <div key={i} className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 space-y-4">
                                <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-200 pb-2">{pillar.title}</h5>
                                <ul className="space-y-2">
                                  {pillar.items.map((item, j) => (
                                    <li key={j} className="text-sm text-zinc-600 leading-relaxed flex gap-2">
                                      <div className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {project.summary && (
                          <div className="pt-6 border-t border-zinc-100">
                            <p className="text-lg font-medium text-zinc-800 leading-relaxed text-center">
                              {project.summary.split(',').map((part, i) => (
                                <React.Fragment key={i}>
                                  {i > 0 && <br />}
                                  <span className={i > 0 ? "pl-4" : ""}>{part.trim()}</span>
                                </React.Fragment>
                              ))}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              <button 
                onClick={() => setSelectedExperience(null)}
                className="mt-12 w-full py-5 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-accent transition-all shadow-lg shadow-zinc-900/10"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Image Zoom Overlay */}
      <AnimatePresence>
        {isImageZoomed && zoomedImageUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setIsImageZoomed(false);
              setZoomedImageUrl(null);
            }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={zoomedImageUrl}
              alt="Zoomed Visualization"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsImageZoomed(false);
                setZoomedImageUrl(null);
              }}
              className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-display font-bold tracking-tighter text-zinc-900">
            Chaeeun Hyun
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
            <a href="#education" className="hover:text-accent transition-colors">Education</a>
          </div>
          <a href="#contact" className="px-5 py-2.5 bg-zinc-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent transition-all">
            Connect
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-40 pb-20">
        {/* Hero Section */}
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-32"
          >
            <div>
              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold leading-[0.85] tracking-tighter mb-12">
                People-First<span className="text-zinc-900">,</span> <br />
                <span className="text-accent">Business-Driven.</span>
              </h1>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-accent"></div>
                  <span className="text-sm font-bold text-zinc-400 uppercase tracking-[0.3em]">TA & HR Partner</span>
                </div>
                <div className="flex gap-2">
                  {["HRM", "DIRECT SOURCING", "RECRUITING"].map(tag => (
                    <span key={tag} className="px-4 py-1.5 bg-white border border-zinc-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Integrated About Me */}
            <div id="about" className="flex flex-col md:flex-row gap-16 items-start">
              <div className="flex-1 space-y-10">
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">About Me</p>
                  <h3 className="text-6xl font-bold tracking-tighter">현채은</h3>
                </div>
                
                <div className="max-w-3xl py-10 border-y border-zinc-100">
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 mb-6 font-display">
                    IT 기업 신입·경력 채용 Full Cycle을 직접 운영해온 채용 담당자
                  </h2>
                  <div className="space-y-2">
                    <p className="text-lg text-zinc-500 leading-relaxed font-medium">
                      후보자를 직접 찾아 만나고, 하이어링 매니저와 필요한 인재의 기준을 함께 정의합니다.
                    </p>
                    <p className="text-lg text-zinc-500 leading-relaxed font-medium">
                      채용 데이터로 병목을 진단하고, AI 도구로 반복 업무를 줄여 더 중요한 일에 집중합니다.
                    </p>
                  </div>
                </div>

                <div className="flex gap-16 pt-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Focus</p>
                    <p className="text-xl font-bold">HR & Talent Acquisition</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Experience</p>
                    <p className="text-xl font-bold">Tech Recruiting & Direct Sourcing</p>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-64 aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-accent/10 bg-zinc-100">
                <img 
                  src="https://raw.githubusercontent.com/chaeeun-hyun/portfolio/48bb622bd94a2c8a2e9df24e8e1dfd34cfaea8a7/2026%20%EC%A6%9D%EB%AA%85%EC%82%AC%EC%A7%84.jpg" 
                  alt="Chaeeun Hyun" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Integrated Skills & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 pt-20 border-t border-zinc-100">
              <div className="md:col-span-8 space-y-12">
                <div className="space-y-4">
                  <p className="text-base font-bold uppercase tracking-widest text-accent">Skills</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                  {skills.map(skill => (
                    <div key={skill.category} className="space-y-6">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{skill.category}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {skill.items.map(item => (
                          <span key={item} className="px-4 py-2 bg-white border border-zinc-100 rounded-xl text-xs font-bold text-zinc-600">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:col-span-4 space-y-12">
                <div className="space-y-4">
                  <p className="text-base font-bold uppercase tracking-widest text-accent">Languages</p>
                </div>
                <div className="space-y-8">
                  {languages.map(lang => (
                    <div key={lang.name} className="flex justify-between items-end border-b border-zinc-100 pb-6 last:border-0">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Language</p>
                        <h4 className="text-2xl font-bold text-zinc-800">{lang.name}</h4>
                      </div>
                      <span className="text-sm font-bold text-accent bg-accent/5 px-4 py-2 rounded-full uppercase tracking-widest">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Work Experience - Full Width or Large */}
          <BentoCard id="experience" title="Work Experience" icon={Briefcase} className="md:col-span-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {workExperiences.map((exp, i) => (
                <div 
                  key={i} 
                  onClick={() => exp.projects && setSelectedExperience(exp)}
                  className={`relative pl-8 border-l border-zinc-100 group ${exp.projects ? 'cursor-pointer' : ''}`}
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-zinc-200 group-hover:bg-accent transition-colors" />
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">{exp.period}</p>
                      <h4 className="text-2xl font-bold mb-1 group-hover:text-accent transition-colors">{exp.company}</h4>
                      <p className="text-zinc-500 font-medium mb-4">{exp.role}</p>
                    </div>
                    {exp.projects && (
                      <div className="p-2 bg-zinc-50 rounded-full group-hover:bg-accent group-hover:text-white transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <ul className="space-y-2">
                    {exp.desc.map((d, j) => (
                      <li key={j} className="text-sm text-zinc-600 flex gap-2">
                        <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  {exp.projects && (
                    <p className="text-[10px] font-bold uppercase tracking-widest text-accent mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to view detailed contributions
                    </p>
                  )}
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Education - Full Width */}
          <BentoCard id="education" title="Education" icon={GraduationCap} className="md:col-span-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-bold">건국대학교</h4>
                    <p className="text-zinc-500 text-sm">교육공학 전공 / 경영학 부전공</p>
                    <p className="text-zinc-500 text-sm">GPA: 4.29 / 4.5</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Seoul, KR</span>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-bold">대구외국어고등학교</h4>
                    <p className="text-zinc-500 text-sm">영어·중국어과 졸업</p>
                  </div>
                </div>
              </div>
              <div className="p-8 bg-accent/5 rounded-[2rem] border border-accent/10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="w-5 h-5 text-accent" />
                  <h5 className="text-sm font-bold uppercase tracking-widest text-accent">Global Experience</h5>
                </div>
                <p className="text-xl font-bold text-zinc-800">THWS, Germany</p>
                <p className="text-sm text-zinc-500 mt-2">Exchange Student Program (2023.09 - 2024.02)</p>
              </div>
            </div>
          </BentoCard>

        </div>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-zinc-900 text-white py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Let's <span className="text-accent">build</span> <br />together.</h2>
              <p className="text-xl text-zinc-400 max-w-md font-medium">
                성장과 도전의 기회를 기다립니다. <br />
                언제든 편하게 연락주세요.
              </p>
            </div>
            <div className="flex flex-col justify-end gap-4">
              <a 
                href="mailto:hce3127@gmail.com" 
                className="group flex items-center justify-between p-8 bg-zinc-800/50 border border-zinc-800 rounded-[2.5rem] hover:bg-zinc-800 transition-all duration-500"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-zinc-800 rounded-2xl group-hover:bg-accent transition-colors shadow-sm">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Email Me</p>
                    <p className="text-xl font-bold text-white">hce3127@gmail.com</p>
                  </div>
                </div>
                <ArrowUpRight className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://www.linkedin.com/in/chaeeun-hyun/" 
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-8 bg-zinc-800/50 border border-zinc-800 rounded-[2.5rem] hover:bg-zinc-800 transition-all duration-500"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-zinc-800 rounded-2xl group-hover:bg-accent transition-colors shadow-sm">
                    <Linkedin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">LinkedIn</p>
                    <p className="text-xl font-bold text-white">Chaeeun Hyun</p>
                  </div>
                </div>
                <ArrowUpRight className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
          <div className="mt-32 pt-12 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            <p>© 2026 Chaeeun Hyun. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-accent transition-colors">Privacy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
