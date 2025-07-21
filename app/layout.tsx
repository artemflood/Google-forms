import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"

import "./globals.css"

const inter = Montserrat({ subsets: ["latin", "cyrillic"] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://obelisk-renovation.com"),
  title: "OBELISK - Ремонт квартир під ключ у Львові | Професійні ремонтні роботи",
  icons: {
    icon: './public/icons/favicon.ico',
  },
  description:
    "OBELISK - професійна компанія з ремонту квартир під ключ у Львові. Косметичний та капітальний ремонт, дизайн-проєкти, гарантія до 5 років. ☎️ +38 066 675 37 37",
  keywords:
    "ремонт квартир Львів, ремонт під ключ, косметичний ремонт, капітальний ремонт, дизайн проект, ремонтні роботи Львів, OBELISK",
  authors: [{ name: "OBELISK" }],
  creator: "OBELISK",
  publisher: "OBELISK",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: "/",
    siteName: "OBELISK - Ремонт квартир Львів",
    title: "OBELISK - Ремонт квартир під ключ у Львові",
    description: "Професійні ремонтні роботи під ключ у Львові. Гарантія якості, дотримання термінів, прозорі ціни.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OBELISK - Ремонт квартир Львів",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OBELISK - Ремонт квартир під ключ у Львові",
    description: "Професійні ремонтні роботи під ключ у Львові. Гарантія якості, дотримання термінів.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk" className="scroll-smooth">
      <head>
        <title></title>
        <link rel="icon"  />
        <link rel="apple-touch-icon"  />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "OBELISK",
              description: "Професійна компанія з ремонту квартир під ключ у Львові",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://obelisk-renovation.com",
              telephone: "error: RPC failed; HTTP 400 curl 22 The requested URL returned error: 400\n" +
                "send-pack: unexpected disconnect while reading sideband packet\n" +
                "Writing objects:  81% (106/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  82% (107/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  83% (109/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  84% (110/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  85% (111/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  86% (112/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  87% (114/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  88% (115/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  89% (116/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  90% (117/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  91% (119/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  92% (120/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  93% (121/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  94% (123/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  95% (124/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  96% (125/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  97% (127/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  98% (128/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects:  99% (129/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects: 100% (130/130), 1.55 MiB | 2.80 MiB/s\n" +
                "Writing objects: 100% (130/130), 2.94 MiB | 5.19 MiB/s, done.\n" +
                "Total 130 (delta 9), reused 0 (delta 0), pack-reused 0\n" +
                "fatal: the remote end hung up unexpectedly\n" +
                "Done\n" +
                "19:07:33.130: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false push --progress --porcelain origin refs/heads/main:main\n" +
                "Enumerating objects: 132, done.\n" +
                "Counting objects:   0% (1/132)\n" +
                "Counting objects:   1% (2/132)\n" +
                "Counting objects:   2% (3/132)\n" +
                "Counting objects:   3% (4/132)\n" +
                "Counting objects:   4% (6/132)\n" +
                "Counting objects:   5% (7/132)\n" +
                "Counting objects:   6% (8/132)\n" +
                "Counting objects:   7% (10/132)\n" +
                "Counting objects:   8% (11/132)\n" +
                "Counting objects:   9% (12/132)\n" +
                "Counting objects:  10% (14/132)\n" +
                "Counting objects:  11% (15/132)\n" +
                "Counting objects:  12% (16/132)\n" +
                "Counting objects:  13% (18/132)\n" +
                "Counting objects:  14% (19/132)\n" +
                "Counting objects:  15% (20/132)\n" +
                "Counting objects:  16% (22/132)\n" +
                "Counting objects:  17% (23/132)\n" +
                "Counting objects:  18% (24/132)\n" +
                "Counting objects:  19% (26/132)\n" +
                "Counting objects:  20% (27/132)\n" +
                "Counting objects:  21% (28/132)\n" +
                "Counting objects:  22% (30/132)\n" +
                "Counting objects:  23% (31/132)\n" +
                "Counting objects:  24% (32/132)\n" +
                "Counting objects:  25% (33/132)\n" +
                "Counting objects:  26% (35/132)\n" +
                "Counting objects:  27% (36/132)\n" +
                "Counting objects:  28% (37/132)\n" +
                "Counting objects:  29% (39/132)\n" +
                "Counting objects:  30% (40/132)\n" +
                "Counting objects:  31% (41/132)\n" +
                "Counting objects:  32% (43/132)\n" +
                "Counting objects:  33% (44/132)\n" +
                "Counting objects:  34% (45/132)\n" +
                "Counting objects:  35% (47/132)\n" +
                "Counting objects:  36% (48/132)\n" +
                "Counting objects:  37% (49/132)\n" +
                "Counting objects:  38% (51/132)\n" +
                "Counting objects:  39% (52/132)\n" +
                "Counting objects:  40% (53/132)\n" +
                "Counting objects:  41% (55/132)\n" +
                "Counting objects:  42% (56/132)\n" +
                "Counting objects:  43% (57/132)\n" +
                "Counting objects:  44% (59/132)\n" +
                "Counting objects:  45% (60/132)\n" +
                "Counting objects:  46% (61/132)\n" +
                "Counting objects:  47% (63/132)\n" +
                "Counting objects:  48% (64/132)\n" +
                "Counting objects:  49% (65/132)\n" +
                "Counting objects:  50% (66/132)\n" +
                "Counting objects:  51% (68/132)\n" +
                "Counting objects:  52% (69/132)\n" +
                "Counting objects:  53% (70/132)\n" +
                "Counting objects:  54% (72/132)\n" +
                "Counting objects:  55% (73/132)\n" +
                "Counting objects:  56% (74/132)\n" +
                "Counting objects:  57% (76/132)\n" +
                "Counting objects:  58% (77/132)\n" +
                "Counting objects:  59% (78/132)\n" +
                "Counting objects:  60% (80/132)\n" +
                "Counting objects:  61% (81/132)\n" +
                "Counting objects:  62% (82/132)\n" +
                "Counting objects:  63% (84/132)\n" +
                "Counting objects:  64% (85/132)\n" +
                "Counting objects:  65% (86/132)\n" +
                "Counting objects:  66% (88/132)\n" +
                "Counting objects:  67% (89/132)\n" +
                "Counting objects:  68% (90/132)\n" +
                "Counting objects:  69% (92/132)\n" +
                "Counting objects:  70% (93/132)\n" +
                "Counting objects:  71% (94/132)\n" +
                "Counting objects:  72% (96/132)\n" +
                "Counting objects:  73% (97/132)\n" +
                "Counting objects:  74% (98/132)\n" +
                "Counting objects:  75% (99/132)\n" +
                "Counting objects:  76% (101/132)\n" +
                "Counting objects:  77% (102/132)\n" +
                "Counting objects:  78% (103/132)\n" +
                "Counting objects:  79% (105/132)\n" +
                "Counting objects:  80% (106/132)\n" +
                "Counting objects:  81% (107/132)\n" +
                "Counting objects:  82% (109/132)\n" +
                "Counting objects:  83% (110/132)\n" +
                "Counting objects:  84% (111/132)\n" +
                "Counting objects:  85% (113/132)\n" +
                "Counting objects:  86% (114/132)\n" +
                "Counting objects:  87% (115/132)\n" +
                "Counting objects:  88% (117/132)\n" +
                "Counting objects:  89% (118/132)\n" +
                "Counting objects:  90% (119/132)\n" +
                "Counting objects:  91% (121/132)\n" +
                "Counting objects:  92% (122/132)\n" +
                "Counting objects:  93% (123/132)\n" +
                "Counting objects:  94% (125/132)\n" +
                "Counting objects:  95% (126/132)\n" +
                "Counting objects:  96% (127/132)\n" +
                "Counting objects:  97% (129/132)\n" +
                "Counting objects:  98% (130/132)\n" +
                "Counting objects:  99% (131/132)\n" +
                "Counting objects: 100% (132/132)\n" +
                "Counting objects: 100% (132/132), done.\n" +
                "Delta compression using up to 8 threads\n" +
                "Compressing objects:   0% (1/123)\n" +
                "Compressing objects:   1% (2/123)\n" +
                "Compressing objects:   2% (3/123)\n" +
                "Compressing objects:   3% (4/123)\n" +
                "Compressing objects:   4% (5/123)\n" +
                "Compressing objects:   5% (7/123)\n" +
                "Compressing objects:   6% (8/123)\n" +
                "Compressing objects:   7% (9/123)\n" +
                "Compressing objects:   8% (10/123)\n" +
                "Compressing objects:   9% (12/123)\n" +
                "Compressing objects:  10% (13/123)\n" +
                "Compressing objects:  11% (14/123)\n" +
                "Compressing objects:  12% (15/123)\n" +
                "Compressing objects:  13% (16/123)\n" +
                "Compressing objects:  14% (18/123)\n" +
                "Compressing objects:  15% (19/123)\n" +
                "Compressing objects:  16% (20/123)\n" +
                "Compressing objects:  17% (21/123)\n" +
                "Compressing objects:  18% (23/123)\n" +
                "Compressing objects:  19% (24/123)\n" +
                "Compressing objects:  20% (25/123)\n" +
                "Compressing objects:  21% (26/123)\n" +
                "Compressing objects:  22% (28/123)\n" +
                "Compressing objects:  23% (29/123)\n" +
                "Compressing objects:  24% (30/123)\n" +
                "Compressing objects:  25% (31/123)\n" +
                "Compressing objects:  26% (32/123)\n" +
                "Compressing objects:  27% (34/123)\n" +
                "Compressing objects:  28% (35/123)\n" +
                "Compressing objects:  29% (36/123)\n" +
                "Compressing objects:  30% (37/123)\n" +
                "Compressing objects:  31% (39/123)\n" +
                "Compressing objects:  32% (40/123)\n" +
                "Compressing objects:  33% (41/123)\n" +
                "Compressing objects:  34% (42/123)\n" +
                "Compressing objects:  35% (44/123)\n" +
                "Compressing objects:  36% (45/123)\n" +
                "Compressing objects:  37% (46/123)\n" +
                "Compressing objects:  38% (47/123)\n" +
                "Compressing objects:  39% (48/123)\n" +
                "Compressing objects:  40% (50/123)\n" +
                "Compressing objects:  41% (51/123)\n" +
                "Compressing objects:  42% (52/123)\n" +
                "Compressing objects:  43% (53/123)\n" +
                "Compressing objects:  44% (55/123)\n" +
                "Compressing objects:  45% (56/123)\n" +
                "Compressing objects:  46% (57/123)\n" +
                "Compressing objects:  47% (58/123)\n" +
                "Compressing objects:  48% (60/123)\n" +
                "Compressing objects:  49% (61/123)\n" +
                "Compressing objects:  50% (62/123)\n" +
                "Compressing objects:  51% (63/123)\n" +
                "Compressing objects:  52% (64/123)\n" +
                "Compressing objects:  53% (66/123)\n" +
                "Compressing objects:  54% (67/123)\n" +
                "Compressing objects:  55% (68/123)\n" +
                "Compressing objects:  56% (69/123)\n" +
                "Compressing objects:  57% (71/123)\n" +
                "Compressing objects:  58% (72/123)\n" +
                "Compressing objects:  59% (73/123)\n" +
                "Compressing objects:  60% (74/123)\n" +
                "Compressing objects:  61% (76/123)\n" +
                "Compressing objects:  62% (77/123)\n" +
                "Compressing objects:  63% (78/123)\n" +
                "Compressing objects:  64% (79/123)\n" +
                "Compressing objects:  65% (80/123)\n" +
                "Compressing objects:  66% (82/123)\n" +
                "Compressing objects:  67% (83/123)\n" +
                "Compressing objects:  68% (84/123)\n" +
                "Compressing objects:  69% (85/123)\n" +
                "Compressing objects:  70% (87/123)\n" +
                "Compressing objects:  71% (88/123)\n" +
                "Compressing objects:  72% (89/123)\n" +
                "Compressing objects:  73% (90/123)\n" +
                "Compressing objects:  74% (92/123)\n" +
                "Compressing objects:  75% (93/123)\n" +
                "Compressing objects:  76% (94/123)\n" +
                "Compressing objects:  77% (95/123)\n" +
                "Compressing objects:  78% (96/123)\n" +
                "Compressing objects:  79% (98/123)\n" +
                "Compressing objects:  80% (99/123)\n" +
                "Compressing objects:  81% (100/123)\n" +
                "Compressing objects:  82% (101/123)\n" +
                "Compressing objects:  83% (103/123)\n" +
                "Compressing objects:  84% (104/123)\n" +
                "Compressing objects:  85% (105/123)\n" +
                "Compressing objects:  86% (106/123)\n" +
                "Compressing objects:  87% (108/123)\n" +
                "Compressing objects:  88% (109/123)\n" +
                "Compressing objects:  89% (110/123)\n" +
                "Compressing objects:  90% (111/123)\n" +
                "Compressing objects:  91% (112/123)\n" +
                "Compressing objects:  92% (114/123)\n" +
                "Compressing objects:  93% (115/123)\n" +
                "Compressing objects:  94% (116/123)\n" +
                "Compressing objects:  95% (117/123)\n" +
                "Compressing objects:  96% (119/123)\n" +
                "Compressing objects:  97% (120/123)\n" +
                "Compressing objects:  98% (121/123)\n" +
                "Compressing objects:  99% (122/123)\n" +
                "Compressing objects: 100% (123/123)\n" +
                "Compressing objects: 100% (123/123), done.\n" +
                "Writing objects:   0% (1/130)\n" +
                "Writing objects:   1% (2/130)\n" +
                "Writing objects:   2% (3/130)\n" +
                "Writing objects:   3% (4/130)\n" +
                "Writing objects:   4% (6/130)\n" +
                "Writing objects:   5% (7/130)\n" +
                "Writing objects:   6% (9/130)\n" +
                "Writing objects:   7% (10/130)\n" +
                "Writing objects:   8% (11/130)\n" +
                "Writing objects:   9% (12/130)\n" +
                "Writing objects:  10% (13/130)\n" +
                "Writing objects:  11% (15/130)\n" +
                "Writing objects:  12% (16/130)\n" +
                "Writing objects:  13% (17/130)\n" +
                "Writing objects:  14% (19/130)\n" +
                "Writing objects:  15% (20/130)\n" +
                "Writing objects:  16% (21/130)\n" +
                "Writing objects:  17% (23/130)\n" +
                "Writing objects:  18% (24/130)\n" +
                "Writing objects:  19% (25/130)\n" +
                "Writing objects:  20% (26/130)\n" +
                "Writing objects:  21% (28/130)\n" +
                "Writing objects:  22% (29/130)\n" +
                "Writing objects:  23% (30/130)\n" +
                "Writing objects:  24% (32/130)\n" +
                "Writing objects:  25% (33/130)\n" +
                "Writing objects:  26% (34/130)\n" +
                "Writing objects:  27% (36/130)\n" +
                "Writing objects:  28% (37/130)\n" +
                "Writing objects:  29% (38/130)\n" +
                "Writing objects:  30% (39/130)\n" +
                "Writing objects:  31% (41/130)\n" +
                "Writing objects:  32% (42/130)\n" +
                "Writing objects:  33% (43/130)\n" +
                "Writing objects:  34% (45/130)\n" +
                "Writing objects:  35% (46/130)\n" +
                "Writing objects:  36% (47/130)\n" +
                "Writing objects:  37% (49/130)\n" +
                "Writing objects:  38% (50/130)\n" +
                "Writing objects:  39% (51/130)\n" +
                "Writing objects:  40% (52/130)\n" +
                "Writing objects:  41% (54/130)\n" +
                "Writing objects:  42% (55/130)\n" +
                "Writing objects:  43% (56/130)\n" +
                "Writing objects:  44% (58/130)\n" +
                "Writing objects:  45% (59/130)\n" +
                "Writing objects:  46% (60/130)\n" +
                "Writing objects:  47% (62/130)\n" +
                "Writing objects:  48% (63/130)\n" +
                "Writing objects:  49% (64/130)\n" +
                "Writing objects:  50% (65/130)\n" +
                "Writing objects:  51% (67/130)\n" +
                "Writing objects:  52% (68/130)\n" +
                "Writing objects:  53% (69/130)\n" +
                "Writing objects:  54% (71/130)\n" +
                "Writing objects:  55% (72/130)\n" +
                "Writing objects:  56% (73/130)\n" +
                "Writing objects:  57% (75/130)\n" +
                "Writing objects:  58% (76/130)\n" +
                "Writing objects:  59% (77/130)\n" +
                "Writing objects:  60% (78/130)\n" +
                "Writing objects:  61% (80/130)\n" +
                "Writing objects:  62% (81/130)\n" +
                "Writing objects:  63% (82/130)\n" +
                "Writing objects:  64% (84/130)\n" +
                "Writing objects:  65% (85/130)\n" +
                "Writing objects:  66% (86/130)\n" +
                "Writing objects:  67% (88/130)\n" +
                "Writing objects:  68% (89/130)\n" +
                "Writing objects:  69% (90/130)\n" +
                "Writing objects:  70% (91/130)\n" +
                "Writing objects:  71% (93/130)\n" +
                "Writing objects:  72% (94/130)\n" +
                "Writing objects:  73% (95/130)\n" +
                "Writing objects:  74% (97/130)\n" +
                "Writing objects:  75% (98/130)\n" +
                "Writing objects:  76% (99/130)\n" +
                "Writing objects:  77% (101/130)\n" +
                "Writing objects:  78% (102/130)\n" +
                "Writing objects:  79% (103/130)\n" +
                "Writing objects:  80% (104/130)\n" +
                "error: RPC failed; HTTP 400 curl 22 The requested URL returned error: 400\n" +
                "send-pack: unexpected disconnect while reading sideband packet\n" +
                "Writing objects:  81% (106/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  82% (107/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  83% (109/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  84% (110/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  85% (111/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  86% (112/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  87% (114/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  88% (115/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  89% (116/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  90% (117/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  91% (119/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  92% (120/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  93% (121/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  94% (123/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  95% (124/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  96% (125/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  97% (127/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  98% (128/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects:  99% (129/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects: 100% (130/130), 1.55 MiB | 2.85 MiB/s\n" +
                "Writing objects: 100% (130/130), 2.94 MiB | 5.32 MiB/s, done.\n" +
                "Total 130 (delta 9), reused 0 (delta 0), pack-reused 0\n" +
                "fatal: the remote end hung up unexpectedly\n" +
                "Done\n" +
                "19:10:06.273: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false add --ignore-errors -A -f -- .gitignore\n" +
                "19:10:06.317: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false commit -F /private/var/folders/tp/rss6gp3d6wvg6sh94gwvlv800000gn/T/git-commit-msg-.txt --\n" +
                "[main 78e696a] first pushw\n" +
                " 1 file changed, 1 insertion(+)\n" +
                "19:10:12.884: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false push --progress --porcelain origin refs/heads/main:main\n" +
                "Enumerating objects: 135, done.\n" +
                "Counting objects:   0% (1/135)\n" +
                "Counting objects:   1% (2/135)\n" +
                "Counting objects:   2% (3/135)\n" +
                "Counting objects:   3% (5/135)\n" +
                "Counting objects:   4% (6/135)\n" +
                "Counting objects:   5% (7/135)\n" +
                "Counting objects:   6% (9/135)\n" +
                "Counting objects:   7% (10/135)\n" +
                "Counting objects:   8% (11/135)\n" +
                "Counting objects:   9% (13/135)\n" +
                "Counting objects:  10% (14/135)\n" +
                "Counting objects:  11% (15/135)\n" +
                "Counting objects:  12% (17/135)\n" +
                "Counting objects:  13% (18/135)\n" +
                "Counting objects:  14% (19/135)\n" +
                "Counting objects:  15% (21/135)\n" +
                "Counting objects:  16% (22/135)\n" +
                "Counting objects:  17% (23/135)\n" +
                "Counting objects:  18% (25/135)\n" +
                "Counting objects:  19% (26/135)\n" +
                "Counting objects:  20% (27/135)\n" +
                "Counting objects:  21% (29/135)\n" +
                "Counting objects:  22% (30/135)\n" +
                "Counting objects:  23% (32/135)\n" +
                "Counting objects:  24% (33/135)\n" +
                "Counting objects:  25% (34/135)\n" +
                "Counting objects:  26% (36/135)\n" +
                "Counting objects:  27% (37/135)\n" +
                "Counting objects:  28% (38/135)\n" +
                "Counting objects:  29% (40/135)\n" +
                "Counting objects:  30% (41/135)\n" +
                "Counting objects:  31% (42/135)\n" +
                "Counting objects:  32% (44/135)\n" +
                "Counting objects:  33% (45/135)\n" +
                "Counting objects:  34% (46/135)\n" +
                "Counting objects:  35% (48/135)\n" +
                "Counting objects:  36% (49/135)\n" +
                "Counting objects:  37% (50/135)\n" +
                "Counting objects:  38% (52/135)\n" +
                "Counting objects:  39% (53/135)\n" +
                "Counting objects:  40% (54/135)\n" +
                "Counting objects:  41% (56/135)\n" +
                "Counting objects:  42% (57/135)\n" +
                "Counting objects:  43% (59/135)\n" +
                "Counting objects:  44% (60/135)\n" +
                "Counting objects:  45% (61/135)\n" +
                "Counting objects:  46% (63/135)\n" +
                "Counting objects:  47% (64/135)\n" +
                "Counting objects:  48% (65/135)\n" +
                "Counting objects:  49% (67/135)\n" +
                "Counting objects:  50% (68/135)\n" +
                "Counting objects:  51% (69/135)\n" +
                "Counting objects:  52% (71/135)\n" +
                "Counting objects:  53% (72/135)\n" +
                "Counting objects:  54% (73/135)\n" +
                "Counting objects:  55% (75/135)\n" +
                "Counting objects:  56% (76/135)\n" +
                "Counting objects:  57% (77/135)\n" +
                "Counting objects:  58% (79/135)\n" +
                "Counting objects:  59% (80/135)\n" +
                "Counting objects:  60% (81/135)\n" +
                "Counting objects:  61% (83/135)\n" +
                "Counting objects:  62% (84/135)\n" +
                "Counting objects:  63% (86/135)\n" +
                "Counting objects:  64% (87/135)\n" +
                "Counting objects:  65% (88/135)\n" +
                "Counting objects:  66% (90/135)\n" +
                "Counting objects:  67% (91/135)\n" +
                "Counting objects:  68% (92/135)\n" +
                "Counting objects:  69% (94/135)\n" +
                "Counting objects:  70% (95/135)\n" +
                "Counting objects:  71% (96/135)\n" +
                "Counting objects:  72% (98/135)\n" +
                "Counting objects:  73% (99/135)\n" +
                "Counting objects:  74% (100/135)\n" +
                "Counting objects:  75% (102/135)\n" +
                "Counting objects:  76% (103/135)\n" +
                "Counting objects:  77% (104/135)\n" +
                "Counting objects:  78% (106/135)\n" +
                "Counting objects:  79% (107/135)\n" +
                "Counting objects:  80% (108/135)\n" +
                "Counting objects:  81% (110/135)\n" +
                "Counting objects:  82% (111/135)\n" +
                "Counting objects:  83% (113/135)\n" +
                "Counting objects:  84% (114/135)\n" +
                "Counting objects:  85% (115/135)\n" +
                "Counting objects:  86% (117/135)\n" +
                "Counting objects:  87% (118/135)\n" +
                "Counting objects:  88% (119/135)\n" +
                "Counting objects:  89% (121/135)\n" +
                "Counting objects:  90% (122/135)\n" +
                "Counting objects:  91% (123/135)\n" +
                "Counting objects:  92% (125/135)\n" +
                "Counting objects:  93% (126/135)\n" +
                "Counting objects:  94% (127/135)\n" +
                "Counting objects:  95% (129/135)\n" +
                "Counting objects:  96% (130/135)\n" +
                "Counting objects:  97% (131/135)\n" +
                "Counting objects:  98% (133/135)\n" +
                "Counting objects:  99% (134/135)\n" +
                "Counting objects: 100% (135/135)\n" +
                "Counting objects: 100% (135/135), done.\n" +
                "Delta compression using up to 8 threads\n" +
                "Compressing objects:   0% (1/126)\n" +
                "Compressing objects:   1% (2/126)\n" +
                "Compressing objects:   2% (3/126)\n" +
                "Compressing objects:   3% (4/126)\n" +
                "Compressing objects:   4% (6/126)\n" +
                "Compressing objects:   5% (7/126)\n" +
                "Compressing objects:   6% (8/126)\n" +
                "Compressing objects:   7% (9/126)\n" +
                "Compressing objects:   8% (11/126)\n" +
                "Compressing objects:   9% (12/126)\n" +
                "Compressing objects:  10% (13/126)\n" +
                "Compressing objects:  11% (14/126)\n" +
                "Compressing objects:  12% (16/126)\n" +
                "Compressing objects:  13% (17/126)\n" +
                "Compressing objects:  14% (18/126)\n" +
                "Compressing objects:  15% (19/126)\n" +
                "Compressing objects:  16% (21/126)\n" +
                "Compressing objects:  17% (22/126)\n" +
                "Compressing objects:  18% (23/126)\n" +
                "Compressing objects:  19% (24/126)\n" +
                "Compressing objects:  20% (26/126)\n" +
                "Compressing objects:  21% (27/126)\n" +
                "Compressing objects:  22% (28/126)\n" +
                "Compressing objects:  23% (29/126)\n" +
                "Compressing objects:  24% (31/126)\n" +
                "Compressing objects:  25% (32/126)\n" +
                "Compressing objects:  26% (33/126)\n" +
                "Compressing objects:  27% (35/126)\n" +
                "Compressing objects:  28% (36/126)\n" +
                "Compressing objects:  29% (37/126)\n" +
                "Compressing objects:  30% (38/126)\n" +
                "Compressing objects:  31% (40/126)\n" +
                "Compressing objects:  32% (41/126)\n" +
                "Compressing objects:  33% (42/126)\n" +
                "Compressing objects:  34% (43/126)\n" +
                "Compressing objects:  35% (45/126)\n" +
                "Compressing objects:  36% (46/126)\n" +
                "Compressing objects:  37% (47/126)\n" +
                "Compressing objects:  38% (48/126)\n" +
                "Compressing objects:  39% (50/126)\n" +
                "Compressing objects:  40% (51/126)\n" +
                "Compressing objects:  41% (52/126)\n" +
                "Compressing objects:  42% (53/126)\n" +
                "Compressing objects:  43% (55/126)\n" +
                "Compressing objects:  44% (56/126)\n" +
                "Compressing objects:  45% (57/126)\n" +
                "Compressing objects:  46% (58/126)\n" +
                "Compressing objects:  47% (60/126)\n" +
                "Compressing objects:  48% (61/126)\n" +
                "Compressing objects:  49% (62/126)\n" +
                "Compressing objects:  50% (63/126)\n" +
                "Compressing objects:  51% (65/126)\n" +
                "Compressing objects:  52% (66/126)\n" +
                "Compressing objects:  53% (67/126)\n" +
                "Compressing objects:  54% (69/126)\n" +
                "Compressing objects:  55% (70/126)\n" +
                "Compressing objects:  56% (71/126)\n" +
                "Compressing objects:  57% (72/126)\n" +
                "Compressing objects:  58% (74/126)\n" +
                "Compressing objects:  59% (75/126)\n" +
                "Compressing objects:  60% (76/126)\n" +
                "Compressing objects:  61% (77/126)\n" +
                "Compressing objects:  62% (79/126)\n" +
                "Compressing objects:  63% (80/126)\n" +
                "Compressing objects:  64% (81/126)\n" +
                "Compressing objects:  65% (82/126)\n" +
                "Compressing objects:  66% (84/126)\n" +
                "Compressing objects:  67% (85/126)\n" +
                "Compressing objects:  68% (86/126)\n" +
                "Compressing objects:  69% (87/126)\n" +
                "Compressing objects:  70% (89/126)\n" +
                "Compressing objects:  71% (90/126)\n" +
                "Compressing objects:  72% (91/126)\n" +
                "Compressing objects:  73% (92/126)\n" +
                "Compressing objects:  74% (94/126)\n" +
                "Compressing objects:  75% (95/126)\n" +
                "Compressing objects:  76% (96/126)\n" +
                "Compressing objects:  77% (98/126)\n" +
                "Compressing objects:  78% (99/126)\n" +
                "Compressing objects:  79% (100/126)\n" +
                "Compressing objects:  80% (101/126)\n" +
                "Compressing objects:  81% (103/126)\n" +
                "Compressing objects:  82% (104/126)\n" +
                "Compressing objects:  83% (105/126)\n" +
                "Compressing objects:  84% (106/126)\n" +
                "Compressing objects:  85% (108/126)\n" +
                "Compressing objects:  86% (109/126)\n" +
                "Compressing objects:  87% (110/126)\n" +
                "Compressing objects:  88% (111/126)\n" +
                "Compressing objects:  89% (113/126)\n" +
                "Compressing objects:  90% (114/126)\n" +
                "Compressing objects:  91% (115/126)\n" +
                "Compressing objects:  92% (116/126)\n" +
                "Compressing objects:  93% (118/126)\n" +
                "Compressing objects:  94% (119/126)\n" +
                "Compressing objects:  95% (120/126)\n" +
                "Compressing objects:  96% (121/126)\n" +
                "Compressing objects:  97% (123/126)\n" +
                "Compressing objects:  98% (124/126)\n" +
                "Compressing objects:  99% (125/126)\n" +
                "Compressing objects: 100% (126/126)\n" +
                "Compressing objects: 100% (126/126), done.\n" +
                "Writing objects:   0% (1/133)\n" +
                "Writing objects:   1% (2/133)\n" +
                "Writing objects:   2% (3/133)\n" +
                "Writing objects:   3% (4/133)\n" +
                "Writing objects:   4% (6/133)\n" +
                "Writing objects:   5% (7/133)\n" +
                "Writing objects:   6% (8/133)\n" +
                "Writing objects:   7% (10/133)\n" +
                "Writing objects:   8% (11/133)\n" +
                "Writing objects:   9% (12/133)\n" +
                "Writing objects:  10% (14/133)\n" +
                "Writing objects:  11% (15/133)\n" +
                "Writing objects:  12% (16/133)\n" +
                "Writing objects:  13% (18/133)\n" +
                "Writing objects:  14% (19/133)\n" +
                "Writing objects:  15% (20/133)\n" +
                "Writing objects:  16% (22/133)\n" +
                "Writing objects:  17% (23/133)\n" +
                "Writing objects:  18% (24/133)\n" +
                "Writing objects:  19% (26/133)\n" +
                "Writing objects:  20% (27/133)\n" +
                "Writing objects:  21% (28/133)\n" +
                "Writing objects:  22% (30/133)\n" +
                "Writing objects:  23% (31/133)\n" +
                "Writing objects:  24% (32/133)\n" +
                "Writing objects:  25% (34/133)\n" +
                "Writing objects:  26% (35/133)\n" +
                "Writing objects:  27% (36/133)\n" +
                "Writing objects:  28% (38/133)\n" +
                "Writing objects:  29% (39/133)\n" +
                "Writing objects:  30% (40/133)\n" +
                "Writing objects:  31% (42/133)\n" +
                "Writing objects:  32% (43/133)\n" +
                "Writing objects:  33% (44/133)\n" +
                "Writing objects:  34% (46/133)\n" +
                "Writing objects:  35% (47/133)\n" +
                "Writing objects:  36% (48/133)\n" +
                "Writing objects:  37% (50/133)\n" +
                "Writing objects:  38% (51/133)\n" +
                "Writing objects:  39% (52/133)\n" +
                "Writing objects:  40% (54/133)\n" +
                "Writing objects:  41% (55/133)\n" +
                "Writing objects:  42% (56/133)\n" +
                "Writing objects:  43% (58/133)\n" +
                "Writing objects:  44% (59/133)\n" +
                "Writing objects:  45% (60/133)\n" +
                "Writing objects:  46% (62/133)\n" +
                "Writing objects:  47% (63/133)\n" +
                "Writing objects:  48% (64/133)\n" +
                "Writing objects:  49% (66/133)\n" +
                "Writing objects:  50% (67/133)\n" +
                "Writing objects:  51% (68/133)\n" +
                "Writing objects:  52% (70/133)\n" +
                "Writing objects:  53% (71/133)\n" +
                "Writing objects:  54% (72/133)\n" +
                "Writing objects:  55% (74/133)\n" +
                "Writing objects:  56% (75/133)\n" +
                "Writing objects:  57% (76/133)\n" +
                "Writing objects:  58% (78/133)\n" +
                "Writing objects:  59% (79/133)\n" +
                "Writing objects:  60% (80/133)\n" +
                "Writing objects:  61% (82/133)\n" +
                "Writing objects:  62% (83/133)\n" +
                "Writing objects:  63% (84/133)\n" +
                "Writing objects:  64% (86/133)\n" +
                "Writing objects:  65% (87/133)\n" +
                "Writing objects:  66% (88/133)\n" +
                "Writing objects:  67% (90/133)\n" +
                "Writing objects:  68% (91/133)\n" +
                "Writing objects:  69% (92/133)\n" +
                "Writing objects:  70% (94/133)\n" +
                "Writing objects:  71% (95/133)\n" +
                "Writing objects:  72% (96/133)\n" +
                "Writing objects:  73% (98/133)\n" +
                "Writing objects:  74% (99/133)\n" +
                "Writing objects:  75% (100/133)\n" +
                "Writing objects:  76% (102/133)\n" +
                "Writing objects:  77% (103/133)\n" +
                "Writing objects:  78% (104/133)\n" +
                "Writing objects:  79% (106/133)\n" +
                "error: RPC failed; HTTP 400 curl 22 The requested URL returned error: 400\n" +
                "send-pack: unexpected disconnect while reading sideband packet\n" +
                "Writing objects:  80% (107/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  81% (108/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  83% (111/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  84% (112/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  85% (114/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  86% (115/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  87% (116/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  88% (118/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  89% (119/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  90% (120/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  91% (122/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  92% (123/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  93% (124/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  94% (126/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  95% (127/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  96% (128/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  97% (130/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  98% (131/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects:  99% (132/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects: 100% (133/133), 1.07 MiB | 1.94 MiB/s\n" +
                "Writing objects: 100% (133/133), 2.94 MiB | 4.68 MiB/s, done.\n" +
                "Total 133 (delta 12), reused 0 (delta 0), pack-reused 0\n" +
                "fatal: the remote end hung up unexpectedly\n" +
                "Done\n" +
                "19:10:16.612: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false push --progress --porcelain origin refs/heads/main:main\n" +
                "Enumerating objects: 135, done.\n" +
                "Counting objects:   0% (1/135)\n" +
                "Counting objects:   1% (2/135)\n" +
                "Counting objects:   2% (3/135)\n" +
                "Counting objects:   3% (5/135)\n" +
                "Counting objects:   4% (6/135)\n" +
                "Counting objects:   5% (7/135)\n" +
                "Counting objects:   6% (9/135)\n" +
                "Counting objects:   7% (10/135)\n" +
                "Counting objects:   8% (11/135)\n" +
                "Counting objects:   9% (13/135)\n" +
                "Counting objects:  10% (14/135)\n" +
                "Counting objects:  11% (15/135)\n" +
                "Counting objects:  12% (17/135)\n" +
                "Counting objects:  13% (18/135)\n" +
                "Counting objects:  14% (19/135)\n" +
                "Counting objects:  15% (21/135)\n" +
                "Counting objects:  16% (22/135)\n" +
                "Counting objects:  17% (23/135)\n" +
                "Counting objects:  18% (25/135)\n" +
                "Counting objects:  19% (26/135)\n" +
                "Counting objects:  20% (27/135)\n" +
                "Counting objects:  21% (29/135)\n" +
                "Counting objects:  22% (30/135)\n" +
                "Counting objects:  23% (32/135)\n" +
                "Counting objects:  24% (33/135)\n" +
                "Counting objects:  25% (34/135)\n" +
                "Counting objects:  26% (36/135)\n" +
                "Counting objects:  27% (37/135)\n" +
                "Counting objects:  28% (38/135)\n" +
                "Counting objects:  29% (40/135)\n" +
                "Counting objects:  30% (41/135)\n" +
                "Counting objects:  31% (42/135)\n" +
                "Counting objects:  32% (44/135)\n" +
                "Counting objects:  33% (45/135)\n" +
                "Counting objects:  34% (46/135)\n" +
                "Counting objects:  35% (48/135)\n" +
                "Counting objects:  36% (49/135)\n" +
                "Counting objects:  37% (50/135)\n" +
                "Counting objects:  38% (52/135)\n" +
                "Counting objects:  39% (53/135)\n" +
                "Counting objects:  40% (54/135)\n" +
                "Counting objects:  41% (56/135)\n" +
                "Counting objects:  42% (57/135)\n" +
                "Counting objects:  43% (59/135)\n" +
                "Counting objects:  44% (60/135)\n" +
                "Counting objects:  45% (61/135)\n" +
                "Counting objects:  46% (63/135)\n" +
                "Counting objects:  47% (64/135)\n" +
                "Counting objects:  48% (65/135)\n" +
                "Counting objects:  49% (67/135)\n" +
                "Counting objects:  50% (68/135)\n" +
                "Counting objects:  51% (69/135)\n" +
                "Counting objects:  52% (71/135)\n" +
                "Counting objects:  53% (72/135)\n" +
                "Counting objects:  54% (73/135)\n" +
                "Counting objects:  55% (75/135)\n" +
                "Counting objects:  56% (76/135)\n" +
                "Counting objects:  57% (77/135)\n" +
                "Counting objects:  58% (79/135)\n" +
                "Counting objects:  59% (80/135)\n" +
                "Counting objects:  60% (81/135)\n" +
                "Counting objects:  61% (83/135)\n" +
                "Counting objects:  62% (84/135)\n" +
                "Counting objects:  63% (86/135)\n" +
                "Counting objects:  64% (87/135)\n" +
                "Counting objects:  65% (88/135)\n" +
                "Counting objects:  66% (90/135)\n" +
                "Counting objects:  67% (91/135)\n" +
                "Counting objects:  68% (92/135)\n" +
                "Counting objects:  69% (94/135)\n" +
                "Counting objects:  70% (95/135)\n" +
                "Counting objects:  71% (96/135)\n" +
                "Counting objects:  72% (98/135)\n" +
                "Counting objects:  73% (99/135)\n" +
                "Counting objects:  74% (100/135)\n" +
                "Counting objects:  75% (102/135)\n" +
                "Counting objects:  76% (103/135)\n" +
                "Counting objects:  77% (104/135)\n" +
                "Counting objects:  78% (106/135)\n" +
                "Counting objects:  79% (107/135)\n" +
                "Counting objects:  80% (108/135)\n" +
                "Counting objects:  81% (110/135)\n" +
                "Counting objects:  82% (111/135)\n" +
                "Counting objects:  83% (113/135)\n" +
                "Counting objects:  84% (114/135)\n" +
                "Counting objects:  85% (115/135)\n" +
                "Counting objects:  86% (117/135)\n" +
                "Counting objects:  87% (118/135)\n" +
                "Counting objects:  88% (119/135)\n" +
                "Counting objects:  89% (121/135)\n" +
                "Counting objects:  90% (122/135)\n" +
                "Counting objects:  91% (123/135)\n" +
                "Counting objects:  92% (125/135)\n" +
                "Counting objects:  93% (126/135)\n" +
                "Counting objects:  94% (127/135)\n" +
                "Counting objects:  95% (129/135)\n" +
                "Counting objects:  96% (130/135)\n" +
                "Counting objects:  97% (131/135)\n" +
                "Counting objects:  98% (133/135)\n" +
                "Counting objects:  99% (134/135)\n" +
                "Counting objects: 100% (135/135)\n" +
                "Counting objects: 100% (135/135), done.\n" +
                "Delta compression using up to 8 threads\n" +
                "Compressing objects:   0% (1/126)\n" +
                "Compressing objects:   1% (2/126)\n" +
                "Compressing objects:   2% (3/126)\n" +
                "Compressing objects:   3% (4/126)\n" +
                "Compressing objects:   4% (6/126)\n" +
                "Compressing objects:   5% (7/126)\n" +
                "Compressing objects:   6% (8/126)\n" +
                "Compressing objects:   7% (9/126)\n" +
                "Compressing objects:   8% (11/126)\n" +
                "Compressing objects:   9% (12/126)\n" +
                "Compressing objects:  10% (13/126)\n" +
                "Compressing objects:  11% (14/126)\n" +
                "Compressing objects:  12% (16/126)\n" +
                "Compressing objects:  13% (17/126)\n" +
                "Compressing objects:  14% (18/126)\n" +
                "Compressing objects:  15% (19/126)\n" +
                "Compressing objects:  16% (21/126)\n" +
                "Compressing objects:  17% (22/126)\n" +
                "Compressing objects:  18% (23/126)\n" +
                "Compressing objects:  19% (24/126)\n" +
                "Compressing objects:  20% (26/126)\n" +
                "Compressing objects:  21% (27/126)\n" +
                "Compressing objects:  22% (28/126)\n" +
                "Compressing objects:  23% (29/126)\n" +
                "Compressing objects:  24% (31/126)\n" +
                "Compressing objects:  25% (32/126)\n" +
                "Compressing objects:  26% (33/126)\n" +
                "Compressing objects:  27% (35/126)\n" +
                "Compressing objects:  28% (36/126)\n" +
                "Compressing objects:  29% (37/126)\n" +
                "Compressing objects:  30% (38/126)\n" +
                "Compressing objects:  31% (40/126)\n" +
                "Compressing objects:  32% (41/126)\n" +
                "Compressing objects:  33% (42/126)\n" +
                "Compressing objects:  34% (43/126)\n" +
                "Compressing objects:  35% (45/126)\n" +
                "Compressing objects:  36% (46/126)\n" +
                "Compressing objects:  37% (47/126)\n" +
                "Compressing objects:  38% (48/126)\n" +
                "Compressing objects:  39% (50/126)\n" +
                "Compressing objects:  40% (51/126)\n" +
                "Compressing objects:  41% (52/126)\n" +
                "Compressing objects:  42% (53/126)\n" +
                "Compressing objects:  43% (55/126)\n" +
                "Compressing objects:  44% (56/126)\n" +
                "Compressing objects:  45% (57/126)\n" +
                "Compressing objects:  46% (58/126)\n" +
                "Compressing objects:  47% (60/126)\n" +
                "Compressing objects:  48% (61/126)\n" +
                "Compressing objects:  49% (62/126)\n" +
                "Compressing objects:  50% (63/126)\n" +
                "Compressing objects:  51% (65/126)\n" +
                "Compressing objects:  52% (66/126)\n" +
                "Compressing objects:  53% (67/126)\n" +
                "Compressing objects:  54% (69/126)\n" +
                "Compressing objects:  55% (70/126)\n" +
                "Compressing objects:  56% (71/126)\n" +
                "Compressing objects:  57% (72/126)\n" +
                "Compressing objects:  58% (74/126)\n" +
                "Compressing objects:  59% (75/126)\n" +
                "Compressing objects:  60% (76/126)\n" +
                "Compressing objects:  61% (77/126)\n" +
                "Compressing objects:  62% (79/126)\n" +
                "Compressing objects:  63% (80/126)\n" +
                "Compressing objects:  64% (81/126)\n" +
                "Compressing objects:  65% (82/126)\n" +
                "Compressing objects:  66% (84/126)\n" +
                "Compressing objects:  67% (85/126)\n" +
                "Compressing objects:  68% (86/126)\n" +
                "Compressing objects:  69% (87/126)\n" +
                "Compressing objects:  70% (89/126)\n" +
                "Compressing objects:  71% (90/126)\n" +
                "Compressing objects:  72% (91/126)\n" +
                "Compressing objects:  73% (92/126)\n" +
                "Compressing objects:  74% (94/126)\n" +
                "Compressing objects:  75% (95/126)\n" +
                "Compressing objects:  76% (96/126)\n" +
                "Compressing objects:  77% (98/126)\n" +
                "Compressing objects:  78% (99/126)\n" +
                "Compressing objects:  79% (100/126)\n" +
                "Compressing objects:  80% (101/126)\n" +
                "Compressing objects:  81% (103/126)\n" +
                "Compressing objects:  82% (104/126)\n" +
                "Compressing objects:  83% (105/126)\n" +
                "Compressing objects:  84% (106/126)\n" +
                "Compressing objects:  85% (108/126)\n" +
                "Compressing objects:  86% (109/126)\n" +
                "Compressing objects:  87% (110/126)\n" +
                "Compressing objects:  88% (111/126)\n" +
                "Compressing objects:  89% (113/126)\n" +
                "Compressing objects:  90% (114/126)\n" +
                "Compressing objects:  91% (115/126)\n" +
                "Compressing objects:  92% (116/126)\n" +
                "Compressing objects:  93% (118/126)\n" +
                "Compressing objects:  94% (119/126)\n" +
                "Compressing objects:  95% (120/126)\n" +
                "Compressing objects:  96% (121/126)\n" +
                "Compressing objects:  97% (123/126)\n" +
                "Compressing objects:  98% (124/126)\n" +
                "Compressing objects:  99% (125/126)\n" +
                "Compressing objects: 100% (126/126)\n" +
                "Compressing objects: 100% (126/126), done.\n" +
                "Writing objects:   0% (1/133)\n" +
                "Writing objects:   1% (2/133)\n" +
                "Writing objects:   2% (3/133)\n" +
                "Writing objects:   3% (4/133)\n" +
                "Writing objects:   4% (6/133)\n" +
                "Writing objects:   5% (7/133)\n" +
                "Writing objects:   6% (8/133)\n" +
                "Writing objects:   7% (10/133)\n" +
                "Writing objects:   8% (11/133)\n" +
                "Writing objects:   9% (12/133)\n" +
                "Writing objects:  10% (14/133)\n" +
                "Writing objects:  11% (15/133)\n" +
                "Writing objects:  12% (16/133)\n" +
                "Writing objects:  13% (18/133)\n" +
                "Writing objects:  14% (19/133)\n" +
                "Writing objects:  15% (20/133)\n" +
                "Writing objects:  16% (22/133)\n" +
                "Writing objects:  17% (23/133)\n" +
                "Writing objects:  18% (24/133)\n" +
                "Writing objects:  19% (26/133)\n" +
                "Writing objects:  20% (27/133)\n" +
                "Writing objects:  21% (28/133)\n" +
                "Writing objects:  22% (30/133)\n" +
                "Writing objects:  23% (31/133)\n" +
                "Writing objects:  24% (32/133)\n" +
                "Writing objects:  25% (34/133)\n" +
                "Writing objects:  26% (35/133)\n" +
                "Writing objects:  27% (36/133)\n" +
                "Writing objects:  28% (38/133)\n" +
                "Writing objects:  29% (39/133)\n" +
                "Writing objects:  30% (40/133)\n" +
                "Writing objects:  31% (42/133)\n" +
                "Writing objects:  32% (43/133)\n" +
                "Writing objects:  33% (44/133)\n" +
                "Writing objects:  34% (46/133)\n" +
                "Writing objects:  35% (47/133)\n" +
                "Writing objects:  36% (48/133)\n" +
                "Writing objects:  37% (50/133)\n" +
                "Writing objects:  38% (51/133)\n" +
                "Writing objects:  39% (52/133)\n" +
                "Writing objects:  40% (54/133)\n" +
                "Writing objects:  41% (55/133)\n" +
                "Writing objects:  42% (56/133)\n" +
                "Writing objects:  43% (58/133)\n" +
                "Writing objects:  44% (59/133)\n" +
                "Writing objects:  45% (60/133)\n" +
                "Writing objects:  46% (62/133)\n" +
                "Writing objects:  47% (63/133)\n" +
                "Writing objects:  48% (64/133)\n" +
                "Writing objects:  49% (66/133)\n" +
                "Writing objects:  50% (67/133)\n" +
                "Writing objects:  51% (68/133)\n" +
                "Writing objects:  52% (70/133)\n" +
                "Writing objects:  53% (71/133)\n" +
                "Writing objects:  54% (72/133)\n" +
                "Writing objects:  55% (74/133)\n" +
                "Writing objects:  56% (75/133)\n" +
                "Writing objects:  57% (76/133)\n" +
                "Writing objects:  58% (78/133)\n" +
                "Writing objects:  59% (79/133)\n" +
                "Writing objects:  60% (80/133)\n" +
                "Writing objects:  61% (82/133)\n" +
                "Writing objects:  62% (83/133)\n" +
                "Writing objects:  63% (84/133)\n" +
                "Writing objects:  64% (86/133)\n" +
                "Writing objects:  65% (87/133)\n" +
                "Writing objects:  66% (88/133)\n" +
                "Writing objects:  67% (90/133)\n" +
                "Writing objects:  68% (91/133)\n" +
                "Writing objects:  69% (92/133)\n" +
                "Writing objects:  70% (94/133)\n" +
                "Writing objects:  71% (95/133)\n" +
                "Writing objects:  72% (96/133)\n" +
                "Writing objects:  73% (98/133)\n" +
                "Writing objects:  74% (99/133)\n" +
                "Writing objects:  75% (100/133)\n" +
                "Writing objects:  76% (102/133)\n" +
                "Writing objects:  77% (103/133)\n" +
                "Writing objects:  78% (104/133)\n" +
                "Writing objects:  79% (106/133)\n" +
                "error: RPC failed; HTTP 400 curl 22 The requested URL returned error: 400\n" +
                "send-pack: unexpected disconnect while reading sideband packet\n" +
                "Writing objects:  80% (107/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  81% (108/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  83% (111/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  84% (112/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  85% (114/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  86% (115/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  87% (116/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  88% (118/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  89% (119/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  90% (120/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  91% (122/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  92% (123/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  93% (124/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  94% (126/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  95% (127/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  96% (128/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  97% (130/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  98% (131/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects:  99% (132/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects: 100% (133/133), 1.08 MiB | 2.07 MiB/s\n" +
                "Writing objects: 100% (133/133), 2.94 MiB | 4.94 MiB/s, done.\n" +
                "Total 133 (delta 12), reused 0 (delta 0), pack-reused 0\n" +
                "fatal: the remote end hung up unexpectedly\n" +
                "Done\n" +
                "19:12:41.432: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false add --ignore-errors -A -f -- .gitignore\n" +
                "19:12:41.481: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false commit -F /private/var/folders/tp/rss6gp3d6wvg6sh94gwvlv800000gn/T/git-commit-msg-.txt --\n" +
                "[main 13ff721] first pushw\n" +
                " 1 file changed, 1 insertion(+), 1 deletion(-)\n" +
                "19:12:47.181: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false push --progress --porcelain origin refs/heads/main:main\n" +
                "Enumerating objects: 138, done.\n" +
                "Counting objects:   0% (1/138)\n" +
                "Counting objects:   1% (2/138)\n" +
                "Counting objects:   2% (3/138)\n" +
                "Counting objects:   3% (5/138)\n" +
                "Counting objects:   4% (6/138)\n" +
                "Counting objects:   5% (7/138)\n" +
                "Counting objects:   6% (9/138)\n" +
                "Counting objects:   7% (10/138)\n" +
                "Counting objects:   8% (12/138)\n" +
                "Counting objects:   9% (13/138)\n" +
                "Counting objects:  10% (14/138)\n" +
                "Counting objects:  11% (16/138)\n" +
                "Counting objects:  12% (17/138)\n" +
                "Counting objects:  13% (18/138)\n" +
                "Counting objects:  14% (20/138)\n" +
                "Counting objects:  15% (21/138)\n" +
                "Counting objects:  16% (23/138)\n" +
                "Counting objects:  17% (24/138)\n" +
                "Counting objects:  18% (25/138)\n" +
                "Counting objects:  19% (27/138)\n" +
                "Counting objects:  20% (28/138)\n" +
                "Counting objects:  21% (29/138)\n" +
                "Counting objects:  22% (31/138)\n" +
                "Counting objects:  23% (32/138)\n" +
                "Counting objects:  24% (34/138)\n" +
                "Counting objects:  25% (35/138)\n" +
                "Counting objects:  26% (36/138)\n" +
                "Counting objects:  27% (38/138)\n" +
                "Counting objects:  28% (39/138)\n" +
                "Counting objects:  29% (41/138)\n" +
                "Counting objects:  30% (42/138)\n" +
                "Counting objects:  31% (43/138)\n" +
                "Counting objects:  32% (45/138)\n" +
                "Counting objects:  33% (46/138)\n" +
                "Counting objects:  34% (47/138)\n" +
                "Counting objects:  35% (49/138)\n" +
                "Counting objects:  36% (50/138)\n" +
                "Counting objects:  37% (52/138)\n" +
                "Counting objects:  38% (53/138)\n" +
                "Counting objects:  39% (54/138)\n" +
                "Counting objects:  40% (56/138)\n" +
                "Counting objects:  41% (57/138)\n" +
                "Counting objects:  42% (58/138)\n" +
                "Counting objects:  43% (60/138)\n" +
                "Counting objects:  44% (61/138)\n" +
                "Counting objects:  45% (63/138)\n" +
                "Counting objects:  46% (64/138)\n" +
                "Counting objects:  47% (65/138)\n" +
                "Counting objects:  48% (67/138)\n" +
                "Counting objects:  49% (68/138)\n" +
                "Counting objects:  50% (69/138)\n" +
                "Counting objects:  51% (71/138)\n" +
                "Counting objects:  52% (72/138)\n" +
                "Counting objects:  53% (74/138)\n" +
                "Counting objects:  54% (75/138)\n" +
                "Counting objects:  55% (76/138)\n" +
                "Counting objects:  56% (78/138)\n" +
                "Counting objects:  57% (79/138)\n" +
                "Counting objects:  58% (81/138)\n" +
                "Counting objects:  59% (82/138)\n" +
                "Counting objects:  60% (83/138)\n" +
                "Counting objects:  61% (85/138)\n" +
                "Counting objects:  62% (86/138)\n" +
                "Counting objects:  63% (87/138)\n" +
                "Counting objects:  64% (89/138)\n" +
                "Counting objects:  65% (90/138)\n" +
                "Counting objects:  66% (92/138)\n" +
                "Counting objects:  67% (93/138)\n" +
                "Counting objects:  68% (94/138)\n" +
                "Counting objects:  69% (96/138)\n" +
                "Counting objects:  70% (97/138)\n" +
                "Counting objects:  71% (98/138)\n" +
                "Counting objects:  72% (100/138)\n" +
                "Counting objects:  73% (101/138)\n" +
                "Counting objects:  74% (103/138)\n" +
                "Counting objects:  75% (104/138)\n" +
                "Counting objects:  76% (105/138)\n" +
                "Counting objects:  77% (107/138)\n" +
                "Counting objects:  78% (108/138)\n" +
                "Counting objects:  79% (110/138)\n" +
                "Counting objects:  80% (111/138)\n" +
                "Counting objects:  81% (112/138)\n" +
                "Counting objects:  82% (114/138)\n" +
                "Counting objects:  83% (115/138)\n" +
                "Counting objects:  84% (116/138)\n" +
                "Counting objects:  85% (118/138)\n" +
                "Counting objects:  86% (119/138)\n" +
                "Counting objects:  87% (121/138)\n" +
                "Counting objects:  88% (122/138)\n" +
                "Counting objects:  89% (123/138)\n" +
                "Counting objects:  90% (125/138)\n" +
                "Counting objects:  91% (126/138)\n" +
                "Counting objects:  92% (127/138)\n" +
                "Counting objects:  93% (129/138)\n" +
                "Counting objects:  94% (130/138)\n" +
                "Counting objects:  95% (132/138)\n" +
                "Counting objects:  96% (133/138)\n" +
                "Counting objects:  97% (134/138)\n" +
                "Counting objects:  98% (136/138)\n" +
                "Counting objects:  99% (137/138)\n" +
                "Counting objects: 100% (138/138)\n" +
                "Counting objects: 100% (138/138), done.\n" +
                "Delta compression using up to 8 threads\n" +
                "Compressing objects:   0% (1/129)\n" +
                "Compressing objects:   1% (2/129)\n" +
                "Compressing objects:   2% (3/129)\n" +
                "Compressing objects:   3% (4/129)\n" +
                "Compressing objects:   4% (6/129)\n" +
                "Compressing objects:   5% (7/129)\n" +
                "Compressing objects:   6% (8/129)\n" +
                "Compressing objects:   7% (10/129)\n" +
                "Compressing objects:   8% (11/129)\n" +
                "Compressing objects:   9% (12/129)\n" +
                "Compressing objects:  10% (13/129)\n" +
                "Compressing objects:  11% (15/129)\n" +
                "Compressing objects:  12% (16/129)\n" +
                "Compressing objects:  13% (17/129)\n" +
                "Compressing objects:  14% (19/129)\n" +
                "Compressing objects:  15% (20/129)\n" +
                "Compressing objects:  16% (21/129)\n" +
                "Compressing objects:  17% (22/129)\n" +
                "Compressing objects:  18% (24/129)\n" +
                "Compressing objects:  19% (25/129)\n" +
                "Compressing objects:  20% (26/129)\n" +
                "Compressing objects:  21% (28/129)\n" +
                "Compressing objects:  22% (29/129)\n" +
                "Compressing objects:  23% (30/129)\n" +
                "Compressing objects:  24% (31/129)\n" +
                "Compressing objects:  25% (33/129)\n" +
                "Compressing objects:  26% (34/129)\n" +
                "Compressing objects:  27% (35/129)\n" +
                "Compressing objects:  28% (37/129)\n" +
                "Compressing objects:  29% (38/129)\n" +
                "Compressing objects:  30% (39/129)\n" +
                "Compressing objects:  31% (40/129)\n" +
                "Compressing objects:  32% (42/129)\n" +
                "Compressing objects:  33% (43/129)\n" +
                "Compressing objects:  34% (44/129)\n" +
                "Compressing objects:  35% (46/129)\n" +
                "Compressing objects:  36% (47/129)\n" +
                "Compressing objects:  37% (48/129)\n" +
                "Compressing objects:  38% (50/129)\n" +
                "Compressing objects:  39% (51/129)\n" +
                "Compressing objects:  40% (52/129)\n" +
                "Compressing objects:  41% (53/129)\n" +
                "Compressing objects:  42% (55/129)\n" +
                "Compressing objects:  43% (56/129)\n" +
                "Compressing objects:  44% (57/129)\n" +
                "Compressing objects:  45% (59/129)\n" +
                "Compressing objects:  46% (60/129)\n" +
                "Compressing objects:  47% (61/129)\n" +
                "Compressing objects:  48% (62/129)\n" +
                "Compressing objects:  49% (64/129)\n" +
                "Compressing objects:  50% (65/129)\n" +
                "Compressing objects:  51% (66/129)\n" +
                "Compressing objects:  52% (68/129)\n" +
                "Compressing objects:  53% (69/129)\n" +
                "Compressing objects:  54% (70/129)\n" +
                "Compressing objects:  55% (71/129)\n" +
                "Compressing objects:  56% (73/129)\n" +
                "Compressing objects:  57% (74/129)\n" +
                "Compressing objects:  58% (75/129)\n" +
                "Compressing objects:  59% (77/129)\n" +
                "Compressing objects:  60% (78/129)\n" +
                "Compressing objects:  61% (79/129)\n" +
                "Compressing objects:  62% (80/129)\n" +
                "Compressing objects:  63% (82/129)\n" +
                "Compressing objects:  64% (83/129)\n" +
                "Compressing objects:  65% (84/129)\n" +
                "Compressing objects:  66% (86/129)\n" +
                "Compressing objects:  67% (87/129)\n" +
                "Compressing objects:  68% (88/129)\n" +
                "Compressing objects:  69% (90/129)\n" +
                "Compressing objects:  70% (91/129)\n" +
                "Compressing objects:  71% (92/129)\n" +
                "Compressing objects:  72% (93/129)\n" +
                "Compressing objects:  73% (95/129)\n" +
                "Compressing objects:  74% (96/129)\n" +
                "Compressing objects:  75% (97/129)\n" +
                "Compressing objects:  76% (99/129)\n" +
                "Compressing objects:  77% (100/129)\n" +
                "Compressing objects:  78% (101/129)\n" +
                "Compressing objects:  79% (102/129)\n" +
                "Compressing objects:  80% (104/129)\n" +
                "Compressing objects:  81% (105/129)\n" +
                "Compressing objects:  82% (106/129)\n" +
                "Compressing objects:  83% (108/129)\n" +
                "Compressing objects:  84% (109/129)\n" +
                "Compressing objects:  85% (110/129)\n" +
                "Compressing objects:  86% (111/129)\n" +
                "Compressing objects:  87% (113/129)\n" +
                "Compressing objects:  88% (114/129)\n" +
                "Compressing objects:  89% (115/129)\n" +
                "Compressing objects:  90% (117/129)\n" +
                "Compressing objects:  91% (118/129)\n" +
                "Compressing objects:  92% (119/129)\n" +
                "Compressing objects:  93% (120/129)\n" +
                "Compressing objects:  94% (122/129)\n" +
                "Compressing objects:  95% (123/129)\n" +
                "Compressing objects:  96% (124/129)\n" +
                "Compressing objects:  97% (126/129)\n" +
                "Compressing objects:  98% (127/129)\n" +
                "Compressing objects:  99% (128/129)\n" +
                "Compressing objects: 100% (129/129)\n" +
                "Compressing objects: 100% (129/129), done.\n" +
                "Writing objects:   0% (1/136)\n" +
                "Writing objects:   1% (2/136)\n" +
                "Writing objects:   2% (3/136)\n" +
                "Writing objects:   3% (5/136)\n" +
                "Writing objects:   4% (6/136)\n" +
                "Writing objects:   5% (7/136)\n" +
                "Writing objects:   6% (9/136)\n" +
                "Writing objects:   7% (10/136)\n" +
                "Writing objects:   8% (12/136)\n" +
                "Writing objects:   9% (13/136)\n" +
                "Writing objects:  10% (14/136)\n" +
                "Writing objects:  11% (15/136)\n" +
                "Writing objects:  12% (17/136)\n" +
                "Writing objects:  13% (18/136)\n" +
                "Writing objects:  14% (20/136)\n" +
                "Writing objects:  15% (21/136)\n" +
                "Writing objects:  16% (22/136)\n" +
                "Writing objects:  17% (24/136)\n" +
                "Writing objects:  18% (25/136)\n" +
                "Writing objects:  19% (26/136)\n" +
                "Writing objects:  20% (28/136)\n" +
                "Writing objects:  21% (29/136)\n" +
                "Writing objects:  22% (30/136)\n" +
                "Writing objects:  23% (32/136)\n" +
                "Writing objects:  24% (33/136)\n" +
                "Writing objects:  25% (34/136)\n" +
                "Writing objects:  26% (36/136)\n" +
                "Writing objects:  27% (37/136)\n" +
                "Writing objects:  28% (39/136)\n" +
                "Writing objects:  29% (40/136)\n" +
                "Writing objects:  30% (41/136)\n" +
                "Writing objects:  31% (43/136)\n" +
                "Writing objects:  32% (44/136)\n" +
                "Writing objects:  33% (45/136)\n" +
                "Writing objects:  34% (47/136)\n" +
                "Writing objects:  35% (48/136)\n" +
                "Writing objects:  36% (49/136)\n" +
                "Writing objects:  37% (51/136)\n" +
                "Writing objects:  38% (52/136)\n" +
                "Writing objects:  39% (54/136)\n" +
                "Writing objects:  40% (55/136)\n" +
                "Writing objects:  41% (56/136)\n" +
                "Writing objects:  42% (58/136)\n" +
                "Writing objects:  43% (59/136)\n" +
                "Writing objects:  44% (60/136)\n" +
                "Writing objects:  45% (62/136)\n" +
                "Writing objects:  46% (63/136)\n" +
                "Writing objects:  47% (64/136)\n" +
                "Writing objects:  48% (66/136)\n" +
                "Writing objects:  49% (67/136)\n" +
                "Writing objects:  50% (68/136)\n" +
                "Writing objects:  51% (70/136)\n" +
                "Writing objects:  52% (71/136)\n" +
                "Writing objects:  53% (73/136)\n" +
                "Writing objects:  54% (74/136)\n" +
                "Writing objects:  55% (75/136)\n" +
                "Writing objects:  56% (77/136)\n" +
                "Writing objects:  57% (78/136)\n" +
                "Writing objects:  58% (79/136)\n" +
                "Writing objects:  59% (81/136)\n" +
                "Writing objects:  60% (82/136)\n" +
                "Writing objects:  61% (83/136)\n" +
                "Writing objects:  62% (85/136)\n" +
                "Writing objects:  63% (86/136)\n" +
                "Writing objects:  64% (88/136)\n" +
                "Writing objects:  65% (89/136)\n" +
                "Writing objects:  66% (90/136)\n" +
                "Writing objects:  67% (92/136)\n" +
                "Writing objects:  68% (93/136)\n" +
                "Writing objects:  69% (94/136)\n" +
                "Writing objects:  70% (96/136)\n" +
                "Writing objects:  71% (97/136)\n" +
                "Writing objects:  72% (98/136)\n" +
                "Writing objects:  73% (100/136)\n" +
                "Writing objects:  74% (101/136)\n" +
                "Writing objects:  75% (102/136)\n" +
                "Writing objects:  76% (104/136)\n" +
                "Writing objects:  77% (105/136)\n" +
                "Writing objects:  78% (107/136)\n" +
                "Writing objects:  79% (108/136)\n" +
                "error: RPC failed; HTTP 400 curl 22 The requested URL returned error: 400\n" +
                "send-pack: unexpected disconnect while reading sideband packet\n" +
                "Writing objects:  80% (109/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  81% (111/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  83% (113/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  84% (115/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  85% (116/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  86% (117/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  87% (119/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  88% (120/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  89% (122/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  90% (123/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  91% (124/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  92% (126/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  93% (127/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  94% (128/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  95% (130/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  96% (131/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  97% (132/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  98% (134/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects:  99% (135/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects: 100% (136/136), 1.07 MiB | 1.75 MiB/s\n" +
                "Writing objects: 100% (136/136), 2.94 MiB | 4.33 MiB/s, done.\n" +
                "Total 136 (delta 14), reused 0 (delta 0), pack-reused 0\n" +
                "fatal: the remote end hung up unexpectedly\n" +
                "Done\n" +
                "19:12:50.950: [ob] git -c credential.helper= -c core.quotepath=false -c log.showSignature=false push --progress --porcelain origin refs/heads/main:main\n" +
                "Enumerating objects: 138, done.\n" +
                "Counting objects:   0% (1/138)\n" +
                "Counting objects:   1% (2/138)\n" +
                "Counting objects:   2% (3/138)\n" +
                "Counting objects:   3% (5/138)\n" +
                "Counting objects:   4% (6/138)\n" +
                "Counting objects:   5% (7/138)\n" +
                "Counting objects:   6% (9/138)\n" +
                "Counting objects:   7% (10/138)\n" +
                "Counting objects:   8% (12/138)\n" +
                "Counting objects:   9% (13/138)\n" +
                "Counting objects:  10% (14/138)\n" +
                "Counting objects:  11% (16/138)\n" +
                "Counting objects:  12% (17/138)\n" +
                "Counting objects:  13% (18/138)\n" +
                "Counting objects:  14% (20/138)\n" +
                "Counting objects:  15% (21/138)\n" +
                "Counting objects:  16% (23/138)\n" +
                "Counting objects:  17% (24/138)\n" +
                "Counting objects:  18% (25/138)\n" +
                "Counting objects:  19% (27/138)\n" +
                "Counting objects:  20% (28/138)\n" +
                "Counting objects:  21% (29/138)\n" +
                "Counting objects:  22% (31/138)\n" +
                "Counting objects:  23% (32/138)\n" +
                "Counting objects:  24% (34/138)\n" +
                "Counting objects:  25% (35/138)\n" +
                "Counting objects:  26% (36/138)\n" +
                "Counting objects:  27% (38/138)\n" +
                "Counting objects:  28% (39/138)\n" +
                "Counting objects:  29% (41/138)\n" +
                "Counting objects:  30% (42/138)\n" +
                "Counting objects:  31% (43/138)\n" +
                "Counting objects:  32% (45/138)\n" +
                "Counting objects:  33% (46/138)\n" +
                "Counting objects:  34% (47/138)\n" +
                "Counting objects:  35% (49/138)\n" +
                "Counting objects:  36% (50/138)\n" +
                "Counting objects:  37% (52/138)\n" +
                "Counting objects:  38% (53/138)\n" +
                "Counting objects:  39% (54/138)\n" +
                "Counting objects:  40% (56/138)\n" +
                "Counting objects:  41% (57/138)\n" +
                "Counting objects:  42% (58/138)\n" +
                "Counting objects:  43% (60/138)\n" +
                "Counting objects:  44% (61/138)\n" +
                "Counting objects:  45% (63/138)\n" +
                "Counting objects:  46% (64/138)\n" +
                "Counting objects:  47% (65/138)\n" +
                "Counting objects:  48% (67/138)\n" +
                "Counting objects:  49% (68/138)\n" +
                "Counting objects:  50% (69/138)\n" +
                "Counting objects:  51% (71/138)\n" +
                "Counting objects:  52% (72/138)\n" +
                "Counting objects:  53% (74/138)\n" +
                "Counting objects:  54% (75/138)\n" +
                "Counting objects:  55% (76/138)\n" +
                "Counting objects:  56% (78/138)\n" +
                "Counting objects:  57% (79/138)\n" +
                "Counting objects:  58% (81/138)\n" +
                "Counting objects:  59% (82/138)\n" +
                "Counting objects:  60% (83/138)\n" +
                "Counting objects:  61% (85/138)\n" +
                "Counting objects:  62% (86/138)\n" +
                "Counting objects:  63% (87/138)\n" +
                "Counting objects:  64% (89/138)\n" +
                "Counting objects:  65% (90/138)\n" +
                "Counting objects:  66% (92/138)\n" +
                "Counting objects:  67% (93/138)\n" +
                "Counting objects:  68% (94/138)\n" +
                "Counting objects:  69% (96/138)\n" +
                "Counting objects:  70% (97/138)\n" +
                "Counting objects:  71% (98/138)\n" +
                "Counting objects:  72% (100/138)\n" +
                "Counting objects:  73% (101/138)\n" +
                "Counting objects:  74% (103/138)\n" +
                "Counting objects:  75% (104/138)\n" +
                "Counting objects:  76% (105/138)\n" +
                "Counting objects:  77% (107/138)\n" +
                "Counting objects:  78% (108/138)\n" +
                "Counting objects:  79% (110/138)\n" +
                "Counting objects:  80% (111/138)\n" +
                "Counting objects:  81% (112/138)\n" +
                "Counting objects:  82% (114/138)\n" +
                "Counting objects:  83% (115/138)\n" +
                "Counting objects:  84% (116/138)\n" +
                "Counting objects:  85% (118/138)\n" +
                "Counting objects:  86% (119/138)\n" +
                "Counting objects:  87% (121/138)\n" +
                "Counting objects:  88% (122/138)\n" +
                "Counting objects:  89% (123/138)\n" +
                "Counting objects:  90% (125/138)\n" +
                "Counting objects:  91% (126/138)\n" +
                "Counting objects:  92% (127/138)\n" +
                "Counting objects:  93% (129/138)\n" +
                "Counting objects:  94% (130/138)\n" +
                "Counting objects:  95% (132/138)\n" +
                "Counting objects:  96% (133/138)\n" +
                "Counting objects:  97% (134/138)\n" +
                "Counting objects:  98% (136/138)\n" +
                "Counting objects:  99% (137/138)\n" +
                "Counting objects: 100% (138/138)\n" +
                "Counting objects: 100% (138/138), done.\n" +
                "Delta compression using up to 8 threads\n" +
                "Compressing objects:   0% (1/129)\n" +
                "Compressing objects:   1% (2/129)\n" +
                "Compressing objects:   2% (3/129)\n" +
                "Compressing objects:   3% (4/129)\n" +
                "Compressing objects:   4% (6/129)\n" +
                "Compressing objects:   5% (7/129)\n" +
                "Compressing objects:   6% (8/129)\n" +
                "Compressing objects:   7% (10/129)\n" +
                "Compressing objects:   8% (11/129)\n" +
                "Compressing objects:   9% (12/129)\n" +
                "Compressing objects:  10% (13/129)\n" +
                "Compressing objects:  11% (15/129)\n" +
                "Compressing objects:  12% (16/129)\n" +
                "Compressing objects:  13% (17/129)\n" +
                "Compressing objects:  14% (19/129)\n" +
                "Compressing objects:  15% (20/129)\n" +
                "Compressing objects:  16% (21/129)\n" +
                "Compressing objects:  17% (22/129)\n" +
                "Compressing objects:  18% (24/129)\n" +
                "Compressing objects:  19% (25/129)\n" +
                "Compressing objects:  20% (26/129)\n" +
                "Compressing objects:  21% (28/129)\n" +
                "Compressing objects:  22% (29/129)\n" +
                "Compressing objects:  23% (30/129)\n" +
                "Compressing objects:  24% (31/129)\n" +
                "Compressing objects:  25% (33/129)\n" +
                "Compressing objects:  26% (34/129)\n" +
                "Compressing objects:  27% (35/129)\n" +
                "Compressing objects:  28% (37/129)\n" +
                "Compressing objects:  29% (38/129)\n" +
                "Compressing objects:  30% (39/129)\n" +
                "Compressing objects:  31% (40/129)\n" +
                "Compressing objects:  32% (42/129)\n" +
                "Compressing objects:  33% (43/129)\n" +
                "Compressing objects:  34% (44/129)\n" +
                "Compressing objects:  35% (46/129)\n" +
                "Compressing objects:  36% (47/129)\n" +
                "Compressing objects:  37% (48/129)\n" +
                "Compressing objects:  38% (50/129)\n" +
                "Compressing objects:  39% (51/129)\n" +
                "Compressing objects:  40% (52/129)\n" +
                "Compressing objects:  41% (53/129)\n" +
                "Compressing objects:  42% (55/129)\n" +
                "Compressing objects:  43% (56/129)\n" +
                "Compressing objects:  44% (57/129)\n" +
                "Compressing objects:  45% (59/129)\n" +
                "Compressing objects:  46% (60/129)\n" +
                "Compressing objects:  47% (61/129)\n" +
                "Compressing objects:  48% (62/129)\n" +
                "Compressing objects:  49% (64/129)\n" +
                "Compressing objects:  50% (65/129)\n" +
                "Compressing objects:  51% (66/129)\n" +
                "Compressing objects:  52% (68/129)\n" +
                "Compressing objects:  53% (69/129)\n" +
                "Compressing objects:  54% (70/129)\n" +
                "Compressing objects:  55% (71/129)\n" +
                "Compressing objects:  56% (73/129)\n" +
                "Compressing objects:  57% (74/129)\n" +
                "Compressing objects:  58% (75/129)\n" +
                "Compressing objects:  59% (77/129)\n" +
                "Compressing objects:  60% (78/129)\n" +
                "Compressing objects:  61% (79/129)\n" +
                "Compressing objects:  62% (80/129)\n" +
                "Compressing objects:  63% (82/129)\n" +
                "Compressing objects:  64% (83/129)\n" +
                "Compressing objects:  65% (84/129)\n" +
                "Compressing objects:  66% (86/129)\n" +
                "Compressing objects:  67% (87/129)\n" +
                "Compressing objects:  68% (88/129)\n" +
                "Compressing objects:  69% (90/129)\n" +
                "Compressing objects:  70% (91/129)\n" +
                "Compressing objects:  71% (92/129)\n" +
                "Compressing objects:  72% (93/129)\n" +
                "Compressing objects:  73% (95/129)\n" +
                "Compressing objects:  74% (96/129)\n" +
                "Compressing objects:  75% (97/129)\n" +
                "Compressing objects:  76% (99/129)\n" +
                "Compressing objects:  77% (100/129)\n" +
                "Compressing objects:  78% (101/129)\n" +
                "Compressing objects:  79% (102/129)\n" +
                "Compressing objects:  80% (104/129)\n" +
                "Compressing objects:  81% (105/129)\n" +
                "Compressing objects:  82% (106/129)\n" +
                "Compressing objects:  83% (108/129)\n" +
                "Compressing objects:  84% (109/129)\n" +
                "Compressing objects:  85% (110/129)\n" +
                "Compressing objects:  86% (111/129)\n" +
                "Compressing objects:  87% (113/129)\n" +
                "Compressing objects:  88% (114/129)\n" +
                "Compressing objects:  89% (115/129)\n" +
                "Compressing objects:  90% (117/129)\n" +
                "Compressing objects:  91% (118/129)\n" +
                "Compressing objects:  92% (119/129)\n" +
                "Compressing objects:  93% (120/129)\n" +
                "Compressing objects:  94% (122/129)\n" +
                "Compressing objects:  95% (123/129)\n" +
                "Compressing objects:  96% (124/129)\n" +
                "Compressing objects:  97% (126/129)\n" +
                "Compressing objects:  98% (127/129)\n" +
                "Compressing objects:  99% (128/129)\n" +
                "Compressing objects: 100% (129/129)\n" +
                "Compressing objects: 100% (129/129), done.\n" +
                "Writing objects:   0% (1/136)\n" +
                "Writing objects:   1% (2/136)\n" +
                "Writing objects:   2% (3/136)\n" +
                "Writing objects:   3% (5/136)\n" +
                "Writing objects:   4% (6/136)\n" +
                "Writing objects:   5% (7/136)\n" +
                "Writing objects:   6% (9/136)\n" +
                "Writing objects:   7% (10/136)\n" +
                "Writing objects:   8% (12/136)\n" +
                "Writing objects:   9% (13/136)\n" +
                "Writing objects:  10% (14/136)\n" +
                "Writing objects:  11% (15/136)\n" +
                "Writing objects:  12% (17/136)\n" +
                "Writing objects:  13% (18/136)\n" +
                "Writing objects:  14% (20/136)\n" +
                "Writing objects:  15% (21/136)\n" +
                "Writing objects:  16% (22/136)\n" +
                "Writing objects:  17% (24/136)\n" +
                "Writing objects:  18% (25/136)\n" +
                "Writing objects:  19% (26/136)\n" +
                "Writing objects:  20% (28/136)\n" +
                "Writing objects:  21% (29/136)\n" +
                "Writing objects:  22% (30/136)\n" +
                "Writing objects:  23% (32/136)\n" +
                "Writing objects:  24% (33/136)\n" +
                "Writing objects:  25% (34/136)\n" +
                "Writing objects:  26% (36/136)\n" +
                "Writing objects:  27% (37/136)\n" +
                "Writing objects:  28% (39/136)\n" +
                "Writing objects:  29% (40/136)\n" +
                "Writing objects:  30% (41/136)\n" +
                "Writing objects:  31% (43/136)\n" +
                "Writing objects:  32% (44/136)\n" +
                "Writing objects:  33% (45/136)\n" +
                "Writing objects:  34% (47/136)\n" +
                "Writing objects:  35% (48/136)\n" +
                "Writing objects:  36% (49/136)\n" +
                "Writing objects:  37% (51/136)\n" +
                "Writing objects:  38% (52/136)\n" +
                "Writing objects:  39% (54/136)\n" +
                "Writing objects:  40% (55/136)\n" +
                "Writing objects:  41% (56/136)\n" +
                "Writing objects:  42% (58/136)\n" +
                "Writing objects:  43% (59/136)\n" +
                "Writing objects:  44% (60/136)\n" +
                "Writing objects:  45% (62/136)\n" +
                "Writing objects:  46% (63/136)\n" +
                "Writing objects:  47% (64/136)\n" +
                "Writing objects:  48% (66/136)\n" +
                "Writing objects:  49% (67/136)\n" +
                "Writing objects:  50% (68/136)\n" +
                "Writing objects:  51% (70/136)\n" +
                "Writing objects:  52% (71/136)\n" +
                "Writing objects:  53% (73/136)\n" +
                "Writing objects:  54% (74/136)\n" +
                "Writing objects:  55% (75/136)\n" +
                "Writing objects:  56% (77/136)\n" +
                "Writing objects:  57% (78/136)\n" +
                "Writing objects:  58% (79/136)\n" +
                "Writing objects:  59% (81/136)\n" +
                "Writing objects:  60% (82/136)\n" +
                "Writing objects:  61% (83/136)\n" +
                "Writing objects:  62% (85/136)\n" +
                "Writing objects:  63% (86/136)\n" +
                "Writing objects:  64% (88/136)\n" +
                "Writing objects:  65% (89/136)\n" +
                "Writing objects:  66% (90/136)\n" +
                "Writing objects:  67% (92/136)\n" +
                "Writing objects:  68% (93/136)\n" +
                "Writing objects:  69% (94/136)\n" +
                "Writing objects:  70% (96/136)\n" +
                "Writing objects:  71% (97/136)\n" +
                "Writing objects:  72% (98/136)\n" +
                "Writing objects:  73% (100/136)\n" +
                "Writing objects:  74% (101/136)\n" +
                "Writing objects:  75% (102/136)\n" +
                "Writing objects:  76% (104/136)\n" +
                "Writing objects:  77% (105/136)\n" +
                "Writing objects:  78% (107/136)\n" +
                "Writing objects:  79% (108/136)\n" +
                "error: RPC failed; HTTP 400 curl 22 The requested URL returned error: 400\n" +
                "send-pack: unexpected disconnect while reading sideband packet\n" +
                "Writing objects:  80% (109/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  81% (111/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  83% (113/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  84% (115/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  85% (116/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  86% (117/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  87% (119/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  88% (120/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  89% (122/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  90% (123/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  91% (124/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  92% (126/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  93% (127/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  94% (128/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  95% (130/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  96% (131/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  97% (132/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  98% (134/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects:  99% (135/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects: 100% (136/136), 1.10 MiB | 2.12 MiB/s\n" +
                "Writing objects: 100% (136/136), 2.94 MiB | 5.04 MiB/s, done.\n" +
                "Total 136 (delta 14), reused 0 (delta 0), pack-reused 0\n" +
                "fatal: the remote end hung up unexpectedly\n" +
                "Done\n",
              email: "artemflood@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "вул. Шота Руставелі 13",
                addressLocality: "Львів",
                addressCountry: "UA",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "49.8397",
                longitude: "24.0297",
              },
              openingHours: ["Mo-Fr 09:00-18:00", "Sa 10:00-16:00"],
              priceRange: "$550-$1500",
              serviceArea: {
                "@type": "City",
                name: "Львів",
              },
            }),
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
