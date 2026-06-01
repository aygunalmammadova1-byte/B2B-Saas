import React from "react";
import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white shadow-sm">
                <Briefcase className="w-5 h-5" />
              </span>
              <span className="text-white font-bold text-xl">BizMarket</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">{t("footer.for_buyers")}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-white">{t("footer.search_services")}</Link></li>
              <li><Link to="/companies" className="hover:text-white">{t("footer.search_companies")}</Link></li>
              <li><Link to="/buyer" className="hover:text-white">{t("footer.how_works")}</Link></li>
              <li><Link to="/register/buyer" className="hover:text-white">{t("footer.create_brief")}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">{t("footer.for_providers")}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/provider" className="hover:text-white">{t("footer.present_company")}</Link></li>
              <li><Link to="/pricing" className="hover:text-white">{t("footer.pricing_plans")}</Link></li>
              <li><Link to="/register/provider" className="hover:text-white">{t("footer.register")}</Link></li>
              <li><Link to="/blog" className="hover:text-white">{t("footer.resources")}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">{t("footer.company")}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">{t("footer.about")}</Link></li>
              <li><Link to="/contact" className="hover:text-white">{t("footer.contact")}</Link></li>
              <li><Link to="/terms" className="hover:text-white">{t("footer.terms")}</Link></li>
              <li><Link to="/privacy" className="hover:text-white">{t("footer.privacy")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} BizMarket. {t("footer.rights")}</p>
          <p className="text-slate-400">{t("footer.location")}</p>
        </div>
      </div>
    </footer>
  );
}
