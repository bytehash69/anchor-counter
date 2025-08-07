use anchor_lang::prelude::*;

declare_id!("2XSHzgSTdcXxzmNe4YkeQDw6Pz6q7hpuNEQXoZyWnpU3");

#[program]
pub mod anchor_counter {
    use super::*;

    pub fn initialize(ctx: Context<InitializeCounter>) -> Result<()> {
        Ok(())
    }

    pub fn increament(ctx: Context<Increament>) -> Result<()> {
        ctx.accounts.counter.count = ctx.accounts.counter.count.checked_add(1).unwrap();
        Ok(())
    }

    pub fn set_fav_num(ctx: Context<SetFavNum>, fav_num: u8) -> Result<()> {
        ctx.accounts.fav_count.set_inner(FavNum { fav_num });
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeCounter<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
        init,
        space = 8 + Counter::INIT_SPACE,
        payer = payer
    )]
    pub counter: Account<'info, Counter>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct SetFavNum<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
        init_if_needed,
        space = 8 + Counter::INIT_SPACE,
        payer = payer,
        seeds= [b"favnum", payer.key().as_ref()],
        bump
    )]
    pub fav_count: Account<'info, FavNum>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Increament<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
}

#[account]
#[derive(InitSpace)]
pub struct Counter {
    pub count: u8,
}

#[account]
#[derive(InitSpace)]
pub struct FavNum {
    pub fav_num: u8,
}
