import { Fragment } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import {
  getGlossaryTerm,
  getLearnPaths,
  workRef,
  type LearnContent,
  type RichText as RichTextValue,
} from "@/lib/learn";

const LINK_CLASS =
  "font-medium text-rust underline decoration-rust/30 underline-offset-4 transition-colors hover:text-charcoal";

export default function RichText({
  value,
  lang,
  content,
}: {
  value: RichTextValue;
  lang: Locale;
  content: LearnContent;
}) {
  if (typeof value === "string") return <>{value}</>;

  const paths = getLearnPaths(lang);

  return (
    <>
      {value.map((node, index) => {
        if (typeof node === "string") {
          return <Fragment key={index}>{node}</Fragment>;
        }

        switch (node.kind) {
          case "glossary": {
            const term = getGlossaryTerm(content, node.id);
            return (
              <Link
                key={index}
                href={`${paths.glossary}#${node.id}`}
                className={LINK_CLASS}
              >
                {node.label ?? term.term}
              </Link>
            );
          }
          case "work": {
            const ref = workRef(lang, node.id);
            return (
              <Link key={index} href={ref.href} className={LINK_CLASS}>
                {node.label ?? ref.title}
              </Link>
            );
          }
          case "link":
            return node.external ? (
              <a
                key={index}
                href={node.href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                {node.label}
              </a>
            ) : (
              <Link key={index} href={node.href} className={LINK_CLASS}>
                {node.label}
              </Link>
            );
          case "em":
            return <em key={index}>{node.text}</em>;
          case "strong":
            return (
              <strong key={index} className="font-semibold text-charcoal">
                {node.text}
              </strong>
            );
        }
      })}
    </>
  );
}
