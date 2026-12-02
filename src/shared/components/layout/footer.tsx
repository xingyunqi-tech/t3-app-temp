interface FooterProps {
  title?: string;
  subtitle?: string;
}

export function Footer({
  title = 'SoulScope. 探索内心，认识自我。',
  subtitle = '分析报告仅供参考，不构成专业心理诊断',
}: FooterProps) {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {title}
          </p>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
      </div>
    </footer>
  );
}
