export type Course = {
  id: string
  code: string
  title: string
  status: "Enrolling · Jan 2027" | "Coming Next" | "Planned"
  duration: string
  hours: number
  format: string
  price: string
  earlyBird?: string
  summary: string
  highlights: string[]
}

export type Bundle = {
  name: string
  regularPrice: string
  bundlePrice: string
  savings: string
}

export const courses: Course[] = [
  {
    id: "blockchain-fundamentals",
    code: "01",
    title: "Blockchain Fundamentals",
    status: "Enrolling · Jan 2027",
    duration: "10 javë · 20 seanca",
    hours: 40,
    format: "100% Online · Teori + Lab",
    price: "350 €",
    earlyBird: "297.50 € Early Bird",
    summary:
      "Nga kriptografia dhe UTXO te Solidity, OpenZeppelin, siguria e smart contracts dhe deploy në testnet — me platformën tonë interaktive të laboratorëve.",
    highlights: [
      "9 mjete interaktive live (SHA-256, Mining, Merkle, UTXO, EIP-1559, EVM ABI)",
      "Solidity I & II, Ownable, Escrow, ERC-20 në Sepolia",
      "Certifikatë Standard (≥50%) ose Polygon Verified Honors (≥80%)",
    ],
  },
  {
    id: "fintech-blockchain",
    code: "02",
    title: "FinTech & Blockchain",
    status: "Coming Next",
    duration: "6 javë · 12 seanca",
    hours: 24,
    format: "100% Online · Teori + Lab",
    price: "250 €",
    earlyBird: "150 € për Alumni",
    summary:
      "Pagesat digjitale, open banking (PSD2), stablecoins, CBDC, DeFi (AMM & lending), tokenizimi RWA, KYC/AML dhe kuadri MiCA.",
    highlights: [
      "Analizë e transaksioneve stablecoin & protokolleve DeFi",
      "Simulim tokenizimi me ERC-721 dhe ERC-1155",
      "Arkitekturë e plotë e një prototipi FinTech në provimin final",
    ],
  },
  {
    id: "aws-cloud",
    code: "03",
    title: "AWS Cloud",
    status: "Planned",
    duration: "10 javë · 20 seanca",
    hours: 40,
    format: "100% Online · Teori + Lab",
    price: "400 €",
    earlyBird: "340 € Early Bird",
    summary:
      "Infrastruktura AWS nga baza te produksioni: EC2, S3, VPC, IAM, RDS, Docker, GitHub Actions CI/CD dhe arkitektura Blockchain në Cloud.",
    highlights: [
      "VPC, Security Groups, IAM least privilege & MFA",
      "Deploy i aplikacioneve web, Load Balancer & CloudWatch",
      "GitHub Actions CI/CD me security scanning & secrets",
    ],
  },
]

export const bundles: Bundle[] = [
  {
    name: "Blockchain + FinTech",
    regularPrice: "500 €",
    bundlePrice: "450 €",
    savings: "Kursen 50 €",
  },
  {
    name: "Blockchain + AWS",
    regularPrice: "750 €",
    bundlePrice: "700 €",
    savings: "Kursen 50 €",
  },
  {
    name: "Të tre programet",
    regularPrice: "1,000 €",
    bundlePrice: "850 €",
    savings: "Kursen 150 €",
  },
]
