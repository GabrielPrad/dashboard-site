import { Helmet } from 'react-helmet-async'
import { Button } from '../../components/ui/button'
import { Label } from '../../components/ui/label'
import { Input } from '../../components/ui/input'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'

const signInForm = z.object({
  email: z.string().email()
})

type SingInForm = z.infer<typeof signInForm>

export function SignIn() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm()

  async function handleSingIn(data: SingInForm) {
    try {
      console.log(data);
      
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast.success('Link de login enviado para o seu e-mail', {
        action: {
          label: 'Reenviar',
          onClick: () => {handleSingIn(data)},
        },
      })
    } catch {
      toast.error('Informe um e-mail válido!')
    }
  }

  return (
    <>
      <Helmet title='SignIn' />
      <div className='p-8'>
        <Button variant='link' asChild className='absolute right-8 top-8'>
          <Link to={"/auth/sign-up"} className='' >
            Novo estabelecimento
          </Link>
        </Button>
        

        <div className='w-[350px] flex flex-col justify-center gap-6'>
          <div className='flex flex-col gap-2 text-center'>
            <h1 className='text-2xl font-semibold tracking-tight'>
              Acessar painel
            </h1>
            <p className='text-sm text-muted-foreground'>Acompanhe suas vendas: </p>
          </div>

          <form className='space-y-4' onSubmit={handleSubmit(handleSingIn)}>
            <div className='space-y-2'> 
              <Label htmlFor='email'>Seu e-mail</Label>
              <Input id='email' type='email' {...register('email')} />
            </div>

            <Button className='w-full' type='submit' disabled={isSubmitting} >Acessar</Button>
          </form>
        </div>
      </div>
    </>
  )
}