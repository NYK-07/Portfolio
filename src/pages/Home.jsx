import GlitchName from '../components/GlitchName';
import { site } from '../config/siteConfig';

export default function Home() {
  return (
    <div className="home-center">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <p>Hi, I’m {site.title.toLowerCase()} !</p>
      <GlitchName />
      <p className="intro">{site.intro}</p>
    </div>
  );
}
