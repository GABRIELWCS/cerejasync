import { ImageUpload } from "../ImageUpload";

type Props = {
  dealership: {
    logo: string | null;
    hero_image: string | null;
  };

  settings: {
    banner_image: string | null;
  };

  setLogo: (file: File | null) => void;
  setHero: (file: File | null) => void;
  setBanner: (file: File | null) => void;
};

export function BrandingSettings({
  dealership,
  settings,
  setLogo,
  setHero,
  setBanner,
}: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
      <h2 className="text-xl font-bold">
        Identidade Visual
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Personalize a aparência da sua concessionária.
      </p>

      <div className="mt-6 space-y-10">
        {/* Logo */}
        <div>
          <ImageUpload
            label="Logo"
            currentImage={dealership.logo}
            onSelect={setLogo}
          />

          <p className="mt-2 text-sm text-gray-500">
            💡 <strong>Dica:</strong> Utilize uma logo com fundo transparente.
            Caso sua logo possua fundo branco, solicite a uma IA que remova o fundo para obter um resultado mais profissional.
          </p>
        </div>

        {/* Hero */}
        <div>
          <ImageUpload
            label="Imagem Hero"
            currentImage={dealership.hero_image}
            onSelect={setHero}
          />

          <p className="mt-2 text-sm text-gray-500">
            💡 <strong>Dica:</strong> Utilize apenas uma imagem de fundo.
            Evite adicionar textos, logotipos ou botões, pois essas informações serão inseridas automaticamente pelo CerejaSync.
          </p>
        </div>

        {/* Banner */}
        <div>
          <ImageUpload
            label="Banner"
            currentImage={settings.banner_image}
            onSelect={setBanner}
          />

          <p className="mt-2 text-sm text-gray-500">
            💡 <strong>Dica:</strong> Utilize uma imagem horizontal em alta resolução.
            Evite inserir textos na própria imagem para manter a melhor aparência.
          </p>
        </div>
      </div>
    </div>
  );
}