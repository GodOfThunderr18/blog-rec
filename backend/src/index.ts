import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'
import { decode,sign,verify } from 'hono/jwt'

const app = new Hono<{
  Bindings: {
    DATABASE_URL: string
    JWT_SECRET_KEY: string
    PRISMA_ACCELERATE_URL: string
  }
}>()

app.post('/api/v1/signup',async (c) => {
const prisma = new PrismaClient({            
  accelerateUrl: c.env.PRISMA_ACCELERATE_URL,   
})


   
  const body=await c.req.json();
  const user=await prisma.user.create({
    data: {
      email: body.email,
      password: body.password,
    }
  })
  
  const token=await sign(
    { id: user.id },
    c.env.JWT_SECRET_KEY
  );

  return c.json({jwt:token})

})
app.post('/api/v1/signin', (c) => {
  return c.text('Hello Hono!')
})
app.post('/api/v1/blog', (c) => {
  return c.text('Hello Hono!')
})
app.put('/api/v1/blog', (c) => {
  return c.text('Hello Hono!')
})
app.get('/api/v1/blog/:id', (c) => {
  return c.text('Hello Hono!')
})

export default app
