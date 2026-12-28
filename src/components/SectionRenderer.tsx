import { useContent } from '../context/ContentContext';
import { About } from './About';
import { Awards } from './Awards';
import { Capabilities } from './Capabilities';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { Hero } from './Hero';
import { Organizations } from './Organizations';
import { Trainings } from './Trainings';
import { WorkGallery } from './WorkGallery';

export function SectionRenderer() {
  const { content } = useContent();

  const orderedVisible = [...content.sections]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {orderedVisible.map((section) => {
        switch (section.id) {
          case 'hero':
            return <Hero key={section.id} />;
          case 'work':
            return <WorkGallery key={section.id} />;
          case 'what-i-can-do':
            return <Capabilities key={section.id} />;
          case 'about':
            return <About key={section.id} />;
          case 'experience':
            return <Experience key={section.id} />;
          case 'organizations':
            return <Organizations key={section.id} />;
          case 'trainings':
            return <Trainings key={section.id} />;
          case 'awards':
            return <Awards key={section.id} />;
          case 'contact':
            return <Contact key={section.id} />;
          default:
            return null;
        }
      })}
    </>
  );
}
