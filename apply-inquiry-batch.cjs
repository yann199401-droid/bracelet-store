if (process.env.VERCEL_ENV === 'production') {
  const {PrismaClient}=require('@prisma/client')
  const db=new PrismaClient()
  const checks=[/上线验收用测试询价/, /SMTP 更新后的邮件提醒测试/, /邮件提醒验收测试/, /TEST ONLY: receipt and merchant notification/, /Full Moon singing bowl/i]
  const keys=['archived:1','archived:2','archived:3','archived:4','qualified:5']
  async function verify(client) {
    const n=await client.siteSetting.count({where:{key:{in:keys},value:'yes'}})
    const excluded=await client.siteSetting.count({where:{key:{in:['archived:5','qualified:1','qualified:2','qualified:3','qualified:4']},value:'yes'}})
    if(n!==5 || excluded) throw Error('Batch mismatch')
  }
  async function apply(){
    await db.$transaction(async tx=>{
      const rows=await tx.contactMessage.findMany({where:{id:{in:[1,2,3,4,5]}},orderBy:{id:'asc'},select:{id:true,message:true,subject:true}})
      if(rows.length!==5 || !rows.every((r,i)=>r.id===i+1 && checks[i].test(r.message)) || !rows[4].subject.includes('ko · full-moon-bowl')) throw Error('Unexpected records')
      for(const key of keys) await tx.siteSetting.upsert({where:{key},create:{key,value:'yes'},update:{value:'yes'}})
      await verify(tx)
    },{timeout:20000})
    await verify(db)
    require('fs').writeFileSync('public/build-63ca19f.txt',process.env.VERCEL_GIT_COMMIT_SHA)
  }
  apply().catch(e=>{console.error(e.code || 'Batch verification failed');process.exitCode=1}).finally(()=>db.$disconnect())
}
