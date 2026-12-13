import Guide from '@/components/cinema/Guide';
import Hero from '@/components/cinema/Hero';
import Shell from '@/components/cinema/Shell';
import SelectedWork from '@/components/cinema/SelectedWork';
import { FAQ, Offers, ProofBar } from '@/components/cinema/Sales';
import { CaseFiles, Contact, Process, Voices } from '@/components/cinema/Sections';

/** Order follows a client's questions: can you do my project, does it work, what do I get, how do we start. */
const Index = () => (
  <Shell title="Anand Chowdari | Retention Video Editor & Motion Designer">
    <Hero />
    <Guide />
    <SelectedWork />
    <ProofBar />
    <CaseFiles />
    <Offers />
    <Process />
    <Voices />
    <FAQ />
    <Contact />
  </Shell>
);

export default Index;
