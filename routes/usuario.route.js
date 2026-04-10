import express from "express"

const router = express.Router();

let ALUNOSDS2A = [
    { id: 1, nome: "Gabriel", email: "gabriel@gmail.com" },
    { id: 2, nome: "Murilo", email: "murilo@gmail.com" },
    { id: 3, nome: "Isac", email: "isac@gmail.com" }
];

/**
 * @swagger
 * /usuarios:
 *  get:
 *      summary: Listar usuarios
 *      tags: [Usuários]
 *      responses:
 *          200:
 *              description: lista de usuários retornada com sucesso
*/
router.get("/", (req, res) => {
    res.status(200).json(ALUNOSDS2A)
});

/**
 * @swagger
 * /usuarios:
 *  post:
 *      summary: Cadastrar um novo usuário
 *      tags: [Usuários]
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          nome:
 *                              type: strings
 *                          email:
 *                              type: string
 *      responses:
 *          201:
 *              description: "Usuário criado com sucesso"
 *          400:
 *              description:  "Gentileza anexar nome e email"
*/
router.post("/", (req, res) => {
    // console.log(req.body);
    const { email, nome } = req.body;

    if (!email || !nome) {
        return res.status(400).json({
            msg: "Gentiliza anexar nome e email"
        })
    }

    const novoAluno = {
        id: ALUNOSDS2A.length + 1,
        nome: nome,
        email: email
    }

    ALUNOSDS2A.push(novoAluno)

    res.status(201).json({
        msg: "Usuário cadastrado com sucesso"
    });
})

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cadastra um novo usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 */
router.post("/", (req, res) => {
    const { nome, email } = req.body;

    const novoUsuario = {
        id: usuarios.length + 1,
        nome,
        email
    };

    usuarios.push(novoUsuario);

    res.status(201).json(novoUsuario);
});
/**
 * @swagger
 * /usuarios/{id}:
 *   put:
 *     summary: Atualiza um usuário
 *     tags: [Usuários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 *       404:
 *         description: Usuário não encontrado
 */
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const { nome, email } = req.body;

    const index = ALUNOSDS2A.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    ALUNOSDS2A[index] = { id, nome, email };

    res.json(ALUNOSDS2A[index]);
});

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Remove um usuário
 *     tags: [Usuários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuário removido com sucesso
 *       404:
 *         description: Usuário não encontrado
 */
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    let usuario = ALUNOSDS2A.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    usuario = ALUNOSDS2A.filter(u => u.id !== id);

    res.json({ mensagem: "Usuário removido com sucesso" });
});
export default router;