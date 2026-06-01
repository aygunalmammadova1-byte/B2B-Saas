import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";

export default function CategoryCard({ category }) {
  const Icon = Icons[category.icon] || Icons.Briefcase;
  return (
    <Link
      to={`/categories/${category.slug}`}
      data-testid={`category-card-${category.slug}`}
      className="group panel panel-hover p-5"
    >
      <div className="w-11 h-11 rounded-xl stat-icon stat-icon-blue flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 text-sm transition-colors">{category.name}</h3>
    </Link>
  );
}
