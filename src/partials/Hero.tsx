import { HeroAvatar, Section } from 'astro-boilerplate-components';

const Hero = () => (
  <Section>
    <HeroAvatar
      title={<>Hi, I'm 望笑 👋</>}
      description={
        <div>
          <div>
            用下Astro这个框架，地址是：
            <a
              className="text-cyan-400 hover:underline"
              href="https://astro.build/"
            >
              https://astro.build/
            </a>
          </div>
          <div>
            选择的模板是
            <a
              className="text-cyan-400 hover:underline"
              href="https://astro.build/themes/details/astro-boilerplate/"
            >
              https://astro.build/themes/details/astro-boilerplate/
            </a>
          </div>
          <div>
            仓库地址是
            <a
              className="text-cyan-400 hover:underline"
              href="https://github.com/songru-hub/Astro-demo"
            >
              https://github.com/songru-hub/Astro-demo
            </a>
          </div>
          <div>
            参考教程
            <a
              className="text-cyan-400 hover:underline"
              href="https://www.bilibili.com/opus/959440907347689475?from=search&spm_id_from=333.337.0.0"
            >
              https://www.bilibili.com/opus/959440907347689475?from=search&spm_id_from=333.337.0.0
            </a>
          </div>
        </div>
      }
      avatar={
        <img
          className="h-80 w-64"
          src="/assets/images/avatar.svg"
          alt="Avatar image"
          loading="lazy"
        />
      }
      socialButtons={<></>}
    />
  </Section>
);

export { Hero };
