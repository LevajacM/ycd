import { auth } from '@/auth';
import CreateForm from '@/components/CreateForm';
import { redirect } from 'next/navigation';

const CreatePage = async () => {
  const session = await auth();

  if (!session) redirect('/');

  return (
    <>
      <section className='pink_container !min-h-[230px]'>
        <h1 className='heading'>Submit your startup</h1>
      </section>

      <CreateForm />
    </>
  );
};

export default CreatePage;
