class CreateUserRepo {
constructor(pool) {
    this.pool = pool;
  }

  async createUser(email,passwordHash){
    const {rows} = await this.pool.query(
        `INSERT INTO users (email,password_hash)
        VALUES ($1,$2)
        RETURNING id,email,created_at as "createdAt"`,
        [email,passwordHash]
  );
    return rows[0];
  }
}

module.exports = CreateUserRepo;