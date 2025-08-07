'use client';

import { useState, useActionState } from 'react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import MDEditor from '@uiw/react-md-editor';
import { Button } from './ui/button';
import { Send } from 'lucide-react';

const CreateForm = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pitch, setPitch] = useState('');

  const handleFormSubmit = ()=>{

  }

  const [state, formAction, isPending] = useActionState(handleFormSubmit, {error:'',status:'INITIAL'}, permalink?);



  return (
    <form action={() => {}} className='startup-form'>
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
