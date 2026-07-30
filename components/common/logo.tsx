import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/logo.svg"
      height={40}
      width={40}
      alt="logo"
      className="w-30 mt-2"
      loading="eager"
      style={{ width: "70px", height: "auto" }}
    />
  );
}
