'use client';

import { useState, useActionState } from 'react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import MDEditor from '@uiw/react-md-editor';
import { Button } from './ui/button';
import { Send } from 'lucide-react';
import { formSchema } from '@/lib/validation';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { createIdea } from '@/lib/actions';

const CreateForm = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pitch, setPitch] = useState('');
  const { toast } = useToast();
  const router = useRouter();

  const handleFormSubmit = async (prevState: any, formData: FormData) => {
    try {
      const formValues = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        category: formData.get('category') as string,
        link: formData.get('link') as string,
        pitch,
      };

      await formSchema.parseAsync(formValues);

      // console.log(formValues);

      const result = await createIdea(prevState, formData, pitch);

      console.log(result);

      if (result.status === 'SUCCESS') {
        toast({
          title: 'Success',
          description: 'Form submitted successfully',
          variant: 'default',
        });

        router.push(`/startup/${result._id}`);
      }

      return result;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = error.flatten().fieldErrors;

        setErrors(fieldErrors as unknown as Record<string, string>);

        toast({
          title: 'Error',
          description: 'Please check your inputs and try again',
          variant: 'destructive',
        });

        return { ...prevState, error: 'Validation failed', status: 'ERROR' };
      }

      toast({
        title: 'Error',
        description: 'An unexpected error has occurred',
        variant: 'destructive',
      });

      return {
        ...prevState,
        error: 'An unexpected error has occurred',
        status: 'ERROR',
      };
    }
    // finally {
    // }
  };

  const [state, formAction, isPending] = useActionState(handleFormSubmit, {
    error: '',
    status: 'INITIAL',
  });

  return (
    <form action={formAction} className='startup-form'>
      {/* title input */}
      <div>
        <label htmlFor='title' className='startup-form_label'>
          Title
        </label>
        <Input
          id='title'
          name='title'
          className='startup-form_input'
          required
          placeholder='Startup title'
        />
        {errors.title && <p className='startup-form_error'>{errors.title}</p>}
      </div>
      {/* description input */}
      <div>
        <label htmlFor='description' className='startup-form_label'>
          Description
        </label>
        <Textarea
          id='description'
          name='description'
          className='startup-form_textarea'
          required
          placeholder='Startup description'
        />
        {errors.description && (
          <p className='startup-form_error'>{errors.description}</p>
        )}
      </div>
      {/* category input */}
      <div>
        <label htmlFor='category' className='startup-form_label'>
          Category
        </label>
        <Input
          id='category'
          name='category'
          className='startup-form_input'
          required
          placeholder='Startup category'
        />
        {errors.category && (
          <p className='startup-form_error'>{errors.category}</p>
        )}
      </div>
      {/* image link input */}
      <div>
        <label htmlFor='title' className='startup-form_label'>
          Image URL
        </label>
        <Input
          id='link'
          name='link'
          className='startup-form_input'
          required
          placeholder='Startup image URL'
        />
        {errors.link && <p className='startup-form_error'>{errors.link}</p>}
      </div>
      {/* pitch input*/}
      <div data-color-mode='light'>
        <label htmlFor='pitch' className='startup-form_label'>
          Pitch
        </label>

        <MDEditor
          value={pitch}
          onChange={(value) => setPitch(value as string)}
          id='pitch'
          preview='edit'
          height={300}
          style={{ borderRadius: 15, overflow: 'hidden' }}
          textareaProps={{ placeholder: 'Describe your idea...' }}
          previewOptions={{ disallowedElements: ['style'] }}
        />
        {errors.pitch && <p className='startup-form_error'>{errors.pitch}</p>}
      </div>

      {/* button submit */}
      <Button
        type='submit'
        className='startup-form_btn text-white'
        disabled={isPending}
      >
        {isPending ? 'Submitting...' : 'Submit'} <Send className='size-6' />
      </Button>
    </form>
  );
};

export default CreateForm;
