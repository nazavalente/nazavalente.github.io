export function BrandMark() {
  return <img className="brand-mark" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`} width="38" height="38" alt="" />;
}
