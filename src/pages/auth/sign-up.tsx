import { Helmet } from 'react-helmet-async'
import { Button } from '../../components/ui/button'
import { Label } from '../../components/ui/label'
import { Input } from '../../components/ui/input'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { toast } from 'sonner'
import { Link, useNavigate } from 'react-router-dom'

const signUpForm = z.object({
  restaurantName: z.string(),
  managerName: z.string(),
  phone: z.string(),
  email: z.string().email()
})

type SingInForm = z.infer<typeof signUpForm>

export function SignUp() {
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { isSubmitting } } = useForm()

  async function handleSingIn(data: SingInForm) {
    try {
      console.log(data);
      
      await new Promise((resolve) => setTimeout(resolve, 2000))

     toast.success('Cadastrado com sucesso!', {
      action: {
        label: 'Login',
        onClick: () => navigate('/auth/sign-in')
      }
     })
    } catch {
      toast.error('Informe um e-mail válido!')
    }
  }

  return (
    <>
      <Helmet title='Cadastro' />
      <div className='p-8'>
        <Button variant='link' asChild className='absolute right-8 top-8'>
          <Link to={"/auth/sign-in"} className='' >
            Fazer Login
          </Link>
        </Button>

        <div className='w-[350px] flex flex-col justify-center gap-6'>
          <div className='flex flex-col gap-2 text-center'>
            <h1 className='text-2xl font-semibold tracking-tight'>
              Criar conta
            </h1>
            <p className='text-sm text-muted-foreground'>Comece suas vendas! </p>
          </div>

          <form className='space-y-4' onSubmit={handleSubmit(handleSingIn)}>
            <div className='space-y-2'> 
              <Label htmlFor='restaurantName'>Nome do estabelecimento</Label>
              <Input id='restaurantName' type='text' {...register('restaurantName')} />
            </div>

            <div className='space-y-2'> 
              <Label htmlFor='managerName'>Seu nome</Label>
              <Input id='managerName' type='text' {...register('managerName')} />
            </div>

            <div className='space-y-2'> 
              <Label htmlFor='email'>Seu e-mail</Label>
              <Input id='email' type='email' {...register('email')} />
            </div>

            <div className='space-y-2'> 
              <Label htmlFor='phone'>Seu telefone</Label>
              <Input id='phone' type='tel' {...register('phone')} />
            </div>

            <Button className='w-full' type='submit' disabled={isSubmitting} >Finalizar cadastro</Button>

            <p className='px-6 text-center text-sm leading-relaxed text-muted-foreground'>Ao continuar você está concordando com os <a className='underline underline-offset-2' href="">termos</a> e políticas</p>
          </form>
        </div>
      </div>
    </>
  )
}