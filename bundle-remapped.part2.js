var Rue = 0.35,
	p_ = 0.6,
	zue = 1.3,
	Bue = 0.989,
	Vue = 0.5,
	Hue = 22,
	m_ = class extends lp {
		get texture() {
			return this.boatTexture ?? `oak_boat`;
		}
		set texture(e) {
			(this.boatTexture = e), (this.immuneToFire = Dp.has(e));
		}
		isFireproof() {
			return Dp.has(this.texture);
		}
		shieldsRiderFromFire() {
			return this.isFireproof();
		}
		constructor(e, t, n, r) {
			super(e),
				(this.identifier = B.BOAT),
				(this.type = `boat`),
				(this.boatPosRotationIncrements = 0),
				(this.boatX = 0),
				(this.boatY = 0),
				(this.boatZ = 0),
				(this.boatYaw = 0),
				(this.boatPitch = 0),
				(this.velocityX = 0),
				(this.velocityY = 0),
				(this.velocityZ = 0),
				(this.isBoatEmpty = !0),
				(this.speedMultiplier = 0.2),
				this.setSize(1.5, 0.6),
				t !== void 0 &&
					n !== void 0 &&
					r !== void 0 &&
					(this.setPosition(t, n, r),
					(this.motion.x = 0),
					(this.motion.y = 0),
					(this.motion.z = 0),
					(this.prevPos.x = t),
					(this.prevPos.y = n),
					(this.prevPos.z = r));
		}
		canTriggerWalking() {
			return !1;
		}
		entityInit() {
			this.dataWatcher.addObject(17, 0),
				this.dataWatcher.addObject(18, 1),
				this.dataWatcher.addObject(19, 0);
		}
		GXYKvCxasXhkVES(e) {
			return e.getEntityBoundingBox();
		}
		getCollisionBoundingBox() {
			return this.getEntityBoundingBox();
		}
		muQkUWGEGwV() {
			return !0;
		}
		IdJmAhomQVgLXshxa() {
			return -0.3;
		}
		attackEntityFrom(e, t) {
			if (
				this.isEntityInvulnerable(e) ||
				(this.riddenByEntity !== null && this.riddenByEntity === e.getEntity())
			)
				return !1;
			if (this.world.isServer && !this.dead) {
				this.XDByarDJCefbmAIaaIX(-this.FYfsKDYkopkyTWVHWwA()),
					this.BPrpmsEXZnKYmbO(10),
					this.oETNSVQEwQtcGR(this.kofqgduEdjxFBI() + t * 10),
					this.setBeenAttacked();
				let n = e.getEntity() instanceof pg && e.getEntity().abilities.creative;
				return (
					(n || this.kofqgduEdjxFBI() > 40) &&
						(this.riddenByEntity !== null &&
							this.riddenByEntity.mountEntity(this),
						n || this.FqsRqrCNfSjHAevPdl(W.getItemByName(this.texture), 1, 0),
						this.setDead()),
					!0
				);
			} else return !0;
		}
		riderMayLiftVehicle() {
			let e = this.getEntityBoundingBox(),
				t = new rr(
					new E(e.min.x, e.min.y - 0.5, e.min.z),
					new E(e.max.x, e.max.y, e.max.z),
				);
			return (
				this.world.isAABBInMaterial(t, R.water) ||
				(this.isFireproof() && this.world.isAABBInMaterial(t, R.lava))
			);
		}
		LWnHRGZIIpZrKAJvrPzS() {
			this.XDByarDJCefbmAIaaIX(-this.FYfsKDYkopkyTWVHWwA()),
				this.BPrpmsEXZnKYmbO(10),
				this.oETNSVQEwQtcGR(this.kofqgduEdjxFBI() * 11);
		}
		canBeCollidedWith() {
			return !this.dead;
		}
		setPositionAndRotation2(e, t, n, r, i, a, o = !1) {
			if (!isFinite(e) || !isFinite(t) || !isFinite(n)) {
				S.error(`BAD BOAT`, e, t, n);
				return;
			}
			if (this.isBoatEmpty)
				(this.boatX = e),
					(this.boatY = t),
					(this.boatZ = n),
					(this.boatYaw = r),
					(this.boatPitch = i),
					(this.boatPosRotationIncrements = a + 5),
					(this.motion.x = this.velocityX),
					(this.motion.y = this.velocityY),
					(this.motion.z = this.velocityZ);
			else {
				let a = e - this.pos.x,
					s = t - this.pos.y,
					c = n - this.pos.z;
				(o || a * a + s * s + c * c > 16) &&
					(this.setPosition(e, t, n),
					this.RQGWHyCSfxW(r, i),
					(this.motion.x = this.velocityX),
					(this.motion.y = this.velocityY),
					(this.motion.z = this.velocityZ));
			}
		}
		zglSjsbYWwM(e, t, n) {
			if (!isFinite(e) || !isFinite(t) || !isFinite(n))
				throw Error(`Invalid velocity`);
			(this.velocityX = e),
				(this.velocityY = t),
				(this.velocityZ = n),
				(this.world.isServer || this.isBoatEmpty) &&
					((this.motion.x = e), (this.motion.y = t), (this.motion.z = n));
		}
		update() {
			super.update(),
				this.lPrzcuLIozURNuX() > 0 &&
					this.BPrpmsEXZnKYmbO(this.lPrzcuLIozURNuX() - 1),
				this.kofqgduEdjxFBI() > 0 &&
					this.oETNSVQEwQtcGR(this.kofqgduEdjxFBI() - 1),
				(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = Math.sqrt(
				this.motion.x * this.motion.x + this.motion.z * this.motion.z,
			);
			if (e > 0.2975 && this.world.isClient && this.isOnWaterSurface()) {
				let t = Math.cos(this.yaw),
					n = Math.sin(this.yaw),
					r = Math.min(Hue, 1 + e * 60);
				for (let e = 0; e < r; ++e) {
					let e = Math.random() * 2 - 1,
						r = (H(2) * 2 - 1) * 0.7;
					if (Math.random() > 0.5) {
						let i = this.pos.x - t * e * 0.8 + n * r,
							a = this.pos.z - n * e * 0.8 - t * r;
						this.world.spawnParticle(
							L.WATER_SPLASH,
							i,
							this.pos.y - 0.125,
							a,
							this.motion.x,
							this.motion.y,
							this.motion.z,
						);
					} else {
						let r = this.pos.x + t + n * e * 0.7,
							i = this.pos.z + n - t * e * 0.7;
						this.world.spawnParticle(
							L.WATER_SPLASH,
							r,
							this.pos.y - 0.125,
							i,
							this.motion.x,
							this.motion.y,
							this.motion.z,
						);
					}
				}
			}
			if (this.world.isClient && this.isBoatEmpty) {
				if (this.boatPosRotationIncrements > 0) {
					let e =
							this.pos.x +
							(this.boatX - this.pos.x) / this.boatPosRotationIncrements,
						t =
							this.pos.y +
							(this.boatY - this.pos.y) / this.boatPosRotationIncrements,
						n =
							this.pos.z +
							(this.boatZ - this.pos.z) / this.boatPosRotationIncrements,
						r = f_(this.boatYaw - this.yaw);
					(this.yaw += r / this.boatPosRotationIncrements),
						(this.pitch +=
							(this.boatPitch - this.pitch) / this.boatPosRotationIncrements),
						--this.boatPosRotationIncrements,
						this.setPosition(e, t, n),
						this.RQGWHyCSfxW(this.yaw, this.pitch);
				} else
					(this.motion.x *= 0.99),
						(this.motion.y *= 0.95),
						(this.motion.z *= 0.99);
				return;
			}
			let t = 0,
				n = this.isFireproof();
			for (let e = 0; e < 5; ++e) {
				let r = this.getEntityBoundingBox(),
					i = r.min.y + ((r.max.y - r.min.y) * (e + 0)) / 5 - 0.125,
					a = r.min.y + ((r.max.y - r.min.y) * (e + 1)) / 5 - 0.125,
					o = new rr(new E(r.min.x, i, r.min.z), new E(r.max.x, a, r.max.z));
				(this.world.isAABBInMaterial(o, R.water) ||
					(n && this.world.isAABBInMaterial(o, R.lava))) &&
					(t += 1 / 5);
			}
			if (t < 1) {
				let e = t * 2 - 1;
				this.motion.y += 0.04 * e;
			} else
				this.motion.y < 0 && (this.motion.y /= 2), (this.motion.y += 0.007);
			let r = this.onGround ? this.getGroundGlide() : p_,
				i = r > p_;
			if (this.riddenByEntity instanceof vp) {
				let e = this.riddenByEntity,
					t = e.yaw - Math.PI / 2 + (-e.pFyGAwuiQx * Math.PI) / 2,
					n = this.speedMultiplier * e.EGuzgfDgrXt * 0.05 * (i ? zue : 1);
				(this.motion.x += Math.cos(t) * n), (this.motion.z += -Math.sin(t) * n);
			}
			let a = i ? 1 : Rue,
				o = Math.sqrt(
					this.motion.x * this.motion.x + this.motion.z * this.motion.z,
				);
			if (o > a) {
				let e = a / o;
				(this.motion.x *= e), (this.motion.z *= e), (o = a);
			}
			o > e && this.speedMultiplier < 0.35
				? ((this.speedMultiplier += (0.35 - this.speedMultiplier) / 35),
					this.speedMultiplier > 0.35 && (this.speedMultiplier = 0.35))
				: ((this.speedMultiplier -= (this.speedMultiplier - 0.07) / 35),
					this.speedMultiplier < 0.07 && (this.speedMultiplier = 0.07));
			for (let e = 0; e < 4; ++e) {
				let t = Math.floor(this.pos.x + ((e % 2) - 0.5) * 0.8),
					n = Math.floor(this.pos.z + (e / 2 - 0.5) * 0.8);
				for (let e = 0; e < 2; ++e) {
					let r = new I(t, Math.floor(this.pos.y) + e, n),
						i = this.world.getBlockState(r).getBlock();
					(i === G.snow || i === G.lily_pad) &&
						(this.world.setAir(r), (this.isCollidedHorizontally = !1));
				}
			}
			if (this.onGround) {
				let e = i ? r : Vue;
				(this.motion.x *= e), (this.motion.y *= 0.5), (this.motion.z *= e);
			}
			this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.99),
				(this.motion.y *= 0.95),
				(this.motion.z *= 0.99),
				(this.pitch = 0);
			let s = this.yaw,
				c = this.prevPos.x - this.pos.x,
				l = this.prevPos.z - this.pos.z;
			c * c + l * l > 0.001 && (s = Math.atan2(c, l) - Math.PI / 2);
			let u = f_(s - this.yaw),
				d = hm(20);
			u > d && (u = d),
				u < -d && (u = -d),
				(this.yaw += u),
				this.RQGWHyCSfxW(this.yaw, this.pitch),
				this.world.isServer &&
					this.riddenByEntity !== null &&
					this.riddenByEntity.dead &&
					(this.riddenByEntity = null);
		}
		getGroundGlide() {
			let e = this.getEntityBoundingBox(),
				t = Math.floor(e.min.y - 0.001),
				n = 0.1,
				r = 0,
				i = 0;
			for (let a = 0; a < 4; a++) {
				let o = a & 1 ? e.max.x - n : e.min.x + n,
					s = a & 2 ? e.max.z - n : e.min.z + n,
					c = this.world
						.getBlockState(new I(Math.floor(o), t, Math.floor(s)))
						.getBlock();
				c !== G.air && ((r += c.slipperiness), i++);
			}
			return i === 0 ? p_ : Math.min(Bue, r / i);
		}
		isOnWaterSurface() {
			let e = this.getEntityBoundingBox(),
				t = new rr(
					new E(e.min.x, e.min.y - 0.125, e.min.z),
					new E(e.max.x, e.min.y + 0.125, e.max.z),
				);
			return this.world.isAABBInMaterial(t, R.water);
		}
		fwAkKQSQNgwbmLMmnZR() {
			if (this.riddenByEntity !== null) {
				let e = Math.cos(this.yaw) * 0.4,
					t = -Math.sin(this.yaw) * 0.4;
				this.riddenByEntity.setPosition(
					this.pos.x + e,
					this.pos.y +
						this.IdJmAhomQVgLXshxa() +
						this.riddenByEntity.IwFcnTPyRZ(),
					this.pos.z + t,
				);
			}
		}
		fromJSON(e) {
			super.fromJSON(e), (this.texture = e.texture);
		}
		writeEntityToNBT(e) {
			e.Texture = M.string(this.texture);
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), (this.texture = e.Texture);
		}
		BiwmFRGuJiXGeGfhFwe() {
			return this.riddenByEntity === null;
		}
		interactFirst(e) {
			return (
				(this.riddenByEntity !== null &&
					this.riddenByEntity instanceof pg &&
					this.riddenByEntity !== e) ||
					(this.world.isServer && e.mountEntity(this)),
				!0
			);
		}
		updateFallState(e, t, n, r) {
			t
				? this.fallDistance > 3 &&
					(this.fall(this.fallDistance, 1),
					this.world.isServer &&
						!this.dead &&
						(this.setDead(),
						this.FqsRqrCNfSjHAevPdl(W.getItemByName(this.texture), 1, 0)),
					(this.fallDistance = 0))
				: !this.isFloatingOn(
						this.world
							.getBlockState(I.fromVector(this.pos).down())
							.getBlock()
							.getMaterial(),
					) &&
					e < 0 &&
					(this.fallDistance -= e);
		}
		isFloatingOn(e) {
			return e === R.water || (e === R.lava && this.isFireproof());
		}
		oETNSVQEwQtcGR(e) {
			this.dataWatcher.updateObject(19, e);
		}
		kofqgduEdjxFBI() {
			return this.dataWatcher.getWatchableObjectFloat(19);
		}
		BPrpmsEXZnKYmbO(e) {
			this.dataWatcher.updateObject(17, e);
		}
		lPrzcuLIozURNuX() {
			return this.dataWatcher.CXqFdFNotEIPfyPBElBTl(17);
		}
		XDByarDJCefbmAIaaIX(e) {
			this.dataWatcher.updateObject(18, e);
		}
		FYfsKDYkopkyTWVHWwA() {
			return this.dataWatcher.CXqFdFNotEIPfyPBElBTl(18);
		}
		WrmiKljXqMYYqw(e) {
			this.isBoatEmpty !== e &&
				((this.isBoatEmpty = e),
				(this.boatPosRotationIncrements = 0),
				(this.boatX = this.pos.x),
				(this.boatY = this.pos.y),
				(this.boatZ = this.pos.z),
				(this.boatYaw = this.yaw),
				(this.boatPitch = this.pitch));
		}
	},
	h_ = class extends Wu {
		constructor(e) {
			super(e), (this.maxStackSize = 1);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(e, t, n) {
			let r = n.prevPitch + (n.pitch - n.prevPitch) * 1,
				i = n.prevYaw + (n.yaw - n.prevYaw) * 1,
				a = new E(
					n.prevPos.x + (n.pos.x - n.prevPos.x) * 1,
					n.prevPos.y + (n.pos.y - n.prevPos.y) * 1 + n.getEyeHeight(),
					n.prevPos.z + (n.pos.z - n.prevPos.z) * 1,
				),
				o = Math.cos(i),
				s = Math.sin(i),
				c = -Math.cos(r),
				l = Math.sin(r),
				u = s * c,
				d = o * c,
				f = Kf(a, a.clone().add(new E(u * 5, l * 5, d * 5)), !0, !1, !1, t);
			if (f === null) return e;
			{
				let r = n.getLook(),
					i = !1,
					o = t.getEntitiesWithinAABBExcludingEntity(
						n,
						rp(
							n.getEntityBoundingBox(),
							r.x * 5,
							r.y * 5,
							r.z * 5,
						).expandByScalar(1),
					);
				for (let e = 0; e < o.length; ++e) {
					let t = o[e];
					if (t.canBeCollidedWith()) {
						let e = t.GRRjNNWEMLoKoIwVfHVjIV();
						t.getEntityBoundingBox().expandByScalar(e).containsPoint(a) &&
							(i = !0);
					}
				}
				if (i) return e;
				if (f.typeOfHit === Wf.BLOCK) {
					let r = f.block;
					t.getBlockState(r).getBlock() === G.snow && (r = r.down());
					let i = new m_(t, r.getX() + 0.5, r.getY() + 1, r.getZ() + 0.5);
					if (
						((i.yaw =
							(((Math.floor((n.yaw * 4) / (2 * Math.PI) + 0.5) & 3) - 1) *
								Math.PI) /
							2),
						(i.texture = this.name),
						t.getCollidingBoundingBoxes(
							i,
							i.getEntityBoundingBox().expandByScalar(-0.1),
						).length > 0)
					)
						return e;
					t.isServer && t.spawnEntityInWorld(i),
						n.abilities.creative || --e.stackSize;
				}
				return e;
			}
		}
	},
	Uue = class extends Wu {
		constructor() {
			super(`milk_bucket`);
		}
		onItemUseFinish(e, t, n) {
			return (
				n.abilities.creative || e.stackSize--,
				t.isServer && n.gIvMHfVXZrsImXysCF(),
				e.stackSize <= 0 ? new U(W.bucket) : e
			);
		}
		getMaxItemUseDuration(e) {
			return 32;
		}
		getItemUseAction(e) {
			return Bu.DRINK;
		}
		onItemRightClick(e, t, n) {
			return n.setItemInUse(e, this.getMaxItemUseDuration(e)), e;
		}
	},
	g_ = class e extends Wu {
		static {
			this.frameResolver = null;
		}
		static {
			this.DEFAULT_FRAME = 0;
		}
		static frameForAngle(e) {
			return ((Math.floor(e * 64) % 64) + 64) % 64;
		}
		getTextureName(t) {
			return `clock_${(e.frameResolver ? e.frameResolver() : e.DEFAULT_FRAME).toString().padStart(2, `0`)}`;
		}
	},
	__ = class e extends Wu {
		static {
			this.frameResolver = null;
		}
		static {
			this.DEFAULT_FRAME = 16;
		}
		static isLodestoneCompass(e) {
			return !!e.data?.LodestoneTracked;
		}
		static getLodestonePos(e) {
			let t = e.data?.LodestonePos;
			return !t ||
				typeof t.x != `number` ||
				typeof t.y != `number` ||
				typeof t.z != `number`
				? null
				: t;
		}
		static frameForViewer(t, n, r) {
			let i = r.x + 0.5 - t.x,
				a = r.z + 0.5 - t.z,
				o = Math.atan2(-i, -a);
			return (
				((Math.round(e.DEFAULT_FRAME + ((n - o) * 32) / (2 * Math.PI)) % 32) +
					32) %
				32
			);
		}
		getTextureName(t) {
			return `compass_${(e.frameResolver ? e.frameResolver(t) : e.DEFAULT_FRAME).toString().padStart(2, `0`)}`;
		}
		hasEffect(t) {
			return e.isLodestoneCompass(t) || super.hasEffect(t);
		}
		getDisplayName(t) {
			return e.isLodestoneCompass(t)
				? `Lodestone Compass`
				: super.getDisplayName(t);
		}
		onItemUse(t, n, r, i, a, o, s, c) {
			if (r.getBlockState(i).block !== G.lodestone) return !1;
			if (
				(r.playSoundAtPositionClientSidePredicted(
					`random.click`,
					1,
					0.6,
					i.toVec3().addScalar(0.5),
					n,
				),
				t.stackSize === 1)
			)
				return e.bind(t, i), !0;
			let l = t.clone();
			return (
				(l.stackSize = 1),
				e.bind(l, i),
				n.abilities.creative || t.stackSize--,
				n.inventory.addItemStackToInventory(l) ||
					n.dropPlayerItemWithRandomChoice(l),
				!0
			);
		}
		static bind(e, t) {
			(e.data ||= {}),
				(e.data.LodestonePos = { x: t.x, y: t.y, z: t.z }),
				(e.data.LodestoneTracked = 1);
		}
	},
	v_ = class extends lp {
		constructor(e) {
			super(e),
				(this.identifier = B.FIREWORK_ROCKET),
				(this.type = `firework_rocket`),
				(this.fireworkAge = 0),
				(this.fireworkLifetime = 20 + Math.floor(Math.random() * 7)),
				this.setSize(0.25, 0.25);
		}
		update() {
			super.update(),
				this.world.isServer &&
					(this.motion.multiplyScalar(1.15),
					this.setPosition(
						this.pos.x + this.motion.x,
						this.pos.y + this.motion.y,
						this.pos.z + this.motion.z,
					),
					this.world.spawnParticleForced(
						L.FIREWORKS_SPARK,
						this.pos.x,
						this.pos.y,
						this.pos.z,
						0.1,
						0.1,
						0.1,
						0.01,
						2,
					),
					this.fireworkAge++ >= this.fireworkLifetime &&
						(this.explode(), this.setDead()));
		}
		explode() {
			this.world.spawnParticleForced(
				L.FIREWORKS_SPARK,
				this.pos.x,
				this.pos.y,
				this.pos.z,
				0.35,
				0.35,
				0.35,
				0.2,
				80,
			),
				this.world.playSoundAtEntity(
					this,
					`fireworks.blast`,
					2,
					0.7 + Math.random() * 0.3,
				),
				this.world.playSoundAtEntity(
					this,
					`fireworks.twinkle`,
					2,
					0.7 + Math.random() * 0.3,
				);
		}
	},
	Wue = class e extends Wu {
		static {
			this.BOOST_TICKS = 10;
		}
		constructor() {
			super(`firework_rocket`);
		}
		hasRightClick() {
			return !0;
		}
		onItemRightClick(t, n, r) {
			if (r.getHealth() <= 0) return t;
			if ((r.abilities.creative || --t.stackSize, r.isElytraFlying()))
				r.fireworkBoostTicks = e.BOOST_TICKS;
			else if (n.isServer) {
				let e = new v_(n);
				e.setPosition(r.pos.x, r.pos.y + r.getEyeHeight(), r.pos.z),
					e.motion.set(
						(Math.random() - Math.random()) * 0.002,
						0.05,
						(Math.random() - Math.random()) * 0.002,
					),
					n.spawnEntityInWorld(e);
			}
			return (
				n.isServer
					? n.playSoundToNearExcept(r, `fireworks.launch`, 1, 1)
					: n.playSound(`fireworks.launch`, 1, 1),
				t
			);
		}
	},
	Gue = class e extends lp {
		constructor(e, t) {
			super(e), (this.hangingPosition = t), this.setSize(0.5, 0.5);
		}
		entityInit() {}
		VbhCMvAoLzHuuEwrojeapPtQtUd(e) {
			(this.facingDirection = e),
				(this.prevYaw = this.yaw =
					((this.facingDirection.index + 5) * Math.PI) / 4),
				this.UNLoCmISqnoyZNSBy();
		}
		UNLoCmISqnoyZNSBy() {
			if (this.facingDirection != null) {
				let e = this.hangingPosition.x + 0.5,
					t = this.hangingPosition.y + 0.5,
					n = this.hangingPosition.z + 0.5,
					r = this.IxQseNJPaZvhR(this.uTSoRJWjbkPzQW()),
					i = this.IxQseNJPaZvhR(this.FcPpCnbFobumLsF());
				(e -= this.facingDirection.getFrontOffsetX() * 0.46875),
					(n -= this.facingDirection.getFrontOffsetZ() * 0.46875),
					(t += i);
				let a = this.facingDirection.rotateYCCW();
				(e += r * a.getFrontOffsetX()),
					(n += r * a.getFrontOffsetZ()),
					(this.pos.x = e),
					(this.pos.y = t),
					(this.pos.z = n);
				let o = this.uTSoRJWjbkPzQW(),
					s = this.FcPpCnbFobumLsF(),
					c = this.uTSoRJWjbkPzQW();
				this.facingDirection.getAxis() == P.Z ? (c = 1) : (o = 1),
					(o /= 32),
					(s /= 32),
					(c /= 32),
					this.FaplunQwUCswCyntltLX(
						new rr(new E(e - o, t - s, n - c), new E(e + o, t + s, n + c)),
					);
			}
		}
		IxQseNJPaZvhR(e) {
			return e % 32 == 0 ? 0.5 : 0;
		}
		onUpdate() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.tickCounter1++ == 100 &&
					this.world.isServer &&
					((this.tickCounter1 = 0),
					!this.dead &&
						!this.onValidSurface() &&
						(this.setDead(), this.pukbbrLN(null)));
		}
		onValidSurface() {
			let t = this.getEntityBoundingBox(),
				n = 0.001,
				r = new rr(
					new E(t.min.x + n, t.min.y + n, t.min.z + n),
					new E(t.max.x - n, t.max.y - n, t.max.z - n),
				);
			if (this.world.getCollidingBoundingBoxes(this, r).length > 0) return !1;
			for (let t of this.world.getEntitiesWithinAABBExcludingEntity(
				this,
				this.getEntityBoundingBox(),
			))
				if (t instanceof e) return !1;
			return !0;
		}
		canBeCollidedWith() {
			return !0;
		}
		EoNJrOjIQOp(e) {
			return e instanceof pg
				? this.attackEntityFrom(hg.causePlayerDamage(e), 0)
				: !1;
		}
		GPUPwaAqwvCAmzcffXn() {
			return this.facingDirection;
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e)
				? !1
				: (!this.dead &&
						this.world.isServer &&
						(this.setDead(),
						this.setBeenAttacked(),
						this.pukbbrLN(e.getEntity())),
					!0);
		}
		moveEntity(e, t, n) {
			this.world.isServer &&
				!this.dead &&
				e * e + t * t + n * n > 0 &&
				(this.setDead(), this.pukbbrLN(null));
		}
		addVelocity(e, t, n) {
			this.world.isServer &&
				!this.dead &&
				e * e + t * t + n * n > 0 &&
				(this.setDead(), this.pukbbrLN(null));
		}
		fromJSON(e) {
			(this.id = e.id),
				(this.hangingPosition = new I(
					e.pos.x / 32,
					e.pos.y / 32,
					e.pos.z / 32,
				));
			let t = e.facing == null ? F.NORTH : F.fromIndex(e.facing);
			this.VbhCMvAoLzHuuEwrojeapPtQtUd(t),
				this.prevPos.copy(this.pos),
				(this.onGround = !1);
		}
		writeEntityToNBT(e) {
			(e.Facing = M.byte(this.facingDirection.index)),
				(e.TileX = M.int(this.apMsTkyzddzzWYHNEF().x)),
				(e.TileY = M.int(this.apMsTkyzddzzWYHNEF().y)),
				(e.TileZ = M.int(this.apMsTkyzddzzWYHNEF().z));
		}
		readEntityFromNBT(e) {
			this.hangingPosition = new I(e.TileX, e.TileY, e.TileZ);
			let t;
			e.Facing == null
				? e.Direction == null
					? (t = F.getHorizontal(e.Dir ?? 0))
					: ((t = F.getHorizontal(e.Direction)),
						(this.hangingPosition = this.hangingPosition.offset(t)))
				: (t = F.fromIndex(e.Facing)),
				this.VbhCMvAoLzHuuEwrojeapPtQtUd(t);
		}
		xTNlUzgkYlMSjZimnNavqIOk() {
			return !1;
		}
		setPosition(e, t, n) {
			let r = this.hangingPosition.clone();
			typeof e == `number`
				? ((this.pos.x = e),
					(this.pos.y = t),
					(this.pos.z = n),
					(this.hangingPosition = new I(e, t, n)))
				: ((this.pos.x = e.x),
					(this.pos.y = e.y),
					(this.pos.z = e.z),
					(this.hangingPosition = new I(e.x, e.y, e.z))),
				this.hangingPosition.equals(r) ||
					(this.UNLoCmISqnoyZNSBy(), (this.isAirborne = !0));
		}
		apMsTkyzddzzWYHNEF() {
			return this.hangingPosition;
		}
	},
	y_ = class extends Gue {
		constructor(e, t = I.ORIGIN, n = F.NORTH) {
			super(e, t),
				(this.identifier = B.ITEM_FRAME),
				(this.type = `item_frame`),
				(this.itemDropChance = 1),
				this.VbhCMvAoLzHuuEwrojeapPtQtUd(n);
		}
		entityInit() {
			this.getDataWatcher().yWwIejCOfJfheCvEFwY(8, 5),
				this.getDataWatcher().addObject(9, 0);
		}
		wmXNzrjblCMGwwMFgLJ(e) {
			(e === 8 || e === 9) && this.mesh?.recreate(),
				super.wmXNzrjblCMGwwMFgLJ(e);
		}
		GRRjNNWEMLoKoIwVfHVjIV() {
			return 0;
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e)
				? !1
				: !e.isExplosion() && this.YiuCnbDCeAmmBtob() != null
					? (this.world.isServer &&
							(this.kUmnKWPxGXZihM(e.getEntity(), !1),
							this.awoqaOHnujNJJKXb(null)),
						!0)
					: super.attackEntityFrom(e, t);
		}
		uTSoRJWjbkPzQW() {
			return 12;
		}
		FcPpCnbFobumLsF() {
			return 12;
		}
		owMyjRikSUfpylzTYHkBX(e) {
			let t = 16;
			return (t = t * 64 * this.renderDistanceWeight), e < t * t;
		}
		pukbbrLN(e) {
			this.kUmnKWPxGXZihM(e, !0);
		}
		kUmnKWPxGXZihM(e, t) {
			let n = this.YiuCnbDCeAmmBtob();
			if (e instanceof pg && e.abilities.creative) {
				this.rniJvwzmjBqtUMHDjZ(n);
				return;
			}
			t && this.entityDropItem(new U(W.item_frame), 0),
				n != null &&
					Math.random() < this.itemDropChance &&
					((n = n.clone()),
					this.rniJvwzmjBqtUMHDjZ(n),
					this.entityDropItem(n, 0));
		}
		entityDropItem(e, t) {
			if (e.stackSize != 0 && e.getItem() != null) {
				let n = new kp(
					this.world,
					e,
					new E(this.pos.x, this.pos.y + t, this.pos.z),
				);
				return n.lmfBtSmyCgiloChiqGicA(), this.world.spawnEntityInWorld(n), n;
			} else return null;
		}
		rniJvwzmjBqtUMHDjZ(e) {}
		writeEntityToNBT(e) {
			let t = this.YiuCnbDCeAmmBtob();
			if (t != null) {
				let n = {};
				t.writeToNBT(n),
					(e.Item = M.comp(n)),
					(e.ItemRotation = M.byte(this.vLfVXKuPkWc())),
					(e.ItemDropChance = M.float(this.itemDropChance));
			}
			super.writeEntityToNBT(e);
		}
		readEntityFromNBT(e) {
			let t = U.readFromNBT(e.Item);
			t != null &&
				(this.brQOuvDPZPmRDKaXIWYtoBDyxt(t, !1),
				this.MuiqIKNkILDoW(e.ItemRotation ?? 0, !1),
				e.ItemDropChance != null && (this.itemDropChance = e.ItemDropChance)),
				super.readEntityFromNBT(e);
		}
		YiuCnbDCeAmmBtob() {
			return this.getDataWatcher().iUdPKCnnSHKEfPeireQewBTgucn(8);
		}
		awoqaOHnujNJJKXb(e) {
			this.brQOuvDPZPmRDKaXIWYtoBDyxt(e, !0);
		}
		brQOuvDPZPmRDKaXIWYtoBDyxt(e, t) {
			e != null && ((e = e.clone()), (e.stackSize = 1), e.setItemFrame(this)),
				this.getDataWatcher().updateObject(8, e),
				this.getDataWatcher().pDqlfvviAAsfbtjz(8),
				t &&
					this.hangingPosition != null &&
					this.world.updateComparatorOutputLevel(this.hangingPosition, G.air);
		}
		vLfVXKuPkWc() {
			return this.getDataWatcher().getWatchableObjectByte(9);
		}
		mfqfeaBPgrdWwdW(e) {
			this.MuiqIKNkILDoW(e, !0);
		}
		MuiqIKNkILDoW(e, t) {
			this.getDataWatcher().updateObject(9, e % 8),
				t &&
					this.hangingPosition != null &&
					this.world.updateComparatorOutputLevel(this.hangingPosition, G.air);
		}
		hasTouchInteraction() {
			return !0;
		}
		interactFirst(e) {
			if (this.YiuCnbDCeAmmBtob() == null) {
				let t = e.getActiveItemStack();
				t != null &&
					this.world.isServer &&
					(this.awoqaOHnujNJJKXb(t),
					!e.abilities.creative &&
						--t.stackSize <= 0 &&
						e.inventory.setInventorySlotContents(
							e.inventory.currentItem,
							null,
						));
			} else
				this.world.isServer && this.mfqfeaBPgrdWwdW(this.vLfVXKuPkWc() + 1);
			return !0;
		}
		mOqjtYObhnWxQ() {
			return this.YiuCnbDCeAmmBtob() == null ? 0 : (this.vLfVXKuPkWc() % 8) + 1;
		}
	},
	Kue = class extends Wu {
		getTextureName() {
			return `item_frame_item`;
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			if (i.getAxis() === P.Y) return !1;
			let c = new y_(n, r.offset(i), i);
			return (
				c.onValidSurface() &&
					(n.isServer && n.spawnEntityInWorld(c),
					t.abilities.creative || --e.stackSize),
				!0
			);
		}
	},
	b_ = (e) => e.type === `rail`,
	x_ = {
		north_south: [
			[0, 0, -1],
			[0, 0, 1],
		],
		east_west: [
			[-1, 0, 0],
			[1, 0, 0],
		],
		ascending_east: [
			[-1, 0, 0],
			[1, 1, 0],
		],
		ascending_west: [
			[-1, 1, 0],
			[1, 0, 0],
		],
		ascending_north: [
			[0, 0, 1],
			[0, 1, -1],
		],
		ascending_south: [
			[0, 0, -1],
			[0, 1, 1],
		],
		south_east: [
			[0, 0, 1],
			[1, 0, 0],
		],
		south_west: [
			[0, 0, 1],
			[-1, 0, 0],
		],
		north_west: [
			[0, 0, -1],
			[-1, 0, 0],
		],
		north_east: [
			[0, 0, -1],
			[1, 0, 0],
		],
	},
	que = 0.4,
	S_ = 0.997,
	C_ = 0.0078125,
	w_ = 0.06,
	T_ = 0.04,
	Jue = 0.2,
	Yue = 0.0625,
	Xue = Math.PI / 4,
	E_ = 0.02,
	Zue = 4,
	Que = 40,
	D_ = class extends lp {
		constructor(e, t, n, r) {
			super(e),
				(this.identifier = B.MINECART),
				(this.type = `minecart`),
				(this.texture = `minecart`),
				(this.cartX = 0),
				(this.cartY = 0),
				(this.cartZ = 0),
				(this.cartYaw = 0),
				(this.cartPitch = 0),
				(this.posRotationIncrements = 0),
				(this.localPredicted = !1),
				(this.currentRail = null),
				(this.recentPredicted = []),
				this.setSize(0.98, 0.7),
				t !== void 0 &&
					n !== void 0 &&
					r !== void 0 &&
					(this.setPosition(t, n, r),
					this.motion.set(0, 0, 0),
					this.prevPos.set(t, n, r));
		}
		canTriggerWalking() {
			return !1;
		}
		entityInit() {
			this.dataWatcher.addObject(17, 0),
				this.dataWatcher.addObject(18, 1),
				this.dataWatcher.addObject(19, 0);
		}
		muQkUWGEGwV() {
			return !0;
		}
		canBeCollidedWith() {
			return !this.dead;
		}
		GXYKvCxasXhkVES(e) {
			return e.getEntityBoundingBox();
		}
		IdJmAhomQVgLXshxa() {
			return 0;
		}
		tpnHWSAUKlj() {
			return que;
		}
		update() {
			if ((super.update(), this.world.isClient && !this.localPredicted)) {
				if (this.posRotationIncrements > 0) {
					let e = this.posRotationIncrements;
					this.setPosition(
						this.pos.x + (this.cartX - this.pos.x) / e,
						this.pos.y + (this.cartY - this.pos.y) / e,
						this.pos.z + (this.cartZ - this.pos.z) / e,
					);
					let t = this.cartYaw - this.yaw;
					for (; t < -Math.PI; ) t += Math.PI * 2;
					for (; t > Math.PI; ) t -= Math.PI * 2;
					(this.yaw += t / e),
						(this.pitch += (this.cartPitch - this.pitch) / e),
						(this.posRotationIncrements = e - 1);
				}
				return;
			}
			this.lPrzcuLIozURNuX() > 0 &&
				this.BPrpmsEXZnKYmbO(this.lPrzcuLIozURNuX() - 1),
				this.kofqgduEdjxFBI() > 0 &&
					this.oETNSVQEwQtcGR(this.kofqgduEdjxFBI() - 1),
				this.prevPos.copy(this.pos),
				(this.motion.y -= 0.04);
			let e = Math.floor(this.pos.x),
				t = Math.floor(this.pos.y),
				n = Math.floor(this.pos.z),
				r = new I(e, t, n),
				i = this.world.getBlockState(r);
			if (!b_(i.getBlock())) {
				let a = new I(e, t - 1, n),
					o = this.world.getBlockState(a);
				b_(o.getBlock()) && ((r = a), (i = o), --t);
			}
			if (
				(b_(i.getBlock())
					? (this.AKptnuQFrAMGGN(r, i), this.IhyNHPkhZkeuLbF(r, i))
					: (this.RuxPkNETgtws(), this.yVxYZKPbyYAYqNN()),
				this.riddenByEntity !== null &&
					this.riddenByEntity.dead &&
					(this.riddenByEntity = null),
				this.world.isClient &&
					(this.recentPredicted.push({
						x: this.pos.x,
						y: this.pos.y,
						z: this.pos.z,
					}),
					this.recentPredicted.length > Que && this.recentPredicted.shift(),
					this.posRotationIncrements > 0))
			) {
				let e = 1 / 0;
				for (let t of this.recentPredicted) {
					let n = this.cartX - t.x,
						r = this.cartY - t.y,
						i = this.cartZ - t.z,
						a = n * n + r * r + i * i;
					a < e && (e = a);
				}
				e > Zue &&
					(this.setPosition(this.cartX, this.cartY, this.cartZ),
					(this.recentPredicted.length = 0)),
					--this.posRotationIncrements;
			}
		}
		AKptnuQFrAMGGN(e, t) {
			(this.fallDistance = 0), (this.onGround = !0), (this.motion.y = 0);
			let n = x_[t.getProp(`shape`)] || x_.north_south,
				r = n[0],
				i = n[1],
				a = r[1] !== 0 || i[1] !== 0,
				o = i[0] - r[0],
				s = i[2] - r[2],
				c = Math.hypot(o, s) || 1;
			this.motion.x * o + this.motion.z * s < 0 && ((o = -o), (s = -s));
			let l = o / c,
				u = s / c,
				d = Math.min(
					this.tpnHWSAUKlj(),
					Math.hypot(this.motion.x, this.motion.z),
				);
			if (((this.motion.x = l * d), (this.motion.z = u * d), a)) {
				let e = i[1] > r[1] ? i : r,
					t = i[1] > r[1] ? r : i,
					n = t[0] - e[0],
					a = t[2] - e[2],
					o = Math.hypot(n, a) || 1;
				(this.motion.x += (n / o) * C_), (this.motion.z += (a / o) * C_);
			}
			this.NLOEMhOpbdDeSLdsfca(e, t, l, u, d), this.yJglUmULjVEgKvT(l, u);
			let f = Math.hypot(this.motion.x, this.motion.z);
			f > this.tpnHWSAUKlj() &&
				((this.motion.x *= this.tpnHWSAUKlj() / f),
				(this.motion.z *= this.tpnHWSAUKlj() / f)),
				this.setPosition(
					this.pos.x + this.motion.x,
					this.pos.y,
					this.pos.z + this.motion.z,
				),
				this.XXSXjAILXP(e, r, i, a),
				(this.motion.x *= S_),
				(this.motion.z *= S_),
				(this.motion.y = 0),
				this.RRMSpCmmTUVHDTEsG(a, r, i);
		}
		RRMSpCmmTUVHDTEsG(e, t, n) {
			if (
				(Math.hypot(this.motion.x, this.motion.z) > E_ &&
					(this.yaw = Math.atan2(-this.motion.x, -this.motion.z)),
				e)
			) {
				let e = n[1] > t[1] ? n : t,
					r = n[1] > t[1] ? t : n,
					i = e[0] - r[0],
					a = e[2] - r[2],
					o = -Math.sin(this.yaw),
					s = -Math.cos(this.yaw),
					c = o * i + s * a;
				this.pitch = (c >= 0 ? 1 : -1) * Xue;
			} else this.pitch = 0;
		}
		XXSXjAILXP(e, t, n, r) {
			let i = n[0] - t[0],
				a = n[2] - t[2],
				o = e.x + 0.5,
				s = e.z + 0.5,
				c = this.pos.x,
				l = this.pos.z;
			if (i === 0) c = o;
			else if (a === 0) l = s;
			else {
				let e = o + t[0] * 0.5,
					n = s + t[2] * 0.5,
					r = i * 0.5,
					u = a * 0.5,
					d = ((this.pos.x - e) * r + (this.pos.z - n) * u) / (r * r + u * u);
				(c = e + r * d), (l = n + u * d);
			}
			let u = 0;
			if (r) {
				let e = n[1] > t[1] ? n : t,
					r = n[1] > t[1] ? t : n;
				if (a !== 0) {
					let t = s + e[2] * 0.5,
						n = s + r[2] * 0.5;
					u = (l - n) / (t - n);
				} else {
					let t = o + e[0] * 0.5,
						n = o + r[0] * 0.5;
					u = (c - n) / (t - n);
				}
				u = Math.max(0, Math.min(1, u));
			}
			this.setPosition(c, e.y + u + Yue, l);
		}
		yJglUmULjVEgKvT(e, t) {
			let n = this.riddenByEntity;
			if (!(n instanceof vp) || n.EGuzgfDgrXt === 0) return;
			let r = n.getLook(),
				i = -Math.sign(n.EGuzgfDgrXt) * (r.x * e + r.z * t >= 0 ? 1 : -1),
				a = this.motion.x * e + this.motion.z * t;
			i > 0 && a < Jue
				? ((this.motion.x += e * T_), (this.motion.z += t * T_))
				: i < 0 &&
					a > -0.2 &&
					((this.motion.x -= e * T_), (this.motion.z -= t * T_));
		}
		NLOEMhOpbdDeSLdsfca(e, t, n, r, i) {
			let a = t.getBlock();
			if (a === G.powered_rail || a === G.activator_rail) {
				let o = t.getProp(`powered`);
				if (a === G.activator_rail) {
					o &&
						this.riddenByEntity !== null &&
						this.world.isServer &&
						this.riddenByEntity.mountEntity(this);
					return;
				}
				o
					? i > 1e-4
						? ((this.motion.x += n * w_), (this.motion.z += r * w_))
						: this.launchStationaryCart(e, t, n, r)
					: ((this.motion.x *= 0.5), (this.motion.z *= 0.5));
			}
		}
		launchStationaryCart(e, t, n, r) {
			let i = t.getProp(`shape`);
			if (i !== `north_south` && i !== `east_west`) return;
			let a = (t, n) => {
					let r = e.add(Math.round(t), 0, Math.round(n)),
						i = this.world.getBlockState(r);
					return i.getBlock().isNormalCube(i);
				},
				o = a(n, r),
				s = a(-n, -r);
			if (o && s) return;
			let c;
			(c = o === s ? (this.riderLaunchDir(n, r) ?? 1) : o ? -1 : 1),
				(this.motion.x += c * n * (w_ / 3)),
				(this.motion.z += c * r * (w_ / 3));
		}
		riderLaunchDir(e, t) {
			let n = this.riddenByEntity;
			if (!(n instanceof vp)) return null;
			let r = n.getLook(),
				i = r.x * e + r.z * t >= 0 ? 1 : -1;
			return n.EGuzgfDgrXt === 0 ? i : -Math.sign(n.EGuzgfDgrXt) * i;
		}
		IhyNHPkhZkeuLbF(e, t) {
			if (!this.world.isServer) return;
			let n = t.getBlock();
			n === G.detector_rail
				? (this.currentRail === null || !this.currentRail.equals(e)) &&
					(this.yVxYZKPbyYAYqNN(),
					n.setDetectorPowered(this.world, e, !0),
					(this.currentRail = e))
				: this.yVxYZKPbyYAYqNN();
		}
		yVxYZKPbyYAYqNN() {
			if (!this.world.isServer || this.currentRail === null) return;
			let e = this.world.getBlockState(this.currentRail).getBlock();
			e === G.detector_rail &&
				e.setDetectorPowered(this.world, this.currentRail, !1),
				(this.currentRail = null);
		}
		RuxPkNETgtws() {
			let e = this.riddenByEntity === null ? 0.2 : 0.4;
			(this.motion.x = Math.max(-e, Math.min(e, this.motion.x))),
				(this.motion.z = Math.max(-e, Math.min(e, this.motion.z))),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z);
			let t = this.onGround ? 0.5 : 0.95;
			(this.motion.x *= t),
				(this.motion.y *= 0.95),
				(this.motion.z *= t),
				Math.hypot(this.motion.x, this.motion.z) > E_ &&
					(this.yaw = Math.atan2(-this.motion.x, -this.motion.z)),
				(this.pitch = 0);
		}
		BiwmFRGuJiXGeGfhFwe() {
			return this.texture === `minecart` && this.riddenByEntity === null;
		}
		interactFirst(e) {
			return (
				this.texture !== `minecart` ||
					(this.riddenByEntity !== null &&
						this.riddenByEntity instanceof pg &&
						this.riddenByEntity !== e) ||
					(this.world.isServer && e.mountEntity(this)),
				!0
			);
		}
		fwAkKQSQNgwbmLMmnZR() {
			this.riddenByEntity !== null &&
				this.riddenByEntity.setPosition(
					this.pos.x,
					this.pos.y +
						this.IdJmAhomQVgLXshxa() +
						this.riddenByEntity.IwFcnTPyRZ(),
					this.pos.z,
				);
		}
		attackEntityFrom(e, t) {
			if (this.isEntityInvulnerable(e)) return !1;
			if (this.world.isClient || this.dead) return !0;
			this.XDByarDJCefbmAIaaIX(-this.FYfsKDYkopkyTWVHWwA()),
				this.BPrpmsEXZnKYmbO(10),
				this.oETNSVQEwQtcGR(this.kofqgduEdjxFBI() + t * 10),
				this.setBeenAttacked();
			let n = e.getEntity() instanceof pg && e.getEntity().abilities.creative;
			return (
				(n || this.kofqgduEdjxFBI() > 40) &&
					(this.riddenByEntity !== null &&
						this.riddenByEntity.mountEntity(this),
					n || this.FqsRqrCNfSjHAevPdl(W.getItemByName(this.texture), 1, 0),
					this.setDead()),
				!0
			);
		}
		VDgHEiyvtigQqPncC(e) {
			this.localPredicted !== e &&
				((this.localPredicted = e),
				(this.recentPredicted.length = 0),
				(this.posRotationIncrements = 0),
				(this.cartX = this.pos.x),
				(this.cartY = this.pos.y),
				(this.cartZ = this.pos.z),
				(this.cartYaw = this.yaw),
				(this.cartPitch = this.pitch));
		}
		setPositionAndRotation2(e, t, n, r, i, a, o) {
			(this.cartX = e),
				(this.cartY = t),
				(this.cartZ = n),
				(this.cartYaw = r),
				(this.cartPitch = i),
				(this.posRotationIncrements = a);
		}
		zglSjsbYWwM(e, t, n) {
			(this.world.isServer || !this.localPredicted) && this.motion.set(e, t, n);
		}
		updateFallState(e, t, n, r) {}
		fromJSON(e) {
			super.fromJSON(e), e.texture && (this.texture = e.texture);
		}
		writeEntityToNBT(e) {
			e.Type = M.string(this.texture);
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), e.Type && (this.texture = e.Type);
		}
		oETNSVQEwQtcGR(e) {
			this.dataWatcher.updateObject(19, e);
		}
		kofqgduEdjxFBI() {
			return this.dataWatcher.getWatchableObjectFloat(19);
		}
		BPrpmsEXZnKYmbO(e) {
			this.dataWatcher.updateObject(17, e);
		}
		lPrzcuLIozURNuX() {
			return this.dataWatcher.CXqFdFNotEIPfyPBElBTl(17);
		}
		XDByarDJCefbmAIaaIX(e) {
			this.dataWatcher.updateObject(18, e);
		}
		FYfsKDYkopkyTWVHWwA() {
			return this.dataWatcher.CXqFdFNotEIPfyPBElBTl(18);
		}
	},
	$ue = class extends Wu {
		constructor(e) {
			super(e), (this.maxStackSize = 1), (this.cartType = e);
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			let c = n.getBlockState(r);
			if (c.getBlock().type !== `rail`) return !1;
			if (n.isServer) {
				let e = c.getProp(`shape`).startsWith(`ascending_`),
					t = new D_(
						n,
						r.getX() + 0.5,
						r.getY() + (e ? 0.5 : 0) + 0.1,
						r.getZ() + 0.5,
					);
				(t.texture = this.cartType), n.spawnEntityInWorld(t);
			}
			return t.abilities.creative || --e.stackSize, !0;
		}
	},
	O_ = class extends _m {
		constructor(e) {
			super(e);
		}
		fall(e, t) {}
		updateFallState(e, t, n, r) {}
		NONsHfyghtqTISMJmjNpG(e, t) {
			if (this.isInWater())
				this.NydQJrcVyU(e, t, 0.02),
					this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
					(this.motion.x *= 0.8),
					(this.motion.y *= 0.8),
					(this.motion.z *= 0.8);
			else if (this.UzEHqNro())
				this.NydQJrcVyU(e, t, 0.02),
					this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
					(this.motion.x *= 0.5),
					(this.motion.y *= 0.5),
					(this.motion.z *= 0.5);
			else {
				let n = 0.91;
				if (this.onGround) {
					let e = new I(
						Math.floor(this.pos.x),
						Math.floor(this.getEntityBoundingBox().min.y) - 1,
						Math.floor(this.pos.z),
					);
					n = this.world.getBlockState(e).getBlock().slipperiness * 0.91;
				}
				let r = 0.16277136 / (n * n * n);
				if (
					(this.NydQJrcVyU(e, t, this.onGround ? 0.1 * r : 0.02),
					(n = 0.91),
					this.onGround)
				) {
					let e = new I(
						Math.floor(this.pos.x),
						Math.floor(this.getEntityBoundingBox().min.y) - 1,
						Math.floor(this.pos.z),
					);
					n = this.world.getBlockState(e).getBlock().slipperiness * 0.91;
				}
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
					(this.motion.x *= n),
					(this.motion.y *= n),
					(this.motion.z *= n);
			}
			this.prevLimbSwingAmount = this.limbSwingAmount;
			let n = this.pos.x - this.prevPos.x,
				r = this.pos.z - this.prevPos.z,
				i = Math.sqrt(n * n + r * r) * 4;
			i > 1 && (i = 1),
				(this.limbSwingAmount += (i - this.limbSwingAmount) * 0.4),
				(this.limbSwing += this.limbSwingAmount);
		}
		isOnLadder() {
			return !1;
		}
	},
	k_ = class e extends Gh {
		static {
			this.searchExpansion = new E();
		}
		constructor(e) {
			super(), (this.entity = e), e instanceof tg;
		}
		shouldExecute() {
			let t = this.zheYAXOebffQb(),
				n = this.entity.world.getEntitiesWithinAABB(
					`player`,
					this.entity
						.getEntityBoundingBox()
						.clone()
						.expandByVector(e.searchExpansion.set(t, 4, t)),
					this.predicate,
				),
				r = null,
				i = 1 / 0;
			for (let e of n) {
				if (e instanceof pg && (e.abilities.invulnerable || e.mobShield))
					continue;
				let t = this.entity.pos.distanceToSquared(e.pos);
				t < i && ((i = t), (r = e));
			}
			return r == null ? !1 : ((this.field_179433_e = r), !0);
		}
		continueExecuting() {
			let e = this.entity.getAttackTarget();
			if (
				!e ||
				!e.isEntityAlive() ||
				(e instanceof pg && (e.abilities.invulnerable || e.mobShield))
			)
				return !1;
			{
				let t = this.zheYAXOebffQb();
				return this.entity.getDistanceSqToEntity(e) > t * t
					? !1
					: !(e instanceof pg) || !e.abilities.creative;
			}
		}
		startExecuting() {
			this.entity.setAttackTarget(this.field_179433_e), super.startExecuting();
		}
		resetTask() {
			this.entity.setAttackTarget(null), super.startExecuting();
		}
		zheYAXOebffQb() {
			return 16;
		}
	},
	A_ = class extends O_ {
		constructor(e) {
			super(e),
				(this.explosionStrength = 1),
				(this.type = `ghost`),
				(this.identifier = B.GHOST),
				this.setSize(2, 2),
				(this.experienceValue = 5),
				this.dataWatcher.addObject(16, 0),
				(this.moveHelper = new rde(this)),
				(this.randomFlyTask = new nde(this)),
				this.tasks.addTask(5, this.randomFlyTask),
				this.tasks.addTask(7, new tde(this)),
				this.tasks.addTask(7, new ede(this)),
				(this.nearestPlayerTargetTask = new k_(this)),
				this.targetTasks.addTask(1, this.nearestPlayerTargetTask);
		}
		YNaPzwXWbLB() {
			return this.dataWatcher.getWatchableObjectByte(16) !== 0;
		}
		EVCtXVkrhzbJ(e) {
			this.dataWatcher.updateObject(16, +!!e);
		}
		YYMornoREyYNwDDjJhT() {
			return this.explosionStrength;
		}
		update() {
			super.update(),
				!this.world.isClient &&
					this.world.getDifficulty() === Im.PEACEFUL &&
					this.setDead();
		}
		attackEntityFrom(e, t) {
			return this.isEntityInvulnerable(e)
				? !1
				: e.getDamageType() === `fireball` && e.getEntity() instanceof pg
					? (super.attackEntityFrom(e, 1e3), !0)
					: super.attackEntityFrom(e, t);
		}
		entityInit() {
			super.entityInit();
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 10],
					[Af.followRange, 100],
				]);
		}
		oiCzuRPrcWaHWAlvXvfmUihHR() {
			return !1;
		}
		getSoundInfo() {
			return {
				living: `mob.ghast.moan`,
				hurt: `mob.ghast.scream`,
				death: `mob.ghast.death`,
				drop: W.gunpowder,
			};
		}
		dropFewItems(e, t) {
			let n = H(2) + H(1 + t);
			for (let e = 0; e < n; ++e) this.dropItem2(W.ghost_tear, 1);
			n = H(3) + H(1 + t);
			for (let e = 0; e < n; ++e) this.dropItem2(W.gunpowder, 1);
			n = H(2) + H(1 + t);
			for (let e = 0; e < n; ++e) this.dropItem2(W.blaze_rod, 1);
		}
		SETKfkqiqcpYTu() {
			return 10;
		}
		getCanSpawnHere() {
			return (
				H(0) === 0 &&
				super.getCanSpawnHere() &&
				this.world.getDifficulty() !== Im.PEACEFUL
			);
		}
		IXlPbOLajERgTppAsHAh() {
			return 1;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e);
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e);
		}
		getEyeHeight() {
			return 2.6;
		}
		launchRangedAttack(e) {
			let t = this.getLook(),
				n = e.pos.x - (this.pos.x + t.x * 4),
				r =
					e.getEntityBoundingBox().min.y +
					e.height / 2 -
					(0.5 + this.pos.y + this.height / 2),
				i = e.pos.z - (this.pos.z + t.z * 4),
				a = new Bg(this.world, this, n, r, i);
			(a.explosionPower = this.YYMornoREyYNwDDjJhT()),
				(a.pos.x = this.pos.x + t.x * 4),
				(a.pos.y = this.pos.y + this.height / 2 + 0.5),
				(a.pos.z = this.pos.z + t.z * 4),
				this.world.spawnEntityInWorld(a);
		}
	},
	ede = class extends Gh {
		constructor(e) {
			super(), (this.parentEntity = e), (this.attackTimer = 0);
		}
		shouldExecute() {
			return this.parentEntity.getAttackTarget() != null;
		}
		startExecuting() {
			this.attackTimer = 0;
		}
		resetTask() {
			this.parentEntity.EVCtXVkrhzbJ(!1);
		}
		updateTask() {
			let e = this.parentEntity.getAttackTarget();
			e &&
				(e.getDistanceSqToEntity(this.parentEntity) < 4096 &&
				this.parentEntity.gqFlPUyRZDeeglK(e)
					? (this.attackTimer++,
						this.attackTimer === 20 &&
							(this.parentEntity.launchRangedAttack(e),
							(this.attackTimer = -40)))
					: this.attackTimer > 0 && this.attackTimer--,
				this.parentEntity.EVCtXVkrhzbJ(this.attackTimer > 10));
		}
	},
	tde = class extends Gh {
		constructor(e) {
			super(), (this.parentEntity = e), this.setMutexBits(2);
		}
		shouldExecute() {
			return !0;
		}
		updateTask() {
			let e = this.parentEntity.getAttackTarget();
			if (!e)
				this.parentEntity.renderYawOffset = this.parentEntity.yaw = -Math.atan2(
					this.parentEntity.motion.x,
					this.parentEntity.motion.z,
				);
			else if (e.getDistanceSqToEntity(this.parentEntity) < 4096) {
				let t = e.pos.x - this.parentEntity.pos.x,
					n = e.pos.z - this.parentEntity.pos.z;
				this.parentEntity.renderYawOffset = this.parentEntity.yaw = -Math.atan2(
					t,
					n,
				);
			}
		}
	},
	nde = class extends Gh {
		constructor(e) {
			super(), (this.parentEntity = e), this.setMutexBits(1);
		}
		shouldExecute() {
			let e = this.parentEntity.NZgoudUcQahZM();
			if (e.OzWdsjxxXB()) {
				let t = e.getX() - this.parentEntity.pos.x,
					n = e.getY() - this.parentEntity.pos.y,
					r = e.getZ() - this.parentEntity.pos.z,
					i = t * t + n * n + r * r;
				return i < 1 || i > 3600;
			} else return !0;
		}
		continueExecuting() {
			return !1;
		}
		startExecuting() {
			let e = this.parentEntity.pos.x + (Math.random() * 2 - 1) * 16,
				t = this.parentEntity.pos.y + (Math.random() * 2 - 1) * 16,
				n = this.parentEntity.pos.z + (Math.random() * 2 - 1) * 16;
			this.parentEntity.NZgoudUcQahZM().uxtTTQDIF(e, t, n, 1);
		}
	},
	rde = class extends gm {
		constructor(e) {
			super(e), (this.courseChangeCooldown = 0), (this.parentEntity = e);
		}
		CEYzcltVOypCbVBRrZ() {
			if (this.update) {
				let e = this.posX - this.parentEntity.pos.x,
					t = this.posY - this.parentEntity.pos.y,
					n = this.posZ - this.parentEntity.pos.z,
					r = e * e + t * t + n * n;
				this.courseChangeCooldown-- <= 0 &&
					((this.courseChangeCooldown += H(5) + 2),
					(r = Math.sqrt(r)),
					this.TqkghdtmIzyRsN(this.posX, this.posY, this.posZ, r)
						? ((this.parentEntity.motion.x += (e / r) * 0.1),
							(this.parentEntity.motion.y += (t / r) * 0.1),
							(this.parentEntity.motion.z += (n / r) * 0.1))
						: (this.update = !1));
			}
		}
		TqkghdtmIzyRsN(e, t, n, r) {
			let i = (e - this.parentEntity.pos.x) / r,
				a = (t - this.parentEntity.pos.y) / r,
				o = (n - this.parentEntity.pos.z) / r,
				s = this.parentEntity.getEntityBoundingBox().clone();
			for (let e = 1; e < r; e++)
				if (
					((s = s.translate(new E(i, a, o))),
					this.parentEntity.world.getCollidingBoundingBoxes(
						this.parentEntity,
						s,
					).length > 0)
				)
					return !1;
			return !0;
		}
	},
	j_ = class extends tg {
		constructor(e) {
			super(e), (this.experienceValue = 5), (this.creatureClass = `mob`);
		}
		onLivingUpdate() {
			super.onLivingUpdate();
		}
		JyXGclCELWVLTa() {
			if (
				this.world.isDaytime() &&
				this.world.isServer &&
				!this.world.isRaining() &&
				!this.isChild() &&
				!this.wRXRFUqmOEWU()
			) {
				let e = new I(this.pos.x, Math.round(this.pos.y), this.pos.z);
				if (Math.random() * 30 < 0.6 * 2 && this.world.canSeeSky(e)) {
					let e = !0,
						t = this.getEquipmentInSlot(4);
					t != null &&
						(t.isItemStackDamageable() &&
							(t.setItemDamage(t.getItemDamage() + H(2)),
							t.getItemDamage() >= t.getMaxDamage() &&
								(this.rFqKwyjUPiFgFlQjyNABH(t),
								this.setCurrentItemOrArmor(4, null))),
						(e = !1)),
						e && this.setFire(8);
				}
			}
		}
		update() {
			super.update(),
				this.world.isServer &&
					this.world.getDifficulty() === Im.PEACEFUL &&
					this.setDead();
		}
		tluTSuWYXKmo() {
			return `game.hostile.swim`;
		}
		COLxPoMLQWwHZa() {
			return `game.hostile.swim.splash`;
		}
		attackEntityFrom(e, t) {
			if (this.isEntityInvulnerable(e)) return !1;
			if (super.attackEntityFrom(e, t)) {
				let t = e.getEntity();
				return this.riddenByEntity !== t && this.ridingEntity !== t;
			} else return !1;
		}
		NyOWxQcDWsdY() {
			return this.getSoundInfo().hurt ?? `game.hostile.hurt`;
		}
		dgsuvTuwZwEkR() {
			return this.getSoundInfo().death ?? `game.hostile.die`;
		}
		cLnJUQuaYhugOqtLWe(e) {
			return e > 4
				? `game.hostile.hurt.fall.big`
				: `game.hostile.hurt.fall.small`;
		}
		attackEntityAsMob(e) {
			let t = this.getEntityAttribute(Af.attackDamage).getAttributeValue(),
				n = 0;
			e instanceof vp &&
				((t += Ep.func_152377_a(this.getHeldItem(), e.mpzLPrBKlLfCiqhttKNL())),
				(n += Ep.getKnockbackModifier(this)));
			let r = e.attackEntityFrom(hg.causeMobDamage(this), t);
			if (r) {
				n > 0 &&
					(e.addVelocity(
						-Math.sin((this.yaw * Math.PI) / 180) * n * 0.5,
						0.1,
						Math.cos((this.yaw * Math.PI) / 180) * n * 0.5,
					),
					(this.motion.x *= 0.6),
					(this.motion.z *= 0.6));
				let t = Ep.getFireAspectModifier(this);
				t > 0 && e.setFire(t * 4), this.UZghXaLUtjBkatxcK(this, e);
			}
			return r;
		}
		GLeQIuEvuBkwnFTBhO(e) {
			return 0.5 - this.world.getLightBrightness(e);
		}
		rWdyBbQQTZRvJlTFS() {
			if (this.world.dimensionId !== 0) return !0;
			let e = Math.floor(this.pos.x),
				t = Math.floor(this.getEntityBoundingBox().min.y),
				n = Math.floor(this.pos.z);
			if (!this.world.getChunkByID(e >> 4, n >> 4).lightInitialized)
				return !this.world.isDaytime();
			let r = Hm(this.world, e, t, n);
			if (r > H(32)) return !1;
			let i = r - this.world.getSkylightSubtracted(),
				a = Um(this.world, e, t, n);
			return Math.max(a, i < 0 ? 0 : i) <= H(8);
		}
		getCanSpawnHere() {
			return (
				this.world.getDifficulty() !== Im.PEACEFUL &&
				this.rWdyBbQQTZRvJlTFS() &&
				super.getCanSpawnHere()
			);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.getAttributeMap().registerAttribute(Af.attackDamage);
		}
		OrSbvJfbRHC() {
			return !0;
		}
	},
	M_ = class extends Gh {
		constructor(e, t, n, r, i) {
			if ((super(), (this.rangedAttackTime = -1), e instanceof vp))
				(this.rangedAttackEntityHost = e),
					(this.entityHost = e),
					(this.entityMoveSpeed = t),
					(this.field_96561_g = n),
					(this.maxRangedAttackTime = r),
					(this.maxDist = i),
					(this.maxAttackDistance = i * i),
					this.setMutexBits(3);
			else
				throw Error(`ArrowAttackGoal requires Mob implements RangedAttackMob`);
		}
		shouldExecute() {
			let e = this.entityHost.getAttackTarget();
			return e === null ? !1 : ((this.attackTarget = e), !0);
		}
		continueExecuting() {
			return this.shouldExecute() || !this.entityHost.getNavigator().noPath();
		}
		resetTask() {
			(this.attackTarget = null),
				this.setSwingingArms(!1),
				(this.daVowx = 0),
				(this.rangedAttackTime = -1);
		}
		setSwingingArms(e) {
			this.rangedAttackEntityHost.setSwingingArms?.(e);
		}
		updateTask() {
			if (!this.attackTarget) return;
			let e = this.entityHost.pos.distanceToSquared(
					new E(
						this.attackTarget.pos.x,
						this.attackTarget.getEntityBoundingBox().min.y,
						this.attackTarget.pos.z,
					),
				),
				t = this.entityHost.kRjLkRhhSCKBIOd().daVowx(this.attackTarget);
			if (
				(t ? ++this.daVowx : (this.daVowx = 0),
				e <= this.maxAttackDistance && this.daVowx >= 20
					? this.entityHost.getNavigator().clearPathEntity()
					: this.entityHost
							.getNavigator()
							.tryMoveToEntityLiving(this.attackTarget, this.entityMoveSpeed),
				this.setSwingingArms(e <= this.maxAttackDistance && t),
				this.entityHost
					.getLookHelper()
					.setLookPositionWithEntity(this.attackTarget, 30, 30),
				--this.rangedAttackTime === 0)
			) {
				if (e > this.maxAttackDistance || !t) return;
				let n = Math.sqrt(e) / this.maxDist,
					r = (0, N.clamp)(n, 0.1, 1);
				this.rangedAttackEntityHost.rTlxJFzrutTVemxXbXzBDfRzmlHc(
					this.attackTarget,
					r,
				),
					(this.rangedAttackTime = Math.floor(
						n * (this.maxRangedAttackTime - this.field_96561_g) +
							this.field_96561_g,
					));
			} else if (this.rangedAttackTime < 0) {
				let t = Math.sqrt(e) / this.maxDist;
				this.rangedAttackTime = Math.floor(
					t * (this.maxRangedAttackTime - this.field_96561_g) +
						this.field_96561_g,
				);
			}
		}
	},
	N_ = class extends Gh {
		constructor(e, t, n, r) {
			super(),
				(this.attackTick = 0),
				(this.attacker = e),
				(this.worldObj = e.world),
				(this.speedTowardsTarget = n),
				(this.longMemory = r),
				(this.classTarget = t),
				this.setMutexBits(3);
		}
		shouldExecute() {
			let e = this.attacker.getAttackTarget();
			return e && e.isEntityAlive()
				? this.classTarget && e.type !== this.classTarget
					? !1
					: ((this.entityPathEntity = this.attacker
							.getNavigator()
							.getPathToEntityLiving(e)),
						!!this.entityPathEntity)
				: !1;
		}
		continueExecuting() {
			let e = this.attacker.getAttackTarget();
			return e && e.isEntityAlive()
				? this.longMemory
					? this.attacker.UOdZCwdgVakXLrhdwFWMiCHIFDygafsI(
							new I(e.pos.x, e.pos.y, e.pos.z),
						)
					: !this.attacker.getNavigator().noPath()
				: !1;
		}
		startExecuting() {
			this.attacker
				.getNavigator()
				.setPath(this.entityPathEntity, this.speedTowardsTarget),
				(this.delayCounter = 0);
		}
		resetTask() {
			this.attacker.getNavigator().clearPathEntity();
		}
		updateTask() {
			let e = this.attacker.getAttackTarget();
			this.attacker.getLookHelper().setLookPositionWithEntity(e, 30, 30);
			let t = this.attacker.pos.distanceToSquared(
					new E(e.pos.x, e.getEntityBoundingBox().min.y, e.pos.z),
				),
				n = this.BUZJVYcnTAoNeSiBQBUNM(e);
			this.delayCounter--,
				(this.longMemory || this.attacker.kRjLkRhhSCKBIOd().daVowx(e)) &&
					this.delayCounter <= 0 &&
					((this.targetX === 0 && this.targetY === 0 && this.targetZ === 0) ||
						e.pos.distanceToSquared(
							new E(this.targetX, this.targetY, this.targetZ),
						) >= 1 ||
						Math.random() < 0.05) &&
					((this.targetX = e.pos.x),
					(this.targetY = e.getEntityBoundingBox().min.y),
					(this.targetZ = e.pos.z),
					(this.delayCounter = 4 + Math.floor(Math.random() * 7)),
					t > 1024
						? (this.delayCounter += 10)
						: t > 256 && (this.delayCounter += 5),
					this.attacker
						.getNavigator()
						.tryMoveToEntityLiving(e, this.speedTowardsTarget) ||
						(this.delayCounter += 15)),
				(this.attackTick = Math.max(this.attackTick - 1, 0)),
				t <= n &&
					this.attackTick <= 0 &&
					this.attacker.kRjLkRhhSCKBIOd().daVowx(e) &&
					((this.attackTick = 20), this.attacker.attackEntityAsMob(e));
		}
		BUZJVYcnTAoNeSiBQBUNM(e) {
			return this.attacker.width * 2 * this.attacker.width * 2 + e.width;
		}
	},
	P_ = class e extends Gh {
		constructor(e, t, n = !1) {
			super(),
				(this.taskOwner = e),
				(this.shouldCheckSight = t),
				(this.nearbyOnly = n);
		}
		continueExecuting() {
			let e = this.taskOwner.getAttackTarget();
			if (e == null) return !1;
			if (e.isEntityAlive()) {
				let t = this.EftYWMBqULBsvMgId();
				if (this.taskOwner.getDistanceSqToEntity(e) > t * t) return !1;
				if (this.shouldCheckSight) {
					if (this.taskOwner.kRjLkRhhSCKBIOd().daVowx(e))
						this.targetUnseenTicks = 0;
					else if (++this.targetUnseenTicks > 60) return !1;
				}
				return (
					!(e instanceof pg) || (!e.abilities.invulnerable && !e.mobShield)
				);
			} else return !1;
		}
		EftYWMBqULBsvMgId() {
			return this.taskOwner.RiIffXrjbpbnEs() ?? 16;
		}
		startExecuting() {
			(this.targetSearchStatus = 0),
				(this.targetSearchDelay = 0),
				(this.targetUnseenTicks = 0);
		}
		resetTask() {
			this.taskOwner.setAttackTarget(null);
		}
		static QHKlYtJcarXFrbVb(e, t, n, r) {
			return t == null || t == e
				? !1
				: t.isEntityAlive()
					? (t instanceof pg && !n && t.abilities.invulnerable) ||
						(t instanceof pg && t.mobShield)
						? !1
						: !r || e.kRjLkRhhSCKBIOd().daVowx(t)
					: !1;
		}
		QHKlYtJcarXFrbVb(t, n) {
			return e.QHKlYtJcarXFrbVb(this.taskOwner, t, n, this.shouldCheckSight) &&
				this.taskOwner.UOdZCwdgVakXLrhdwFWMiCHIFDygafsI(
					new I(t.pos.x, t.pos.y, t.pos.z),
				)
				? !(
						this.nearbyOnly &&
						(--this.targetSearchDelay <= 0 && (this.targetSearchStatus = 0),
						this.targetSearchStatus == 0 &&
							(this.targetSearchStatus = this.HDdtVUQgmljeLA(t) ? 1 : 2),
						this.targetSearchStatus == 2)
					)
				: !1;
		}
		HDdtVUQgmljeLA(e) {
			this.targetSearchDelay = 10 + H(5);
			let t = this.taskOwner.getNavigator().getPathToEntityLiving(e);
			if (t == null) return !1;
			{
				let n = t.getFinalPathPoint();
				if (n == null) return !1;
				{
					let t = n.x - Math.floor(e.pos.x),
						r = n.z - Math.floor(e.pos.z);
					return t * t + r * r <= 2.25;
				}
			}
		}
	},
	F_ = class extends P_ {
		constructor(e, t, ...n) {
			super(e, !1),
				(this.entityCallsForHelp = t),
				(this.targetClasses = n),
				this.setMutexBits(1);
		}
		shouldExecute() {
			return (
				this.taskOwner.FNMbUVWuBkWcnNV() !== this.revengeTimerOld &&
				this.QHKlYtJcarXFrbVb(this.taskOwner.PGNaIKtsNAH(), !1)
			);
		}
		startExecuting() {
			if (
				(this.taskOwner.setAttackTarget(this.taskOwner.PGNaIKtsNAH()),
				(this.revengeTimerOld = this.taskOwner.FNMbUVWuBkWcnNV()),
				this.entityCallsForHelp)
			) {
				let e = this.EftYWMBqULBsvMgId(),
					t = this.taskOwner.world.getEntitiesWithinAABB(
						this.taskOwner.type,
						new rr(
							new E(
								this.taskOwner.pos.x,
								this.taskOwner.pos.y,
								this.taskOwner.pos.z,
							),
							new E(
								this.taskOwner.pos.x + 1,
								this.taskOwner.pos.y + 1,
								this.taskOwner.pos.z + 1,
							),
						).expandByVector(new E(e, 10, e)),
					);
				for (let e of t)
					if (
						e instanceof tg &&
						this.taskOwner !== e &&
						e.getAttackTarget() === null
					) {
						let t = !1;
						for (let n of this.targetClasses)
							if (e.type == n) {
								t = !0;
								break;
							}
						t || this.NSGhXCowOaZtDJCfhjDXa(e, this.taskOwner.PGNaIKtsNAH());
					}
			}
			super.startExecuting();
		}
		NSGhXCowOaZtDJCfhjDXa(e, t) {
			e.setAttackTarget(t);
		}
	},
	I_ = class e extends P_ {
		static {
			this.searchExpansion = new E();
		}
		constructor(e, t, n, r = !1, i = null, a = 10) {
			super(e, n, r),
				(this.targetClass = t),
				(this.targetSelector = i),
				(this.targetChance = a);
		}
		shouldExecute() {
			if (this.targetChance > 0 && H(this.targetChance) !== 0) return !1;
			{
				let t = this.EftYWMBqULBsvMgId(),
					n = this.taskOwner.world.getEntitiesWithinAABB(
						this.targetClass,
						this.taskOwner
							.getEntityBoundingBox()
							.clone()
							.expandByVector(e.searchExpansion.set(t, 4, t)),
					),
					r = null,
					i = 1 / 0;
				for (let e of n) {
					if (e instanceof pg) {
						let n = t,
							r = e;
						if (
							(r.sneak && (n *= 0.8),
							r.getDistanceSqToEntity(this.taskOwner) > n * n)
						)
							continue;
					}
					if (
						(this.targetSelector != null && !this.targetSelector(e)) ||
						!this.QHKlYtJcarXFrbVb(e, !1)
					)
						continue;
					let n = e.getDistanceSqToEntity(this.taskOwner);
					n < i && ((i = n), (r = e));
				}
				return r == null ? !1 : ((this.targetEntity = r), !0);
			}
		}
		startExecuting() {
			this.taskOwner.setAttackTarget(this.targetEntity), super.startExecuting();
		}
	},
	L_ = class extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.SKELETON),
				(this.type = `skeleton`),
				(this.aiArrowAttack = new M_(this, 1, 20, 60, 15)),
				(this.aiAttackOnCollide = new N_(this, `player`, 1.2, !1)),
				this.tasks.addTask(1, new Xh(this)),
				this.tasks.addTask(4, new Qh(this, 1)),
				this.tasks.addTask(6, new $h(this, `player`, 8)),
				this.tasks.addTask(6, new Kh(this)),
				this.targetTasks.addTask(1, new F_(this, !1, null)),
				this.targetTasks.addTask(2, new I_(this, `player`, !0)),
				this.targetTasks.addTask(3, new I_(this, `golem`, !0)),
				e != null && e.isServer && this.oeEoIPYtdnqHP();
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([[Af.LsGnEkwZXokWp, 0.25]]);
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(13, 0),
				this.dataWatcher.addObject(12, 0);
		}
		isSwingingArms() {
			return this.dataWatcher.getWatchableObjectByte(12) === 1;
		}
		setSwingingArms(e) {
			this.dataWatcher.updateObject(12, +!!e);
		}
		attackEntityAsMob(e) {
			return super.attackEntityAsMob(e)
				? (this.KPilSdLtsxjMhgB() == 1 && e instanceof vp, !0)
				: !1;
		}
		onLivingUpdate() {
			this.JyXGclCELWVLTa(),
				this.world.isClient &&
					this.KPilSdLtsxjMhgB() == 1 &&
					this.setSize(0.72, 2.535),
				super.onLivingUpdate();
		}
		onDeath(e) {
			if (
				(super.onDeath(e),
				e.getSourceOfDamage() instanceof yg && e.getEntity() instanceof pg)
			) {
				let t = e.getEntity(),
					n = t.pos.x - this.pos.x,
					r = t.pos.z - this.pos.z;
				n * n + r * r;
			}
		}
		getSoundInfo() {
			return { drop: W.arrow };
		}
		dropFewItems(e, t) {
			if (this.KPilSdLtsxjMhgB() == 1) {
				let e = H(3 + t) - 1;
				for (let t = 0; t < e; ++t) this.dropItem2(W.coal, 1);
			} else {
				let e = H(3 + t);
				for (let t = 0; t < e; ++t) this.dropItem2(W.arrow, 1);
			}
			let n = H(3 + t);
			for (let e = 0; e < n; ++e) this.dropItem2(W.bone, 1);
		}
		lrKjZckvkIfDr() {
			this.KPilSdLtsxjMhgB();
		}
		sRedHFsXAgOuhdsKgMykLuuxakbqf(e) {
			super.sRedHFsXAgOuhdsKgMykLuuxakbqf(e),
				this.setCurrentItemOrArmor(0, new U(W.bow));
		}
		onInitialSpawn(e, t) {
			return (
				(t = super.onInitialSpawn(e, t)),
				this.tasks.addTask(4, this.aiArrowAttack),
				this.sRedHFsXAgOuhdsKgMykLuuxakbqf(e),
				t
			);
		}
		oeEoIPYtdnqHP() {
			this.tasks.aZcbulFtQy(this.aiAttackOnCollide),
				this.tasks.aZcbulFtQy(this.aiArrowAttack);
			let e = this.getHeldItem();
			e != null && e.getItem() == W.bow
				? this.tasks.addTask(4, this.aiArrowAttack)
				: this.tasks.addTask(4, this.aiAttackOnCollide);
		}
		rTlxJFzrutTVemxXbXzBDfRzmlHc(e, t) {
			let n = new yg(this.world, this, e, 1.6, 5),
				r = Ep.getEnchantmentLevel(Tp.power.effectId, this.getHeldItem()),
				i = Ep.getEnchantmentLevel(Tp.punch.effectId, this.getHeldItem());
			n.TXINiBytd(
				t * 2 +
					qt() * 0.25 +
					this.world.getDifficulty().getDifficultyId() * 0.11,
			),
				r > 0 && n.TXINiBytd(n.nFFRhxzwj() + r * 0.5 + 0.5),
				i > 0 && n.RWVWmAbacvYyDGcLmcQS(i),
				(Ep.getEnchantmentLevel(Tp.flame.effectId, this.getHeldItem()) > 0 ||
					this.KPilSdLtsxjMhgB() == 1) &&
					n.setFire(100),
				this.playSound(`random.bow`, 1, 1 / (Math.random() * 0.4 + 0.8)),
				this.world.spawnEntityInWorld(n);
		}
		KPilSdLtsxjMhgB() {
			return this.dataWatcher.getWatchableObjectByte(13);
		}
		NedKgNDtKDUWbEC(e) {
			this.dataWatcher.updateObject(13, e),
				e == 1 ? this.setSize(0.72, 2.535) : this.setSize(0.6, 1.95);
		}
		setCurrentItemOrArmor(e, t) {
			super.setCurrentItemOrArmor(e, t),
				this.world.isServer && e == 0 && this.oeEoIPYtdnqHP();
		}
		getEyeHeight() {
			return this.KPilSdLtsxjMhgB() == 1 ? super.getEyeHeight() : 1.74;
		}
		IwFcnTPyRZ() {
			return this.isChild() ? 0 : -0.35;
		}
	},
	ide = class extends Gh {
		constructor(e) {
			super(), (this.swellingCreeper = e), this.setMutexBits(1);
		}
		shouldExecute() {
			let e = this.swellingCreeper.getAttackTarget();
			return (
				this.swellingCreeper.BWGORClHxonhegC() > 0 ||
				(e != null && this.swellingCreeper.getDistanceSqToEntity(e) < 9)
			);
		}
		startExecuting() {
			this.swellingCreeper.getNavigator().clearPathEntity(),
				(this.creeperAttackTarget = this.swellingCreeper.getAttackTarget());
		}
		resetTask() {
			this.creeperAttackTarget = null;
		}
		updateTask() {
			this.creeperAttackTarget == null ||
			this.swellingCreeper.getDistanceSqToEntity(this.creeperAttackTarget) > 49
				? this.swellingCreeper.tsWDWuPnHIQxyVt(-1)
				: this.swellingCreeper
							.kRjLkRhhSCKBIOd()
							.daVowx(this.creeperAttackTarget)
					? this.swellingCreeper.tsWDWuPnHIQxyVt(1)
					: this.swellingCreeper.tsWDWuPnHIQxyVt(-1);
		}
	},
	R_ = class e extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.CREEPER),
				(this.type = `creeper`),
				(this.lastActiveTime = 0),
				(this.timeSinceIgnited = 0),
				(this.fuseTime = 30),
				(this.explosionRadius = 3),
				(this.field_175494_bm = 0),
				this.setSize(0.6, 1.625),
				this.tasks.addTask(1, new Xh(this)),
				this.tasks.addTask(2, new ide(this)),
				this.tasks.addTask(4, new N_(this, ``, 1, !1)),
				this.tasks.addTask(5, new Qh(this, 0.8)),
				this.tasks.addTask(6, new $h(this, `player`, 8)),
				this.tasks.addTask(6, new Kh(this)),
				this.targetTasks.addTask(1, new I_(this, `player`, !0)),
				this.targetTasks.addTask(2, new F_(this, !1));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([[Af.LsGnEkwZXokWp, 0.25]]);
		}
		CCkLDohhtEAlHBLj() {
			return this.getAttackTarget() == null ? 3 : 3 + (this.getHealth() - 1);
		}
		fall(e, t) {
			super.fall(e, t),
				(this.timeSinceIgnited = (0, N.toInteger)(
					this.timeSinceIgnited + e * 1.5,
				)),
				this.timeSinceIgnited > this.fuseTime - 5 &&
					(this.timeSinceIgnited = this.fuseTime - 5);
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(16, -1),
				this.dataWatcher.addObject(17, 0),
				this.dataWatcher.addObject(18, 0);
		}
		update() {
			if (this.isEntityAlive()) {
				(this.lastActiveTime = this.timeSinceIgnited),
					this.dQNiGQtINZ() && this.tsWDWuPnHIQxyVt(1);
				let e = this.BWGORClHxonhegC();
				e > 0 &&
					this.timeSinceIgnited == 0 &&
					this.playSound(`creeper.primed`, 1, 0.5),
					(this.timeSinceIgnited += e),
					this.timeSinceIgnited < 0 && (this.timeSinceIgnited = 0),
					this.timeSinceIgnited >= this.fuseTime &&
						((this.timeSinceIgnited = this.fuseTime), this.explode());
			}
			super.update();
		}
		getSoundInfo() {
			return {
				hurt: `mob.creeper.say`,
				death: `mob.creeper.death`,
				drop: W.gunpowder,
			};
		}
		onDeath(t) {
			super.onDeath(t),
				t.getEntity() instanceof L_ ||
					(t.getEntity() instanceof e &&
						t.getEntity() != this &&
						t.getEntity().txwMhHOTYS() &&
						t.getEntity().YPXwNiDxIMu() &&
						t.getEntity().xLGCFRfBJyHbkc());
		}
		attackEntityAsMob(e) {
			return !0;
		}
		txwMhHOTYS() {
			return this.dataWatcher.getWatchableObjectByte(17) == 1;
		}
		HEEQfbjHWDilfSeketZiNbEE(e) {
			return (
				(this.lastActiveTime +
					(this.timeSinceIgnited - this.lastActiveTime) * e) /
				(this.fuseTime - 2)
			);
		}
		BWGORClHxonhegC() {
			return this.dataWatcher.getWatchableObjectByte(16);
		}
		tsWDWuPnHIQxyVt(e) {
			this.dataWatcher.updateObject(16, e);
		}
		ERPrGzLknSEurPUtbPG() {
			super.ERPrGzLknSEurPUtbPG(), this.dataWatcher.updateObject(17, 1);
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			return t != null &&
				t.getItem() == W.flint_and_steel &&
				(this.world.playSoundAtPosition(
					`fire.ignite`,
					1,
					Math.random() * 0.4 + 0.8,
					this.pos.clone().addScalar(0.5),
				),
				this.world.isServer)
				? (this.ignite(), t.damageItem(1, e), !0)
				: super.interact(e);
		}
		explode() {
			if (this.world.isServer) {
				let e = this.world.getMobGriefing(),
					t = this.txwMhHOTYS() ? 1 : 0.4;
				this.world.createExplosion(
					this,
					this.pos.x,
					this.pos.y,
					this.pos.z,
					this.explosionRadius * t,
					e,
				),
					this.setDead();
			}
		}
		dQNiGQtINZ() {
			return this.dataWatcher.getWatchableObjectByte(18) != 0;
		}
		ignite() {
			this.dataWatcher.updateObject(18, 1);
		}
		YPXwNiDxIMu() {
			return this.field_175494_bm < 1 && !0;
		}
		xLGCFRfBJyHbkc() {
			++this.field_175494_bm;
		}
	},
	z_ = 4,
	B_ = 25,
	ade = 25,
	V_ = class extends tg {
		constructor(e) {
			super(e),
				(this.identifier = B.IRON_GOLEM),
				(this.type = `iron_golem`),
				(this.attackTimer = 0),
				(this.playerCreated = !1),
				this.setSize(1.4, 2.9),
				this.getNavigator().setAvoidsWater(!0),
				this.tasks.addTask(1, new N_(this, null, 1, !0)),
				this.tasks.addTask(2, new eg(this, 1)),
				this.tasks.addTask(6, new Qh(this, 0.6)),
				this.tasks.addTask(7, new $h(this, `player`, 6)),
				this.tasks.addTask(8, new Kh(this)),
				this.targetTasks.addTask(2, new F_(this, !1)),
				this.targetTasks.addTask(
					3,
					new I_(
						this,
						null,
						!1,
						!0,
						(e) => e instanceof j_ && !(e instanceof R_),
					),
				);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 100],
					[Af.LsGnEkwZXokWp, 0.25],
					[Af.knockbackResistance, 1],
				]);
		}
		onLivingUpdate() {
			super.onLivingUpdate(), this.attackTimer > 0 && --this.attackTimer;
		}
		attackEntityAsMob(e) {
			(this.attackTimer = 10), this.world.setEntityState(this, z_);
			let t = e.attackEntityFrom(hg.causeMobDamage(this), 7 + H(15));
			return (
				t && (e.motion.y += 0.4), this.playSound(`mob.irongolem.throw`, 1, 1), t
			);
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			return t != null &&
				t.getItem() === W.iron_ingot &&
				this.getHealth() < this.getMaxHealth()
				? (this.world.isServer &&
						(e.abilities.creative ||
							(--t.stackSize,
							t.stackSize <= 0 &&
								e.inventory.setInventorySlotContents(
									e.inventory.currentItem,
									null,
								)),
						this.heal(ade),
						this.playSound(`mob.irongolem.hit`, 1, 1),
						this.world.setEntityState(this, B_)),
					!0)
				: super.interact(e);
		}
		handleStatusUpdate(e) {
			if (e === z_)
				(this.attackTimer = 10), this.playSound(`mob.irongolem.throw`, 1, 1);
			else if (e === B_)
				for (let e = 0; e < 7; e++)
					this.world.spawnParticle(
						L.VILLAGER_HAPPY,
						this.pos.x + Math.random() * this.width * 2 - this.width,
						this.pos.y + 0.5 + Math.random() * this.height,
						this.pos.z + Math.random() * this.width * 2 - this.width,
						qt() * 0.02,
						qt() * 0.02,
						qt() * 0.02,
					);
			else super.handleStatusUpdate(e);
		}
		getAttackTimer() {
			return this.attackTimer;
		}
		setPlayerCreated(e) {
			this.playerCreated = e;
		}
		isPlayerCreated() {
			return this.playerCreated;
		}
		ElOYDqhaCq() {
			return !this.playerCreated;
		}
		getSoundInfo() {
			return {
				hurt: `mob.irongolem.hit`,
				death: `mob.irongolem.death`,
				step: `mob.irongolem.walk`,
			};
		}
		dropFewItems(e, t) {
			let n = H(3),
				r = W.getItemByName(`poppy`);
			if (r != null) for (let e = 0; e < n; ++e) this.dropItem2(r, 1);
			let i = 3 + H(3),
				a = W.getItemByName(`iron_ingot`);
			if (a != null) for (let e = 0; e < i; ++e) this.dropItem2(a, 1);
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.PlayerCreated = M.byte(+!!this.playerCreated));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), this.setPlayerCreated(!!e.PlayerCreated);
		}
	},
	H_ = class extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.SNOWMAN),
				(this.type = `snowman`),
				this.getNavigator().setBreakDoors(!0),
				this.tasks.addTask(1, new M_(this, 1.25, 20, 20, 10)),
				this.tasks.addTask(2, new Qh(this, 1)),
				this.tasks.addTask(3, new $h(this, `player`, 8)),
				this.tasks.addTask(4, new Kh(this)),
				this.jyzItopwWlWEw(),
				this.setSize(0.7, 1.9);
		}
		jyzItopwWlWEw() {
			this.targetTasks.addTask(2, new I_(this, `spider`, !0));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.LsGnEkwZXokWp, 0.2],
					[Af.maxHealth, 4],
				]);
		}
		entityInit() {
			super.entityInit(),
				this.getDataWatcher().addObject(12, 0),
				this.getDataWatcher().addObject(13, 0),
				this.getDataWatcher().addObject(14, 0);
		}
		rTlxJFzrutTVemxXbXzBDfRzmlHc(e, t) {
			let n = new i_(this.world, this),
				r = e.pos.y + e.getEyeHeight() - 1.1,
				i = e.pos.x - this.pos.x,
				a = r - n.pos.y,
				o = e.pos.z - this.pos.z,
				s = Math.sqrt(i * i + o * o) * 0.2;
			n.nNLalXkNPjNUfOgmicQ(i, a + s, o, 1.6, 12),
				this.playSound(`random.bow`, 1, 1 / (Math.random() * 0.4 + 0.8)),
				this.world.spawnEntityInWorld(n);
		}
		onLivingUpdate() {
			if ((super.onLivingUpdate(), this.world.isServer && !this.wRXRFUqmOEWU()))
				for (let e = 0; e < 4; ++e) {
					let t = new I(
						Math.floor(this.pos.x + ((e % 2) * 2 - 1) * 0.25),
						Math.floor(this.pos.y),
						Math.floor(this.pos.z + (((e / 2) % 2) * 2 - 1) * 0.25),
					);
					this.world.getBlockState(t).getBlock().getMaterial() == R.air &&
						G.snow.canPlaceBlockAt(this.world, t) &&
						this.world.setBlockState(t, G.snow.defaultState);
				}
		}
		update() {
			super.update();
		}
		getSoundInfo() {
			return { step: `step.snow`, drop: W.snowball };
		}
		dropFewItems(e, t) {
			let n = H(16);
			for (let e = 0; e < n; ++e) this.dropItem2(W.snowball, 1);
		}
		getEyeHeight() {
			return 1.7;
		}
	},
	U_ = 16,
	ode = 0.6,
	sde = 1.5,
	W_ = 256,
	G_ = 64,
	K_ = 64,
	q_ = 0.1,
	J_ = 3,
	cde = 4,
	lde = 1024,
	ude = 1,
	dde = 100,
	fde = 4,
	Y_ = [64, 128, 256, 512, 1024],
	pde = {
		biped: [`head`, `torso`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg`],
		quadruped: [
			`head`,
			`torso`,
			`frontLeftLeg`,
			`frontRightLeg`,
			`backLeftLeg`,
			`backRightLeg`,
		],
		blob: [`body`],
		static: [],
	},
	X_ = [`biped`, `quadruped`, `blob`, `static`],
	Z_ = [`passive`, `neutral`, `hostile`, `still`],
	Q_ = Z_,
	$_ = [`land`, `flying`, `swimming`];
function ev(e, t, n, r) {
	let i = Number(e);
	if (!Number.isFinite(i) || i < n || i > r)
		throw Error(`entity def: ${t} must be ${n}..${r}`);
	return i + 0;
}
function tv(e, t, n) {
	if (e != null) {
		if (typeof e != `string` || e.length === 0 || e.length > n)
			throw Error(`entity def: ${t} must be a string of at most ${n} chars`);
		return e;
	}
}
function nv(e) {
	if (typeof e?.name != `string` || !e.name.includes(`:`) || e.name.length > 64)
		throw Error(
			`entity def: name must be namespaced (pack:entity) and at most 64 chars`,
		);
	if (!X_.includes(e.rig))
		throw Error(`entity def: rig must be one of ${X_.join(`, `)}`);
	if (
		typeof e.texture != `string` ||
		e.texture.length === 0 ||
		e.texture.length > 64 * 1024
	)
		throw Error(
			`entity def: texture must be a URL (data:/pack-relative/absolute) up to 64KB`,
		);
	if (e.model == null || typeof e.model != `object` || Array.isArray(e.model))
		throw Error(`entity def: model must be an object of named joints`);
	let t = {},
		n = 0,
		r = Object.keys(e.model);
	if (r.length === 0) throw Error(`entity def: model needs at least one joint`);
	if (r.length > U_) throw Error(`entity def: too many joints (max ${U_})`);
	for (let i of r) {
		if (i.length === 0 || i.length > 32)
			throw Error(`entity def: joint names must be 1-32 chars`);
		let r = e.model[i],
			a = Array.isArray(r?.cubes)
				? r.cubes
				: Array.isArray(r?.boxes)
					? r.boxes
					: [];
		if (a.length === 0)
			throw Error(`entity def: joint "${i}" needs at least one box`);
		if (((n += a.length), n > W_))
			throw Error(`entity def: too many boxes (max ${W_} total)`);
		let o =
				Array.isArray(r?.cubes) || a.some((e) => Array.isArray(e?.origin))
					? -1
					: 1,
			s =
				Array.isArray(r?.pivot) && r.pivot.length === 3
					? [
							ev(r.pivot[0], `pivot x`, -512, 512),
							ev(r.pivot[1], `pivot y`, -512, 512),
							ev(r.pivot[2], `pivot z`, -512, 512),
						]
					: [0, 0, 0],
			c = (e, t) => {
				if (e != null) {
					if (!Array.isArray(e) || e.length !== 3)
						throw Error(
							`entity def: joint "${i}" ${t} must be [x, y, z] degrees`,
						);
					return [
						ev(e[0], `${t} x`, -360, 360),
						o * ev(e[1], `${t} y`, -360, 360) + 0,
						o * ev(e[2], `${t} z`, -360, 360) + 0,
					];
				}
			},
			l = {
				boxes: a.map((e) => {
					let t = Array.isArray(e?.size) ? e.size : [e?.w, e?.h, e?.d],
						n = ev(t[0], `box w/size`, 0.1, G_),
						r = ev(t[1], `box h/size`, 0.1, G_),
						i = ev(t[2], `box d/size`, 0.1, G_),
						a = Array.isArray(e?.uv) ? e.uv : [e?.u ?? 0, e?.v ?? 0],
						l = ev(a[0], `box u/uv`, 0, 1024),
						u = ev(a[1], `box v/uv`, 0, 1024),
						d,
						f,
						p;
					if (Array.isArray(e?.origin)) {
						let t = ev(e.origin[0], `box origin x`, -512, 512) + n / 2,
							a = ev(e.origin[1], `box origin y`, -512, 512) + r / 2,
							c = ev(e.origin[2], `box origin z`, -512, 512) + i / 2;
						(d = ev(o * (t - s[0]), `box x`, -64, K_)),
							(f = ev(a - s[1], `box y`, -64, K_)),
							(p = ev(c - s[2], `box z`, -64, K_));
					} else
						(d = ev(o * (e?.x ?? 0), `box x`, -64, K_)),
							(f = ev(e?.y ?? 0, `box y`, -64, K_)),
							(p = ev(e?.z ?? 0, `box z`, -64, K_));
					let m = { w: n, h: r, d: i, x: d, y: f, z: p, u: l, v: u },
						h = c(e?.rotation, `box rotation`);
					return h && (m.rotation = h), m;
				}),
			};
		if (r?.pivot != null) {
			if (!Array.isArray(r.pivot) || r.pivot.length !== 3)
				throw Error(`entity def: joint "${i}" pivot must be [x, y, z]`);
			l.pivot = [
				ev(o * s[0], `pivot x`, -64, K_),
				ev(s[1], `pivot y`, -64, K_ * 2),
				ev(s[2], `pivot z`, -64, K_),
			];
		}
		let u = c(r?.rotation, `rotation`);
		u && (l.rotation = u), (t[i] = l);
	}
	let i = { name: e.name, rig: e.rig, model: t, texture: e.texture },
		a = tv(e.displayName, `displayName`, 48);
	if ((a !== void 0 && (i.displayName = a), e.textureSize != null)) {
		let t = ev(e.textureSize, `textureSize`, 64, 1024);
		if (!Y_.includes(t))
			throw Error(`entity def: textureSize must be one of ${Y_.join(`, `)}`);
		i.textureSize = t;
	}
	if (e.transparent != null) {
		if (typeof e.transparent != `boolean`)
			throw Error(`entity def: transparent must be a boolean`);
		e.transparent && (i.transparent = !0);
	}
	if (
		(e.health != null && (i.health = ev(e.health, `health`, 1, lde)),
		e.speed != null && (i.speed = ev(e.speed, `speed`, 0, ude)),
		e.attackDamage != null &&
			(i.attackDamage = ev(e.attackDamage, `attackDamage`, 0, dde)),
		e.size != null &&
			(i.size = {
				width: ev(e.size.width, `size.width`, q_, J_),
				height: ev(e.size.height, `size.height`, q_, cde),
			}),
		e.behavior != null)
	) {
		if (!Q_.includes(e.behavior))
			throw Error(`entity def: behavior must be one of ${Q_.join(`, `)}`);
		i.behavior = e.behavior;
	}
	if (e.movement != null) {
		if (!$_.includes(e.movement))
			throw Error(`entity def: movement must be one of ${$_.join(`, `)}`);
		e.movement !== `land` && (i.movement = e.movement);
	}
	if (e.ride != null) {
		if (typeof e.ride != `object`)
			throw Error(`entity def: ride must be an object`);
		let t = e.ride,
			n = {};
		t.seatHeight != null &&
			(n.seatHeight = ev(t.seatHeight, `ride.seatHeight`, -2, 6)),
			t.seatForward != null &&
				(n.seatForward = ev(t.seatForward, `ride.seatForward`, -3, J_)),
			t.speed != null && (n.speed = ev(t.speed, `ride.speed`, 0, ode)),
			t.jump != null && (n.jump = ev(t.jump, `ride.jump`, 0, sde));
		for (let e of [`steer`, `mountOnClick`])
			if (t[e] != null) {
				if (typeof t[e] != `boolean`)
					throw Error(`entity def: ride.${e} must be true or false`);
				t[e] === !1 && (n[e] = !1);
			}
		i.ride = n;
	}
	if (
		(e.scale != null && (i.scale = ev(e.scale, `scale`, 0.1, fde)),
		e.sounds != null)
	) {
		let t = {};
		for (let n of [`living`, `hurt`, `death`, `step`]) {
			let r = tv(e.sounds[n], `sounds.${n}`, 64);
			r !== void 0 && (t[n] = r);
		}
		i.sounds = t;
	}
	if (e.drop != null) {
		let t = tv(e.drop.item, `drop.item`, 64);
		if (t === void 0) throw Error(`entity def: drop needs an item name`);
		(i.drop = { item: t }),
			e.drop.min != null &&
				(i.drop.min = Math.floor(ev(e.drop.min, `drop.min`, 0, 64))),
			e.drop.max != null &&
				(i.drop.max = Math.floor(ev(e.drop.max, `drop.max`, 0, 64)));
	}
	return i;
}
var rv = new Map(),
	mde = 0;
function iv(e) {
	return rv.get(e);
}
function av() {
	return [...rv.values()];
}
function hde(e, t) {
	rv.clear();
	for (let n of e)
		try {
			let e = nv(n);
			rv.set(e.name, e);
		} catch (e) {
			t?.(e);
		}
	mde++;
}
var gde = 0.1,
	ov = 8,
	_de = 4,
	vde = 12;
function sv(e, t, n, r) {
	return (
		e.world
			.getBlockState(new I(Math.floor(t), Math.floor(n), Math.floor(r)))
			.getBlock()
			.getMaterial() === R.water
	);
}
function cv(e, t, n, r) {
	let i = e.world
		.getBlockState(new I(Math.floor(t), Math.floor(n), Math.floor(r)))
		.getBlock()
		.getMaterial();
	return !i.blocksMovement() && !i.isLiquid();
}
function yde(e, t, n, r, i) {
	for (let a = 1; a <= i; a++) {
		let i = e.world
			.getBlockState(new I(Math.floor(t), Math.floor(n) - a, Math.floor(r)))
			.getBlock()
			.getMaterial();
		if (i.blocksMovement() || i.isLiquid()) return !0;
	}
	return !1;
}
var bde = class extends gm {
	constructor(e, t) {
		super(e), (this.swimming = t);
	}
	CEYzcltVOypCbVBRrZ() {
		let e = this.entity;
		if (
			(e.YpEAZSjJDPBPHz(0), !this.update || (this.swimming && !e.isInWater()))
		)
			return;
		let t = this.posX - e.pos.x,
			n = this.posY - e.pos.y,
			r = this.posZ - e.pos.z,
			i = Math.sqrt(t * t + n * n + r * r);
		if (i < 0.5 || e.isCollidedHorizontally) {
			this.update = !1;
			return;
		}
		let a = t / i,
			o = n / i,
			s = r / i;
		if (
			this.swimming &&
			!sv(e, e.pos.x + a, e.pos.y + e.height / 2 + o, e.pos.z + s)
		) {
			this.update = !1;
			return;
		}
		let c =
			e.getEntityAttribute(Af.LsGnEkwZXokWp).getAttributeValue() *
			this.speed *
			gde;
		(e.motion.x += a * c),
			(e.motion.y += o * c),
			(e.motion.z += s * c),
			(e.renderYawOffset = e.yaw = Math.atan2(e.motion.x, e.motion.z));
	}
};
function lv(e, t) {
	if (t && !e.isInWater()) return !1;
	e.moveEntity(e.motion.x, e.motion.y, e.motion.z);
	let n = e.isInWater() ? (t ? 0.9 : 0.8) : e.UzEHqNro() ? 0.5 : 0.91;
	(e.motion.x *= n),
		(e.motion.y *= n),
		(e.motion.z *= n),
		(e.prevLimbSwingAmount = e.limbSwingAmount);
	let r = e.pos.x - e.prevPos.x,
		i = e.pos.z - e.prevPos.z,
		a = Math.min(1, Math.sqrt(r * r + i * i) * 4);
	return (
		(e.limbSwingAmount += (a - e.limbSwingAmount) * 0.4),
		(e.limbSwing += e.limbSwingAmount),
		!0
	);
}
var xde = class extends Gh {
		constructor(e, t, n) {
			super(),
				(this.mob = e),
				(this.swimming = t),
				(this.fleeWhenHurt = n),
				this.setMutexBits(1);
		}
		shouldExecute() {
			return this.fleeWhenHurt && this.mob.hurtTime > 0
				? !0
				: this.mob.NZgoudUcQahZM().OzWdsjxxXB() ||
						(this.swimming && !this.mob.isInWater())
					? !1
					: Math.random() < 1 / 30;
		}
		continueExecuting() {
			return !1;
		}
		startExecuting() {
			let e = this.mob;
			for (let t = 0; t < 8; t++) {
				let t = e.pos.x + (Math.random() * 2 - 1) * ov,
					n = e.pos.y + (Math.random() * 2 - 1) * _de,
					r = e.pos.z + (Math.random() * 2 - 1) * ov;
				if (
					n < 1 ||
					n > 254 ||
					!(this.swimming
						? sv(e, t, n + e.height / 2, r)
						: cv(e, t, n, r) &&
							cv(e, t, n + e.height, r) &&
							yde(e, t, n, r, vde))
				)
					continue;
				let i = this.fleeWhenHurt && e.hurtTime > 0;
				e.NZgoudUcQahZM().uxtTTQDIF(t, n, r, i ? 1.6 : 1);
				return;
			}
		}
	},
	Sde = class extends Gh {
		constructor(e) {
			super(), (this.mob = e), (this.attackTick = 0), this.setMutexBits(3);
		}
		shouldExecute() {
			let e = this.mob.getAttackTarget();
			return e != null && e.isEntityAlive();
		}
		resetTask() {
			this.attackTick = 0;
		}
		updateTask() {
			let e = this.mob.getAttackTarget();
			if (!e) return;
			this.mob.getLookHelper().setLookPositionWithEntity(e, 30, 30),
				this.mob
					.NZgoudUcQahZM()
					.uxtTTQDIF(
						e.pos.x,
						e.pos.y + e.height / 2 - this.mob.height / 2,
						e.pos.z,
						1.25,
					),
				(this.attackTick = Math.max(this.attackTick - 1, 0));
			let t = this.mob.width * 2 * this.mob.width * 2 + e.width,
				n = e.pos.x - this.mob.pos.x,
				r = e.pos.y - this.mob.pos.y,
				i = e.pos.z - this.mob.pos.z;
			this.attackTick <= 0 &&
				n * n + r * r + i * i <= t + 1 &&
				((this.attackTick = 20), this.mob.attackEntityAsMob(e));
		}
	},
	uv = class extends tg {
		constructor(e, t) {
			super(e),
				(this.identifier = B.MOD_MOB),
				(this.type = `mod_mob`),
				(this.kind = ``),
				(this.aiInstalled = !1),
				this.dataWatcher.addObject(16, 0),
				this.setSize(0.6, 1.8),
				t && this.setKind(t, !0);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.getAttributeMap().registerAttribute(Af.attackDamage);
		}
		def() {
			return this.kind ? iv(this.kind) : void 0;
		}
		setKind(e, t = !1) {
			this.kind = e;
			let n = this.def();
			if (!n) return;
			let r = n.size ?? { width: 0.6, height: 1.8 };
			this.setSize(r.width, r.height),
				this.getEntityAttribute(Af.maxHealth)?.setBaseValue(n.health ?? 20),
				this.getEntityAttribute(Af.LsGnEkwZXokWp)?.setBaseValue(
					n.speed ?? 0.25,
				),
				this.getEntityAttribute(Af.attackDamage)?.setBaseValue(
					n.attackDamage ?? 3,
				),
				t && this.setHealth(this.getMaxHealth()),
				this.installAI(n);
		}
		getBehavior() {
			return this.behaviorOverride ?? this.def()?.behavior ?? `passive`;
		}
		getMovement() {
			return (
				(this.world.isClient
					? $_[this.dataWatcher.getWatchableObjectByte(16) - 1]
					: this.movementOverride) ??
				this.def()?.movement ??
				`land`
			);
		}
		syncMovementOverride() {
			this.dataWatcher.updateObject(
				16,
				this.movementOverride ? $_.indexOf(this.movementOverride) + 1 : 0,
			);
		}
		setBehavior(e) {
			if (!Z_.includes(e))
				throw Error(`behavior must be one of ${Z_.join(`, `)}`);
			(this.behaviorOverride = e), this.reinstallAI();
		}
		setMovement(e) {
			if (!$_.includes(e))
				throw Error(`movement must be one of ${$_.join(`, `)}`);
			(this.movementOverride = e),
				this.syncMovementOverride(),
				this.reinstallAI();
		}
		reinstallAI() {
			let e = this.def();
			!e ||
				!this.aiInstalled ||
				(this.tasks.clear(),
				this.targetTasks.clear(),
				this.getNavigator().clearPathEntity(),
				(this.getBehavior() === `passive` || this.getBehavior() === `still`) &&
					this.setAttackTarget(null),
				(this.aiInstalled = !1),
				this.installAI(e));
		}
		installAI(e) {
			if (this.aiInstalled) return;
			this.aiInstalled = !0;
			let t = this.getBehavior(),
				n = this.getMovement();
			if (n === `land`)
				this.landMoveHelper && (this.moveHelper = this.landMoveHelper),
					this.installLandAI(t);
			else {
				this.landMoveHelper ??= this.moveHelper;
				let e = n === `swimming`;
				(this.moveHelper = new bde(this, e)),
					t !== `still` &&
						this.tasks.addTask(6, new xde(this, e, t === `passive`)),
					(t === `neutral` || t === `hostile`) &&
						(this.tasks.addTask(2, new Sde(this)),
						this.targetTasks.addTask(1, new F_(this, !1)),
						t === `hostile` &&
							this.targetTasks.addTask(2, new I_(this, `player`, !0)));
			}
			this.tasks.addTask(7, new $h(this, `player`, 8)),
				this.tasks.addTask(8, new Kh(this));
		}
		installLandAI(e) {
			switch ((this.tasks.addTask(0, new Xh(this)), e)) {
				case `still`:
					break;
				case `passive`:
					this.tasks.addTask(1, new Yh(this, 1.25)),
						this.tasks.addTask(6, new Qh(this, 1));
					break;
				case `neutral`:
					this.tasks.addTask(2, new N_(this, ``, 1, !0)),
						this.tasks.addTask(6, new Qh(this, 1)),
						this.targetTasks.addTask(1, new F_(this, !1));
					break;
				case `hostile`:
					this.tasks.addTask(2, new N_(this, ``, 1, !1)),
						this.tasks.addTask(6, new Qh(this, 1)),
						this.targetTasks.addTask(1, new F_(this, !1)),
						this.targetTasks.addTask(2, new I_(this, `player`, !0));
					break;
			}
		}
		getRideSteering() {
			let e = this.def(),
				t = e?.ride;
			return t == null || t.steer === !1
				? null
				: { speed: t.speed ?? 0.6 * (e?.speed ?? 0.25), jump: t.jump ?? 0.5 };
		}
		keepsRiderUnderwater() {
			return this.getMovement() === `swimming`;
		}
		moveRidden3D(e, t) {
			let n = this.getMovement();
			if (!(n === `flying` || (n === `swimming` && this.isInWater())))
				return !1;
			let r = -e.EGuzgfDgrXt;
			return (
				this.NydQJrcVyU(-e.pFyGAwuiQx, r, t),
				(this.motion.y += e.getLook().y * Math.sign(r) * t),
				e.jumping && (this.motion.y += t),
				lv(this, n === `swimming`)
			);
		}
		canMountOnClick() {
			let e = this.def()?.ride;
			return e != null && e.mountOnClick !== !1 && this.riddenByEntity == null;
		}
		interact(e) {
			return !this.canMountOnClick() || e.isRiding() || e.sneak || this.dead
				? super.interact(e)
				: (this.world.isServer && e.mountEntity(this), !0);
		}
		BiwmFRGuJiXGeGfhFwe() {
			return this.canMountOnClick();
		}
		fwAkKQSQNgwbmLMmnZR() {
			let e = this.def()?.ride;
			this.seatRider(e?.seatHeight ?? this.height, e?.seatForward ?? 0);
		}
		NONsHfyghtqTISMJmjNpG(e, t) {
			let n = this.getMovement();
			(n !== `land` && this.PhqCMqCKHmpgr() && lv(this, n === `swimming`)) ||
				super.NONsHfyghtqTISMJmjNpG(e, t);
		}
		fall(e, t) {
			this.getMovement() !== `flying` && super.fall(e, t);
		}
		updateFallState(e, t, n, r) {
			if (this.getMovement() === `flying`) {
				this.fallDistance = 0;
				return;
			}
			super.updateFallState(e, t, n, r);
		}
		cVpJAUOBtgMLSdkmTNVM() {
			return this.getMovement() === `swimming` || super.cVpJAUOBtgMLSdkmTNVM();
		}
		isOnLadder() {
			return this.getMovement() === `flying` ? !1 : super.isOnLadder();
		}
		update() {
			if (this.world.isServer && this.ticksExisted > 1 && !this.def()) {
				this.setDead();
				return;
			}
			super.update();
		}
		ElOYDqhaCq() {
			return !1;
		}
		attackEntityFrom(e, t) {
			return this.riddenByEntity != null &&
				e.getEntity() === this.riddenByEntity
				? !1
				: super.attackEntityFrom(e, t);
		}
		attackEntityAsMob(e) {
			let t = this.getEntityAttribute(Af.attackDamage).getAttributeValue();
			return e.attackEntityFrom(hg.causeMobDamage(this), t);
		}
		getSoundInfo() {
			let e = this.def()?.sounds;
			return {
				living: e?.living,
				hurt: e?.hurt,
				death: e?.death,
				step: e?.step,
			};
		}
		YdFmQublQOY() {
			let e = this.def()?.drop;
			return e ? (W.getItemByName(e.item) ?? null) : null;
		}
		dropFewItems(e, t) {
			let n = this.def()?.drop,
				r = this.YdFmQublQOY();
			if (!n || !r) return;
			let i = n.min ?? 0,
				a = i + H(Math.max(n.max ?? 1, i) - i + 1);
			for (let e = 0; e < a; e++) this.dropItem2(r, 1);
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.Kind = M.string(this.kind)),
				this.behaviorOverride && (e.Behavior = M.string(this.behaviorOverride)),
				this.movementOverride && (e.Movement = M.string(this.movementOverride));
		}
		readEntityFromNBT(e) {
			let t = e.Behavior;
			typeof t == `string` && Z_.includes(t) && (this.behaviorOverride = t);
			let n = e.Movement;
			typeof n == `string` &&
				$_.includes(n) &&
				((this.movementOverride = n), this.syncMovementOverride()),
				typeof e.Kind == `string` && e.Kind.length > 0 && this.setKind(e.Kind),
				super.readEntityFromNBT(e);
		}
	},
	Cde = class extends tf {
		constructor(e) {
			super(e), (this.projectile = e);
		}
	},
	dv = new Map(),
	wde = 0,
	Tde = new Map([
		[
			`safari:dart`,
			{
				name: `safari:dart`,
				renderItem: `arrow`,
				damage: 0,
				gravity: 0.01,
				drag: 1,
				size: 0.1,
				renderScale: 0.3,
				fuseTicks: 30,
				passThroughPlayers: !0,
				trail: { color: `#fff1a8`, length: 7, width: 0.05 },
				spawnSound: { name: `random.bow`, volume: 0.9, pitch: 1.7 },
			},
		],
	]);
function fv(e, t, n, r) {
	return e === void 0 || !Number.isFinite(e) ? r : Math.max(t, Math.min(n, e));
}
var Ede = 8;
function Dde(e) {
	if (!Array.isArray(e) || e.length === 0) return;
	let t = [];
	for (let n of e.slice(0, Ede)) {
		if (!Number.isInteger(n?.id) || n.id < 0 || n.id > 255) continue;
		let e = fv(n.duration, 1, 1200 * 30, 100),
			r = Math.floor(fv(n.amplifier, 0, 4, 0));
		t.push({ id: n.id, duration: Math.floor(e), amplifier: r });
	}
	return t.length > 0 ? t : void 0;
}
function Ode(e) {
	return {
		...e,
		drag: fv(e.drag, 0, 1),
		gravity: fv(e.gravity, -1, 1),
		size: fv(e.size, 0, 16),
		effects: Dde(e.effects),
	};
}
function kde(e) {
	for (let t of e)
		typeof t?.name == `string` &&
			t.name.includes(`:`) &&
			dv.set(t.name, Ode(t));
	wde++;
}
function pv(e) {
	return dv.get(e) ?? Tde.get(e);
}
function Ade() {
	return [...dv.values()];
}
function jde(e) {
	dv.clear(), kde(e);
}
function mv(e) {
	switch (e) {
		case R.leaves:
		case R.plants:
		case R.vine:
		case R.web:
			return 0.95;
		case R.glass:
		case R.ice:
		case R.snow:
			return 0.85;
		case R.cloth:
		case R.carpet:
			return 0.8;
		case R.gourd:
		case R.cactus:
		case R.sponge:
			return 0.7;
		case R.wood:
			return 0.55;
		default:
			return null;
	}
}
var Mde = 200,
	Nde = 40,
	hv = 0.04,
	gv = new I(0, 0, 0),
	_v = class extends Pg {
		startResting(e, t) {
			let n = Math.hypot(this.motion.x, this.motion.y, this.motion.z);
			if (
				(n > 1e-6 &&
					this.restDir.set(
						this.motion.x / n,
						this.motion.y / n,
						this.motion.z / n,
					),
				(this.resting = !0),
				e && this.pos.set(e.x, e.y, e.z),
				t != null)
			) {
				let e = t.directionVec;
				(this.pos.x += e.x * hv),
					(this.pos.y += e.y * hv),
					(this.pos.z += e.z * hv);
			} else
				n > 1e-6 &&
					((this.pos.x -= this.restDir.x * hv),
					(this.pos.y -= this.restDir.y * hv),
					(this.pos.z -= this.restDir.z * hv));
			this.setPosition(this.pos), this.motion.set(0, 0, 0);
		}
		freezeMotionAfterImpact() {
			return this.resting;
		}
		constructor(e, t, n) {
			super(e, t),
				(this.identifier = B.MOD_PROJECTILE),
				(this.type = `mod_projectile`),
				(this.kind = ``),
				(this.predicted = !1),
				(this.doomed = !1),
				(this.doomTicks = 0),
				(this.resting = !1),
				(this.restTicks = 0),
				(this.restDir = new E(0, 0, 1)),
				(this.settled = !1),
				(this.penetratedBlocks = 0),
				(this.damageMul = 1),
				n && (this.kind = n);
			let r = n ? pv(n) : void 0;
			r?.size && this.setSize(r.size, r.size);
		}
		update() {
			if (this.resting) {
				++this.restTicks > Nde && this.setDead();
				return;
			}
			let e = this.def();
			if (
				e?.fuseTicks &&
				this.ticksExisted >= e.fuseTicks &&
				(this.world.isServer || this.predicted)
			) {
				if (
					this.world.isServer &&
					(this.world.handleEvent(new Cde(this)), e.explosion)
				) {
					let t = Math.min(8, Math.max(0, e.explosion.power));
					this.world.newExplosion(
						this,
						this.pos.x,
						this.pos.y,
						this.pos.z,
						t,
						!1,
						e.explosion.breakBlocks === !0,
					);
				}
				this.setDead();
				return;
			}
			if (this.ticksExisted > Mde) {
				this.setDead();
				return;
			}
			if (!this.settled && (super.update(), !this.dead)) {
				if (this.doomed && ++this.doomTicks > 30) {
					this.setDead();
					return;
				}
				if (this.insideSolidCollision()) {
					if (this.world.isServer) this.setDead();
					else if (this.def()?.bounce) return;
					else this.startResting(void 0, this.nearestExitFace());
					return;
				}
			}
		}
		nearestExitFace() {
			gv.set(
				Math.floor(this.pos.x),
				Math.floor(this.pos.y),
				Math.floor(this.pos.z),
			);
			let e = this.world.getBlockState(gv),
				t = e.block.getCollisionBoundingBox(this.world, gv, e);
			if (t == null) return null;
			let n = null,
				r = 1 / 0;
			for (let e of F.VALUES) {
				let i = 0;
				(i =
					e === F.WEST
						? this.pos.x - t.min.x
						: e === F.EAST
							? t.max.x - this.pos.x
							: e === F.DOWN
								? this.pos.y - t.min.y
								: e === F.UP
									? t.max.y - this.pos.y
									: e === F.NORTH
										? this.pos.z - t.min.z
										: t.max.z - this.pos.z),
					i < r && ((r = i), (n = e));
			}
			return n;
		}
		insideSolidCollision() {
			gv.set(
				Math.floor(this.pos.x),
				Math.floor(this.pos.y),
				Math.floor(this.pos.z),
			);
			let e = this.world.getBlockState(gv);
			if (!e.block.material.isSolid()) return !1;
			let t = e.block.getCollisionBoundingBox(this.world, gv, e);
			if (t == null) return !1;
			let n = 0.001;
			return (
				this.pos.x > t.min.x + n &&
				this.pos.x < t.max.x - n &&
				this.pos.y > t.min.y + n &&
				this.pos.y < t.max.y - n &&
				this.pos.z > t.min.z + n &&
				this.pos.z < t.max.z - n
			);
		}
		despawnsInUnloadedChunks() {
			return !0;
		}
		zdZhIyhsDMHEtxOuapKQayEIWpQuOxH() {
			return !0;
		}
		cXYvObVluoFHuuTelHRSnJij() {
			return this.def()?.bounce != null;
		}
		skbDYVmEp(e) {
			return super.skbDYVmEp(e)
				? !0
				: this.shooterId == null
					? this.thrower != null && e.id === this.thrower.id
					: e.id === this.shooterId;
		}
		canHitEntity(e) {
			let t = e.type;
			return !(
				(this.def()?.passThroughPlayers && t === `player`) ||
				(this.world.isClient && t === `armor_stand` && e.isInvisible())
			);
		}
		zglSjsbYWwM(e, t, n) {
			super.zglSjsbYWwM(e, t, n),
				Math.hypot(e, t, n) > 0.05 && (this.settled = !1);
		}
		def() {
			return this.kind ? pv(this.kind) : void 0;
		}
		friendlyFireBlocked(e) {
			let t = this.alQvrtswYJ()?.team;
			if (t == null) return !1;
			let n = e.team ?? null;
			return !t.canAttack(n);
		}
		ieJQtPWKEnuwmUZJXv() {
			return this.def()?.gravity ?? 0.01;
		}
		vbxkEetUCeCNUqY() {
			return this.def()?.drag ?? 0.99;
		}
		toJSON() {
			return { ...super.toJSON(), type: `$mod_projectile`, kind: this.kind };
		}
		onImpact(e) {
			let t = this.def();
			if (t?.bounce) {
				let n = Math.min(1, Math.max(0, t.bounce));
				if (e.entity != null || e.side == null)
					(this.motion.x *= -n), (this.motion.z *= -n), (this.motion.y *= n);
				else {
					let t = e.side.directionVec,
						r = this.motion.x * t.x + this.motion.y * t.y + this.motion.z * t.z;
					(this.motion.x = (this.motion.x - 2 * r * t.x) * n),
						(this.motion.y = (this.motion.y - 2 * r * t.y) * n),
						(this.motion.z = (this.motion.z - 2 * r * t.z) * n);
				}
				Math.hypot(this.motion.x, this.motion.y, this.motion.z) < 0.08
					? (this.motion.set(0, 0, 0), (this.settled = !0))
					: this.world.isServer && (this.velocityChanged = !0);
				return;
			}
			let n = this.def(),
				r = n?.penetration ?? 0;
			if (this.world.isServer) {
				let t = new E(
						this.pos.x + this.motion.x,
						this.pos.y + this.motion.y,
						this.pos.z + this.motion.z,
					),
					i = e;
				for (; i != null; ) {
					if (i.entity != null) {
						if (
							i.entity !== this.alQvrtswYJ() &&
							!this.friendlyFireBlocked(i.entity)
						) {
							let e = (n?.damage ?? 0) * this.damageMul;
							if (
								(e > 0 &&
									(n?.ignoreHurtCooldown &&
										i.entity instanceof vp &&
										(i.entity.hurtResistantTime = 0),
									i.entity.attackEntityFrom(
										hg
											.causeThrownDamage(this, this.alQvrtswYJ())
											.setNoKnockback(),
										e,
									)),
								n?.effects && i.entity instanceof vp && !i.entity.dead)
							)
								for (let e of n.effects)
									qd.potionTypes[e.id] &&
										i.entity.addPotionEffect(
											new Jd(e.id, e.duration, e.amplifier ?? 0),
										);
						}
						this.setDead();
						return;
					}
					let e =
						this.penetratedBlocks < r
							? mv(this.world.getBlockState(i.block).block.material)
							: null;
					if (e == null) {
						this.setDead();
						return;
					}
					(this.damageMul *= e), this.penetratedBlocks++;
					let a = this.exitPointPastBlock(i.hitVec, i.block, t);
					if (a == null) return;
					i = this.traceSegment(a, t);
				}
				return;
			}
			if (e.entity != null) {
				this.setDead();
				return;
			}
			if (
				this.penetratedBlocks < r &&
				mv(this.world.getBlockState(e.block).block.material) != null
			) {
				this.penetratedBlocks++;
				return;
			}
			(this.predicted || this.doomed) && this.startResting(e.hitVec, e.side);
		}
		exitPointPastBlock(e, t, n) {
			let r = n.x - this.pos.x,
				i = n.y - this.pos.y,
				a = n.z - this.pos.z,
				o = Math.hypot(r, i, a) || 1,
				s = r / o,
				c = i / o,
				l = a / o,
				u = (e, t, n, r) =>
					e > 1e-9 ? (r - t) / e : e < -1e-9 ? (n - t) / e : 1 / 0,
				d =
					Math.min(
						u(s, e.x, t.x, t.x + 1),
						u(c, e.y, t.y, t.y + 1),
						u(l, e.z, t.z, t.z + 1),
					) + 0.02,
				f = e.x + s * d,
				p = e.y + c * d,
				m = e.z + l * d;
			return Math.hypot(f - this.pos.x, p - this.pos.y, m - this.pos.z) >= o
				? null
				: new E(f, p, m);
		}
	},
	Pde = class extends Gh {
		constructor(e) {
			super(),
				(this.field_179465_b = 0),
				(this.slime = e),
				this.setMutexBits(2);
		}
		shouldExecute() {
			let e = this.slime.getAttackTarget();
			return e == null
				? !1
				: e.isEntityAlive()
					? !(e instanceof pg) || !e.abilities.invulnerable
					: !1;
		}
		startExecuting() {
			(this.field_179465_b = 300), super.startExecuting();
		}
		continueExecuting() {
			let e = this.slime.getAttackTarget();
			return e == null
				? !1
				: e.isEntityAlive()
					? e instanceof pg && e.abilities.invulnerable
						? !1
						: --this.field_179465_b > 0
					: !1;
		}
		updateTask() {
			this.slime.mnDxFoIVkn(this.slime.getAttackTarget(), 10, 10),
				this.slime
					.NZgoudUcQahZM()
					.MUbwFifqOgDRj(this.slime.yaw, this.slime.UqTsiZEkzaEmWiG());
		}
	},
	Fde = class extends Gh {
		constructor(e) {
			super(),
				(this.field_179459_b = 0),
				(this.field_179460_c = 0),
				(this.slime = e),
				this.setMutexBits(2);
		}
		shouldExecute() {
			return (
				this.slime.getAttackTarget() == null &&
				(this.slime.onGround || this.slime.isInWater() || this.slime.UzEHqNro())
			);
		}
		updateTask() {
			--this.field_179460_c <= 0 &&
				((this.field_179460_c = 40 + H(60)), (this.field_179459_b = H(360))),
				this.slime.NZgoudUcQahZM().MUbwFifqOgDRj(this.field_179459_b, !1);
		}
	},
	Ide = class extends Gh {
		constructor(e) {
			super(),
				(this.slime = e),
				this.setMutexBits(5),
				e.getNavigator().setCanSwim(!0);
		}
		shouldExecute() {
			return this.slime.isInWater() || this.slime.UzEHqNro();
		}
		updateTask() {
			Math.random() < 0.8 && this.slime.gHzcyNGXaHshW().Bfpnnohjuv(),
				this.slime.NZgoudUcQahZM().ujktyjuA(1.2);
		}
	},
	Lde = class extends Gh {
		constructor(e) {
			super(), (this.slime = e), this.setMutexBits(5);
		}
		shouldExecute() {
			return !0;
		}
		updateTask() {
			this.slime.NZgoudUcQahZM().ujktyjuA(1);
		}
	},
	Rde = class extends gm {
		constructor(e) {
			super(e),
				(this.field_179922_g = 0),
				(this.field_179924_h = 0),
				(this.field_179923_j = !1),
				(this.slime = e);
		}
		MUbwFifqOgDRj(e, t) {
			(this.field_179922_g = e), (this.field_179923_j = t);
		}
		ujktyjuA(e) {
			(this.speed = e), (this.update = !0);
		}
		CEYzcltVOypCbVBRrZ() {
			(this.entity.yaw = this.orpmWzxlfn(
				this.entity.yaw,
				this.field_179922_g,
				30,
			)),
				(this.entity.yawHead = this.entity.yaw),
				(this.entity.renderYawOffset = this.entity.yaw),
				this.update
					? ((this.update = !1),
						this.entity.onGround
							? (this.entity.mZjuXmHbQNcOyB(
									this.speed *
										this.entity
											.getEntityAttribute(Af.LsGnEkwZXokWp)
											.getAttributeValue(),
								),
								this.field_179924_h-- <= 0
									? ((this.field_179924_h = this.slime.OnTgttNnvIYq()),
										this.field_179923_j && (this.field_179924_h /= 3),
										this.slime.gHzcyNGXaHshW().Bfpnnohjuv(),
										this.slime.NBVcOfGvuSzPynMJ() &&
											this.slime.playSound(
												this.slime.GiubFdAjdZKH(),
												this.slime.SETKfkqiqcpYTu(),
												((Math.random() - Math.random()) * 0.2 + 1) * 0.8,
											))
									: ((this.slime.pFyGAwuiQx = this.slime.EGuzgfDgrXt = 0),
										this.entity.mZjuXmHbQNcOyB(0)))
							: this.entity.mZjuXmHbQNcOyB(
									this.speed *
										this.entity
											.getEntityAttribute(Af.LsGnEkwZXokWp)
											.getAttributeValue(),
								))
					: this.entity.YpEAZSjJDPBPHz(0);
		}
	},
	vv = class e extends _m {
		constructor(e) {
			super(e),
				(this.identifier = B.SLIME),
				(this.type = `slime`),
				(this.squishAmount = 0),
				(this.squishFactor = 0),
				(this.prevSquishFactor = 0),
				(this.wasOnGround = !1),
				(this.moveHelper = new Rde(this)),
				this.tasks.addTask(1, new Ide(this)),
				this.tasks.addTask(2, new Pde(this)),
				this.tasks.addTask(3, new Fde(this)),
				this.tasks.addTask(5, new Lde(this));
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(16, 1);
		}
		rTOmjoMEfpdL(e) {
			this.dataWatcher.updateObject(16, e),
				this.setSize(0.51 * e, 0.51 * e),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z),
				this.getEntityAttribute(Af.maxHealth).setBaseValue(e * e),
				this.getEntityAttribute(Af.LsGnEkwZXokWp).setBaseValue(0.2 + 0.1 * e),
				this.setHealth(this.getMaxHealth()),
				(this.experienceValue = e);
		}
		cFhcSkWfrlHe() {
			return this.dataWatcher.getWatchableObjectByte(16);
		}
		FXqAWMNVIgQWIuB() {
			return L.SLIME;
		}
		GiubFdAjdZKH() {
			return `mob.slime.` + (this.cFhcSkWfrlHe() > 1 ? `big` : `small`);
		}
		update() {
			if (
				(this.world.isServer &&
					this.world.getDifficulty() == Im.PEACEFUL &&
					this.cFhcSkWfrlHe() > 0 &&
					(this.dead = !0),
				(this.squishFactor += (this.squishAmount - this.squishFactor) * 0.5),
				(this.prevSquishFactor = this.squishFactor),
				super.update(),
				this.onGround && !this.wasOnGround)
			) {
				let e = this.cFhcSkWfrlHe();
				for (let t = 0; t < e * 8; ++t) {
					let t = Math.random() * Math.PI * 2,
						n = Math.random() * 0.5 + 0.5,
						r = Math.sin(t) * e * 0.5 * n,
						i = Math.cos(t) * e * 0.5 * n,
						a = this.world,
						o = this.FXqAWMNVIgQWIuB(),
						s = this.pos.x + r,
						c = this.pos.z + i;
					a.spawnParticle(o, s, this.getEntityBoundingBox().min.y, c, 0, 0, 0);
				}
				this.bgLHdgMZGYlGMJsX() &&
					this.world.playSoundAtEntity(
						this,
						this.GiubFdAjdZKH(),
						this.SETKfkqiqcpYTu(),
						((Math.random() - Math.random()) * 0.2 + 1) / 0.8,
					),
					(this.squishAmount = -0.5);
			} else !this.onGround && this.wasOnGround && (this.squishAmount = 1);
			(this.wasOnGround = this.onGround), this.byoglDnFMQTaaAoiZ();
		}
		byoglDnFMQTaaAoiZ() {
			this.squishAmount *= 0.6;
		}
		OnTgttNnvIYq() {
			return H(20) + 10;
		}
		FfStxyazZYXVNY() {
			return new e(this.world);
		}
		wmXNzrjblCMGwwMFgLJ(e) {
			if (e == 16) {
				let e = this.cFhcSkWfrlHe();
				this.setSize(0.51 * e, 0.51 * e),
					(this.yaw = this.yawHead),
					(this.renderYawOffset = this.yawHead),
					this.isInWater() && H(20) == 0 && this.LIQGkENGdzw();
			}
			super.wmXNzrjblCMGwwMFgLJ(e);
		}
		setDead() {
			let e = this.cFhcSkWfrlHe();
			if (this.world.isServer && e > 1 && this.getHealth() <= 0) {
				let t = 2 + H(3);
				for (let n = 0; n < t; ++n) {
					let t = (((n % 2) - 0.5) * e) / 4,
						r = ((n / 2 - 0.5) * e) / 4,
						i = this.FfStxyazZYXVNY();
					this.zyLlAatztjOmlJsrBEd() && i.cyjichQhFNiEVgNyT(),
						i.rTOmjoMEfpdL(e / 2),
						i.setLocationAndAngles(
							this.pos.x + t,
							this.pos.y + 0.5,
							this.pos.z + r,
							Math.random() * 360,
							0,
						),
						this.world.spawnEntityInWorld(i);
				}
			}
			super.setDead();
		}
		DOahnvJnNwXVxUwKskHK(e) {}
		onCollideWithPlayer(e) {
			this.UqTsiZEkzaEmWiG() && this.giRPlYFJtnEjn(e);
		}
		giRPlYFJtnEjn(e) {
			let t = this.cFhcSkWfrlHe();
			this.gqFlPUyRZDeeglK(e) &&
				this.getDistanceSqToEntity(e) < 0.6 * t * 0.6 * t &&
				e.attackEntityFrom(hg.causeMobDamage(this), this.AgxRgeWMNpLwHszvV()) &&
				this.playSound(
					`mob.attack`,
					1,
					(Math.random() - Math.random()) * 0.2 + 1,
				);
		}
		getEyeHeight() {
			return 0.625 * this.height;
		}
		UqTsiZEkzaEmWiG() {
			return this.cFhcSkWfrlHe() > 1;
		}
		AgxRgeWMNpLwHszvV() {
			return this.cFhcSkWfrlHe();
		}
		NyOWxQcDWsdY() {
			return `mob.slime.` + (this.cFhcSkWfrlHe() > 1 ? `big` : `small`);
		}
		dgsuvTuwZwEkR() {
			return `mob.slime.` + (this.cFhcSkWfrlHe() > 1 ? `big` : `small`);
		}
		YdFmQublQOY() {
			return this.cFhcSkWfrlHe() == 1 ? W.slime_ball : null;
		}
		getCanSpawnHere() {
			return !1;
		}
		SETKfkqiqcpYTu() {
			return 0.4 * this.cFhcSkWfrlHe();
		}
		getVerticalFaceSpeed() {
			return 0;
		}
		NBVcOfGvuSzPynMJ() {
			return this.cFhcSkWfrlHe() > 0;
		}
		bgLHdgMZGYlGMJsX() {
			return this.cFhcSkWfrlHe() > 2;
		}
		jump() {
			(this.motion.y = 0.41999998688697815), (this.isAirborne = !0);
		}
		onInitialSpawn(e, t) {
			let n = H(3);
			n < 2 && Math.random() < 0.5 && ++n;
			let r = 1 << n;
			return this.rTOmjoMEfpdL(r), super.onInitialSpawn(e, t);
		}
	},
	zde = class extends fm {
		constructor(e, t) {
			super(e, t), (this.targetPosition = null);
		}
		getPathToPos(e) {
			return (this.targetPosition = e), super.getPathToPos(e);
		}
		getPathToEntityLiving(e) {
			return (
				(this.targetPosition = new I(e.pos.x, e.pos.y, e.pos.z)),
				super.getPathToEntityLiving(e)
			);
		}
		tryMoveToEntityLiving(e, t) {
			let n = this.getPathToEntityLiving(e);
			return n
				? this.setPath(n, t)
				: ((this.targetPosition = new I(e.pos.x, e.pos.y, e.pos.z)),
					(this.speed = t),
					!0);
		}
		onUpdateNavigation() {
			if (!this.noPath()) super.onUpdateNavigation();
			else if (this.targetPosition) {
				let e = this.theEntity.width * this.theEntity.width;
				this.theEntity.pos.distanceToSquared(this.targetPosition.toVec3()) >=
					e &&
				(this.theEntity.pos.y <= this.targetPosition.getY() ||
					this.theEntity.pos.distanceToSquared(
						new I(
							this.targetPosition.getX(),
							Math.floor(this.theEntity.pos.y),
							this.targetPosition.getZ(),
						).toVec3(),
					) >= e)
					? this.theEntity
							.NZgoudUcQahZM()
							.uxtTTQDIF(
								this.targetPosition.getX(),
								this.targetPosition.getY(),
								this.targetPosition.getZ(),
								this.speed,
							)
					: (this.targetPosition = null);
			}
		}
	},
	yv = class extends Gh {
		constructor(e, t) {
			super(),
				(this.leapTarget = null),
				(this.leaper = e),
				(this.leapMotionY = t),
				this.setMutexBits(5);
		}
		shouldExecute() {
			if (
				((this.leapTarget = this.leaper.getAttackTarget()),
				this.leapTarget == null)
			)
				return !1;
			{
				let e = this.leaper.getDistanceSqToEntity(this.leapTarget);
				return e >= 4 && e <= 16 ? this.leaper.onGround && H(5) === 0 : !1;
			}
		}
		continueExecuting() {
			return !this.leaper.onGround;
		}
		startExecuting() {
			let e = this.leapTarget.pos.x - this.leaper.pos.x,
				t = this.leapTarget.pos.z - this.leaper.pos.z,
				n = Math.sqrt(e * e + t * t);
			(this.leaper.motion.x +=
				(e / n) * 0.5 * 0.8 + this.leaper.motion.x * 0.2),
				(this.leaper.motion.z +=
					(t / n) * 0.5 * 0.8 + this.leaper.motion.z * 0.2),
				(this.leaper.motion.y = this.leapMotionY);
		}
	},
	Bde = class extends N_ {
		constructor(e, t) {
			super(e, t, 1, !0);
		}
		continueExecuting() {
			return super.continueExecuting();
		}
		LzUySKPlrdGJj(e) {
			return 4 + e.width;
		}
	},
	Vde = class extends I_ {
		constructor(e, t) {
			super(e, t, !0);
		}
		shouldExecute() {
			return super.shouldExecute();
		}
	},
	Hde = class extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.SPIDER),
				(this.type = `spider`),
				this.setSize(1.4, 0.9),
				this.tasks.addTask(1, new Xh(this)),
				this.tasks.addTask(3, new yv(this, 0.4)),
				this.tasks.addTask(4, new Bde(this, `player`)),
				this.tasks.addTask(5, new Qh(this, 0.8)),
				this.tasks.addTask(6, new $h(this, `player`, 8)),
				this.tasks.addTask(6, new Kh(this)),
				this.targetTasks.addTask(1, new F_(this, !1)),
				this.targetTasks.addTask(2, new Vde(this, `player`));
		}
		IdJmAhomQVgLXshxa() {
			return this.height * 0.5;
		}
		oWPdtUgUChGXbGb(e) {
			return new zde(this, e);
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(16, 0);
		}
		update() {
			super.update(),
				this.world.isServer &&
					this.WSuNaoofVvbeIoqcRvbUZUF(this.isCollidedHorizontally);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 16],
					[Af.LsGnEkwZXokWp, 0.30000001192092896],
				]);
		}
		getSoundInfo() {
			return { step: `mob.spider.step`, drop: W.string };
		}
		dropFewItems(e, t) {
			super.dropFewItems(e, t), e && (H(3) === 0 || H(1 + t));
		}
		isOnLadder() {
			return this.QQlGpyrXUxaJGAasMiAtvl();
		}
		csyfXmSo() {}
		mpzLPrBKlLfCiqhttKNL() {
			return up.ARTHROPOD;
		}
		IqWvgcmCFgEkbXEsib(e) {
			return e.getPotionID() === gp.poison.id
				? !1
				: super.IqWvgcmCFgEkbXEsib(e);
		}
		QQlGpyrXUxaJGAasMiAtvl() {
			return (this.dataWatcher.getWatchableObjectByte(16) & 1) != 0;
		}
		WSuNaoofVvbeIoqcRvbUZUF(e) {
			let t = this.dataWatcher.getWatchableObjectByte(16);
			e ? (t |= 1) : (t &= -2), this.dataWatcher.updateObject(16, t);
		}
		onInitialSpawn(e, t) {
			if (((t = super.onInitialSpawn(e, t)), H(100) === 0)) {
				let t = new L_(this.world);
				t.setLocationAndAngles(this.pos.x, this.pos.y, this.pos.z, this.yaw, 0),
					t.onInitialSpawn(e, null),
					this.world.spawnEntityInWorld(t),
					t.mountEntity(this);
			}
			return t;
		}
		getEyeHeight() {
			return 0.65;
		}
	},
	Ude = 0.05,
	Wde = new E(5, 3, 5),
	bv = class e extends j_ {
		static {
			this.babySpeedBoostModifier = new Kd(
				`B9766B59-9566-4402-BC1F-2EE2A276D836`,
				`Baby speed boost`,
				0.5,
				1,
			);
		}
		constructor(e) {
			super(e),
				(this.identifier = B.ZOMBIE),
				(this.type = `zombie`),
				(this.isBreakDoorsTaskSet = !1),
				(this.pendingChickenJockey = !1),
				(this.zombieWidth = -1),
				this.getNavigator().setBreakDoors(!0),
				this.tasks.addTask(0, new Xh(this)),
				this.tasks.addTask(2, new N_(this, `player`, 1, !1)),
				this.tasks.addTask(5, new eg(this, 1)),
				this.tasks.addTask(7, new Qh(this, 1)),
				this.tasks.addTask(8, new $h(this, `player`, 8)),
				this.tasks.addTask(8, new Kh(this)),
				this.jyzItopwWlWEw(),
				this.setSize(0.6, 1.95);
		}
		jyzItopwWlWEw() {
			this.tasks.addTask(4, new N_(this, `villager`, 1, !0)),
				this.tasks.addTask(4, new N_(this, `golem`, 1, !0)),
				this.targetTasks.addTask(1, new F_(this, !0, `zombie_cowman`)),
				this.targetTasks.addTask(2, new I_(this, `player`, !0)),
				this.targetTasks.addTask(2, new I_(this, `villager`, !1)),
				this.targetTasks.addTask(2, new I_(this, `golem`, !0));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.followRange, 35],
					[Af.LsGnEkwZXokWp, 0.23],
					[Af.attackDamage, 3],
				]);
		}
		entityInit() {
			super.entityInit(),
				this.getDataWatcher().addObject(12, 0),
				this.getDataWatcher().addObject(13, 0),
				this.getDataWatcher().addObject(14, 0);
		}
		nPAPCKvFRyXBppVgzr() {
			let e = super.nPAPCKvFRyXBppVgzr() + 2;
			return e > 20 && (e = 20), e;
		}
		yEMTSBflbDmPTAHCIqr(e) {
			this.isBreakDoorsTaskSet != e && (this.isBreakDoorsTaskSet = e);
		}
		isChild() {
			return this.getDataWatcher().getWatchableObjectByte(12) == 1;
		}
		getExperiencePoints(e) {
			return (
				this.isChild() &&
					(this.experienceValue = (0, N.toInteger)(this.experienceValue * 2.5)),
				super.getExperiencePoints(e)
			);
		}
		setChild(t) {
			if (
				(this.getDataWatcher().updateObject(12, +!!t),
				this.world != null && this.world.isServer)
			) {
				let n = this.getEntityAttribute(Af.LsGnEkwZXokWp);
				n.removeModifier(e.babySpeedBoostModifier.getID()),
					t && n.applyModifier(e.babySpeedBoostModifier);
			}
			this.PCbAaDTqcpsa(t);
		}
		wmXNzrjblCMGwwMFgLJ(e) {
			super.wmXNzrjblCMGwwMFgLJ(e),
				e === 12 && this.PCbAaDTqcpsa(this.isChild());
		}
		dJaFZyiLzq() {
			return this.getDataWatcher().getWatchableObjectByte(13) == 1;
		}
		lketqXCxJbZ(e) {
			this.getDataWatcher().updateObject(13, +!!e);
		}
		onLivingUpdate() {
			this.JyXGclCELWVLTa(),
				this.world.isServer &&
					this.isRiding() &&
					this.getAttackTarget() != null &&
					this.ridingEntity instanceof Fg &&
					this.ridingEntity
						.getNavigator()
						.setPath(this.getNavigator().getPath(), 1.5),
				super.onLivingUpdate();
		}
		attackEntityFrom(e, t) {
			if (super.attackEntityFrom(e, t)) {
				let t = this.getAttackTarget();
				return (
					t == null && e.getEntity() instanceof vp && (t = e.getEntity()), !0
				);
			} else return !1;
		}
		update() {
			if (
				this.world.isServer &&
				(this.pendingChickenJockey &&
					((this.pendingChickenJockey = !1), this.tryBecomeChickenJockey()),
				this.loFJexABFHgG())
			) {
				let e = this.nyAlpqytGwfbgstMnaUNZO();
				(this.conversionTime -= e),
					this.conversionTime <= 0 && this.lATIImnfQjVNwkbgm();
			}
			super.update();
		}
		tryBecomeChickenJockey() {
			if (!(this.dead || !this.isChild() || this.isRiding())) {
				if (Math.random() < 0.05) {
					let e = this.getEntityBoundingBox().clone().expandByVector(Wde),
						t = this.world
							.getEntitiesWithinAABB(`chicken`, e)
							.filter(
								(e) =>
									e instanceof Fg &&
									!e.dead &&
									e.riddenByEntity == null &&
									e.ridingEntity == null,
							);
					if (t.length > 0) {
						let e = t[0];
						e.tYaMUUvwxnEJBdgM(!0), this.mountEntity(e);
					}
				} else if (Math.random() < 0.05) {
					let e = new Fg(this.world);
					e.setLocationAndAngles(
						this.pos.x,
						this.pos.y,
						this.pos.z,
						this.yaw,
						0,
					),
						e.onInitialSpawn(null, null),
						e.tYaMUUvwxnEJBdgM(!0),
						this.world.spawnEntityInWorld(e) && this.mountEntity(e);
				}
			}
		}
		static spawnChickenJockey(t, n, r, i, a) {
			let o = new Fg(t);
			if (
				(o.setLocationAndAngles(n, r, i, a, 0),
				(o.yawHead = a),
				o.onInitialSpawn(null, null),
				o.tYaMUUvwxnEJBdgM(!0),
				!t.spawnEntityInWorld(o))
			)
				return null;
			let s = new e(t);
			return (
				s.setLocationAndAngles(n, r, i, a, 0),
				(s.yawHead = a),
				s.onInitialSpawn(null, null),
				s.setChild(!0),
				(s.pendingChickenJockey = !1),
				t.spawnEntityInWorld(s) ? (s.mountEntity(o), s) : (o.setDead(), null)
			);
		}
		babySpawnChance() {
			return Ude;
		}
		attackEntityAsMob(e) {
			let t = super.attackEntityAsMob(e);
			if (t) {
				let t = this.world.getDifficulty().getDifficultyId();
				this.getHeldItem() == null &&
					this.isBurning() &&
					Math.random() < t * 0.3 &&
					e.setFire(2 * t);
			}
			return t;
		}
		getSoundInfo() {
			return {
				living: `mob.zombie.say`,
				hurt: `mob.zombie.hurt`,
				death: `mob.zombie.death`,
				step: `mob.zombie.step`,
				drop: W.rotten_flesh,
			};
		}
		lrKjZckvkIfDr() {
			switch (H(3)) {
				case 0:
					this.dropItem2(W.iron_ingot, 1);
					break;
				case 1:
					this.dropItem2(W.carrot, 1);
					break;
				case 2:
					this.dropItem2(W.potato, 1);
			}
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				this.isChild() && (e.IsBaby = M.byte(1)),
				this.dJaFZyiLzq() && (e.IsVillager = M.byte(1));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				e.IsBaby && this.setChild(!0),
				e.IsVillager && this.lketqXCxJbZ(!0);
		}
		NXAYEqXSfZaS(e) {
			super.NXAYEqXSfZaS(e);
		}
		getEyeHeight() {
			let e = 1.74;
			return this.isChild() && (e -= 0.81), e;
		}
		onInitialSpawn(e, t) {
			return (
				(t = super.onInitialSpawn(e, t)),
				this.world.isServer &&
					Math.random() < this.babySpawnChance() &&
					(this.setChild(!0), (this.pendingChickenJockey = !0)),
				t
			);
		}
		handleStatusUpdate(e) {
			e == 16 ? this.oOWjVNCK() : super.handleStatusUpdate(e);
		}
		ElOYDqhaCq() {
			return !this.loFJexABFHgG();
		}
		loFJexABFHgG() {
			return this.getDataWatcher().getWatchableObjectByte(14) == 1;
		}
		lATIImnfQjVNwkbgm() {}
		nyAlpqytGwfbgstMnaUNZO() {
			return 1;
		}
		PCbAaDTqcpsa(e) {
			this.pvSGbxmXzaYB(e ? 0.5 : 1);
		}
		setSize(e, t) {
			let n = this.zombieWidth > 0 && this.zombieHeight > 0;
			(this.zombieWidth = e),
				(this.zombieHeight = t),
				n || this.pvSGbxmXzaYB(1);
		}
		pvSGbxmXzaYB(e) {
			super.setSize(this.zombieWidth * e, this.zombieHeight * e);
		}
		IwFcnTPyRZ() {
			return this.isChild() ? 0 : -0.35;
		}
		onDeath(e) {
			super.onDeath(e);
		}
	},
	Gde = 8195;
function xv(e) {
	return new U(W.potion, 1, e ? 24579 : Gde).setTagCompound({
		CustomPotionEffects: [
			{
				Id: gp.fireResistance.getId(),
				Amplifier: 0,
				Duration: e ? 2700 : 3600,
			},
		],
	});
}
var Sv = [
		{ make: (e) => new U(W.iron_boots, e), weight: 8, min: 1, max: 1 },
		{ make: () => xv(!0), weight: 8, min: 1, max: 1 },
		{ make: () => xv(!1), weight: 8, min: 1, max: 1 },
		{ make: () => new U(W.potion, 1, 0), weight: 10, min: 1, max: 1 },
		{ make: (e) => new U(W.ender_pearl, e), weight: 10, min: 2, max: 4 },
		{ make: (e) => new U(W.iron_nugget, e), weight: 20, min: 10, max: 36 },
		{ make: (e) => new U(W.string, e), weight: 20, min: 3, max: 9 },
		{ make: (e) => new U(W.arrow, e), weight: 20, min: 6, max: 12 },
		{ make: (e) => U.fromBlock(G.obsidian, e), weight: 40, min: 1, max: 1 },
		{
			make: (e) => U.fromBlock(G.crying_obsidian, e),
			weight: 40,
			min: 1,
			max: 3,
		},
		{ make: (e) => new U(W.fire_charge, e), weight: 40, min: 1, max: 1 },
		{ make: (e) => new U(W.leather, e), weight: 40, min: 2, max: 4 },
		{ make: (e) => U.fromBlock(G.soul_sand, e), weight: 40, min: 2, max: 8 },
		{ make: (e) => U.fromBlock(G.gravel, e), weight: 40, min: 8, max: 16 },
	],
	Kde = 100,
	qde = 10,
	Jde = 1.5,
	Yde = class extends bv {
		constructor(e) {
			super(e),
				(this.identifier = B.ZOMBIE_COWMAN),
				(this.type = `zombie_cowman`),
				(this.barterTimer = 0);
		}
		entityInit() {
			super.entityInit(), this.getDataWatcher().addObject(16, 0);
		}
		babySpawnChance() {
			return 0;
		}
		onInitialSpawn(e, t) {
			super.onInitialSpawn(e, t),
				this.setCurrentItemOrArmor(0, new U(W.golden_sword)),
				this.addPotionEffect(new Jd(gp.regeneration.id, 1e6, 2));
		}
		QUgwRzsmw() {
			return this.getDataWatcher().getWatchableObjectByte(16) == 1;
		}
		ZFjVFhbnkM(e) {
			this.getDataWatcher().updateObject(16, +!!e);
		}
		pHOGMofTQwv() {
			(this.barterTimer = Kde),
				this.ZFjVFhbnkM(!0),
				this.playSound(
					`random.orb`,
					0.6,
					1 + (Math.random() - Math.random()) * 0.2,
				);
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			return t != null && t.getItem() == W.gold_ingot
				? (this.world.isServer &&
						!this.QUgwRzsmw() &&
						(e.abilities.creative ||
							(--t.stackSize <= 0 &&
								e.inventory.setInventorySlotContents(
									e.inventory.currentItem,
									null,
								),
							e.world.updatePlayerInventory(e.id)),
						this.pHOGMofTQwv()),
					!0)
				: super.interact(e);
		}
		attackEntityAsMob(e) {
			return this.QUgwRzsmw() ? !1 : super.attackEntityAsMob(e);
		}
		IXkwMEOXiZxscOeXd() {
			return this.QUgwRzsmw() || super.IXkwMEOXiZxscOeXd();
		}
		update() {
			super.update(),
				this.world.isServer &&
					(this.barterTimer > 0
						? --this.barterTimer <= 0 &&
							((this.barterTimer = 0),
							this.ZFjVFhbnkM(!1),
							this.MWYewfjWeiUIJvUG())
						: this.ticksExisted % qde == 0 && this.tXQTqoCHReRbYtcj());
		}
		tXQTqoCHReRbYtcj() {
			let e = this.getEntityBoundingBox().clone().expandByScalar(Jde);
			for (let t of this.world.getEntitiesWithinAABB(null, e)) {
				if (!(t instanceof kp) || !t.isEntityAlive()) continue;
				let e = t.getEntityItem();
				if (!(e == null || e.getItem() != W.gold_ingot)) {
					--e.stackSize <= 0 ? t.setDead() : t.PuAVJfFjzBxEwzTzNA(e),
						this.pHOGMofTQwv();
					return;
				}
			}
		}
		MWYewfjWeiUIJvUG() {
			let e = 0;
			for (let t of Sv) e += t.weight;
			let t = H(e),
				n = Sv[Sv.length - 1];
			for (let e of Sv)
				if (((t -= e.weight), t < 0)) {
					n = e;
					break;
				}
			let r = H(n.min, n.max + 1);
			this.entityDropItem(n.make(r), 1),
				this.playSound(
					`random.pop`,
					0.4,
					((Math.random() - Math.random()) * 0.7 + 1) * 2,
				);
		}
		lrKjZckvkIfDr() {
			switch (H(3)) {
				case 0:
					this.dropItem2(W.gold_ingot, 1);
					break;
				case 1:
					this.dropItem2(W.golden_sword, 1);
			}
		}
	},
	Xde = 0.6;
function Cv(e, t = Xde) {
	!e.onGround && e.motion.y < 0 && (e.motion.y *= t), (e.fallDistance = 0);
}
var Zde = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.FLUFFHOP),
				(this.type = `fluffhop`),
				(this.spawnableBlock = G.aether_grass_block),
				this.setSize(0.5, 0.5),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.6 },
					mate: { priority: 2, speed: 1 },
					tempt: {
						priority: 3,
						speed: 1.2,
						item: W.skyberry,
						scaredByMovement: !0,
					},
					followParent: { priority: 4, speed: 1.1 },
					wander: { priority: 5, speed: 1 },
					watchClosest: { priority: 6, range: 6 },
					lookIdle: { priority: 7 },
				});
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 5],
					[Af.LsGnEkwZXokWp, 0.3],
				]);
		}
		onLivingUpdate() {
			this.world.isServer &&
				this.onGround &&
				!this.getNavigator().noPath() &&
				this.gHzcyNGXaHshW().Bfpnnohjuv(),
				super.onLivingUpdate(),
				Cv(this, 0.8);
		}
		fall() {}
		getSoundInfo() {
			return {
				living: `mob.slime.small`,
				hurt: `mob.slime.small`,
				death: `mob.slime.small`,
				step: `mob.slime.small`,
				drop: W.string,
			};
		}
		qiquHFetoTLZG() {
			return 1.6 + (Math.random() - Math.random()) * 0.2;
		}
		dropFewItems(e, t) {
			let n = H(2) + H(1 + t);
			n > 0 && this.entityDropItem(new U(W.string, n), 0);
		}
		createChild() {
			return new e(this.world);
		}
		isBreedingItem(e) {
			return e != null && e.getItem() === W.skyberry;
		}
	},
	wv = 1.1,
	Qde = 0.45,
	Tv = class extends i_ {
		constructor(e, t, n = 0, r = 0, i = 0) {
			super(e, null),
				t &&
					((this.thrower = t),
					this.setPosition(t.pos.x, t.pos.y + t.height * 0.5, t.pos.z),
					this.nNLalXkNPjNUfOgmicQ(n, r, i, 1.1, 2));
		}
		ieJQtPWKEnuwmUZJXv() {
			return 0.005;
		}
		onImpact(e) {
			if (!gg.fireFromRayTrace(this, this.world, e)) return;
			let t = e.entity;
			if (t != null && t !== this.thrower && this.world.isServer) {
				t.attackEntityFrom(hg.causeThrownDamage(this, this.alQvrtswYJ()), 1);
				let e = Math.hypot(this.motion.x, this.motion.z) || 1;
				t.addVelocity((this.motion.x / e) * wv, Qde, (this.motion.z / e) * wv);
			}
			this.world.isServer && this.setDead();
		}
		update() {
			super.update(),
				this.world.isServer && this.ticksExisted > 100 && this.setDead();
		}
	},
	$de = class extends A_ {
		constructor(e) {
			super(e),
				(this.identifier = B.GALE),
				(this.type = `gale`),
				(this.creatureClass = `mob`),
				this.setSize(2, 1.6);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 10],
					[Af.followRange, 40],
				]);
		}
		launchRangedAttack(e) {
			let t = e.pos.x - this.pos.x,
				n =
					e.getEntityBoundingBox().min.y +
					e.height / 2 -
					(this.pos.y + this.height / 2),
				r = e.pos.z - this.pos.z;
			this.world.spawnEntityInWorld(new Tv(this.world, this, t, n, r)),
				this.playSound(`mob.ghast.fireball`, 0.6, 1.6);
		}
		getEyeHeight() {
			return this.height * 0.5;
		}
		getSoundInfo() {
			return {
				living: `mob.ghast.moan`,
				hurt: `mob.ghast.scream`,
				death: `mob.ghast.death`,
				drop: W.snowball,
			};
		}
		SETKfkqiqcpYTu() {
			return 1.5;
		}
		qiquHFetoTLZG() {
			return 1.5 + (Math.random() - Math.random()) * 0.2;
		}
		dropFewItems(e, t) {
			let n = 1 + H(3) + H(1 + t);
			this.entityDropItem(new U(W.snowball, n), 0);
		}
		getCanSpawnHere() {
			return H(4) === 0 && super.getCanSpawnHere();
		}
		IXlPbOLajERgTppAsHAh() {
			return 1;
		}
	},
	efe = class e extends vv {
		constructor(e) {
			super(e),
				(this.identifier = B.GLOOP),
				(this.type = `gloop`),
				(this.creatureClass = `mob`),
				this.targetTasks.addTask(1, new k_(this));
		}
		FfStxyazZYXVNY() {
			return new e(this.world);
		}
		getCanSpawnHere() {
			if (this.world.getDifficulty() === Im.PEACEFUL) return !1;
			let e = this.world
				.getBlockState(
					new I(this.pos.x, this.getEntityBoundingBox().min.y - 1, this.pos.z),
				)
				.getBlock();
			return e !== G.aether_grass_block && e !== G.skystone
				? !1
				: _m.prototype.getCanSpawnHere.call(this);
		}
		onInitialSpawn(e, t) {
			let n = super.onInitialSpawn(e, t);
			return this.rTOmjoMEfpdL(H(2) === 0 ? 1 : 2), n;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e), (e.Size = M.int(this.cFhcSkWfrlHe()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e);
			let t = e.Size;
			typeof t == `number` && t >= 1 && t <= 4 && this.rTOmjoMEfpdL(t);
		}
	},
	Ev = 2400,
	tfe = 2400,
	nfe = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.PUFFSHEEP),
				(this.type = `puffsheep`),
				(this.spawnableBlock = G.aether_grass_block),
				(this.regrowTimer = 0),
				this.setSize(0.9, 1.3),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.25 },
					mate: { priority: 2, speed: 1 },
					tempt: { priority: 3, speed: 1.1, item: W.skyberry },
					followParent: { priority: 4, speed: 1.1 },
					wander: { priority: 6, speed: 1 },
					watchClosest: { priority: 7, range: 6 },
					lookIdle: { priority: 8 },
				});
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(16, 0);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 8],
					[Af.LsGnEkwZXokWp, 0.23],
				]);
		}
		LHciSsYAmk() {
			return this.dataWatcher.getWatchableObjectByte(16) !== 0;
		}
		MofkaIkVUb(e) {
			this.dataWatcher.updateObject(16, +!!e);
		}
		onLivingUpdate() {
			super.onLivingUpdate(),
				this.LHciSsYAmk() || Cv(this, 0.5),
				this.world.isServer && this.tickFleece();
		}
		tickFleece() {
			this.LHciSsYAmk() && --this.regrowTimer <= 0 && this.MofkaIkVUb(!1);
		}
		fall(e, t) {
			this.LHciSsYAmk() && super.fall(e, t);
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			if (
				t != null &&
				t.getItem() === W.shears &&
				!this.LHciSsYAmk() &&
				!this.isChild()
			) {
				if (this.world.isServer) {
					this.MofkaIkVUb(!0), (this.regrowTimer = Ev + H(tfe));
					let e = 2 + H(3);
					for (let t = 0; t < e; t++) {
						let e = this.entityDropItem(
							new U(W.getItemByBlock(G.white_wool), 1),
							1,
						);
						(e.motion.y += Math.random() * 0.05),
							(e.motion.x += (Math.random() - Math.random()) * 0.1),
							(e.motion.z += (Math.random() - Math.random()) * 0.1);
					}
				}
				return t.damageItem(1, e), this.playSound(`mob.sheep.shear`, 1, 1), !0;
			}
			return super.interact(e);
		}
		dropFewItems(e, t) {
			this.LHciSsYAmk() ||
				this.entityDropItem(new U(W.getItemByBlock(G.white_wool), 1 + H(2)), 0);
			let n = 1 + H(2) + H(1 + t);
			this.entityDropItem(
				new U(this.isBurning() ? W.cooked_mutton : W.mutton, n),
				0,
			);
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.Sheared = M.byte(+!!this.LHciSsYAmk())),
				(e.RegrowTimer = M.int(this.regrowTimer));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				this.MofkaIkVUb(!!e.Sheared),
				(this.regrowTimer = e.RegrowTimer ?? Ev);
		}
		getSoundInfo() {
			return {
				living: `mob.sheep.say`,
				hurt: `mob.sheep.say`,
				death: `mob.sheep.say`,
				step: `mob.sheep.step`,
			};
		}
		createChild() {
			return new e(this.world);
		}
		isBreedingItem(e) {
			return e != null && e.getItem() === W.skyberry;
		}
	},
	rfe = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.SKYSTRIDER),
				(this.type = `skystrider`),
				(this.spawnableBlock = G.aether_grass_block),
				this.setSize(0.9, 2.2),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.6 },
					mate: { priority: 2, speed: 1 },
					tempt: { priority: 3, speed: 1.2, item: W.skyberry },
					followParent: { priority: 4, speed: 1.1 },
					wander: { priority: 5, speed: 1 },
					watchClosest: { priority: 6, range: 8 },
					lookIdle: { priority: 7 },
				});
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 20],
					[Af.LsGnEkwZXokWp, 0.3],
				]);
		}
		getEyeHeight() {
			return this.height * 0.9;
		}
		onLivingUpdate() {
			super.onLivingUpdate(), Cv(this, 0.7);
		}
		fall() {}
		getSoundInfo() {
			return {
				living: `mob.chicken.say`,
				hurt: `mob.chicken.hurt`,
				death: `mob.chicken.hurt`,
				step: `mob.chicken.step`,
				drop: W.feather,
			};
		}
		qiquHFetoTLZG() {
			return (Math.random() - Math.random()) * 0.1 + 0.6;
		}
		dropFewItems(e, t) {
			let n = 1 + H(3) + H(1 + t);
			this.entityDropItem(new U(W.feather, n), 0);
		}
		createChild() {
			return new e(this.world);
		}
		isBreedingItem(e) {
			return e != null && e.getItem() === W.skyberry;
		}
	},
	ife = class extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.THORNBLOOM),
				(this.type = `thornbloom`),
				(this.shootCooldown = 40),
				this.setSize(0.8, 1),
				this.targetTasks.addTask(1, new k_(this));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 14],
					[Af.LsGnEkwZXokWp, 0],
					[Af.followRange, 10],
					[Af.knockbackResistance, 1],
				]);
		}
		onLivingUpdate() {
			if (
				((this.motion.x = 0),
				(this.motion.z = 0),
				super.onLivingUpdate(),
				!this.world.isServer)
			)
				return;
			if (this.shootCooldown > 0) {
				this.shootCooldown--;
				return;
			}
			let e = this.getAttackTarget();
			e == null ||
				e.dead ||
				this.getDistanceSqToEntity(e) > 100 ||
				(this.gqFlPUyRZDeeglK(e) &&
					(this.shootThorn(e), (this.shootCooldown = 40)));
		}
		shootThorn(e) {
			let t = new yg(this.world, this, e, 1.4, 4);
			return (
				t.TXINiBytd(1.5),
				(t.canBePickedUp = 0),
				t.potionEffects.push(new Jd(gp.poison.getId(), 640, 0)),
				this.playSound(`random.bow`, 0.8, 1.6),
				this.world.spawnEntityInWorld(t),
				t
			);
		}
		muQkUWGEGwV() {
			return !1;
		}
		getCanSpawnHere() {
			return this.world.getDifficulty() === Im.PEACEFUL
				? !1
				: this.world
						.getBlockState(
							new I(
								this.pos.x,
								this.getEntityBoundingBox().min.y - 1,
								this.pos.z,
							),
						)
						.getBlock() === G.aether_grass_block &&
						H(2) === 0 &&
						tg.prototype.getCanSpawnHere.call(this);
		}
		getEyeHeight() {
			return 0.8;
		}
		getSoundInfo() {
			return { hurt: `dig.grass`, death: `dig.grass` };
		}
		dropFewItems(e, t) {
			let n = H(3) + H(1 + t);
			n > 0 && this.entityDropItem(new U(W.stick, n), 0),
				H(4) === 0 &&
					this.entityDropItem(new U(W.getItemByBlock(G.skybloom), 1), 0);
		}
	},
	afe = [`sentinel`, `storm`, `sun`],
	Dv = {
		sentinel: {
			brick: `carved_skystone`,
			locked: `locked_carved_skystone`,
			altar: `sentinel_altar`,
			vault: `sentinel_vault`,
			key: `sentinel_key`,
			boss: `Stone Sentinel`,
		},
		storm: {
			brick: `storm_brick`,
			locked: `locked_storm_brick`,
			altar: `storm_altar`,
			vault: `storm_vault`,
			key: `storm_key`,
			boss: `Storm Matron`,
		},
		sun: {
			brick: `sunstone_brick`,
			locked: `locked_sunstone_brick`,
			altar: `sun_altar`,
			vault: `sun_vault`,
			key: `sun_key`,
			boss: `Sunwarden`,
		},
	},
	Ov = null;
function ofe(e) {
	Ov = e;
}
var sfe = {
	sentinel: [
		{ item: () => W.azurite, min: 3, max: 7, chance: 1 },
		{ item: () => W.lumen_shard, min: 4, max: 10, chance: 1 },
		{ item: () => W.pale_apple, min: 1, max: 3, chance: 0.6 },
		{ item: () => W.cloud_parachute, min: 1, max: 1, chance: 0.5 },
		{ item: () => W.azurite_pickaxe, min: 1, max: 1, chance: 0.35 },
		{ item: () => W.azurite_sword, min: 1, max: 1, chance: 0.35 },
	],
	storm: [
		{ item: () => W.levium_ingot, min: 2, max: 5, chance: 1 },
		{ item: () => W.azurite, min: 4, max: 9, chance: 1 },
		{ item: () => W.lumen_shard, min: 6, max: 12, chance: 1 },
		{ item: () => W.azurite_chestplate, min: 1, max: 1, chance: 0.4 },
		{ item: () => W.azurite_helmet, min: 1, max: 1, chance: 0.4 },
		{ item: () => W.levium_boots, min: 1, max: 1, chance: 0.3 },
	],
	sun: [
		{ item: () => W.levium_ingot, min: 5, max: 10, chance: 1 },
		{ item: () => W.sun_amber, min: 3, max: 8, chance: 1 },
		{ item: () => W.levium_sword, min: 1, max: 1, chance: 0.5 },
		{ item: () => W.levium_pickaxe, min: 1, max: 1, chance: 0.5 },
		{ item: () => W.levium_chestplate, min: 1, max: 1, chance: 0.4 },
		{ item: () => W.levium_leggings, min: 1, max: 1, chance: 0.4 },
		{ item: () => W.enchanted_golden_apple, min: 1, max: 1, chance: 0.25 },
	],
};
function cfe(e, t = Math.random) {
	let n = [];
	for (let r of sfe[e]) {
		if (t() >= r.chance) continue;
		let e = r.min + Math.floor(t() * (r.max - r.min + 1));
		n.push(new U(r.item(), e));
	}
	return n;
}
function kv(e) {
	return G.fromName(e).defaultState;
}
function lfe(e) {
	let t = e?.item?.name;
	return t ? (afe.find((e) => Dv[e].key === t) ?? null) : null;
}
function Av(e) {
	for (let t of [Dh.MAIN_HAND, Dh.OFF_HAND]) {
		let n = e.getHeldItem(t),
			r = lfe(n);
		if (r != null && n.stackSize > 0) return { stack: n, tier: r };
	}
	return null;
}
function jv(e) {
	return Dv[e].boss;
}
function Mv(e, t, n) {
	let r = Dv[t],
		i = G.fromName(r.locked),
		a = G.fromName(r.brick);
	if (!i || !a) return 0;
	let o = 0;
	for (let t = n.y - 16; t <= n.y + 16; t++)
		if (!(t < 0))
			for (let r = n.x - 16; r <= n.x + 16; r++)
				for (let s = n.z - 16; s <= n.z + 16; s++) {
					let n = new I(r, t, s);
					e.getBlockState(n).getBlock() === i &&
						(e.setBlockState(n, a.defaultState, 3), o++);
				}
	return o;
}
function ufe(e, t, n) {
	let r = G.fromName(Dv[t].altar);
	for (let t = Math.max(0, n.y - 16); t <= n.y + 16; t++)
		for (let i = n.x - 16; i <= n.x + 16; i++)
			for (let a = n.z - 16; a <= n.z + 16; a++)
				if (e.getBlockState(new I(i, t, a)).getBlock() === r) return !0;
	return !1;
}
function dfe(e, t, n) {
	for (let r of e.loadedEntityList) {
		let e = r;
		if (
			e.tier !== t ||
			typeof e.bossName != `string` ||
			e.dead ||
			e.isEntityAlive?.() === !1
		)
			continue;
		let i = r.pos.x - n.x,
			a = r.pos.y - n.y,
			o = r.pos.z - n.z;
		if (i * i + a * a + o * o <= 2304) return !0;
	}
	return !1;
}
var Nv = class extends Xp {
		constructor(e) {
			super(Dv[e].altar, R.rock, z.stone), (this.tier = e);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return e.isClient
				? !0
				: Ov == null || !Ov(e, this.tier, t)
					? (r.sendMessage(`\\gray\\The altar is silent.`), !0)
					: (e.setBlockState(t, kv(Dv[this.tier].locked)),
						e.playSoundAtEntity(r, `mob.wither.spawn`, 0.8, 1.2),
						!0);
		}
	},
	Pv = class extends Xp {
		constructor(e) {
			super(Dv[e].vault, R.rock, z.stone), (this.tier = e);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			let c = Dv[this.tier],
				l = Av(r);
			if (l == null)
				return (
					r.sendMessage(
						`\\gray\\The vault is sealed. Hold the ${c.boss}'s key to open it.`,
					),
					!0
				);
			if (l.tier !== this.tier)
				return (
					r.sendMessage(
						`\\gray\\That is the ${jv(l.tier)}'s key. This vault opens with the ${c.boss}'s key.`,
					),
					!0
				);
			if (!r.abilities.creative && r.inventory.consumeFromStack(l.stack, 1) < 1)
				return !0;
			e.setBlockState(t, kv(c.brick));
			let u = new I(t.getX(), t.getY() + 1, t.getZ());
			for (let t of cfe(this.tier)) Xp.spawnAsEntity(e, u, t);
			return e.playSoundAtEntity(r, `random.chestopen`, 1, 0.8), !0;
		}
	},
	Fv = class extends Xp {
		constructor(e) {
			super(Dv[e].locked, R.rock, z.stone), (this.tier = e);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			let c = Av(r);
			if (c == null) return !1;
			if (e.isClient) return !0;
			let l = jv(this.tier);
			if (c.tier !== this.tier)
				return (
					r.sendMessage(
						`\\gray\\That is the ${jv(c.tier)}'s key. This seal answers to the ${l}'s key.`,
					),
					!0
				);
			if (dfe(e, this.tier, t))
				return (
					r.sendMessage(`\\gray\\The seal holds while the ${l} lives.`), !0
				);
			if (ufe(e, this.tier, t))
				return (
					r.sendMessage(
						`\\gray\\The seal holds until the ${l} is defeated. Wake it at the altar.`,
					),
					!0
				);
			let u = Mv(e, this.tier, t);
			return (
				r.sendMessage(
					`\\gold\\The key turns and ${u} sealed block${u === 1 ? `` : `s`} crumble.`,
				),
				e.playSoundAtEntity(r, `random.door_open`, 1, 0.8),
				!0
			);
		}
	};
function ffe(e) {
	return typeof e.bossName == `string`;
}
function Iv(e, t, n) {
	let r = null,
		i = n * n;
	for (let n of e.playersIterator()) {
		if (n.dead || n.mode.isCreative() || n.mode.isSpectator()) continue;
		let e = n.getDistanceSqToEntity(t);
		e < i && ((i = e), (r = n));
	}
	return r;
}
function Lv(e) {
	let t = e.world;
	if (t.isServer) {
		e.tier && e.home && Mv(t, e.tier, e.home);
		for (let n of t.playersIterator())
			n.getDistanceSqToEntity(e) < 2304 &&
				n.sendMessage(
					e.tier
						? `\\gold\\The ${e.bossName} is defeated. The dungeon's seals crumble.`
						: `\\gold\\The ${e.bossName} is defeated.`,
				);
	}
}
function Rv(e, t) {
	e.home &&
		((t.HomeX = M.int(e.home.x)),
		(t.HomeY = M.int(e.home.y)),
		(t.HomeZ = M.int(e.home.z)));
}
function zv(e, t) {
	t.HomeX == null ||
		t.HomeY == null ||
		t.HomeZ == null ||
		(e.home = new I(t.HomeX, t.HomeY, t.HomeZ));
}
function Bv(e, t) {
	if (!e.home) return !1;
	let n = e.pos.x - (e.home.x + 0.5),
		r = e.pos.y - (e.home.y + 1),
		i = e.pos.z - (e.home.z + 0.5);
	return n * n + r * r + i * i <= t * t
		? !1
		: (e.setPositionAndUpdate(e.home.x + 0.5, e.home.y + 1, e.home.z + 0.5),
			e.motion.set(0, 0, 0),
			!0);
}
function Vv(e, t, n, r) {
	let i = t.pos.x - e.pos.x,
		a =
			t.getEntityBoundingBox().min.y + t.height / 2 - (e.pos.y + e.height / 2),
		o = t.pos.z - e.pos.z,
		s = [];
	for (let t = 0; t < n; t++) {
		let c = n === 1 ? 0 : ((-r / 2 + (r * t) / (n - 1)) * Math.PI) / 180,
			l = Math.cos(c),
			u = Math.sin(c),
			d = new Tv(e.world, e, i * l - o * u, a, i * u + o * l);
		e.world.spawnEntityInWorld(d), s.push(d);
	}
	return e.playSound(`mob.ghast.fireball`, 1, 1.4), s;
}
function pfe(e, t) {
	for (let n of t) {
		let t = Math.floor(n.pos.x),
			r = Math.floor(n.pos.z),
			i = Math.floor(n.pos.y + 0.5);
		for (let n = i; n >= Math.max(0, i - 64); n--)
			if (
				e
					.getBlockState(new I(t, n, r))
					.getBlock()
					.blocksMovement() &&
				!e
					.getBlockState(new I(t, n + 1, r))
					.getBlock()
					.blocksMovement()
			)
				return new E(t + 0.5, n + 1.05, r + 0.5);
	}
	return null;
}
var mfe = 0.032,
	hfe = 0.05,
	gfe = 0.085,
	Hv = class extends A_ {
		constructor(e) {
			super(e),
				(this.identifier = B.SKY_LEVIATHAN),
				(this.type = `sky_leviathan`),
				(this.bossName = `Sky Leviathan`),
				(this.tier = null),
				(this.home = null),
				(this.orbitAngle = Math.random() * Math.PI * 2),
				(this.chargeCooldown = 140),
				(this.chargeTicks = 0),
				(this.lootSpot = null),
				this.setSize(4, 3),
				(this.experienceValue = 250),
				this.tasks.aZcbulFtQy(this.randomFlyTask),
				this.targetTasks.aZcbulFtQy(this.nearestPlayerTargetTask);
		}
		isCharging() {
			return this.chargeTicks > 0;
		}
		chooseTarget() {
			let e = this.attackingPlayer;
			return e &&
				e.world === this.world &&
				!e.dead &&
				!e.mode.isCreative() &&
				!e.mode.isSpectator() &&
				e.getDistanceSqToEntity(this) < 4096
				? e
				: Iv(this.world, this, 64);
		}
		onLivingUpdate() {
			if ((super.onLivingUpdate(), !this.world.isServer || this.dead)) return;
			let e = this.chooseTarget();
			if ((e !== this.getAttackTarget() && this.setAttackTarget(e), !e)) {
				this.chargeTicks = 0;
				return;
			}
			let t = this.getEntityBoundingBox(),
				n = (t.min.x + t.max.x) / 2,
				r = (t.min.y + t.max.y) / 2,
				i = (t.min.z + t.max.z) / 2,
				a,
				o,
				s,
				c;
			this.chargeTicks > 0
				? (this.chargeTicks--,
					(a = e.pos.x),
					(o = e.pos.y + e.height / 2),
					(s = e.pos.z),
					(c = gfe),
					t
						.clone()
						.expandByScalar(0.5)
						.intersectsBox(e.getEntityBoundingBox()) && this.ram(e))
				: ((this.orbitAngle += mfe),
					(a = e.pos.x + Math.cos(this.orbitAngle) * 11),
					(o = e.pos.y + 6),
					(s = e.pos.z + Math.sin(this.orbitAngle) * 11),
					(c = hfe),
					this.chargeCooldown > 0
						? this.chargeCooldown--
						: this.gqFlPUyRZDeeglK(e) &&
							((this.chargeTicks = 70),
							(this.chargeCooldown = 140 + H(60)),
							this.playSound(`mob.enderdragon.growl`, 4, 0.5)));
			let l = a - n,
				u = o - r,
				d = s - i,
				f = Math.sqrt(l * l + u * u + d * d);
			if (f > 0.01) {
				let e = (c * Math.min(1, f / 4)) / f;
				(this.motion.x += l * e),
					(this.motion.y += u * e),
					(this.motion.z += d * e);
			}
			this.isCollidedHorizontally && (this.motion.y += 0.12);
		}
		ram(e) {
			if (
				((this.chargeTicks = 0),
				!e.attackEntityFrom(hg.causeMobDamage(this), 8))
			)
				return;
			let t = e.pos.x - this.pos.x,
				n = e.pos.z - this.pos.z,
				r = Math.hypot(t, n) || 1;
			e.addVelocity((t / r) * 0.6, 0.35, (n / r) * 0.6),
				this.motion.multiplyScalar(-0.3),
				this.playSound(`mob.irongolem.hit`, 3, 0.5);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 400],
					[Af.followRange, 64],
					[Af.knockbackResistance, 1],
				]);
		}
		launchRangedAttack(e) {
			Vv(this, e, 5, 60),
				H(3) === 0 && this.playSound(`mob.enderdragon.growl`, 3, 0.6);
		}
		attackEntityFrom(e, t) {
			return e.getDamageType() === `fireball`
				? Object.getPrototypeOf(A_.prototype).attackEntityFrom.call(
						this,
						e,
						Math.min(t, 6),
					)
				: super.attackEntityFrom(e, t);
		}
		getEyeHeight() {
			return this.height * 0.5;
		}
		ElOYDqhaCq() {
			return !1;
		}
		onDeath(e) {
			if (this.world.isServer) {
				let e =
						this.attackingPlayer && this.attackingPlayer.world === this.world
							? [this.attackingPlayer]
							: [],
					t = Iv(this.world, this, 64),
					n = [...e, ...(t && t !== e[0] ? [t] : []), this];
				this.lootSpot = pfe(this.world, n) ?? (e[0] ? e[0].pos.clone() : null);
			}
			try {
				super.onDeath(e);
			} finally {
				this.lootSpot = null;
			}
			Lv(this);
		}
		getDeathLootPosition() {
			return this.lootSpot ?? this.pos;
		}
		entityDropItem(e, t) {
			if (!this.lootSpot) return super.entityDropItem(e, t);
			if (e.stackSize == 0 || e.getItem() == null) return null;
			let n = this.world.getEntityItem(e, this.lootSpot, 0);
			return (
				n.lmfBtSmyCgiloChiqGicA(),
				n.motion.set(0, 0, 0),
				this.world.spawnEntityInWorld(n),
				n
			);
		}
		dropFewItems(e, t) {
			this.entityDropItem(new U(W.leviathan_heart, 1), 0),
				this.entityDropItem(new U(W.leviathan_head, 1), 0),
				this.entityDropItem(new U(W.levium_ingot, 4 + H(4 + t)), 0),
				this.entityDropItem(new U(W.lumen_shard, 8 + H(8)), 0);
		}
		getSoundInfo() {
			return {
				living: `mob.enderdragon.growl`,
				hurt: `mob.irongolem.hit`,
				death: `mob.enderdragon.end`,
			};
		}
		SETKfkqiqcpYTu() {
			return 4;
		}
		qiquHFetoTLZG() {
			return 0.5 + Math.random() * 0.1;
		}
	},
	_fe = 0.15,
	vfe = 0.6,
	yfe = 0.03,
	Uv = class extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.STONE_SENTINEL),
				(this.type = `stone_sentinel`),
				(this.bossName = `Stone Sentinel`),
				(this.tier = `sentinel`),
				(this.home = null),
				(this.slideAxis = 0),
				(this.slideDir = 0),
				(this.slideSpeed = 0),
				(this.slideTicks = 0),
				(this.restTicks = 40),
				this.setSize(2, 2),
				(this.experienceValue = 50);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 160],
					[Af.LsGnEkwZXokWp, 0],
					[Af.knockbackResistance, 1],
					[Af.followRange, 48],
				]);
		}
		isSliding() {
			return this.slideDir !== 0;
		}
		onLivingUpdate() {
			this.world.isServer && this.updateSlide(),
				super.onLivingUpdate(),
				this.world.isServer && this.isSliding() && this.crushTouching();
		}
		updateSlide() {
			if ((Bv(this, 24) && this.stopSlide(!1), !this.isSliding())) {
				if (((this.motion.x = 0), (this.motion.z = 0), this.restTicks > 0)) {
					this.restTicks--;
					return;
				}
				let e = Iv(this.world, this, 48 / 2);
				if (!e) return;
				let t = e.pos.x - this.pos.x,
					n = e.pos.z - this.pos.z;
				if (Math.abs(t) < 0.5 && Math.abs(n) < 0.5) return;
				(this.slideAxis = Math.abs(t) >= Math.abs(n) ? 0 : 2),
					(this.slideDir = Math.sign(this.slideAxis === 0 ? t : n) || 1),
					(this.slideSpeed = _fe),
					(this.slideTicks = 0),
					(this.yaw =
						this.slideAxis === 0
							? this.slideDir > 0
								? -Math.PI / 2
								: Math.PI / 2
							: this.slideDir > 0
								? 0
								: Math.PI),
					(this.renderYawOffset = this.yaw),
					this.playSound(`mob.irongolem.walk`, 1.5, 0.6);
				return;
			}
			if (
				(this.slideTicks++,
				(this.slideTicks > 1 && this.isCollidedHorizontally) ||
					this.slideTicks > 60)
			) {
				this.stopSlide(this.isCollidedHorizontally);
				return;
			}
			(this.slideSpeed = Math.min(vfe, this.slideSpeed + yfe)),
				(this.motion.x =
					this.slideAxis === 0 ? this.slideDir * this.slideSpeed : 0),
				(this.motion.z =
					this.slideAxis === 2 ? this.slideDir * this.slideSpeed : 0);
		}
		stopSlide(e) {
			e && this.playSound(`random.anvil_land`, 1.2, 0.5),
				(this.slideDir = 0),
				(this.slideSpeed = 0),
				(this.motion.x = 0),
				(this.motion.z = 0),
				(this.restTicks = 20 + H(25));
		}
		crushTouching() {
			let e = this.getEntityBoundingBox().clone().expandByScalar(0.25);
			for (let t of this.world.getEntitiesWithinAABB(`player`, e))
				if (
					!(!(t instanceof pg) || t.dead) &&
					t.attackEntityFrom(hg.causeMobDamage(this), 6)
				) {
					let e = 0.6 + this.slideSpeed;
					t.addVelocity(
						this.slideAxis === 0 ? this.slideDir * e : 0,
						0.35,
						this.slideAxis === 2 ? this.slideDir * e : 0,
					);
				}
		}
		attackEntityFrom(e, t) {
			if (this.isEntityInvulnerable(e)) return !1;
			if (e === hg.OUT_OF_WORLD) return super.attackEntityFrom(e, t);
			let n = e.getEntity();
			return e.getDamageType() === `player` &&
				n instanceof pg &&
				n.getHeldItem()?.getItem() instanceof qg
				? super.attackEntityFrom(e, t)
				: (this.world.isServer && this.playSound(`random.anvil_land`, 0.6, 1.8),
					!1);
		}
		muQkUWGEGwV() {
			return !1;
		}
		ElOYDqhaCq() {
			return !1;
		}
		fall(e, t) {}
		onDeath(e) {
			super.onDeath(e), Lv(this);
		}
		dropFewItems(e, t) {
			this.entityDropItem(new U(W.sentinel_key, 1), 0),
				this.entityDropItem(new U(W.azurite, 4 + H(4 + t)), 0);
		}
		getSoundInfo() {
			return { hurt: `mob.irongolem.hit`, death: `mob.irongolem.death` };
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e), Rv(this, e);
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), zv(this, e);
		}
	},
	Wv = class extends j_ {
		constructor(e) {
			super(e),
				(this.identifier = B.STORM_MATRON),
				(this.type = `storm_matron`),
				(this.bossName = `Storm Matron`),
				(this.tier = `storm`),
				(this.home = null),
				(this.gustCooldown = 70),
				(this.leapCooldown = 60),
				this.setSize(0.8, 2.2),
				(this.experienceValue = 80),
				this.tasks.addTask(0, new Xh(this)),
				this.tasks.addTask(2, new N_(this, `player`, 1, !0)),
				this.tasks.addTask(7, new Qh(this, 0.8)),
				this.tasks.addTask(8, new $h(this, `player`, 16)),
				this.tasks.addTask(8, new Kh(this)),
				this.targetTasks.addTask(1, new F_(this, !1)),
				this.targetTasks.addTask(2, new I_(this, `player`, !0));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 200],
					[Af.attackDamage, 7],
					[Af.LsGnEkwZXokWp, 0.3],
					[Af.followRange, 32],
					[Af.knockbackResistance, 0.6],
				]);
		}
		onLivingUpdate() {
			if ((super.onLivingUpdate(), Cv(this, 0.7), !this.world.isServer)) return;
			Bv(this, 20);
			let e = this.getAttackTarget();
			if (!(!e || e.dead)) {
				if (
					(this.gustCooldown > 0
						? this.gustCooldown--
						: this.gqFlPUyRZDeeglK(e) &&
							this.getDistanceSqToEntity(e) < 576 &&
							(Vv(this, e, 3, 30), (this.gustCooldown = 70 + H(20))),
					this.leapCooldown > 0)
				)
					this.leapCooldown--;
				else if (this.onGround) {
					let t = e.pos.x - this.pos.x,
						n = e.pos.z - this.pos.z,
						r = e.pos.y - this.pos.y,
						i = Math.hypot(t, n);
					if (r > 1.5 || i > 8) {
						let e = (Math.min(1, i / 10) * 0.9) / (i || 1);
						(this.motion.x = t * e),
							(this.motion.z = n * e),
							(this.motion.y = r > 1.5 ? 0.7 + Math.min(r, 6) * 0.06 : 0.5),
							this.playSound(`mob.enderdragon.wings`, 1, 1.6),
							(this.leapCooldown = 60 + H(30));
					}
				}
			}
		}
		ElOYDqhaCq() {
			return !1;
		}
		fall(e, t) {}
		onDeath(e) {
			super.onDeath(e), Lv(this);
		}
		dropFewItems(e, t) {
			this.entityDropItem(new U(W.storm_key, 1), 0),
				this.entityDropItem(new U(W.levium_ingot, 2 + H(3 + t)), 0);
		}
		getSoundInfo() {
			return {
				living: `mob.blaze.breathe`,
				hurt: `mob.blaze.hit`,
				death: `mob.blaze.death`,
			};
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e), Rv(this, e);
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), zv(this, e);
		}
	},
	bfe = class extends Lm {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, i), this.setSize(0.3125, 0.3125);
		}
		onImpact(e) {
			if (this.world.isServer) {
				if (e.entity != null)
					e.entity.attackEntityFrom(
						hg.causeFireballDamage(this, this.shootingEntity),
						5,
					);
				else {
					let t = !0;
					if (
						(this.shootingEntity != null &&
							this.shootingEntity instanceof _m &&
							(t = this.world.getMobGriefing()),
						t)
					) {
						let t = e.block.offset(e.side);
						this.world.isAir(t) &&
							this.world.setBlockState(t, G.fire.defaultState);
					}
				}
				this.setDead();
			}
		}
		canBeCollidedWith() {
			return !1;
		}
		attackEntityFrom(e, t) {
			return !1;
		}
	},
	Gv = class extends A_ {
		constructor(e) {
			super(e),
				(this.identifier = B.SUNWARDEN),
				(this.type = `sunwarden`),
				(this.bossName = `Sunwarden`),
				(this.tier = `sun`),
				(this.home = null),
				this.setSize(2.4, 2.4),
				(this.immuneToFire = !0),
				(this.experienceValue = 120);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 250],
					[Af.followRange, 32],
				]);
		}
		launchRangedAttack(e) {
			let t = e.pos.x - this.pos.x,
				n =
					e.getEntityBoundingBox().min.y +
					e.height / 2 -
					(this.pos.y + this.height / 2),
				r = e.pos.z - this.pos.z,
				i = Math.sqrt(Math.hypot(t, r)) * 0.4;
			for (let e = 0; e < 3; e++) {
				let e = new bfe(
					this.world,
					this,
					t + (Math.random() - 0.5) * 2 * i,
					n,
					r + (Math.random() - 0.5) * 2 * i,
				);
				(e.pos.y = this.pos.y + this.height / 2),
					this.world.spawnEntityInWorld(e);
			}
			this.playSound(`mob.blaze.hit`, 2, 0.6);
		}
		onLivingUpdate() {
			super.onLivingUpdate(), this.world.isServer && Bv(this, 14);
		}
		attackEntityFrom(e, t) {
			return e.isFireDamage() || e.getDamageType() === `fireball`
				? !1
				: super.attackEntityFrom(e, t);
		}
		getEyeHeight() {
			return this.height * 0.5;
		}
		ElOYDqhaCq() {
			return !1;
		}
		onDeath(e) {
			super.onDeath(e), Lv(this);
		}
		dropFewItems(e, t) {
			this.entityDropItem(new U(W.sun_key, 1), 0),
				this.entityDropItem(new U(W.sky_horn, 1), 0),
				this.entityDropItem(new U(W.sun_amber, 2 + H(3 + t)), 0);
		}
		getSoundInfo() {
			return {
				living: `mob.blaze.breathe`,
				hurt: `mob.blaze.hit`,
				death: `mob.blaze.death`,
			};
		}
		SETKfkqiqcpYTu() {
			return 2;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e), Rv(this, e);
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), zv(this, e);
		}
	},
	xfe = { sentinel: Uv, storm: Wv, sun: Gv };
function Sfe(e, t, n) {
	if (!e.isServer || e.getDifficulty() === Im.PEACEFUL) return null;
	let r = new xfe[t](e);
	return (
		(r.home = new I(n.x, n.y, n.z)),
		r.setLocationAndAngles(
			n.x + 0.5,
			n.y + 1,
			n.z + 0.5,
			Math.random() * Math.PI * 2,
			0,
		),
		r.onInitialSpawn(null, null),
		e.spawnEntityInWorld(r) ? r : null
	);
}
function Cfe(e, t) {
	if (!e.isServer || e.dimensionId !== 2 || e.getDifficulty() === Im.PEACEFUL)
		return null;
	let n = t.getLook(),
		r = Math.hypot(n.x, n.z) || 1,
		i = new Hv(e);
	return (
		i.setLocationAndAngles(
			t.pos.x + (n.x / r) * 20,
			t.pos.y + 10,
			t.pos.z + (n.z / r) * 20,
			t.yaw,
			0,
		),
		i.onInitialSpawn(null, null),
		e.spawnEntityInWorld(i) ? i : null
	);
}
ofe((e, t, n) => Sfe(e, t, n) != null), Voe((e, t) => Cfe(e, t) != null);
var wfe = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.WINGED_PIG),
				(this.type = `winged_pig`),
				(this.spawnableBlock = G.aether_grass_block),
				this.setSize(0.9, 0.9),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.25 },
					mate: { priority: 3, speed: 1 },
					tempt: { priority: 4, speed: 1.2, item: W.skyberry },
					followParent: { priority: 5, speed: 1.1 },
					wander: { priority: 6, speed: 1 },
					watchClosest: { priority: 7, range: 6 },
					lookIdle: { priority: 8 },
				});
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 10],
					[Af.LsGnEkwZXokWp, 0.25],
				]);
		}
		onLivingUpdate() {
			super.onLivingUpdate(), Cv(this);
		}
		fall() {}
		getSoundInfo() {
			return {
				living: `mob.pig.say`,
				hurt: `mob.pig.say`,
				death: `mob.pig.death`,
				step: `mob.pig.step`,
				drop: W.porkchop,
			};
		}
		dropFewItems(e, t) {
			let n = 1 + H(3) + H(1 + t);
			this.entityDropItem(
				new U(this.isBurning() ? W.cooked_porkchop : W.porkchop, n),
				0,
			),
				H(3) === 0 && this.entityDropItem(new U(W.feather, 1), 0);
		}
		createChild() {
			return new e(this.world);
		}
		isBreedingItem(e) {
			return e != null && e.getItem() === W.skyberry;
		}
	},
	Kv = 16,
	qv = 17,
	Jv = 18,
	Yv = 19,
	Xv = 20,
	Zv = 2,
	Qv = 4,
	$v = [`chestnut`, `bay`, `black`, `grey`, `cream`],
	ey = 0.15,
	ty = 0.3,
	ny = 0.5,
	ry = 0.85;
function Tfe(e) {
	return e == null
		? null
		: e === W.sugar
			? { heal: 1, grow: 30, temper: 3 }
			: e === W.wheat
				? { heal: 2, grow: 20, temper: 3 }
				: e === W.apple
					? { heal: 3, grow: 60, temper: 3 }
					: e === W.golden_carrot
						? { heal: 4, grow: 60, temper: 5 }
						: e === W.golden_apple
							? { heal: 10, grow: 240, temper: 10 }
							: e instanceof im && e.block === G.hay_block
								? { heal: 20, grow: 180, temper: 0 }
								: null;
}
function iy(e, t) {
	return e + ((Math.random() + Math.random() + Math.random()) / 3) * (t - e);
}
var Efe = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.HORSE),
				(this.type = `horse`),
				(this.spawnableBlock = G.grass_block),
				(this.temper = 0),
				(this.rideTicks = 0),
				this.setSize(1.3, 1.6),
				(this.stepHeight = 1),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.2 },
					mate: { priority: 2, speed: 1 },
					tempt: { priority: 3, speed: 1.2, item: W.golden_carrot },
					followParent: { priority: 4, speed: 1 },
					wander: { priority: 6, speed: 0.7 },
					watchClosest: { priority: 7, range: 6 },
					lookIdle: { priority: 8 },
				}),
				this.world.isServer &&
					(this.BIJtJMPrcs(H($v.length)),
					this.setRideStats(iy(ey, ty), iy(ny, ry)));
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(Kv, 0),
				this.dataWatcher.addObject(qv, ``),
				this.dataWatcher.addObject(Jv, 0),
				this.dataWatcher.addObject(Yv, 0.2, !0),
				this.dataWatcher.addObject(Xv, 0.6, !0);
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 22],
					[Af.LsGnEkwZXokWp, 0.25],
				]);
		}
		getHorseFlag(e) {
			return (this.dataWatcher.getWatchableObjectByte(Kv) & e) !== 0;
		}
		setHorseFlag(e, t) {
			let n = this.dataWatcher.getWatchableObjectByte(Kv);
			this.dataWatcher.updateObject(Kv, t ? n | e : n & ~e);
		}
		isTame() {
			return this.getHorseFlag(Zv);
		}
		setTame(e) {
			this.setHorseFlag(Zv, e);
		}
		isSaddled() {
			return this.getHorseFlag(Qv);
		}
		setSaddled(e) {
			this.setHorseFlag(Qv, e);
		}
		qAYTvrEHfc() {
			return this.dataWatcher.bFyNmznWDTigGAQGqMHWdiee(qv);
		}
		oGkwhkhjpm(e) {
			this.dataWatcher.updateObject(qv, e);
		}
		fjbDoLijCt() {
			return this.dataWatcher.CXqFdFNotEIPfyPBElBTl(Jv);
		}
		BIJtJMPrcs(e) {
			this.dataWatcher.updateObject(
				Jv,
				Math.max(0, Math.min($v.length - 1, Math.floor(e))),
			);
		}
		getRideSpeed() {
			return this.dataWatcher.getWatchableObjectFloat(Yv);
		}
		getRideJump() {
			return this.dataWatcher.getWatchableObjectFloat(Xv);
		}
		setRideStats(e, t) {
			this.dataWatcher.updateObject(Yv, Math.max(ey, Math.min(ty, e))),
				this.dataWatcher.updateObject(Xv, Math.max(ny, Math.min(ry, t)));
		}
		getTemper() {
			return this.temper;
		}
		setTemper(e) {
			this.temper = Math.max(0, Math.min(100, e));
		}
		getRideSteering() {
			return !this.isTame() || !this.isSaddled() || this.isChild()
				? null
				: { speed: this.getRideSpeed(), jump: this.getRideJump() };
		}
		fwAkKQSQNgwbmLMmnZR() {
			this.seatRider(1.4, -0.1);
		}
		hasTouchInteraction() {
			return this.riddenByEntity == null && !this.isChild();
		}
		onLivingUpdate() {
			let e = this.riddenByEntity;
			this.world.isServer && !this.isTame() && e instanceof pg
				? (this.rideTicks++,
					this.rideTicks > 40 && H(50) === 0 && this.decideOnRider(e))
				: (this.rideTicks = 0),
				super.onLivingUpdate();
		}
		decideOnRider(e) {
			if (((this.rideTicks = 0), H(100) < this.temper)) {
				this.tameBy(e);
				return;
			}
			this.setTemper(this.temper + 5),
				e.mountEntity(null),
				this.onGround && (this.motion.y = 0.4),
				this.world.setEntityState(this, 6);
		}
		tameBy(e) {
			this.setTame(!0),
				this.oGkwhkhjpm(e.profile?.uuid ?? ``),
				this.world.setEntityState(this, 7);
		}
		interact(e) {
			if (this.dead || this.riddenByEntity != null) return super.interact(e);
			let t = e.inventory.getCurrentItem(),
				n = this.world.isServer;
			if (e.sneak) {
				if (t == null && this.isSaddled() && this.isTame()) {
					if (n) {
						this.setSaddled(!1);
						let t = new U(W.saddle, 1);
						e.inventory.addItemStackToInventory(t) || this.entityDropItem(t, 1);
					}
					return !0;
				}
				return super.interact(e);
			}
			if (t != null) {
				let r = t.getItem();
				if (
					r === W.saddle &&
					this.isTame() &&
					!this.isChild() &&
					!this.isSaddled()
				)
					return (
						n && (this.setSaddled(!0), this.NEztbUsLNDbeKnIqiyaI(e, t)), !0
					);
				let i = Tfe(r);
				if (i) {
					if (
						this.isTame() &&
						!this.isChild() &&
						this.isBreedingItem(t) &&
						this.xuVYmHXTkODHk() === 0 &&
						!this.xIrqKxon()
					)
						return super.interact(e);
					let r = this.getHealth() < this.getMaxHealth(),
						a = !this.isTame() && i.temper > 0 && this.temper < 100;
					if (r || this.isChild() || a)
						return (
							n &&
								(r && this.heal(i.heal),
								this.isChild() && this.kTYvcGRfj(i.grow),
								a && this.setTemper(this.temper + i.temper),
								this.NEztbUsLNDbeKnIqiyaI(e, t),
								this.world.setEntityState(this, 18)),
							!0
						);
				}
			}
			return !this.isChild() && !e.isRiding()
				? (n && e.mountEntity(this), !0)
				: super.interact(e);
		}
		attackEntityFrom(e, t) {
			let n = this.riddenByEntity;
			return n != null && e.getEntity() === n
				? !1
				: super.attackEntityFrom(e, t);
		}
		handleStatusUpdate(e) {
			if (e === 6 || e === 7) {
				let t = e === 7 ? L.HEART : L.SMOKE_NORMAL;
				for (let e = 0; e < 7; e++)
					this.world.spawnParticle(
						t,
						this.pos.x + Math.random() * this.width * 2 - this.width,
						this.pos.y + 0.5 + Math.random() * this.height,
						this.pos.z + Math.random() * this.width * 2 - this.width,
						qt() * 0.02,
						qt() * 0.02,
						qt() * 0.02,
					);
			} else super.handleStatusUpdate(e);
		}
		getSoundInfo() {
			return { death: `mob.horse.death`, drop: W.leather };
		}
		dropFewItems(e, t) {
			let n = H(3 + t);
			n > 0 && this.entityDropItem(new U(W.leather, n), 0),
				this.isSaddled() && this.entityDropItem(new U(W.saddle, 1), 0);
		}
		isBreedingItem(e) {
			let t = e?.getItem();
			return t === W.golden_carrot || t === W.golden_apple;
		}
		JPrCQSKVBOI(t) {
			return (
				t instanceof e &&
				t !== this &&
				this.isTame() &&
				t.isTame() &&
				this.xIrqKxon() &&
				t.xIrqKxon()
			);
		}
		createChild(t) {
			let n = new e(this.world),
				r = t instanceof e ? t : this;
			n.BIJtJMPrcs(H(2) === 0 ? this.fjbDoLijCt() : r.fjbDoLijCt());
			let i = (e) => (Math.random() - 0.5) * e * 0.2;
			return (
				n.setRideStats(
					(this.getRideSpeed() + r.getRideSpeed()) / 2 + i(ty - ey),
					(this.getRideJump() + r.getRideJump()) / 2 + i(ry - ny),
				),
				n
			);
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.Tame = M.int(+!!this.isTame())),
				(e.Saddle = M.int(+!!this.isSaddled())),
				(e.Temper = M.int(this.temper)),
				(e.OwnerUUID = M.string(this.qAYTvrEHfc() ?? ``)),
				(e.Variant = M.int(this.fjbDoLijCt())),
				(e.RideSpeed = M.float(this.getRideSpeed())),
				(e.RideJump = M.float(this.getRideJump()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				this.setTame(!!e.Tame),
				this.setSaddled(!!e.Saddle),
				this.setTemper(e.Temper ?? 0),
				typeof e.OwnerUUID == `string` && this.oGkwhkhjpm(e.OwnerUUID),
				e.Variant != null && this.BIJtJMPrcs(e.Variant),
				e.RideSpeed != null &&
					e.RideJump != null &&
					this.setRideStats(e.RideSpeed, e.RideJump);
		}
	},
	ay = class extends Gh {
		constructor(e, t, n, r) {
			super(),
				(this.owner = null),
				(this.oldWaterCost = !1),
				(this.theWolf = e),
				(this.moveSpeed = t),
				(this.minDist = n),
				(this.maxDist = r),
				this.setMutexBits(3);
		}
		shouldExecute() {
			let e = this.theWolf.uqsryYJW();
			return e == null ||
				e.isSpectator?.() ||
				this.theWolf.isSitting() ||
				this.theWolf.getDistanceSqToEntity(e) < this.minDist * this.minDist
				? !1
				: ((this.owner = e), !0);
		}
		continueExecuting() {
			return (
				!this.theWolf.getNavigator().noPath() &&
				this.owner != null &&
				this.theWolf.getDistanceSqToEntity(this.owner) >
					this.maxDist * this.maxDist &&
				!this.theWolf.isSitting()
			);
		}
		startExecuting() {
			this.petPathfindCounter = 0;
			let e = this.theWolf.getNavigator();
			e instanceof fm &&
				((this.oldWaterCost = e.getAvoidsWater()), e.setAvoidsWater(!1));
		}
		resetTask() {
			(this.owner = null), this.theWolf.getNavigator().clearPathEntity();
			let e = this.theWolf.getNavigator();
			e instanceof fm && e.setAvoidsWater(this.oldWaterCost);
		}
		updateTask() {
			let e = this.owner;
			e != null &&
				(this.theWolf
					.getLookHelper()
					.setLookPositionWithEntity(
						e,
						10,
						this.theWolf.getVerticalFaceSpeed(),
					),
				!this.theWolf.isSitting() &&
					--this.petPathfindCounter <= 0 &&
					((this.petPathfindCounter = 10),
					this.theWolf
						.getNavigator()
						.tryMoveToEntityLiving(e, this.moveSpeed) ||
						(this.theWolf.getDistanceSqToEntity(e) >= 144 &&
							this.kZqFAcQzEVclTWJ(e))));
		}
		kZqFAcQzEVclTWJ(e) {
			let t = Math.floor(e.pos.x) - 2 + H(5),
				n = Math.floor(e.pos.y),
				r = Math.floor(e.pos.z) - 2 + H(5);
			this.theWolf.setLocationAndAngles(
				t + 0.5,
				n,
				r + 0.5,
				this.theWolf.yaw,
				this.theWolf.pitch,
			),
				this.theWolf.getNavigator().clearPathEntity();
		}
	},
	oy = class extends P_ {
		constructor(e) {
			super(e, !1),
				(this.theTarget = null),
				(this.theWolf = e),
				this.setMutexBits(1);
		}
		shouldExecute() {
			if (!this.theWolf.isTamed()) return !1;
			let e = this.theWolf.uqsryYJW();
			return e == null
				? !1
				: ((this.theTarget = e.PGNaIKtsNAH()),
					e.FNMbUVWuBkWcnNV() !== this.timestamp &&
						this.QHKlYtJcarXFrbVb(this.theTarget, !1) &&
						this.theWolf.JLhqNabtNRJeqZdiWH(this.theTarget, e));
		}
		startExecuting() {
			this.taskOwner.setAttackTarget(this.theTarget);
			let e = this.theWolf.uqsryYJW();
			e != null && (this.timestamp = e.FNMbUVWuBkWcnNV()),
				super.startExecuting();
		}
	},
	sy = class extends P_ {
		constructor(e) {
			super(e, !1),
				(this.theTarget = null),
				(this.theWolf = e),
				this.setMutexBits(1);
		}
		shouldExecute() {
			if (!this.theWolf.isTamed()) return !1;
			let e = this.theWolf.uqsryYJW();
			return e == null
				? !1
				: ((this.theTarget = e.awPzWMFbvaKkzKw()),
					e.rsFgESKPNjMZfxHteNJ() !== this.timestamp &&
						this.QHKlYtJcarXFrbVb(this.theTarget, !1) &&
						this.theWolf.JLhqNabtNRJeqZdiWH(this.theTarget, e));
		}
		startExecuting() {
			this.taskOwner.setAttackTarget(this.theTarget);
			let e = this.theWolf.uqsryYJW();
			e != null && (this.timestamp = e.rsFgESKPNjMZfxHteNJ()),
				super.startExecuting();
		}
	},
	cy = class extends Gh {
		constructor(e) {
			super(),
				(this.isSittingFlag = !1),
				(this.theEntity = e),
				this.setMutexBits(5);
		}
		shouldExecute() {
			return this.theEntity.isTamed()
				? this.theEntity.isInWater()
					? !1
					: this.theEntity.onGround && this.theEntity.getAttackTarget() == null
						? this.isSittingFlag
						: !1
				: !1;
		}
		startExecuting() {
			this.theEntity.getNavigator().clearPathEntity(),
				this.theEntity.bnpChJWgvw(!0);
		}
		resetTask() {
			this.theEntity.bnpChJWgvw(!1);
		}
		bnpChJWgvw(e) {
			this.isSittingFlag = e;
		}
	},
	ly = class extends I_ {
		constructor(e, t, n, r = 10) {
			super(e, t, n, !1, null, r), (this.theTameable = e);
		}
		shouldExecute() {
			return !this.theTameable.isTamed() && super.shouldExecute();
		}
	},
	uy = 1,
	dy = 4,
	fy = class e extends rg {
		constructor(e) {
			super(e);
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(16, 0),
				this.dataWatcher.addObject(17, ``);
		}
		isTamed() {
			return (this.dataWatcher.getWatchableObjectByte(16) & dy) !== 0;
		}
		DRoTRkNm(e) {
			let t = this.dataWatcher.getWatchableObjectByte(16);
			this.dataWatcher.updateObject(16, e ? t | dy : t & -5);
		}
		isSitting() {
			return (this.dataWatcher.getWatchableObjectByte(16) & uy) !== 0;
		}
		bnpChJWgvw(e) {
			let t = this.dataWatcher.getWatchableObjectByte(16);
			this.dataWatcher.updateObject(16, e ? t | uy : t & -2);
		}
		qAYTvrEHfc() {
			return this.dataWatcher.bFyNmznWDTigGAQGqMHWdiee(17);
		}
		oGkwhkhjpm(e) {
			this.dataWatcher.updateObject(17, e);
		}
		isOwner(e) {
			let t = this.qAYTvrEHfc();
			return !!t && t === e.profile?.uuid;
		}
		uqsryYJW() {
			let e = this.qAYTvrEHfc();
			if (!e) return null;
			for (let t of this.world.playersIterator())
				if (t.profile?.uuid === e) return t;
			return null;
		}
		JLhqNabtNRJeqZdiWH(t, n) {
			return !(
				t == null ||
				t === n ||
				t.type === `creeper` ||
				(t instanceof e && t.isTamed() && t.uqsryYJW() === n)
			);
		}
		attackEntityAsMob(e) {
			let t = Math.floor(
					this.getEntityAttribute(Af.attackDamage).getAttributeValue(),
				),
				n = e.attackEntityFrom(hg.causeMobDamage(this), t);
			return n && this.UZghXaLUtjBkatxcK(this, e), n;
		}
		attackEntityFrom(e, t) {
			if (this.isEntityInvulnerable(e)) return !1;
			let n = e.getEntity();
			return (
				this.aiSit.bnpChJWgvw(!1),
				n != null &&
					!(n instanceof pg) &&
					!(n instanceof yg) &&
					(t = (t + 1) / 2),
				super.attackEntityFrom(e, t)
			);
		}
		handleStatusUpdate(e) {
			e === 6 || e === 7
				? this.TKfWdfmwkMXBYd(e === 7)
				: super.handleStatusUpdate(e);
		}
		TKfWdfmwkMXBYd(e) {
			let t = e ? L.HEART : L.SMOKE_NORMAL;
			for (let e = 0; e < 7; e++) {
				let e = qt() * 0.02,
					n = qt() * 0.02,
					r = qt() * 0.02;
				this.world.spawnParticle(
					t,
					this.pos.x + Math.random() * this.width * 2 - this.width,
					this.pos.y + 0.5 + Math.random() * this.height,
					this.pos.z + Math.random() * this.width * 2 - this.width,
					e,
					n,
					r,
				);
			}
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.OwnerUUID = M.string(this.qAYTvrEHfc() ?? ``)),
				(e.Sitting = M.int(+!!this.isSitting()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e);
			let t = e.OwnerUUID;
			t && (this.oGkwhkhjpm(t), this.DRoTRkNm(!0));
			let n = e.Sitting === 1;
			this.aiSit.bnpChJWgvw(n), this.bnpChJWgvw(n);
		}
	},
	Dfe = 14,
	py = 18,
	my = 19,
	hy = [
		`tabby`,
		`black`,
		`red`,
		`siamese`,
		`british_shorthair`,
		`calico`,
		`persian`,
		`ragdoll`,
		`white`,
		`jellie`,
		`all_black`,
	],
	gy = [],
	_y = class e extends fy {
		constructor(e) {
			super(e),
				(this.identifier = B.CAT),
				(this.type = `cat`),
				this.setSize(0.6, 0.7),
				this.getNavigator().setAvoidsWater(!0),
				(this.aiSit = new cy(this)),
				this.tasks.addTask(1, new Xh(this)),
				this.tasks.addTask(2, this.aiSit),
				this.tasks.addTask(3, new yv(this, 0.3)),
				this.tasks.addTask(4, new N_(this, ``, 1, !0)),
				this.tasks.addTask(5, new Zh(this, 0.6, W.cod, !0)),
				this.tasks.addTask(5, new Zh(this, 0.6, W.salmon, !0)),
				this.tasks.addTask(6, new ay(this, 1, 10, 5)),
				this.tasks.addTask(7, new qh(this, 0.8)),
				this.tasks.addTask(8, new Qh(this, 0.8)),
				this.tasks.addTask(9, new $h(this, `player`, 10)),
				this.tasks.addTask(9, new Kh(this)),
				this.targetTasks.addTask(1, new oy(this)),
				this.targetTasks.addTask(2, new sy(this)),
				this.targetTasks.addTask(3, new F_(this, !0)),
				this.targetTasks.addTask(4, new ly(this, `rabbit`, !1)),
				this.world.isServer && this.BIJtJMPrcs(H(hy.length));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.getAttributeMap().registerAttribute(Af.attackDamage),
				this.applyBaseAttributes([
					[Af.LsGnEkwZXokWp, 0.3],
					[Af.maxHealth, 10],
					[Af.attackDamage, 3],
				]);
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(py, 0),
				this.dataWatcher.addObject(my, Dfe);
		}
		fjbDoLijCt() {
			let e = this.dataWatcher.CXqFdFNotEIPfyPBElBTl(py);
			return e >= 0 && e < hy.length ? e : 0;
		}
		BIJtJMPrcs(e) {
			this.dataWatcher.updateObject(py, e);
		}
		OzZFucQYaCTEBK() {
			return this.dataWatcher.getWatchableObjectByte(my) & 15;
		}
		OLsOMoucOHJsJO(e) {
			this.dataWatcher.updateObject(my, e & 15);
		}
		YjbxWAcNd(e) {
			return e == null
				? !1
				: (gy.length === 0 && gy.push(W.cod, W.salmon), gy.includes(e));
		}
		isBreedingItem(e) {
			return e != null && this.YjbxWAcNd(e.getItem());
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			if (this.isTamed())
				this.isOwner(e) &&
					!this.world.isClient &&
					!this.isBreedingItem(t) &&
					(this.aiSit.bnpChJWgvw(!this.isSitting()),
					this.setAttackTarget(null),
					this.getNavigator().clearPathEntity());
			else if (t != null && this.YjbxWAcNd(t.getItem()))
				return (
					this.NEztbUsLNDbeKnIqiyaI(e, t),
					this.world.isClient ||
						(H(3) === 0
							? (this.DRoTRkNm(!0),
								this.getNavigator().clearPathEntity(),
								this.setAttackTarget(null),
								this.aiSit.bnpChJWgvw(!0),
								this.oGkwhkhjpm(e.profile?.uuid ?? ``),
								this.world.setEntityState(this, 7))
							: this.world.setEntityState(this, 6)),
					!0
				);
			return super.interact(e);
		}
		createChild(t) {
			let n = new e(this.world);
			n.BIJtJMPrcs(this.fjbDoLijCt());
			let r = this.qAYTvrEHfc();
			return r && (n.oGkwhkhjpm(r), n.DRoTRkNm(!0)), n;
		}
		JPrCQSKVBOI(t) {
			if (t === this || !this.isTamed() || !(t instanceof e)) return !1;
			let n = t;
			return !n.isTamed() || n.isSitting()
				? !1
				: this.xIrqKxon() && n.xIrqKxon();
		}
		TVFiYVEBoOChKG() {
			return this.isTamed() && H(4) === 0 ? `mob.cat.purr` : `mob.cat.meow`;
		}
		getSoundInfo() {
			return { hurt: `mob.cat.hitt`, death: `mob.cat.hitt`, soundVolume: 0.4 };
		}
		getEyeHeight() {
			return this.height * 0.7;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.CatType = M.int(this.fjbDoLijCt())),
				(e.CollarColor = M.int(this.OzZFucQYaCTEBK()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				e.CatType != null && this.BIJtJMPrcs(e.CatType),
				e.CollarColor != null && this.OLsOMoucOHJsJO(e.CollarColor);
		}
	},
	vy = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBTradeOffer`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `buy1`, kind: `message`, T: $d },
				{ no: 2, name: `buy2`, kind: `message`, T: $d, opt: !0 },
				{ no: 3, name: `sell`, kind: `message`, T: $d },
				{ no: 4, name: `uses`, kind: `scalar`, T: 5 },
				{ no: 5, name: `maxUses`, kind: `scalar`, T: 5 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	yy = class e extends A {
		constructor(e) {
			super(), (this.trades = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketTradeList`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `windowId`, kind: `scalar`, T: 5 },
				{ no: 2, name: `trades`, kind: `message`, T: vy, repeated: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	by = class e {
		constructor(e, t, n = null, r = 0, i = 7) {
			(this.toolUses = 0),
				(this.maxTradeUses = 7),
				(this.rewardsExp = !0),
				(this.itemToBuy = e),
				(this.secondItemToBuy = n),
				(this.itemToSell = t),
				(this.toolUses = r),
				(this.maxTradeUses = i);
		}
		getItemToBuy() {
			return this.itemToBuy;
		}
		getSecondItemToBuy() {
			return this.secondItemToBuy;
		}
		hasSecondItemToBuy() {
			return this.secondItemToBuy != null;
		}
		getItemToSell() {
			return this.itemToSell;
		}
		getToolUses() {
			return this.toolUses;
		}
		getMaxTradeUses() {
			return this.maxTradeUses;
		}
		incrementToolUses() {
			++this.toolUses;
		}
		increaseMaxTradeUses(e) {
			this.maxTradeUses += e;
		}
		isRecipeDisabled() {
			return this.toolUses >= this.maxTradeUses;
		}
		compensateToolUses() {
			this.toolUses = this.maxTradeUses;
		}
		getRewardsExp() {
			return this.rewardsExp;
		}
		toNBT() {
			let e = {
				buy: M.comp(this.itemToBuy.toNBT()),
				sell: M.comp(this.itemToSell.toNBT()),
				uses: M.int(this.toolUses),
				maxUses: M.int(this.maxTradeUses),
			};
			return (
				this.secondItemToBuy != null &&
					(e.buyB = M.comp(this.secondItemToBuy.toNBT())),
				e
			);
		}
		static fromNBT(t) {
			let n = U.fromNBT(t.buy),
				r = U.fromNBT(t.sell);
			return n == null || r == null
				? null
				: new e(
						n,
						r,
						t.buyB == null ? null : U.fromNBT(t.buyB),
						t.uses ?? 0,
						t.maxUses ?? 7,
					);
		}
		toProto() {
			return new vy({
				buy1: this.itemToBuy.toProto(),
				buy2: this.secondItemToBuy?.toProto(),
				sell: this.itemToSell.toProto(),
				uses: this.toolUses,
				maxUses: this.maxTradeUses,
			});
		}
		static fromProto(t) {
			let n = U.fromProto(t.buy1),
				r = U.fromProto(t.sell);
			return n == null || r == null
				? null
				: new e(
						n,
						r,
						t.buy2 == null ? null : U.fromProto(t.buy2),
						t.uses,
						t.maxUses,
					);
		}
	},
	xy = class e extends Array {
		canRecipeBeUsed(e, t, n) {
			if (n > 0 && n < this.length) {
				let r = this[n];
				return this.recipeMatches(r, e, t) ? r : null;
			}
			for (let n of this) if (this.recipeMatches(n, e, t)) return n;
			return null;
		}
		recipeMatches(e, t, n) {
			return e.isRecipeDisabled()
				? !1
				: this.stackCovers(t, e.getItemToBuy()) &&
						this.stackCovers(n, e.getSecondItemToBuy())
					? !0
					: this.stackCovers(n, e.getItemToBuy()) &&
						this.stackCovers(t, e.getSecondItemToBuy());
		}
		stackCovers(e, t) {
			return t == null
				? e == null
				: e == null
					? !1
					: e.isItemEqual(t) && e.stackSize >= t.stackSize;
		}
		toNBT() {
			return { Recipes: M.list(M.comp(this.map((e) => e.toNBT()))) };
		}
		static fromNBT(t) {
			let n = new e();
			if (t?.Recipes)
				for (let e of t.Recipes) {
					let t = by.fromNBT(e);
					t != null && n.push(t);
				}
			return n;
		}
	},
	Sy = class {
		constructor(e, t) {
			(this.min = e), (this.max = t);
		}
		getPrice() {
			return this.min >= this.max
				? this.min
				: this.min + H(this.max - this.min + 1);
		}
	},
	Cy = () => W.getItemByName(`emerald`);
function wy(e, t) {
	return (n) => {
		let r = W.getItemByName(e);
		r == null ||
			Cy() == null ||
			n.push(new by(new U(r, t.getPrice()), new U(Cy(), 1)));
	};
}
function Ty(e, t) {
	return (n) => {
		let r = W.getItemByName(e);
		if (r == null || Cy() == null) return;
		let i = t.getPrice(),
			a,
			o;
		i < 0
			? ((a = new U(Cy(), 1)), (o = new U(r, -i)))
			: ((a = new U(Cy(), i)), (o = new U(r, 1))),
			n.push(new by(a, o));
	};
}
function Ey(e, t, n, r) {
	return (i) => {
		let a = W.getItemByName(e),
			o = W.getItemByName(n);
		a == null ||
			o == null ||
			Cy() == null ||
			i.push(
				new by(new U(a, t.getPrice()), new U(o, r.getPrice()), new U(Cy(), 1)),
			);
	};
}
function Dy(e, t) {
	return (n) => {
		let r = W.getItemByName(e);
		if (r == null || Cy() == null) return;
		let i = new U(Cy(), t.getPrice()),
			a = Ofe(new U(r, 1), 5 + H(15));
		n.push(new by(i, a));
	};
}
function Oy() {
	return (e) => {
		let t = W.getItemByName(`book`),
			n = W.getItemByName(`enchanted_book`);
		if (t == null || n == null || Cy() == null) return;
		let r = If.enchantmentsBookList.filter((e) => e != null);
		if (r.length === 0) return;
		let i = r[H(r.length)],
			a = i.getMinLevel() + H(i.getMaxLevel() - i.getMinLevel() + 1),
			o = new U(n, 1);
		o.addEnchantment(i, a);
		let s = Math.min(2 + H(5 + a * 10) + 3 * a, 64);
		e.push(new by(new U(t, 1), o, new U(Cy(), s)));
	};
}
function Ofe(e, t) {
	let n = Ep.buildEnchantmentList(e, t);
	if (n != null)
		for (let t of n) e.addEnchantment(t.enchantmentobj, t.enchantmentLevel);
	return e;
}
var ky = [
		[
			[
				[
					wy(`wheat`, new Sy(18, 22)),
					wy(`potato`, new Sy(15, 19)),
					wy(`carrot`, new Sy(15, 19)),
					Ty(`bread`, new Sy(-4, -2)),
				],
				[wy(`pumpkin`, new Sy(8, 13)), Ty(`pumpkin_pie`, new Sy(-3, -2))],
				[wy(`melon`, new Sy(7, 12)), Ty(`apple`, new Sy(-7, -5))],
				[Ty(`cookie`, new Sy(-10, -6)), Ty(`cake`, new Sy(1, 1))],
			],
			[
				[
					wy(`string`, new Sy(15, 20)),
					wy(`coal`, new Sy(16, 24)),
					Ey(`cod`, new Sy(6, 6), `cooked_cod`, new Sy(6, 6)),
				],
				[Dy(`fishing_rod`, new Sy(7, 8))],
			],
			[
				[wy(`white_wool`, new Sy(16, 22)), Ty(`shears`, new Sy(3, 4))],
				[
					`white`,
					`orange`,
					`magenta`,
					`light_blue`,
					`yellow`,
					`lime`,
					`pink`,
					`gray`,
					`light_gray`,
					`cyan`,
					`purple`,
					`blue`,
					`brown`,
					`green`,
					`red`,
					`black`,
				].map((e) => Ty(`${e}_wool`, new Sy(1, 2))),
			],
			[
				[wy(`string`, new Sy(15, 20)), Ty(`arrow`, new Sy(-12, -8))],
				[Ey(`gravel`, new Sy(10, 10), `flint`, new Sy(6, 10))],
			],
		],
		[
			[
				[wy(`paper`, new Sy(24, 36)), Oy()],
				[
					wy(`book`, new Sy(8, 10)),
					Ty(`compass`, new Sy(10, 12)),
					Ty(`bookshelf`, new Sy(3, 4)),
				],
				[
					wy(`written_book`, new Sy(2, 2)),
					Ty(`clock`, new Sy(10, 12)),
					Ty(`glass`, new Sy(-5, -3)),
				],
				[Oy()],
				[Oy()],
				[Ty(`name_tag`, new Sy(20, 22))],
			],
		],
		[
			[
				[wy(`rotten_flesh`, new Sy(36, 40)), wy(`gold_ingot`, new Sy(8, 10))],
				[Ty(`redstone`, new Sy(-4, -1)), Ty(`lapis_lazuli`, new Sy(-2, -1))],
				[Ty(`ender_eye`, new Sy(7, 11)), Ty(`glowstone`, new Sy(-3, -1))],
				[Ty(`experience_bottle`, new Sy(3, 11))],
			],
		],
		[
			[
				[wy(`coal`, new Sy(16, 24)), Ty(`iron_helmet`, new Sy(4, 6))],
				[wy(`iron_ingot`, new Sy(7, 9)), Ty(`iron_chestplate`, new Sy(10, 14))],
				[wy(`diamond`, new Sy(3, 4)), Dy(`diamond_chestplate`, new Sy(16, 19))],
				[
					Ty(`chainmail_boots`, new Sy(5, 7)),
					Ty(`chainmail_leggings`, new Sy(9, 11)),
					Ty(`chainmail_helmet`, new Sy(5, 7)),
					Ty(`chainmail_chestplate`, new Sy(11, 15)),
				],
			],
			[
				[wy(`coal`, new Sy(16, 24)), Ty(`iron_axe`, new Sy(6, 8))],
				[wy(`iron_ingot`, new Sy(7, 9)), Dy(`iron_sword`, new Sy(9, 10))],
				[
					wy(`diamond`, new Sy(3, 4)),
					Dy(`diamond_sword`, new Sy(12, 15)),
					Dy(`diamond_axe`, new Sy(9, 12)),
				],
			],
			[
				[wy(`coal`, new Sy(16, 24)), Dy(`iron_shovel`, new Sy(5, 7))],
				[wy(`iron_ingot`, new Sy(7, 9)), Dy(`iron_pickaxe`, new Sy(9, 11))],
				[wy(`diamond`, new Sy(3, 4)), Dy(`diamond_pickaxe`, new Sy(12, 15))],
			],
		],
		[
			[
				[wy(`porkchop`, new Sy(14, 18)), wy(`chicken`, new Sy(14, 18))],
				[
					wy(`coal`, new Sy(16, 24)),
					Ty(`cooked_porkchop`, new Sy(-7, -5)),
					Ty(`cooked_chicken`, new Sy(-8, -6)),
				],
			],
			[
				[wy(`leather`, new Sy(9, 12)), Ty(`leather_leggings`, new Sy(2, 4))],
				[Dy(`leather_chestplate`, new Sy(7, 12))],
				[Ty(`saddle`, new Sy(8, 10))],
			],
		],
	],
	kfe = [
		[`Farmer`, `Fisherman`, `Shepherd`, `Fletcher`],
		[`Librarian`],
		[`Cleric`],
		[`Armorer`, `Weapon Smith`, `Tool Smith`],
		[`Butcher`, `Leatherworker`],
	],
	Ay = [`farmer`, `librarian`, `priest`, `smith`, `butcher`],
	Afe = class extends Gh {
		constructor(e, t, n, r, i) {
			super(),
				(this.closestLivingEntity = null),
				(this.randPosX = 0),
				(this.randPosY = 0),
				(this.randPosZ = 0),
				(this.theEntity = e),
				(this.avoidedType = t),
				(this.avoidDistance = n),
				(this.farSpeed = r),
				(this.nearSpeed = i),
				this.setMutexBits(1);
		}
		shouldExecute() {
			if (
				((this.closestLivingEntity =
					this.theEntity.world.findNearestEntityWithinAABB(
						this.avoidedType,
						this.theEntity
							.getEntityBoundingBox()
							.clone()
							.expandByVector(new E(this.avoidDistance, 3, this.avoidDistance)),
						this.theEntity,
					)),
				this.closestLivingEntity == null)
			)
				return !1;
			let e = Jh.LaYFjkKHZLufSxgFjVoUdfzszNquY(
				this.theEntity,
				16,
				7,
				this.closestLivingEntity.pos,
			);
			return e == null ||
				this.closestLivingEntity.pos.distanceToSquared(e) <
					this.closestLivingEntity.pos.distanceToSquared(this.theEntity.pos)
				? !1
				: ((this.randPosX = e.x),
					(this.randPosY = e.y),
					(this.randPosZ = e.z),
					!0);
		}
		continueExecuting() {
			return !this.theEntity.getNavigator().noPath();
		}
		startExecuting() {
			this.theEntity
				.getNavigator()
				.tryMoveToXYZ(
					this.randPosX,
					this.randPosY,
					this.randPosZ,
					this.farSpeed,
				);
		}
		resetTask() {
			this.closestLivingEntity = null;
		}
		updateTask() {
			this.closestLivingEntity != null &&
				(this.theEntity.pos.distanceToSquared(this.closestLivingEntity.pos) < 49
					? this.theEntity.getNavigator().ujktyjuA(this.nearSpeed)
					: this.theEntity.getNavigator().ujktyjuA(this.farSpeed));
		}
	},
	jfe = class extends $h {
		constructor(e) {
			super(e, `player`, 8), (this.theMerchant = e);
		}
		shouldExecute() {
			return this.theMerchant.QUgwRzsmw()
				? ((this.closestEntity = this.theMerchant.getCustomer()), !0)
				: !1;
		}
	},
	Mfe = class extends Gh {
		constructor(e) {
			super(), (this.villager = e), this.setMutexBits(5);
		}
		shouldExecute() {
			if (
				!this.villager.isEntityAlive() ||
				this.villager.isInWater() ||
				!this.villager.onGround
			)
				return !1;
			let e = this.villager.getCustomer();
			return e == null ? !1 : this.villager.pos.distanceToSquared(e.pos) <= 16;
		}
		startExecuting() {
			this.villager.getNavigator().clearPathEntity();
		}
		resetTask() {
			this.villager.setCustomer(null);
		}
	},
	Nfe = class extends Gh {
		constructor(e, t = 0.6) {
			super(),
				(this.mate = null),
				(this.spawnBabyDelay = 0),
				(this.villager = e),
				(this.theWorld = e.world),
				(this.moveSpeed = t),
				this.setMutexBits(3);
		}
		shouldExecute() {
			if (this.villager.xuVYmHXTkODHk() !== 0 || !this.villager.isWilling())
				return !1;
			let e = this.oNFjWWzyuDZLa();
			return e == null ? !1 : ((this.mate = e), !0);
		}
		continueExecuting() {
			return (
				!!this.mate &&
				this.mate.isEntityAlive() &&
				this.mate.isWilling() &&
				this.spawnBabyDelay < 60
			);
		}
		resetTask() {
			(this.mate = null), (this.spawnBabyDelay = 0);
		}
		updateTask() {
			this.mate &&
				(this.villager
					.getLookHelper()
					.setLookPositionWithEntity(
						this.mate,
						10,
						this.villager.getVerticalFaceSpeed(),
					),
				this.villager
					.getNavigator()
					.tryMoveToEntityLiving(this.mate, this.moveSpeed),
				++this.spawnBabyDelay,
				this.spawnBabyDelay >= 60 &&
					this.villager.getDistanceSqToEntity(this.mate) < 9 &&
					this.KdzEcTeYb());
		}
		oNFjWWzyuDZLa() {
			let e = this.theWorld.getEntitiesWithinAABB(
					this.villager.type,
					this.villager.getEntityBoundingBox().clone().expandByScalar(8),
				),
				t = Number.MAX_VALUE,
				n = null;
			for (let r of e)
				this.villager.JPrCQSKVBOI(r) &&
					this.villager.getDistanceSqToEntity(r) < t &&
					((n = r), (t = this.villager.getDistanceSqToEntity(r)));
			return n;
		}
		KdzEcTeYb() {
			if (
				!this.mate ||
				(this.theWorld.isServer &&
					this.theWorld.getLivingEntityCount() > this.theWorld.getMobLimit())
			)
				return;
			let e = this.villager.createChild(this.mate);
			if (e != null) {
				this.villager.LKceoihwhGlEK(6e3),
					this.mate.LKceoihwhGlEK(6e3),
					this.villager.setIsWillingToMate(!1),
					this.mate.setIsWillingToMate(!1),
					e.LKceoihwhGlEK(-24e3),
					e.setLocationAndAngles(
						this.villager.pos.x,
						this.villager.pos.y,
						this.villager.pos.z,
						0,
						0,
					),
					this.theWorld.spawnEntityInWorld(e);
				for (let e = 0; e < 7; ++e) {
					let e = qt() * 0.02,
						t = qt() * 0.02,
						n = qt() * 0.02,
						r = Math.random() * this.villager.width * 2 - this.villager.width,
						i = 0.5 + Math.random() * this.villager.height,
						a = Math.random() * this.villager.width * 2 - this.villager.width;
					this.theWorld.spawnParticle(
						L.HEART,
						this.villager.pos.x + r,
						this.villager.pos.y + i,
						this.villager.pos.z + a,
						e,
						t,
						n,
					);
				}
				this.theWorld.spawnEntityInWorld(
					new dp(
						this.theWorld,
						this.villager.pos.x,
						this.villager.pos.y,
						this.villager.pos.z,
						H(7) + 1,
					),
				);
			}
		}
	},
	Pfe = {
		farmer: [0, 1],
		fisherman: [0, 2],
		shepherd: [0, 3],
		fletcher: [0, 4],
		librarian: [1, 1],
		cartographer: [1, 1],
		cleric: [2, 1],
		armorer: [3, 1],
		weaponsmith: [3, 2],
		toolsmith: [3, 3],
		mason: [3, 3],
		butcher: [4, 1],
		leatherworker: [4, 2],
	},
	jy = class e extends ng {
		constructor(e) {
			super(e),
				(this.identifier = B.VILLAGER),
				(this.type = `villager`),
				(this.buyingPlayer = null),
				(this.buyingList = null),
				(this.careerId = 0),
				(this.careerLevel = 0),
				(this.timeUntilReset = 0),
				(this.needsInitialization = !1),
				(this.wealth = 0),
				(this.willing = !1),
				(this.playerInLove = null),
				this.setSize(0.6, 1.8),
				this.getNavigator().setAvoidsWater(!0),
				this.tasks.addTask(0, new Xh(this)),
				this.tasks.addTask(1, new Afe(this, `zombie`, 8, 0.6, 0.6)),
				this.tasks.addTask(1, new Mfe(this)),
				this.tasks.addTask(1, new jfe(this)),
				this.tasks.addTask(5, new eg(this, 0.6)),
				this.tasks.addTask(6, new Nfe(this, 0.6)),
				this.tasks.addTask(9, new $h(this, `player`, 3, 1)),
				this.tasks.addTask(9, new Qh(this, 0.6)),
				this.tasks.addTask(10, new Kh(this)),
				this.setProfession(H(5));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 20],
					[Af.LsGnEkwZXokWp, 0.5],
				]);
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(16, 0);
		}
		setProfession(e) {
			this.dataWatcher.updateObject(16, e);
		}
		getProfession() {
			return Math.max(this.dataWatcher.CXqFdFNotEIPfyPBElBTl(16) % 5, 0);
		}
		QUgwRzsmw() {
			return this.buyingPlayer != null;
		}
		setCustomer(e) {
			this.buyingPlayer = e;
		}
		getCustomer() {
			return this.buyingPlayer;
		}
		getRecipes(e) {
			return this.buyingList ?? this.populateBuyingList(), this.buyingList;
		}
		useRecipe(e) {
			e.incrementToolUses(),
				(this.livingSoundTime = -this.kPLKOxHafrcfyxN()),
				this.playSound(
					`mob.villager.yes`,
					this.SETKfkqiqcpYTu(),
					this.qiquHFetoTLZG(),
				);
			let t = 3 + H(4);
			(e.getToolUses() === 1 || H(5) === 0) &&
				((this.timeUntilReset = 40),
				(this.needsInitialization = !0),
				this.setIsWillingToMate(!0),
				(t += 5));
			let n = W.getItemByName(`emerald`);
			n != null &&
				e.getItemToBuy().getItem() === n &&
				(this.wealth += e.getItemToBuy().stackSize),
				e.getRewardsExp() &&
					this.world.isServer &&
					this.world.spawnEntityInWorld(
						new dp(this.world, this.pos.x, this.pos.y + 0.5, this.pos.z, t),
					);
		}
		verifySellingItem(e) {
			this.world.isServer &&
				this.livingSoundTime > -this.kPLKOxHafrcfyxN() + 20 &&
				((this.livingSoundTime = -this.kPLKOxHafrcfyxN()),
				this.playSound(
					e == null ? `mob.villager.no` : `mob.villager.yes`,
					this.SETKfkqiqcpYTu(),
					this.qiquHFetoTLZG(),
				));
		}
		populateBuyingList() {
			let e = ky[this.getProfession()] ?? [];
			this.careerId !== 0 && this.careerLevel !== 0
				? ++this.careerLevel
				: ((this.careerId = H(e.length) + 1), (this.careerLevel = 1)),
				(this.buyingList ??= new xy());
			let t = (e[this.careerId - 1] ?? [])[this.careerLevel - 1];
			if (t != null) for (let e of t) e(this.buyingList);
		}
		getCareerName() {
			return (
				(kfe[this.getProfession()] ?? [])[Math.max(this.careerId - 1, 0)] ??
				`Villager`
			);
		}
		EoojolqHGltQU() {
			if (
				(this.xuVYmHXTkODHk() !== 0 && (this.willing = !1),
				!this.QUgwRzsmw() &&
					this.timeUntilReset > 0 &&
					(--this.timeUntilReset,
					this.timeUntilReset <= 0 && this.needsInitialization))
			) {
				if (this.buyingList != null && this.buyingList.length > 1)
					for (let e of this.buyingList)
						e.isRecipeDisabled() && e.increaseMaxTradeUses(H(6) + H(6) + 2);
				let e = (ky[this.getProfession()] ?? [])[this.careerId - 1] ?? [];
				if (
					(this.careerLevel < e.length && this.populateBuyingList(),
					(this.needsInitialization = !1),
					this.world.isServer)
				)
					for (let e = 0; e < 5; e++)
						this.world.spawnParticle(
							L.VILLAGER_HAPPY,
							this.pos.x + (Math.random() * 2 - 1) * this.width,
							this.pos.y + 1 + Math.random() * this.height,
							this.pos.z + (Math.random() * 2 - 1) * this.width,
							Math.random() - 0.5,
							Math.random() - 0.5,
							Math.random() - 0.5,
						);
			}
			super.EoojolqHGltQU();
		}
		hasTouchInteraction() {
			return !0;
		}
		interact(e) {
			if (super.interact(e)) return !0;
			let t = e.inventory.getCurrentItem();
			return t != null &&
				this.isBreedingItem(t) &&
				this.isEntityAlive() &&
				!this.QUgwRzsmw() &&
				!this.isChild() &&
				!this.isWilling()
				? (this.world.isServer &&
						(this.NEztbUsLNDbeKnIqiyaI(e, t),
						this.setIsWillingToMate(!0),
						(this.playerInLove = e),
						this.world.setEntityState(this, 18)),
					!0)
				: this.isEntityAlive() && !this.QUgwRzsmw() && !this.isChild()
					? (this.world.isServer &&
							(this.getRecipes(e),
							this.setCustomer(e),
							e.displayVillagerTradeGui(this)),
						!0)
					: !1;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.Profession = M.int(this.getProfession())),
				(e.Career = M.int(this.careerId)),
				(e.CareerLevel = M.int(this.careerLevel)),
				(e.Riches = M.int(this.wealth)),
				(e.Willing = M.byte(+!!this.willing)),
				this.buyingList != null && (e.Offers = M.comp(this.buyingList.toNBT()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				e.Profession != null && this.setProfession(e.Profession),
				(this.careerId = e.Career ?? 0),
				(this.careerLevel = e.CareerLevel ?? 0),
				(this.wealth = e.Riches ?? 0),
				(this.willing = !!e.Willing);
			let t = e.VillagerData;
			if (t?.profession != null) {
				let n = Pfe[String(t.profession).replace(`minecraft:`, ``)];
				if (
					n != null &&
					(this.setProfession(n[0]),
					(this.careerId = n[1]),
					(this.careerLevel = Math.max(t.level ?? 1, 1)),
					e.Offers == null)
				) {
					this.buyingList = new xy();
					let e = (ky[this.getProfession()] ?? [])[this.careerId - 1] ?? [];
					for (let t = 0; t < Math.min(this.careerLevel, e.length); t++)
						for (let n of e[t]) n(this.buyingList);
				}
			}
			e.Offers != null && (this.buyingList = xy.fromNBT(e.Offers));
		}
		getSoundInfo() {
			return {
				living: this.QUgwRzsmw() ? `mob.villager.haggle` : `mob.villager.idle`,
				hurt: `mob.villager.hit`,
				death: `mob.villager.death`,
			};
		}
		ElOYDqhaCq() {
			return !1;
		}
		isBreedingItem(e) {
			if (e == null) return !1;
			let t = e.getItem();
			return (
				t === W.bread || t === W.carrot || t === W.potato || t === W.beetroot
			);
		}
		isWilling() {
			return this.willing;
		}
		setIsWillingToMate(e) {
			(this.willing = e), e || (this.playerInLove = null);
		}
		XSJwLedZQiLpFBy() {
			return this.playerInLove;
		}
		NEztbUsLNDbeKnIqiyaI(e, t) {
			e.abilities.creative ||
				(--t.stackSize <= 0 &&
					e.inventory.setInventorySlotContents(e.inventory.currentItem, null));
		}
		handleStatusUpdate(e) {
			if (e === 18)
				for (let e = 0; e < 7; e++) {
					let e = qt() * 0.02,
						t = qt() * 0.02,
						n = qt() * 0.02;
					this.world.spawnParticle(
						L.HEART,
						this.pos.x + Math.random() * this.width * 2 - this.width,
						this.pos.y + 0.5 + Math.random() * this.height,
						this.pos.z + Math.random() * this.width * 2 - this.width,
						e,
						t,
						n,
					);
				}
			else super.handleStatusUpdate(e);
		}
		JPrCQSKVBOI(e) {
			return e === this || e.type !== this.type
				? !1
				: this.isWilling() &&
						e.isWilling() &&
						this.xuVYmHXTkODHk() === 0 &&
						e.xuVYmHXTkODHk() === 0;
		}
		createChild(t) {
			let n = new e(this.world);
			return n.LKceoihwhGlEK(-24e3), n;
		}
	},
	Ffe = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.COW),
				(this.type = `cow`),
				this.setSize(0.9, 1.3),
				this.getNavigator().setAvoidsWater(!0),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 2 },
					mate: { priority: 2, speed: 1 },
					tempt: { priority: 3, speed: 1.25, item: W.wheat },
					followParent: { priority: 4, speed: 1.25 },
					wander: { priority: 5, speed: 1 },
					watchClosest: { priority: 6, range: 6 },
					lookIdle: { priority: 7 },
				});
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 10],
					[Af.LsGnEkwZXokWp, 0.2],
				]);
		}
		getSoundInfo() {
			return {
				living: `mob.cow.say`,
				hurt: `mob.cow.hurt`,
				death: `mob.cow.hurt`,
				step: `mob.cow.step`,
				soundVolume: 0.4,
				drop: W.leather,
			};
		}
		dropFewItems(e, t) {
			let n =
				Math.floor(Math.random() * 3) + Math.floor(Math.random() * (1 + t));
			for (let e = 0; e < n; ++e) this.dropItem2(W.leather, 1);
			n = H(3) + 1 + H(1 + t);
			for (let e = 0; e < n; ++e)
				this.isBurning()
					? this.dropItem2(W.cooked_beef, 1)
					: this.dropItem2(W.beef, 1);
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			return t != null &&
				t.getItem() == W.bucket &&
				!e.abilities.creative &&
				!this.isChild()
				? (t.stackSize-- == 1
						? (e.inventory.setInventorySlotContents(
								e.inventory.currentItem,
								new U(W.milk_bucket),
							),
							e.world.updatePlayerInventory(e.id))
						: e.inventory.addItemStackToInventory(new U(W.milk_bucket)) ||
							e.dropPlayerItemWithRandomChoice(new U(W.milk_bucket, 1, 0), !1),
					!0)
				: super.interact(e);
		}
		createChild(t) {
			return new e(this.world);
		}
		getEyeHeight() {
			return this.height;
		}
	},
	Ife = class extends Gh {
		constructor(e) {
			super(),
				(this.grassEaterEntity = e),
				(this.entityWorld = e.world),
				this.setMutexBits(7);
		}
		shouldExecute() {
			if (H(this.grassEaterEntity.isChild() ? 50 : 1e3) != 0) return !1;
			{
				let e = new I(
					this.grassEaterEntity.pos.x,
					this.grassEaterEntity.pos.y,
					this.grassEaterEntity.pos.z,
				);
				return this.entityWorld.getBlockState(e.down()).getBlock() == G.grass;
			}
		}
		startExecuting() {
			(this.eatingGrassTimer = 40),
				this.entityWorld.setEntityState(this.grassEaterEntity, 10),
				this.grassEaterEntity.getNavigator().clearPathEntity();
		}
		resetTask() {
			this.eatingGrassTimer = 0;
		}
		continueExecuting() {
			return this.eatingGrassTimer > 0;
		}
		iLrvnYLSsGwikvLKmwH() {
			return this.eatingGrassTimer;
		}
		updateTask() {
			(this.eatingGrassTimer = Math.max(0, this.eatingGrassTimer - 1)),
				this.eatingGrassTimer;
		}
	},
	Lfe = class e extends rg {
		constructor(e) {
			super(e),
				(this.identifier = B.SHEEP),
				(this.type = `sheep`),
				(this.entityAIEatGrass = new Ife(this)),
				this.setSize(0.9, 1.3),
				this.getNavigator().setAvoidsWater(!0),
				this.ASXOLyUtfrgXwBtYDVkXm({
					panic: { priority: 1, speed: 1.25 },
					mate: { priority: 2, speed: 1 },
					tempt: { priority: 3, speed: 1.1, item: W.wheat },
					followParent: { priority: 4, speed: 1.1 },
					afterFollowParent: [{ priority: 5, task: this.entityAIEatGrass }],
					wander: { priority: 6, speed: 1 },
					watchClosest: { priority: 7, range: 6 },
					lookIdle: { priority: 8 },
				});
		}
		EoojolqHGltQU() {
			(this.sheepTimer = this.entityAIEatGrass.iLrvnYLSsGwikvLKmwH()),
				super.EoojolqHGltQU();
		}
		onLivingUpdate() {
			this.world.isClient &&
				(this.sheepTimer = Math.max(0, this.sheepTimer - 1)),
				super.onLivingUpdate();
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.applyBaseAttributes([
					[Af.maxHealth, 8],
					[Af.LsGnEkwZXokWp, 0.23],
				]);
		}
		entityInit() {
			super.entityInit(), this.dataWatcher.addObject(16, 0);
		}
		dropFewItems(e, t) {
			this.LHciSsYAmk() ||
				this.entityDropItem(new U(W.getItemByBlock(G.white_wool), 1), 0);
			let n = H(2) + 1 + H(1 + t);
			for (let e = 0; e < n; ++e)
				this.isBurning()
					? this.dropItem2(W.cooked_mutton, 1)
					: this.dropItem2(W.mutton, 1);
		}
		handleStatusUpdate(e) {
			e == 10 ? (this.sheepTimer = 40) : super.handleStatusUpdate(e);
		}
		OhjtIoVLGIwLGXalXLicI(e) {
			return this.sheepTimer <= 0
				? 0
				: this.sheepTimer >= 4 && this.sheepTimer <= 36
					? 1
					: this.sheepTimer < 4
						? (this.sheepTimer - e) / 4
						: -(this.sheepTimer - 40 - e) / 4;
		}
		rEeSpVJhodXsxQeYHcobW(e) {
			if (this.sheepTimer > 4 && this.sheepTimer <= 36) {
				let t = (this.sheepTimer - 4 - e) / 32;
				return Math.PI / 5 + ((Math.PI * 7) / 100) * Math.sin(t * 28.7);
			} else
				return this.sheepTimer > 0 ? Math.PI / 5 : this.pitch / (180 / Math.PI);
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			if (
				t != null &&
				t.getItem() == W.shears &&
				!this.LHciSsYAmk() &&
				!this.isChild()
			) {
				if (!this.world.isClient) {
					this.MofkaIkVUb(!0);
					let e = 1 + H(3);
					for (let t = 0; t < e; ++t) {
						let e = this.entityDropItem(
							new U(W.getItemByBlock(G.white_wool), 1),
							1,
						);
						(e.motion.y += Math.random() * 0.05),
							(e.motion.x += (Math.random() - Math.random()) * 0.1),
							(e.motion.z += (Math.random() - Math.random()) * 0.1);
					}
				}
				t.damageItem(1, e), this.playSound(`mob.sheep.shear`, 1, 1);
			}
			return super.interact(e);
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e), (e.Sheared = M.int(+!!this.LHciSsYAmk()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e), this.MofkaIkVUb(e.Sheared);
		}
		getSoundInfo() {
			return {
				living: `mob.sheep.say`,
				hurt: `mob.sheep.say`,
				death: `mob.sheep.say`,
				step: `mob.sheep.step`,
				drop: W.getItemByBlock(G.white_wool),
			};
		}
		LHciSsYAmk() {
			return (this.dataWatcher.getWatchableObjectByte(16) & 16) != 0;
		}
		MofkaIkVUb(e) {
			let t = this.dataWatcher.getWatchableObjectByte(16);
			e
				? this.dataWatcher.updateObject(16, t | 16)
				: this.dataWatcher.updateObject(16, t & -17);
		}
		createChild(t) {
			return new e(this.world);
		}
		xVYTXTOjYimBa() {
			this.MofkaIkVUb(!1), this.isChild() && this.kTYvcGRfj(60);
		}
		getEyeHeight() {
			return 0.95 * this.height;
		}
	},
	Rfe = class extends Gh {
		constructor(e, t) {
			super(),
				(this.player = null),
				(this.theWolf = e),
				(this.minPlayerDistance = t),
				this.setMutexBits(2);
		}
		shouldExecute() {
			return (
				(this.player = this.theWolf.world.getClosestPlayerToEntity(
					this.theWolf,
					this.minPlayerDistance,
				)),
				this.player == null ? !1 : this.OsWscxavFUWTgDIzgLfLEON(this.player)
			);
		}
		continueExecuting() {
			return this.player == null
				? !1
				: this.player.isEntityAlive()
					? this.theWolf.getDistanceSqToEntity(this.player) >
						this.minPlayerDistance * this.minPlayerDistance
						? !1
						: this.timeoutCounter > 0 &&
							this.OsWscxavFUWTgDIzgLfLEON(this.player)
					: !1;
		}
		startExecuting() {
			this.theWolf.nTdGcCsvBk(!0), (this.timeoutCounter = 40 + H(40));
		}
		resetTask() {
			this.theWolf.nTdGcCsvBk(!1), (this.player = null);
		}
		updateTask() {
			this.player != null &&
				(this.theWolf
					.getLookHelper()
					.BrIxFCQMKwPMCWJ(
						this.player.pos.x,
						this.player.pos.y + this.player.getEyeHeight(),
						this.player.pos.z,
						10,
						this.theWolf.getVerticalFaceSpeed(),
					),
				--this.timeoutCounter);
		}
		OsWscxavFUWTgDIzgLfLEON(e) {
			let t = e.getActiveItemStack();
			return t == null
				? !1
				: t.getItem() === W.bone
					? !0
					: this.theWolf.isTamed() && this.theWolf.isBreedingItem(t);
		}
	},
	zfe = 14,
	My = 18,
	Ny = 19,
	Py = 20,
	Fy = 2,
	Iy = [],
	Bfe = class e extends fy {
		constructor(e) {
			super(e),
				(this.identifier = B.WOLF),
				(this.type = `wolf`),
				this.setSize(0.6, 0.85),
				this.getNavigator().setAvoidsWater(!0),
				(this.aiSit = new cy(this)),
				this.tasks.addTask(1, new Xh(this)),
				this.tasks.addTask(2, this.aiSit),
				this.tasks.addTask(3, new yv(this, 0.4)),
				this.tasks.addTask(4, new N_(this, ``, 1, !0)),
				this.tasks.addTask(5, new ay(this, 1, 10, 2)),
				this.tasks.addTask(6, new qh(this, 1)),
				this.tasks.addTask(7, new Qh(this, 1)),
				this.tasks.addTask(8, new Rfe(this, 8)),
				this.tasks.addTask(9, new $h(this, `player`, 8)),
				this.tasks.addTask(9, new Kh(this)),
				this.targetTasks.addTask(1, new oy(this)),
				this.targetTasks.addTask(2, new sy(this)),
				this.targetTasks.addTask(3, new F_(this, !0)),
				this.targetTasks.addTask(4, new ly(this, `sheep`, !1)),
				this.targetTasks.addTask(5, new I_(this, `skeleton`, !1));
		}
		applyEntityAttributes() {
			super.applyEntityAttributes(),
				this.getAttributeMap().registerAttribute(Af.attackDamage),
				this.applyBaseAttributes([
					[Af.LsGnEkwZXokWp, 0.3],
					[Af.maxHealth, 8],
					[Af.attackDamage, 2],
				]);
		}
		entityInit() {
			super.entityInit(),
				this.dataWatcher.addObject(My, this.getHealth(), !0),
				this.dataWatcher.addObject(Ny, 0),
				this.dataWatcher.addObject(Py, zfe);
		}
		DRoTRkNm(e) {
			super.DRoTRkNm(e),
				this.getEntityAttribute(Af.maxHealth)?.setBaseValue(e ? 20 : 8),
				this.getEntityAttribute(Af.attackDamage)?.setBaseValue(e ? 4 : 2);
		}
		dMwGbCY() {
			return (this.dataWatcher.getWatchableObjectByte(16) & Fy) !== 0;
		}
		jSBMpepo(e) {
			let t = this.dataWatcher.getWatchableObjectByte(16);
			this.dataWatcher.updateObject(16, e ? t | Fy : t & -3);
		}
		JXqYmfsya() {
			return this.dataWatcher.getWatchableObjectByte(Ny) === 1;
		}
		nTdGcCsvBk(e) {
			this.dataWatcher.updateObject(Ny, +!!e);
		}
		OzZFucQYaCTEBK() {
			return this.dataWatcher.getWatchableObjectByte(Py) & 15;
		}
		OLsOMoucOHJsJO(e) {
			this.dataWatcher.updateObject(Py, e & 15);
		}
		ToTdqlBiwr(e) {
			return e == null
				? !1
				: (Iy.length === 0 &&
						Iy.push(
							W.beef,
							W.cooked_beef,
							W.porkchop,
							W.cooked_porkchop,
							W.chicken,
							W.cooked_chicken,
							W.mutton,
							W.cooked_mutton,
							W.rabbit,
							W.cooked_rabbit,
							W.rotten_flesh,
						),
					Iy.includes(e));
		}
		isBreedingItem(e) {
			return this.isTamed() && e != null && this.ToTdqlBiwr(e.getItem());
		}
		interact(e) {
			let t = e.inventory.getCurrentItem();
			if (this.isTamed()) {
				if (
					t != null &&
					this.ToTdqlBiwr(t.getItem()) &&
					this.getHealth() < this.getMaxHealth()
				)
					return this.NEztbUsLNDbeKnIqiyaI(e, t), this.heal(4), !0;
				this.isOwner(e) &&
					!this.world.isClient &&
					!this.isBreedingItem(t) &&
					(this.aiSit.bnpChJWgvw(!this.isSitting()),
					this.setAttackTarget(null),
					this.getNavigator().clearPathEntity());
			} else if (t != null && t.getItem() === W.bone && !this.dMwGbCY())
				return (
					this.NEztbUsLNDbeKnIqiyaI(e, t),
					this.world.isClient ||
						(H(3) === 0
							? (this.DRoTRkNm(!0),
								this.getNavigator().clearPathEntity(),
								this.setAttackTarget(null),
								this.aiSit.bnpChJWgvw(!0),
								this.setHealth(20),
								this.oGkwhkhjpm(e.profile?.uuid ?? ``),
								this.world.setEntityState(this, 7))
							: this.world.setEntityState(this, 6)),
					!0
				);
			return super.interact(e);
		}
		setAttackTarget(e) {
			super.setAttackTarget(e), this.isTamed() || this.jSBMpepo(e != null);
		}
		onLivingUpdate() {
			super.onLivingUpdate(),
				this.world.isServer &&
					this.dataWatcher.updateObject(My, this.getHealth());
		}
		createChild(t) {
			let n = new e(this.world),
				r = this.qAYTvrEHfc();
			return r && (n.oGkwhkhjpm(r), n.DRoTRkNm(!0)), n;
		}
		JPrCQSKVBOI(t) {
			if (t === this || !this.isTamed() || !(t instanceof e)) return !1;
			let n = t;
			return !n.isTamed() || n.isSitting()
				? !1
				: this.xIrqKxon() && n.xIrqKxon();
		}
		TVFiYVEBoOChKG() {
			return this.dMwGbCY()
				? `mob.wolf.growl`
				: H(3) === 0
					? this.isTamed() && this.dataWatcher.getWatchableObjectFloat(My) < 10
						? `mob.wolf.whine`
						: `mob.wolf.panting`
					: `mob.wolf.bark`;
		}
		getSoundInfo() {
			return {
				hurt: `mob.wolf.hurt`,
				death: `mob.wolf.death`,
				step: `mob.wolf.step`,
				soundVolume: 0.4,
			};
		}
		getEyeHeight() {
			return this.height * 0.8;
		}
		writeEntityToNBT(e) {
			super.writeEntityToNBT(e),
				(e.Angry = M.int(+!!this.dMwGbCY())),
				(e.CollarColor = M.int(this.OzZFucQYaCTEBK()));
		}
		readEntityFromNBT(e) {
			super.readEntityFromNBT(e),
				this.jSBMpepo(e.Angry === 1),
				e.CollarColor != null && this.OLsOMoucOHJsJO(e.CollarColor);
		}
	};
function Vfe(e, t) {
	let n = t.toLowerCase();
	for (let t in e)
		if (e.hasOwnProperty(t) && t.toLowerCase() === n) return e[t];
	for (let t in e) if (t.replace(`Entity`, ``).toLowerCase() === n) return e[t];
}
var Ly = new Set(),
	Ry = class e {
		static {
			this.REGISTRY = [
				{
					id: B.ITEM,
					ctor: kp,
					className: `EntityItem`,
					summonName: `item`,
					clientSpawnable: !1,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.ARROW,
					ctor: yg,
					className: `EntityArrow`,
					summonName: `arrow`,
					clientSpawnable: !1,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.FISH_HOOK,
					ctor: Hg,
					className: `EntityFishHook`,
					summonName: `fishing_bobber`,
					clientSpawnable: !1,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.ITEM_FRAME,
					ctor: y_,
					className: `EntityItemFrame`,
					summonName: `item_frame`,
					clientSpawnable: !1,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.PIG,
					ctor: ig,
					className: `EntityPig`,
					summonName: `pig`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.COW,
					ctor: Ffe,
					className: `EntityCow`,
					summonName: `cow`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.CHICKEN,
					ctor: Fg,
					className: `EntityChicken`,
					summonName: `chicken`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.SHEEP,
					ctor: Lfe,
					className: `EntitySheep`,
					summonName: `sheep`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.WOLF,
					ctor: Bfe,
					className: `EntityWolf`,
					summonName: `wolf`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.CAT,
					ctor: _y,
					className: `EntityCat`,
					summonName: `cat`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.ZOMBIE,
					ctor: bv,
					className: `EntityZombie`,
					summonName: `zombie`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.SKELETON,
					ctor: L_,
					className: `EntitySkeleton`,
					summonName: `skeleton`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.CREEPER,
					ctor: R_,
					className: `EntityCreeper`,
					summonName: `creeper`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.SLIME,
					ctor: vv,
					className: `EntitySlime`,
					summonName: `slime`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.SPIDER,
					ctor: Hde,
					className: `EntitySpider`,
					summonName: `spider`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.BOAT,
					ctor: m_,
					className: `EntityBoat`,
					summonName: `boat`,
					clientSpawnable: !0,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.MINECART,
					ctor: D_,
					className: `EntityMinecart`,
					summonName: `minecart`,
					clientSpawnable: !0,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.ZOMBIE_COWMAN,
					ctor: Yde,
					className: `EntityZombieCowman`,
					summonName: `zombie_cowman`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.SNOWMAN,
					ctor: H_,
					className: `EntitySnowman`,
					summonName: `snowman`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.GHOST,
					ctor: A_,
					className: `EntityGhost`,
					summonName: `ghost`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !1,
				},
				{
					id: B.FIREWORK_ROCKET,
					ctor: v_,
					className: `EntityFireworkRocket`,
					summonName: `firework_rocket`,
					clientSpawnable: !0,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.ARMOR_STAND,
					ctor: d_,
					className: `EntityArmorStand`,
					summonName: `armor_stand`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !1,
				},
				{
					id: B.VILLAGER,
					ctor: jy,
					className: `EntityVillager`,
					summonName: `villager`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.IRON_GOLEM,
					ctor: V_,
					className: `EntityIronGolem`,
					summonName: `iron_golem`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.MOD_PROJECTILE,
					ctor: _v,
					className: `EntityModProjectile`,
					summonName: `mod_projectile`,
					clientSpawnable: !1,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.MOD_MOB,
					ctor: uv,
					className: `EntityModMob`,
					summonName: `mod_mob`,
					clientSpawnable: !1,
					summonable: !1,
					scriptSpawnable: !1,
				},
				{
					id: B.SKYSTRIDER,
					ctor: rfe,
					className: `EntitySkystrider`,
					summonName: `skystrider`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.PUFFSHEEP,
					ctor: nfe,
					className: `EntityPuffsheep`,
					summonName: `puffsheep`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.WINGED_PIG,
					ctor: wfe,
					className: `EntityWingedPig`,
					summonName: `winged_pig`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.FLUFFHOP,
					ctor: Zde,
					className: `EntityFluffhop`,
					summonName: `fluffhop`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.GALE,
					ctor: $de,
					className: `EntityGale`,
					summonName: `gale`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.GLOOP,
					ctor: efe,
					className: `EntityGloop`,
					summonName: `gloop`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.THORNBLOOM,
					ctor: ife,
					className: `EntityThornbloom`,
					summonName: `thornbloom`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
				{
					id: B.STONE_SENTINEL,
					ctor: Uv,
					className: `EntityStoneSentinel`,
					summonName: `stone_sentinel`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !1,
				},
				{
					id: B.STORM_MATRON,
					ctor: Wv,
					className: `EntityStormMatron`,
					summonName: `storm_matron`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !1,
				},
				{
					id: B.SUNWARDEN,
					ctor: Gv,
					className: `EntitySunwarden`,
					summonName: `sunwarden`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !1,
				},
				{
					id: B.SKY_LEVIATHAN,
					ctor: Hv,
					className: `EntitySkyLeviathan`,
					summonName: `sky_leviathan`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !1,
				},
				{
					id: B.HORSE,
					ctor: Efe,
					className: `EntityHorse`,
					summonName: `horse`,
					clientSpawnable: !0,
					summonable: !0,
					scriptSpawnable: !0,
				},
			];
		}
		static {
			this.COMPOSITE_SPAWNS = [
				{ summonName: `chicken_jockey`, summonable: !0, scriptSpawnable: !0 },
			];
		}
		static {
			this.getConstructorByName = Object.fromEntries(
				e.REGISTRY.map((e) => [e.className, e.ctor]),
			);
		}
		static fytfboWvWWwCzGMPUhH() {
			let t = {};
			for (let n of e.REGISTRY) n.clientSpawnable && (t[n.id] = n.ctor);
			return t;
		}
		static GIviHErNBfTJeK() {
			return [
				...e.REGISTRY.filter((e) => e.summonable).map((e) => e.summonName),
				...e.COMPOSITE_SPAWNS.filter((e) => e.summonable).map(
					(e) => e.summonName,
				),
			];
		}
		static eXdrzijjvXtWARjXx() {
			let t = {};
			for (let n of e.REGISTRY) n.scriptSpawnable && (t[n.summonName] = n.ctor);
			return t;
		}
		static FblwzufWGdwExAGbR() {
			return [
				...e.REGISTRY.filter((e) => e.scriptSpawnable).map((e) => e.summonName),
				...e.COMPOSITE_SPAWNS.filter((e) => e.scriptSpawnable).map(
					(e) => e.summonName,
				),
			];
		}
		static createEntityByName(t, n) {
			t = t.replace(`_`, ``);
			try {
				let r = Vfe(e.getConstructorByName, t);
				return r == null
					? (Ly.has(t) ||
							(console.info(`Entity with id ${t} not found in registry`),
							Ly.add(t)),
						null)
					: new r(n);
			} catch (e) {
				throw Error(`Failed to create entity ${t} because of ${e}`);
			}
		}
		static gJwUuxarZAIhObEwSiJUrNGtT(t, n) {
			let r = t.replace(`Entity`, ``);
			return e.createEntityByName(r, n);
		}
	},
	Hfe = class extends bf {
		constructor(e, t) {
			super(e), (this.entityName = t);
		}
	},
	zy = class e {
		constructor() {
			(this.spawnDelay = 20),
				(this.mobID = `pig`),
				(this.potentialSpawns = []),
				(this.minSpawnDelay = 200),
				(this.maxSpawnDelay = 800),
				(this.spawnCount = 4),
				(this.maxNearbyEntities = 6),
				(this.activatingRangeFromPlayer = 16),
				(this.spawnRange = 4),
				(this.mobRotation = 0),
				(this.prevMobRotation = 0);
		}
		getEntityNameToSpawn() {
			return this.mobID;
		}
		setEntityName(e) {
			this.mobID = e;
		}
		isActivated() {
			let e = this.getSpawnerWorld(),
				t = this.getSpawnerPosition();
			return e.isChunkForced(t.x >> 4, t.z >> 4)
				? !0
				: e.isAnyPlayerWithinRangeAt(
						t.x + 0.5,
						t.y + 0.5,
						t.z + 0.5,
						this.activatingRangeFromPlayer,
					);
		}
		updateSpawner() {
			if (!this.isActivated()) {
				this.prevMobRotation = this.mobRotation;
				return;
			}
			let e = this.getSpawnerWorld(),
				t = this.getSpawnerPosition();
			if (e.isClient) {
				let n = t.x + Math.random(),
					r = t.y + Math.random(),
					i = t.z + Math.random();
				e.spawnParticle(L.SMOKE_NORMAL, n, r, i, 0, 0, 0),
					e.spawnParticle(L.FLAME, n, r, i, 0, 0, 0),
					this.spawnDelay > 0 && --this.spawnDelay,
					(this.prevMobRotation = this.mobRotation),
					(this.mobRotation =
						(this.mobRotation + 1e3 / (this.spawnDelay + 200)) % 360);
				return;
			}
			if ((this.spawnDelay === -1 && this.resetTimer(), this.spawnDelay > 0)) {
				--this.spawnDelay;
				return;
			}
			if (e.getLivingEntityCount() > e.getMobLimit()) {
				this.resetTimer();
				return;
			}
			let n = !1;
			for (let r = 0; r < this.spawnCount; ++r) {
				let r = Ry.createEntityByName(this.mobID, e);
				if (r == null) return;
				let i = new rr(
					new E(
						t.x - this.spawnRange,
						t.y - this.spawnRange,
						t.z - this.spawnRange,
					),
					new E(
						t.x + 1 + this.spawnRange,
						t.y + 1 + this.spawnRange,
						t.z + 1 + this.spawnRange,
					),
				);
				if (
					e.getEntitiesWithinAABB(r.constructor.name, i).length >=
					this.maxNearbyEntities
				) {
					this.resetTimer();
					return;
				}
				let a = t.x + (Math.random() - Math.random()) * this.spawnRange + 0.5,
					o = t.y + H(3) - 1,
					s = t.z + (Math.random() - Math.random()) * this.spawnRange + 0.5;
				r.setLocationAndAngles(a, o, s, Math.random() * 360, 0),
					e.ensureSpawnLighting(Math.floor(a), Math.floor(s));
				let c = r instanceof _m ? r : null;
				(c == null || (c.getCanSpawnHere() && c.TqkghdtmIzyRsN())) &&
					(c?.onInitialSpawn(null, null),
					e.spawnEntityInWorld(r),
					c?.WPwSPtjmjKBpaMFSxuUUsj(),
					(n = !0));
			}
			n && this.resetTimer();
		}
		resetTimer() {
			this.maxSpawnDelay <= this.minSpawnDelay
				? (this.spawnDelay = this.minSpawnDelay)
				: (this.spawnDelay =
						this.minSpawnDelay + H(this.maxSpawnDelay - this.minSpawnDelay)),
				this.potentialSpawns.length > 0 &&
					this.setEntityName(
						xf.getRandomItemNoWeight(this.potentialSpawns).entityName,
					),
				this.broadcastEvent(e.EVENT_RESET_DELAY);
		}
		static {
			this.EVENT_RESET_DELAY = 1;
		}
		static {
			this.EVENT_SET_MOB = 2;
		}
		receiveClientEvent(t, n = 0) {
			if (!this.getSpawnerWorld().isClient) return !1;
			if (t === e.EVENT_RESET_DELAY)
				return (this.spawnDelay = this.minSpawnDelay), !0;
			if (t === e.EVENT_SET_MOB) {
				let e = Ry.REGISTRY.find((e) => e.id === n);
				return e != null && this.setEntityName(e.summonName), !0;
			}
			return !1;
		}
		writeToNBT(e) {
			(e.EntityId = M.string(this.mobID)),
				(e.Delay = M.short(this.spawnDelay)),
				(e.MinSpawnDelay = M.short(this.minSpawnDelay)),
				(e.MaxSpawnDelay = M.short(this.maxSpawnDelay)),
				(e.SpawnCount = M.short(this.spawnCount)),
				(e.MaxNearbyEntities = M.short(this.maxNearbyEntities)),
				(e.RequiredPlayerRange = M.short(this.activatingRangeFromPlayer)),
				(e.SpawnRange = M.short(this.spawnRange)),
				this.potentialSpawns.length > 0 &&
					(e.SpawnPotentials = M.list(
						M.comp(
							this.potentialSpawns.map((e) => ({
								Type: M.string(e.entityName),
								Weight: M.int(e.itemWeight),
							})),
						),
					));
		}
		readFromNBT(t) {
			let n = t.EntityId ?? t.SpawnData?.id ?? t.SpawnData?.EntityId;
			if (
				(n != null && this.setEntityName(e.stripNamespace(n)),
				t.Delay != null && (this.spawnDelay = t.Delay),
				t.MinSpawnDelay != null &&
					((this.minSpawnDelay = t.MinSpawnDelay),
					(this.maxSpawnDelay = t.MaxSpawnDelay ?? this.maxSpawnDelay),
					(this.spawnCount = t.SpawnCount ?? this.spawnCount)),
				t.MaxNearbyEntities != null &&
					((this.maxNearbyEntities = t.MaxNearbyEntities),
					(this.activatingRangeFromPlayer =
						t.RequiredPlayerRange ?? this.activatingRangeFromPlayer)),
				t.SpawnRange != null && (this.spawnRange = t.SpawnRange),
				(this.potentialSpawns.length = 0),
				Array.isArray(t.SpawnPotentials))
			)
				for (let n of t.SpawnPotentials) {
					let t = n?.Type ?? n?.Entity?.id;
					if (t == null) continue;
					let r = Number(n.Weight) || 1;
					this.potentialSpawns.push(new Hfe(r, e.stripNamespace(t)));
				}
		}
		static stripNamespace(e) {
			return String(e).replace(/^minecraft:/, ``);
		}
	},
	Ufe = class extends zy {
		constructor(e) {
			super(), (this.tileEntity = e);
		}
		getSpawnerWorld() {
			return this.tileEntity.world;
		}
		getSpawnerPosition() {
			return this.tileEntity.pos;
		}
		broadcastEvent(e) {
			let t = this.tileEntity.world,
				n = this.tileEntity.pos;
			t?.addBlockEvent(n, t.getBlockState(n).getBlock(), e, 0);
		}
	},
	By = class extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `mob_spawner`),
				(this.spawnerLogic = new Ufe(this));
		}
		getSpawnerBaseLogic() {
			return this.spawnerLogic;
		}
		update() {
			this.world != null && this.spawnerLogic.updateSpawner();
		}
		writeToNBT(e) {
			super.writeToNBT(e), this.spawnerLogic.writeToNBT(e);
		}
		readFromNBT(e) {
			super.readFromNBT(e), this.spawnerLogic.readFromNBT(e);
		}
		receiveClientEvent(e, t) {
			return this.spawnerLogic.receiveClientEvent(e, t)
				? !0
				: super.receiveClientEvent(e, t);
		}
	},
	Vy = class extends Jm {
		constructor() {
			super(`spawner`, R.rock, z.metal), (this.lightOpacity = 0);
		}
		createNewTileEntity(e) {
			return new By();
		}
		getQuantityDrop() {
			return 0;
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i),
				this.dropXpOnBlockBreak(e, t, 15 + H(15) + H(15));
		}
		getRenderType() {
			return Yp.STANDARD;
		}
	},
	Hy = class extends Wu {
		constructor(e, t, n, r) {
			super(e),
				(this.mobName = t),
				(this.primaryColor = n),
				(this.secondaryColor = r);
		}
		registryEntry() {
			return Ry.REGISTRY.find((e) => e.summonName === this.mobName);
		}
		getTextureName(e) {
			return `spawn_egg`;
		}
		getRenderLayers(e) {
			return [
				{ texture: `spawn_egg`, tint: this.primaryColor },
				{ texture: `spawn_egg_overlay`, tint: this.secondaryColor },
			];
		}
		onItemUse(e, t, n, r, i, a, o, s) {
			let c = n.getBlockState(r).getBlock();
			if (c instanceof Vy) {
				let i = n.getTileEntity(r);
				if (i instanceof By) {
					i.getSpawnerBaseLogic().setEntityName(this.mobName), i.markDirty();
					let a = this.registryEntry();
					return (
						n.isServer &&
							a != null &&
							n.addBlockEvent(r, c, zy.EVENT_SET_MOB, a.id),
						t.abilities.creative || --e.stackSize,
						!0
					);
				}
			}
			let l = r.offset(i),
				u = i === F.UP && c instanceof om ? 0.5 : 0;
			if (n.isServer) {
				let t = this.spawnMob(n, l.getX() + 0.5, l.getY() + u, l.getZ() + 0.5);
				t && e.hasDisplayName() && t.GQMIEHPnSrQYtKul(e.getDisplayName());
			}
			return t.abilities.creative || --e.stackSize, !0;
		}
		spawnMob(e, t, n, r) {
			let i = this.registryEntry();
			if (!i) return null;
			let a = new i.ctor(e);
			if (!(a instanceof _m)) return null;
			let o = Math.random() * Math.PI * 2;
			return (
				a.setLocationAndAngles(t, n, r, o, 0),
				(a.yawHead = o),
				(a.renderYawOffset = o),
				a.onInitialSpawn(null, null),
				e.spawnEntityInWorld(a),
				a.sbRBLUdOIwxzNSU(),
				a
			);
		}
		itemInteractionForEntity(e, t, n) {
			let r = this.registryEntry();
			if (!r || !(n instanceof ng) || n.constructor !== r.ctor)
				return super.itemInteractionForEntity(e, t, n);
			if (n.world.isServer) {
				let t = n.createChild(n);
				if (t == null) return !1;
				t.LKceoihwhGlEK(-24e3),
					t.setLocationAndAngles(n.pos.x, n.pos.y, n.pos.z, 0, 0),
					n.world.spawnEntityInWorld(t),
					e.hasDisplayName() && t.GQMIEHPnSrQYtKul(e.getDisplayName());
			}
			return t.abilities.creative || --e.stackSize, !0;
		}
		hasEntityInteraction() {
			return !0;
		}
	},
	Wfe = class extends Wu {
		itemInteractionForEntity(e, t, n) {
			if (!e.hasDisplayName()) return !1;
			if (n instanceof _m) {
				let r = n;
				return (
					r.GQMIEHPnSrQYtKul(e.getDisplayName()),
					r.cyjichQhFNiEVgNyT(),
					--e.stackSize,
					t.inventory.sendInventoryToServer(),
					!0
				);
			} else return super.itemInteractionForEntity(e, t, n);
		}
		hasEntityInteraction() {
			return !0;
		}
	},
	Gfe = class extends Wu {
		constructor() {
			super(`spectral_arrow`);
		}
	},
	Uy = class extends Wu {
		constructor(e, t, n, r, i) {
			super(e),
				(this.weapon = {
					adsFov: t,
					fireRateTicks: n,
					grip: r,
					auto: !1,
					heatPerShot: 0,
					reticle: {
						base: 1,
						move: 0,
						fire: 0,
						adsMul: 0.6,
						crouchMul: 1,
						jump: 0,
					},
					fireSound: { name: `random.bow`, volume: 0.9, pitch: 1.7 },
					projectile: `safari:dart`,
					speed: i,
				});
		}
		getWeaponConfig() {
			return this.weapon;
		}
		showInCreativeMenu() {
			return !1;
		}
	},
	Wy = [
		`white`,
		`orange`,
		`magenta`,
		`light_blue`,
		`yellow`,
		`lime`,
		`pink`,
		`gray`,
		`light_gray`,
		`cyan`,
		`purple`,
		`blue`,
		`brown`,
		`green`,
		`red`,
		`black`,
	],
	W = class e {
		static {
			this.blockToItemMap = new Map();
		}
		static {
			this.nameToItem = new Map();
		}
		static {
			this.itemToId = new Map();
		}
		static {
			this.idToItem = new Map();
		}
		static {
			this.nameToId = new Map();
		}
		static {
			this.itemToName = new Map();
		}
		static getItemByBlock(t) {
			return e.blockToItemMap.get(t);
		}
		static getItemByName(t) {
			return e.nameToItem.get(t);
		}
		static getItemStackByName(t, n = 1) {
			return new U(e.getItemByName(t), n);
		}
		static getItemById(e) {
			return this.idToItem.get(e);
		}
		static add(t) {
			let n = t.id;
			return (
				e.itemToId.set(t, n),
				e.nameToId.set(t.name, n),
				e.nameToItem.set(t.name, t),
				e.idToItem.set(n, t),
				e.itemToName.set(t, t.name),
				t.getBlockForm() && this.blockToItemMap.set(t.getBlockForm(), t),
				t
			);
		}
		static addDynamic(t) {
			if (t.id < e.DYNAMIC_ID_BASE)
				throw Error(`Dynamic item ${t.name} has non-dynamic id ${t.id}`);
			if (e.idToItem.has(t.id))
				throw Error(
					`Dynamic item id ${t.id} (${t.name}) is already registered`,
				);
			if (e.nameToItem.has(t.name))
				throw Error(`Dynamic item name ${t.name} is already registered`);
			return e.add(t);
		}
		static removeDynamic(t) {
			if (t.id < e.DYNAMIC_ID_BASE)
				throw Error(`Refusing to remove static item ${t.name}`);
			e.itemToId.delete(t),
				e.nameToId.delete(t.name),
				e.nameToItem.delete(t.name),
				e.idToItem.delete(t.id),
				e.itemToName.delete(t),
				t.getBlockForm() && e.blockToItemMap.delete(t.getBlockForm());
		}
		static {
			this.DYNAMIC_ID_BASE = 4096;
		}
		static itemsIterator() {
			return e.nameToItem.values();
		}
		static *creativeMenuItemsIterator(t = !1, n = !1) {
			for (let r of e.itemsIterator()) {
				let e = [];
				if ((r.getSubItems(r, e), e.length > 0)) {
					let r = [`Night Vision`, `Water Breathing`];
					for (let i of e) {
						let e = !1;
						for (let t of r) i.getDisplayName().includes(t) && (e = !0);
						e || ((t || i.item.showInCreativeMenu(n)) && (yield i));
					}
				} else (t || r.showInCreativeMenu(n)) && (yield new U(r, 1));
			}
		}
		static getKeys() {
			return Array.from(e.nameToItem.keys());
		}
		static init() {
			for (let t of G.blocksIterator())
				if (t.hasItemForm() && t.useDefaultItemForm()) {
					let n = new im(t);
					e[t.name] = e.add(n);
				}
			(e.wood_shovel = e.add(new $g(`wooden_shovel`, Mf.WOOD))),
				(e.wooden_pickaxe = e.add(new qg(`wooden_pickaxe`, Mf.WOOD))),
				(e.wooden_axe = e.add(new yp(`wooden_axe`, Mf.WOOD))),
				(e.wooden_sword = e.add(new jf(`wooden_sword`, Mf.WOOD))),
				(e.wooden_hoe = e.add(new Kg(`wooden_hoe`, Mf.WOOD))),
				(e.stone_shovel = e.add(new $g(`stone_shovel`, Mf.STONE))),
				(e.stone_pickaxe = e.add(new qg(`stone_pickaxe`, Mf.STONE))),
				(e.stone_axe = e.add(new yp(`stone_axe`, Mf.STONE))),
				(e.stone_sword = e.add(new jf(`stone_sword`, Mf.STONE))),
				(e.stone_hoe = e.add(new Kg(`stone_hoe`, Mf.STONE))),
				(e.iron_shovel = e.add(new $g(`iron_shovel`, Mf.IRON))),
				(e.iron_pickaxe = e.add(new qg(`iron_pickaxe`, Mf.IRON))),
				(e.iron_axe = e.add(new yp(`iron_axe`, Mf.IRON))),
				(e.iron_sword = e.add(new jf(`iron_sword`, Mf.IRON))),
				(e.iron_hoe = e.add(new Kg(`iron_hoe`, Mf.IRON))),
				(e.golden_shovel = e.add(new $g(`golden_shovel`, Mf.GOLD))),
				(e.golden_pickaxe = e.add(new qg(`golden_pickaxe`, Mf.GOLD))),
				(e.golden_axe = e.add(new yp(`golden_axe`, Mf.GOLD))),
				(e.golden_sword = e.add(new jf(`golden_sword`, Mf.GOLD))),
				(e.golden_hoe = e.add(new Kg(`golden_hoe`, Mf.GOLD))),
				(e.diamond_shovel = e.add(new $g(`diamond_shovel`, Mf.DIAMOND))),
				(e.diamond_pickaxe = e.add(new qg(`diamond_pickaxe`, Mf.DIAMOND))),
				(e.diamond_axe = e.add(new yp(`diamond_axe`, Mf.DIAMOND))),
				(e.diamond_sword = e.add(new jf(`diamond_sword`, Mf.DIAMOND))),
				(e.diamond_hoe = e.add(new Kg(`diamond_hoe`, Mf.DIAMOND))),
				(e.emerald_shovel = e.add(new $g(`emerald_shovel`, Mf.EMERALD))),
				(e.emerald_pickaxe = e.add(new qg(`emerald_pickaxe`, Mf.EMERALD))),
				(e.emerald_axe = e.add(new yp(`emerald_axe`, Mf.EMERALD))),
				(e.emerald_sword = e.add(new jf(`emerald_sword`, Mf.EMERALD))),
				(e.emerald_hoe = e.add(new Kg(`emerald_hoe`, Mf.EMERALD))),
				(e.infernium_pickaxe = e.add(
					new qg(`infernium_pickaxe`, Mf.INFERNIUM),
				)),
				(e.infernium_axe = e.add(new yp(`infernium_axe`, Mf.INFERNIUM))),
				(e.infernium_sword = e.add(new jf(`infernium_sword`, Mf.INFERNIUM))),
				(e.mace = e.add(new Due(`mace`))),
				(e.wooden_spear = e.add(new o_(`wooden_spear`, Mf.WOOD))),
				(e.stone_spear = e.add(new o_(`stone_spear`, Mf.STONE))),
				(e.iron_spear = e.add(new o_(`iron_spear`, Mf.IRON))),
				(e.golden_spear = e.add(new o_(`golden_spear`, Mf.GOLD))),
				(e.diamond_spear = e.add(new o_(`diamond_spear`, Mf.DIAMOND))),
				(e.infernium_spear = e.add(new o_(`infernium_spear`, Mf.INFERNIUM))),
				(e.apple = e.add(new Yd(`apple`, 4, 0.3))),
				(e.baked_potato = e.add(new Yd(`baked_potato`, 5, 0.6))),
				(e.beef = e.add(new Yd(`beef`, 3, 0.3))),
				(e.beetroot = e.add(new Yd(`beetroot`, 1, 0.6))),
				(e.beetroot_soup = e.add(new a_(`beetroot_soup`, 10))),
				(e.bread = e.add(new Yd(`bread`, 5, 0.6))),
				(e.carrot = e.add(new Zg(`carrot`, 3, 0.6, G.carrots, G.farmland))),
				(e.chicken = e.add(
					new Yd(`chicken`, 2, 0.3).setPotionEffect(gp.hunger.id, 30, 0, 0.3),
				)),
				(e.cod = e.add(new Yd(`cod`, 2, 0.1))),
				(e.cooked_beef = e.add(new Yd(`cooked_beef`, 8, 0.8))),
				(e.cooked_chicken = e.add(new Yd(`cooked_chicken`, 6, 0.6))),
				(e.cooked_cod = e.add(new Yd(`cooked_cod`, 5, 0.6))),
				(e.cooked_mutton = e.add(new Yd(`cooked_mutton`, 6, 0.8))),
				(e.cooked_porkchop = e.add(new Yd(`cooked_porkchop`, 8, 0.8))),
				(e.cooked_rabbit = e.add(new Yd(`cooked_rabbit`, 5, 0.6))),
				(e.cookie = e.add(new Yd(`cookie`, 2, 0.1))),
				(e.dried_kelp = e.add(new Yd(`dried_kelp`, 1, 0.3))),
				(e.glow_berries = e.add(new Yd(`glow_berries`, 2, 0.1))),
				(e.golden_carrot = e.add(
					new Yd(`golden_carrot`, 6, 1.2).setPotionEffectIngredient(
						hp.goldenCarrotEffect,
					),
				)),
				(e.honey_bottle = e.add(new Yd(`honey_bottle`, 6, 0.1))),
				(e.melon_slice = e.add(new Yd(`melon_slice`, 2, 0.3))),
				(e.mushroom_stew = e.add(new a_(`mushroom_stew`, 6))),
				(e.mutton = e.add(new Yd(`mutton`, 2, 0.3))),
				(e.poisonous_potato = e.add(new Yd(`poisonous_potato`, 2, 0.3))),
				(e.porkchop = e.add(new Yd(`porkchop`, 3, 0.3))),
				(e.potato = e.add(new Zg(`potato`, 1, 0.3, G.potatoes, G.farmland))),
				(e.pufferfish = e.add(
					new Yd(`pufferfish`, 1, 0.1)
						.setPotionEffect(gp.poison.id, 60, 1, 1)
						.setPotionEffectIngredient(hp.pufferfishEffect),
				)),
				(e.pumpkin_pie = e.add(new Yd(`pumpkin_pie`, 8, 0.3))),
				(e.rabbit = e.add(new Yd(`rabbit`, 3, 0.3))),
				(e.rabbit_stew = e.add(new a_(`rabbit_stew`, 10))),
				(e.rotten_flesh = e.add(
					new Yd(`rotten_flesh`, 4, 0.1).setPotionEffect(
						gp.hunger.id,
						30,
						0,
						0.8,
					),
				)),
				(e.salmon = e.add(new Yd(`salmon`, 2, 0.1))),
				(e.cooked_salmon = e.add(new Yd(`cooked_salmon`, 6, 0.8))),
				(e.spider_eye = e.add(
					new Yd(`spider_eye`, 2, 0.8)
						.setPotionEffect(gp.poison.id, 5, 0, 1)
						.setPotionEffectIngredient(hp.spiderEyeEffect),
				)),
				(e.sweet_berries = e.add(new Yd(`sweet_berries`, 2, 0.1))),
				(e.tropical_fish = e.add(new Yd(`tropical_fish`, 1, 0.1))),
				(e.orange = e.add(new Yd(`orange`, 4, 0.3))),
				(e.banana = e.add(new Yd(`banana`, 4, 0.3))),
				(e.golden_apple = e.add(
					new Ag(`golden_apple`, 4, 1.2, !1)
						.setAlwaysEdible(!0)
						.setPotionEffect(gp.regeneration.id, 5, 1, 1),
				)),
				(e.enchanted_golden_apple = e.add(
					new Ag(`enchanted_golden_apple`, 4, 1.2, !1)
						.setAlwaysEdible(!0)
						.setPotionEffect(gp.regeneration.id, 30, 1, 1),
				)),
				(e.potion = e.add(new u_(`potion`))),
				(e.flint_and_steel = e.add(new Wg())),
				(e.bow = e.add(new Cg())),
				(e.fishing_rod = e.add(new Ug())),
				(e.arrow = e.add(new Wu(`arrow`))),
				(e.tipped_arrow = e.add(new bg())),
				(e.spectral_arrow = e.add(new Gfe())),
				(e.iron_ingot = e.add(new Wu(`iron_ingot`))),
				(e.iron_nugget = e.add(new Wu(`iron_nugget`))),
				(e.gold_ingot = e.add(new Wu(`gold_ingot`))),
				(e.gold_nugget = e.add(new Wu(`gold_nugget`))),
				(e.lapis_lazuli = e.add(new Wu(`lapis_lazuli`))),
				(e.coal = e.add(new Wu(`coal`))),
				(e.charcoal = e.add(new Wu(`charcoal`))),
				(e.diamond = e.add(new Wu(`diamond`))),
				(e.emerald = e.add(new Wu(`emerald`))),
				(e.redstone = e.add(
					new Oue().setPotionEffectIngredient(hp.redstoneEffect),
				)),
				(e.infernium_ingot = e.add(new Wu(`infernium_ingot`))),
				(e.lumen_shard = e.add(new Loe())),
				(e.azurite = e.add(new Wu(`azurite`))),
				(e.levium_ingot = e.add(new Wu(`levium_ingot`))),
				(e.sun_amber = e.add(new Wu(`sun_amber`))),
				(e.cloudwood_sword = e.add(new jf(`cloudwood_sword`, Mf.CLOUDWOOD))),
				(e.cloudwood_pickaxe = e.add(
					new qg(`cloudwood_pickaxe`, Mf.CLOUDWOOD),
				)),
				(e.cloudwood_axe = e.add(new yp(`cloudwood_axe`, Mf.CLOUDWOOD))),
				(e.cloudwood_shovel = e.add(new $g(`cloudwood_shovel`, Mf.CLOUDWOOD))),
				(e.skystone_sword = e.add(new jf(`skystone_sword`, Mf.SKYSTONE))),
				(e.skystone_pickaxe = e.add(new qg(`skystone_pickaxe`, Mf.SKYSTONE))),
				(e.skystone_axe = e.add(new yp(`skystone_axe`, Mf.SKYSTONE))),
				(e.skystone_shovel = e.add(new $g(`skystone_shovel`, Mf.SKYSTONE))),
				(e.azurite_sword = e.add(new jf(`azurite_sword`, Mf.AZURITE))),
				(e.azurite_pickaxe = e.add(new qg(`azurite_pickaxe`, Mf.AZURITE))),
				(e.azurite_axe = e.add(new yp(`azurite_axe`, Mf.AZURITE))),
				(e.azurite_shovel = e.add(new $g(`azurite_shovel`, Mf.AZURITE))),
				(e.levium_sword = e.add(new jf(`levium_sword`, Mf.LEVIUM))),
				(e.levium_pickaxe = e.add(new qg(`levium_pickaxe`, Mf.LEVIUM))),
				(e.levium_axe = e.add(new yp(`levium_axe`, Mf.LEVIUM))),
				(e.levium_shovel = e.add(new $g(`levium_shovel`, Mf.LEVIUM))),
				(e.azurite_helmet = e.add(new Cf(`azurite_helmet`, Sf.AZURITE, 4, 0))),
				(e.azurite_chestplate = e.add(
					new Cf(`azurite_chestplate`, Sf.AZURITE, 4, 1),
				)),
				(e.azurite_leggings = e.add(
					new Cf(`azurite_leggings`, Sf.AZURITE, 4, 2),
				)),
				(e.azurite_boots = e.add(new Cf(`azurite_boots`, Sf.AZURITE, 4, 3))),
				(e.levium_helmet = e.add(new Cf(`levium_helmet`, Sf.LEVIUM, 4, 0))),
				(e.levium_chestplate = e.add(
					new Cf(`levium_chestplate`, Sf.LEVIUM, 4, 1),
				)),
				(e.levium_leggings = e.add(new Cf(`levium_leggings`, Sf.LEVIUM, 4, 2))),
				(e.levium_boots = e.add(new Cf(`levium_boots`, Sf.LEVIUM, 4, 3))),
				(e.skyberry = e.add(new Yd(`skyberry`, 2, 0.4))),
				(e.cloud_parachute = e.add(new Roe())),
				(e.pale_apple = e.add(new Boe())),
				(e.sentinel_key = e.add(new Wu(`sentinel_key`))),
				(e.storm_key = e.add(new Wu(`storm_key`))),
				(e.sun_key = e.add(new Wu(`sun_key`))),
				(e.sky_horn = e.add(new Hoe())),
				(e.leviathan_heart = e.add(new Wu(`leviathan_heart`))),
				(e.leviathan_head = e.add(new Wu(`leviathan_head`))),
				(e.heist_egg_common = e.add(new Wu(`heist_egg_common`))),
				(e.heist_egg_uncommon = e.add(new Wu(`heist_egg_uncommon`))),
				(e.heist_egg_rare = e.add(new Wu(`heist_egg_rare`))),
				(e.heist_egg_epic = e.add(new Wu(`heist_egg_epic`))),
				(e.heist_egg_legendary = e.add(new Wu(`heist_egg_legendary`))),
				(e.heist_egg_mythic = e.add(new Wu(`heist_egg_mythic`))),
				(e.heist_egg_celestial = e.add(new Wu(`heist_egg_celestial`))),
				(e.heist_bat = e.add(new Wu(`heist_bat`))),
				(e.heist_bear_trap = e.add(new Wu(`heist_bear_trap`))),
				(e.safari_dartgun = e.add(
					new Uy(`safari_dartgun`, 0.75, 16, `pistol`, 4),
				)),
				(e.safari_rifle = e.add(new Uy(`safari_rifle`, 0.4, 14, `rifle`, 5))),
				(e.safari_longrifle = e.add(
					new Uy(`safari_longrifle`, 0.25, 12, `rifle`, 6.5),
				)),
				(e.stick = e.add(new Wu(`stick`))),
				(e.book = e.add(new Wu(`book`))),
				(e.writable_book = e.add(new Pue())),
				(e.written_book = e.add(new Fue())),
				(e.enchanted_book = e.add(new bue())),
				(e.string = e.add(new Wu(`string`))),
				(e.slime_ball = e.add(new Wu(`slime_ball`))),
				(e.shears = e.add(new Aue())),
				(e.leather_helmet = e.add(new Cf(`leather_helmet`, Sf.LEATHER, 0, 0))),
				(e.leather_chestplate = e.add(
					new Cf(`leather_chestplate`, Sf.LEATHER, 0, 1),
				)),
				(e.leather_leggings = e.add(
					new Cf(`leather_leggings`, Sf.LEATHER, 0, 2),
				)),
				(e.leather_boots = e.add(new Cf(`leather_boots`, Sf.LEATHER, 0, 3))),
				(e.golden_helmet = e.add(new Cf(`golden_helmet`, Sf.GOLD, 1, 0))),
				(e.golden_chestplate = e.add(
					new Cf(`golden_chestplate`, Sf.GOLD, 1, 1),
				)),
				(e.golden_leggings = e.add(new Cf(`golden_leggings`, Sf.GOLD, 1, 2))),
				(e.golden_boots = e.add(new Cf(`golden_boots`, Sf.GOLD, 1, 3))),
				(e.chainmail_helmet = e.add(
					new Cf(`chainmail_helmet`, Sf.CHAIN, 2, 0),
				)),
				(e.chainmail_chestplate = e.add(
					new Cf(`chainmail_chestplate`, Sf.CHAIN, 2, 1),
				)),
				(e.chainmail_leggings = e.add(
					new Cf(`chainmail_leggings`, Sf.CHAIN, 2, 2),
				)),
				(e.chainmail_boots = e.add(new Cf(`chainmail_boots`, Sf.CHAIN, 2, 3))),
				(e.iron_helmet = e.add(new Cf(`iron_helmet`, Sf.IRON, 3, 0))),
				(e.iron_chestplate = e.add(new Cf(`iron_chestplate`, Sf.IRON, 3, 1))),
				(e.iron_leggings = e.add(new Cf(`iron_leggings`, Sf.IRON, 3, 2))),
				(e.iron_boots = e.add(new Cf(`iron_boots`, Sf.IRON, 3, 3))),
				(e.diamond_helmet = e.add(new Cf(`diamond_helmet`, Sf.DIAMOND, 4, 0))),
				(e.diamond_chestplate = e.add(
					new Cf(`diamond_chestplate`, Sf.DIAMOND, 4, 1),
				)),
				(e.diamond_leggings = e.add(
					new Cf(`diamond_leggings`, Sf.DIAMOND, 4, 2),
				)),
				(e.diamond_boots = e.add(new Cf(`diamond_boots`, Sf.DIAMOND, 4, 3))),
				(e.emerald_helmet = e.add(new Cf(`emerald_helmet`, Sf.EMERALD, 4, 0))),
				(e.emerald_chestplate = e.add(
					new Cf(`emerald_chestplate`, Sf.EMERALD, 4, 1),
				)),
				(e.emerald_leggings = e.add(
					new Cf(`emerald_leggings`, Sf.EMERALD, 4, 2),
				)),
				(e.emerald_boots = e.add(new Cf(`emerald_boots`, Sf.EMERALD, 4, 3))),
				(e.infernium_helmet = e.add(
					new Cf(`infernium_helmet`, Sf.INFERNIUM, 4, 0),
				)),
				(e.infernium_chestplate = e.add(
					new Cf(`infernium_chestplate`, Sf.INFERNIUM, 4, 1),
				)),
				(e.infernium_leggings = e.add(
					new Cf(`infernium_leggings`, Sf.INFERNIUM, 4, 2),
				)),
				(e.infernium_boots = e.add(
					new Cf(`infernium_boots`, Sf.INFERNIUM, 4, 3),
				)),
				(e.ender_pearl = e.add(new xue())),
				(e.snowball = e.add(new jue())),
				(e.egg = e.add(new yue())),
				(e.stone_slab = e.add(new r_(G.stone_slab))),
				(e.stone_brick_slab = e.add(new r_(G.stone_brick_slab))),
				(e.smooth_stone_slab = e.add(new r_(G.smooth_stone_slab))),
				(e.marble_slab = e.add(new r_(G.marble_slab))),
				(e.oak_slab = e.add(new r_(G.oak_slab))),
				(e.spruce_slab = e.add(new r_(G.spruce_slab))),
				(e.birch_slab = e.add(new r_(G.birch_slab))),
				(e.jungle_slab = e.add(new r_(G.jungle_slab))),
				(e.acacia_slab = e.add(new r_(G.acacia_slab))),
				(e.dark_oak_slab = e.add(new r_(G.dark_oak_slab))),
				(e.cobblestone_slab = e.add(new r_(G.cobblestone_slab))),
				(e.brick_slab = e.add(new r_(G.brick_slab))),
				(e.sandstone_slab = e.add(new r_(G.sandstone_slab))),
				(e.red_sandstone_slab = e.add(new r_(G.red_sandstone_slab))),
				(e.granite_slab = e.add(new r_(G.granite_slab))),
				(e.diorite_slab = e.add(new r_(G.diorite_slab))),
				(e.andesite_slab = e.add(new r_(G.andesite_slab))),
				(e.polished_granite_slab = e.add(new r_(G.polished_granite_slab))),
				(e.polished_diorite_slab = e.add(new r_(G.polished_diorite_slab))),
				(e.polished_andesite_slab = e.add(new r_(G.polished_andesite_slab))),
				(e.mossy_stone_brick_slab = e.add(new r_(G.mossy_stone_brick_slab))),
				(e.mossy_cobblestone_slab = e.add(new r_(G.mossy_cobblestone_slab))),
				(e.end_stone_brick_slab = e.add(new r_(G.end_stone_brick_slab))),
				(e.smooth_sandstone_slab = e.add(new r_(G.smooth_sandstone_slab))),
				(e.smooth_red_sandstone_slab = e.add(
					new r_(G.smooth_red_sandstone_slab),
				)),
				(e.cut_sandstone_slab = e.add(new r_(G.cut_sandstone_slab))),
				(e.cut_red_sandstone_slab = e.add(new r_(G.cut_red_sandstone_slab))),
				(e.smooth_marble_slab = e.add(new r_(G.smooth_marble_slab))),
				(e.hell_brick_slab = e.add(new r_(G.hell_brick_slab))),
				(e.red_hell_brick_slab = e.add(new r_(G.red_hell_brick_slab))),
				(e.purpur_slab = e.add(new r_(G.purpur_slab))),
				(e.aquastone_slab = e.add(new r_(G.aquastone_slab))),
				(e.aquastone_brick_slab = e.add(new r_(G.aquastone_brick_slab))),
				(e.dark_aquastone_slab = e.add(new r_(G.dark_aquastone_slab))),
				(e.blackstone_slab = e.add(new r_(G.blackstone_slab))),
				(e.polished_blackstone_slab = e.add(
					new r_(G.polished_blackstone_slab),
				)),
				(e.polished_blackstone_brick_slab = e.add(
					new r_(G.polished_blackstone_brick_slab),
				)),
				(e.crimson_slab = e.add(new r_(G.crimson_slab))),
				(e.warped_slab = e.add(new r_(G.warped_slab))),
				(e.oak_door = e.add(new Ng(G.oak_door))),
				(e.iron_door = e.add(new Ng(G.iron_door))),
				(e.spruce_door = e.add(new Ng(G.spruce_door))),
				(e.birch_door = e.add(new Ng(G.birch_door))),
				(e.jungle_door = e.add(new Ng(G.jungle_door))),
				(e.acacia_door = e.add(new Ng(G.acacia_door))),
				(e.dark_oak_door = e.add(new Ng(G.dark_oak_door))),
				(e.crimson_door = e.add(new Ng(G.crimson_door))),
				(e.warped_door = e.add(new Ng(G.warped_door))),
				(e.bucket = e.add(new Mg(`bucket`, G.air))),
				(e.water_bucket = e.add(
					new Mg(`water_bucket`, G.water).setContainerItem(e.bucket),
				)),
				(e.lava_bucket = e.add(
					new Mg(`lava_bucket`, G.lava).setContainerItem(e.bucket),
				)),
				(e.cod_bucket = e.add(
					new Mg(`cod_bucket`, G.water).setContainerItem(e.bucket),
				)),
				(e.salmon_bucket = e.add(
					new Mg(`salmon_bucket`, G.water).setContainerItem(e.bucket),
				)),
				(e.pufferfish_bucket = e.add(
					new Mg(`pufferfish_bucket`, G.water).setContainerItem(e.bucket),
				)),
				(e.tropical_fish_bucket = e.add(
					new Mg(`tropical_fish_bucket`, G.water).setContainerItem(e.bucket),
				)),
				(e.paper = e.add(new Wu(`paper`))),
				(e.unknownItem = e.add(new kue())),
				(e.leather = e.add(new Wu(`leather`))),
				(e.hell_brick = e.add(new Wu(`hell_brick`))),
				(e.blaze_rod = e.add(new Wu(`blaze_rod`))),
				(e.blaze_powder = e.add(
					new Wu(`blaze_powder`).setPotionEffectIngredient(
						hp.blazePowderEffect,
					),
				)),
				(e.magma_cream = e.add(
					new Wu(`magma_cream`).setPotionEffectIngredient(hp.magmaCreamEffect),
				)),
				(e.glowstone_dust = e.add(
					new Wu(`glowstone_dust`).setPotionEffectIngredient(
						hp.glowstoneEffect,
					),
				)),
				(e.fermented_spider_eye = e.add(
					new Wu(`fermented_spider_eye`).setPotionEffectIngredient(
						hp.fermentedSpiderEyeEffect,
					),
				)),
				(e.glistering_melon_slice = e.add(
					new Wu(`glistering_melon_slice`).setPotionEffectIngredient(
						hp.speckledMelonEffect,
					),
				)),
				(e.nether_wart = e.add(
					new Qg(
						`nether_wart`,
						G.hell_fungus,
						G.soul_sand,
					).setPotionEffectIngredient(`+4`),
				)),
				(e.rabbit_foot = e.add(
					new Wu(`rabbit_foot`).setPotionEffectIngredient(hp.rabbitFootEffect),
				)),
				(e.feather = e.add(new Wu(`feather`))),
				(e.flint = e.add(new Wu(`flint`))),
				(e.wheat_seeds = e.add(new Qg(`wheat_seeds`, G.wheat, G.farmland))),
				(e.pumpkin_seeds = e.add(
					new Qg(`pumpkin_seeds`, G.pumpkin_stem, G.farmland),
				)),
				(e.melon_seeds = e.add(
					new Qg(`melon_seeds`, G.melon_stem, G.farmland),
				)),
				(e.beetroot_seeds = e.add(
					new Qg(`beetroot_seeds`, G.beetroots, G.farmland),
				)),
				(e.wheat = e.add(new Wu(`wheat`))),
				(e.bowl = e.add(new Wu(`bowl`))),
				(e.gunpowder = e.add(
					new Wu(`gunpowder`).setPotionEffectIngredient(hp.gunpowderEffect),
				)),
				(e.acacia_sign = e.add(new n_(`acacia`))),
				(e.birch_sign = e.add(new n_(`birch`))),
				(e.dark_oak_sign = e.add(new n_(`dark_oak`))),
				(e.jungle_sign = e.add(new n_(`jungle`))),
				(e.oak_sign = e.add(new n_(`oak`))),
				(e.spruce_sign = e.add(new n_(`spruce`))),
				(e.player_head = e.add(new Xg()));
			for (let t of Wy) e[`${t}_dye`] = e.add(new _ue(t));
			(e.bone = e.add(new Wu(`bone`))),
				(e.sugar = e.add(
					new Wu(`sugar`).setPotionEffectIngredient(hp.sugarEffect),
				)),
				(e.bone_meal = e.add(new fue())),
				(e.cocoa_beans = e.add(new pue())),
				(e.ink_sac = e.add(new Wu(`ink_sac`))),
				(e.hell_star = e.add(new Wu(`hell_star`))),
				(e.brick = e.add(new Wu(`brick`))),
				(e.clay_ball = e.add(new Wu(`clay_ball`))),
				(e.torch = e.add(new c_(`torch`))),
				(e.soul_torch = e.add(new c_(`soul_torch`))),
				(e.redstone_torch = e.add(new c_(`redstone_torch`))),
				(e.glass_bottle = e.add(new Tue())),
				(e.lily_pad = e.add(new Eue(`lily_pad`))),
				(e.fire_charge = e.add(new Cue())),
				(e.marble = e.add(new Wu(`marble`)));
			for (let t of Wy) e[`${t}_bed`] = e.add(new due(`${t}_bed`));
			(e.elytra = e.add(new hh())),
				(e.firework_rocket = e.add(new Wue())),
				(e.experience_bottle = e.add(new Sue())),
				(e.reeds = e.add(new Uoe(G.reeds))),
				(e.acacia_boat = e.add(new h_(`acacia_boat`))),
				(e.birch_boat = e.add(new h_(`birch_boat`))),
				(e.dark_oak_boat = e.add(new h_(`dark_oak_boat`))),
				(e.jungle_boat = e.add(new h_(`jungle_boat`))),
				(e.oak_boat = e.add(new h_(`oak_boat`))),
				(e.spruce_boat = e.add(new h_(`spruce_boat`))),
				(e.crimson_boat = e.add(new h_(`crimson_boat`))),
				(e.warped_boat = e.add(new h_(`warped_boat`))),
				(e.minecart = e.add(new $ue(`minecart`))),
				(e.item_frame = e.add(new Kue(`item_frame`))),
				(e.armor_stand = e.add(new Lue(`armor_stand`))),
				(e.milk_bucket = e.add(new Uue().setContainerItem(e.bucket))),
				(e.name_tag = e.add(new Wfe(`name_tag`))),
				(e.pig_spawn_egg = e.add(
					new Hy(`pig_spawn_egg`, `pig`, 15771042, 14377823),
				)),
				(e.cow_spawn_egg = e.add(
					new Hy(`cow_spawn_egg`, `cow`, 4470310, 10592673),
				)),
				(e.chicken_spawn_egg = e.add(
					new Hy(`chicken_spawn_egg`, `chicken`, 10592673, 16711680),
				)),
				(e.sheep_spawn_egg = e.add(
					new Hy(`sheep_spawn_egg`, `sheep`, 15198183, 16758197),
				)),
				(e.wolf_spawn_egg = e.add(
					new Hy(`wolf_spawn_egg`, `wolf`, 14144467, 13545366),
				)),
				(e.cat_spawn_egg = e.add(
					new Hy(`cat_spawn_egg`, `cat`, 15714446, 9794134),
				)),
				(e.zombie_spawn_egg = e.add(
					new Hy(`zombie_spawn_egg`, `zombie`, 44975, 7969893),
				)),
				(e.skeleton_spawn_egg = e.add(
					new Hy(`skeleton_spawn_egg`, `skeleton`, 12698049, 4802889),
				)),
				(e.creeper_spawn_egg = e.add(
					new Hy(`creeper_spawn_egg`, `creeper`, 894731, 0),
				)),
				(e.slime_spawn_egg = e.add(
					new Hy(`slime_spawn_egg`, `slime`, 5349438, 8306542),
				)),
				(e.spider_spawn_egg = e.add(
					new Hy(`spider_spawn_egg`, `spider`, 3419431, 11013646),
				)),
				(e.villager_spawn_egg = e.add(
					new Hy(`villager_spawn_egg`, `villager`, 5651507, 12422002),
				)),
				(e.iron_golem_spawn_egg = e.add(
					new Hy(`iron_golem_spawn_egg`, `iron_golem`, 14406616, 10719357),
				)),
				(e.horse_spawn_egg = e.add(
					new Hy(`horse_spawn_egg`, `horse`, 12623485, 7029286),
				)),
				(e.saddle = e.add(new Wu(`saddle`))),
				(e.clock = e.add(new g_(`clock`))),
				(e.compass = e.add(new __(`compass`))),
				(e.ghost_tear = e.add(
					new Wu(`ghost_tear`).setPotionEffectIngredient(hp.ghastTearEffect),
				)),
				(e.backpack = e.add(new jg(G.backpack, 3))),
				(e.iron_backpack = e.add(new jg(G.iron_backpack, 6))),
				(e.gold_backpack = e.add(new jg(G.gold_backpack, 9))),
				(e.diamond_backpack = e.add(new jg(G.diamond_backpack, 12))),
				(e.infernium_backpack = e.add(new jg(G.infernium_backpack, 15)));
		}
	};
globalThis.Items = W;
var Gy = class extends Xp {
	constructor() {
		super(`aether_portal`, R.portal, z.glass),
			(this.neighborsToCheck = {
				x: [F.EAST, F.WEST, F.UP, F.DOWN],
				y: [F.NORTH, F.SOUTH, F.EAST, F.WEST],
				z: [F.NORTH, F.SOUTH, F.UP, F.DOWN],
			});
	}
	hasItemForm() {
		return !1;
	}
	blocksMovement() {
		return !1;
	}
	isTranslucent() {
		return !0;
	}
	colorMultiplier(e, t, n) {
		return { r: 120, g: 210, b: 255 };
	}
	getModel(e) {
		if (e.properties.axis === `x`) return new V(`hell_portal_ns`);
		if (e.properties.axis === `y`)
			return new V(`hell_portal_ew`).rotate(Math.PI / 2, P.Z);
		if (e.properties.axis === `z`) return new V(`hell_portal_ew`);
		throw Error(`Invalid axis`);
	}
	getCollisionBoundingBox(e, t, n) {
		return null;
	}
	isValid(e, t, n) {
		for (let r of this.neighborsToCheck[n.properties.axis]) {
			let n = e.getBlock(t.offset(r));
			if (n !== this && n !== G.glowstone) return !1;
		}
		return !0;
	}
	isFullBlock() {
		return !1;
	}
	onNeighborBlockChange(e, t, n, r) {
		this.isValid(e, t, n) || e.setAir(t);
	}
	setBlockBoundsBasedOnState(e, t) {
		let n = P.byName(e.getBlockState(t).getProp(`axis`)),
			r = 0.125,
			i = 0.125,
			a = 0.125;
		n == P.X && ((r = 0.5), (i = 0.5)),
			n == P.Y && ((a = 0.5), (r = 0.5)),
			n == P.Z && ((a = 0.5), (i = 0.5)),
			this.setBlockBounds(0.5 - r, 0.5 - i, 0.5 - a, 0.5 + r, 0.5 + i, 0.5 + a);
	}
	hasGlowstoneNeighbor(e, t) {
		for (let n of F.VALUES)
			if (e.getBlock(t.offset(n)) === G.glowstone) return !0;
		return !1;
	}
	randomDisplayTick(e, t, n) {
		Math.random() * 100 < 1 &&
			e.playSoundAtPosition(
				`portal.portal`,
				0.5,
				Math.random() * 0.4 + 0.8,
				t.toVec3(),
			);
		for (let n = 0; n < 4; ++n) {
			let n = t.x + Math.random(),
				r = t.y + Math.random(),
				i = t.z + Math.random(),
				a = (Math.random() - 0.5) * 0.5,
				o = (Math.random() - 0.5) * 0.5,
				s = (Math.random() - 0.5) * 0.5,
				c = Math.random() < 0.5 ? -1 : 1;
			e.getBlockState(t.west()).getBlock() !== this &&
			e.getBlockState(t.east()).getBlock() !== this
				? ((n = t.x + 0.5 + 0.25 * c), (a = Math.random() * 2 * c))
				: ((i = t.z + 0.5 + 0.25 * c), (s = Math.random() * 2 * c)),
				e.spawnParticle(L.AETHER_PORTAL, n, r, i, a, o, s);
		}
	}
	checkForPortal(e, t) {
		if (!this.hasGlowstoneNeighbor(e, t)) return !1;
		let n = {};
		for (let r of F.VALUES)
			for (let i = 1; i < 16; i++) {
				let a = e.getBlock(t.offset(r, i));
				if (a === G.glowstone) {
					n[r.name] = i;
					break;
				}
				if (!a.isAir()) break;
			}
		if (Object.keys(n).length < 4) return !1;
		let r = !1;
		for (let i of P.VALUES) {
			let [a, o] = i.inverseCrossProduct(),
				[s, c] = [a.getOpposite(), o.getOpposite()],
				l = n[a.name],
				u = n[o.name],
				d = n[s.name],
				f = n[c.name];
			if (l == null || u == null || d == null || f == null) continue;
			let p = t.offset(a, l - 1).offset(o, u - 1),
				m = t.offset(s, d - 1).offset(c, f - 1);
			if (!e.areaPassesCheck(p, m, (e) => e === G.air || e === G.fire))
				continue;
			let h = [
					[
						[l - 1, u],
						[-(d - 1), u],
					],
					[
						[l - 1, -f],
						[-(d - 1), -f],
					],
					[
						[l, u - 1],
						[l, -(f - 1)],
					],
					[
						[-d, u - 1],
						[-d, -(f - 1)],
					],
				],
				g = (e) => e === G.glowstone,
				_ = !1;
			for (let [[n, r], [i, s]] of h) {
				let c = t.offset(a, n).offset(o, r),
					l = t.offset(a, i).offset(o, s);
				if (!e.areaPassesCheck(c, l, g)) {
					_ = !0;
					break;
				}
			}
			if (_) continue;
			let v = G.aether_portal.defaultState.withState(
				`axis`,
				{ x: `z`, z: `x`, y: `y` }[i.name],
			);
			if (((r = !0), e.isServer))
				for (let t of I.rxapmivfXuh(p, m)) e.setBlockState(t, v, 2);
		}
		return r;
	}
	onEntityCollidedWithBlock(e, t, n) {
		n.ridingEntity == null && n.riddenByEntity == null && n.DetkumlVkwmv(t);
	}
};
function Kfe(e) {
	return e >= 10 ? 1 : e >= 5 ? 2 : e >= 2 ? 4 : 8;
}
var Ky = new Set([`anvil`, `chipped_anvil`, `damaged_anvil`]),
	qy = 2147483647,
	Jy = new Map();
for (let e of _n)
	e.repairWith && e.repairWith.length && Jy.set(e.name, e.repairWith);
function Yy(e) {
	let t = e && e.data ? e.data.RepairCost : void 0;
	return typeof t == `number` ? t : 0;
}
function qfe(e, t) {
	(e.data ||= {}), (e.data.RepairCost = t);
}
function Xy(e) {
	let t = new Map(),
		n = e && e.data ? e.data.ench : null;
	if (Array.isArray(n)) for (let e of n) t.set(e.id, e.lvl);
	return t;
}
function Jfe(e, t) {
	let n = [];
	for (let [t, r] of e)
		If.getEnchantmentById(t) != null && n.push({ id: t, lvl: r });
	n.length > 0
		? ((t.data ||= {}), (t.data.ench = n))
		: t.data && t.data.ench && delete t.data.ench;
}
function Yfe(e) {
	return !!(e.data && Array.isArray(e.data.ench) && e.data.ench.length > 0);
}
function Xfe(e) {
	return !!(e.data && e.data.display && e.data.display.Name != null);
}
function Zfe(e) {
	return e.data && e.data.display && e.data.display.Name != null
		? e.data.display.Name
		: e.getItem().getDisplayName(e);
}
function Zy(e, t) {
	(e.data ||= {}),
		e.data.display || (e.data.display = {}),
		(e.data.display.Name = t);
}
function Qy(e) {
	e.data &&
		e.data.display &&
		(delete e.data.display.Name,
		Object.keys(e.data.display).length === 0 && delete e.data.display);
}
function Qfe(e, t) {
	let n = Jy.get(e.getItem().name);
	return !!n && n.includes(t.getItem().name);
}
var $fe = class extends gh {
		constructor(e, t, n, r, i) {
			super(t, n, r, i), (this.container = e);
		}
		isItemValid(e) {
			return !1;
		}
		canTakeStack(e) {
			return (
				(e.abilities.creative ||
					e.experienceLevel >= this.container.maximumCost) &&
				this.container.maximumCost > 0 &&
				this.getHasStack()
			);
		}
		canTakePartial() {
			return !1;
		}
		onPickupFromSlot(e, t) {
			if (
				(e.abilities.creative ||
					e.cpFKpsKrAcsvxcvvPp(-this.container.maximumCost),
				this.container.inputSlots.setInventorySlotContents(0, null),
				this.container.materialCost > 0)
			) {
				let e = this.container.inputSlots.getStackInSlot(1);
				e != null && e.stackSize > this.container.materialCost
					? ((e.stackSize -= this.container.materialCost),
						this.container.inputSlots.setInventorySlotContents(1, e))
					: this.container.inputSlots.setInventorySlotContents(1, null);
			} else this.container.inputSlots.setInventorySlotContents(1, null);
			(this.container.maximumCost = 0),
				this.container.onOutputTaken(e),
				super.onPickupFromSlot(e, t);
		}
	},
	$y = class extends _h {
		constructor(e, t, n = I.ORIGIN) {
			super(),
				(this.maximumCost = 0),
				(this.materialCost = 0),
				(this.repairItemName = ``),
				(this.lastSentCost = -1),
				(this.outputSlot = new yh(`Repair`, 1)),
				(this.inputSlots = new yh(`Repair`, 2)),
				(this.worldObj = t),
				(this.pos = n),
				(this.thePlayer = e.player),
				this.addSlotToContainer(new gh(this.inputSlots, 0, 27, 47)),
				this.addSlotToContainer(new gh(this.inputSlots, 1, 76, 47)),
				this.addSlotToContainer(new $fe(this, this.outputSlot, 0, 134, 47)),
				this.addPlayerInventorySlots(e, 84);
		}
		onCraftGuiOpened(e) {
			super.onCraftGuiOpened(e),
				e.sendProgressBarUpdate(this, 0, this.maximumCost);
		}
		onCraftMatrixChanged(e) {
			e == this.inputSlots && this.updateRepairOutput(),
				this.detectAndSendChanges();
		}
		detectAndSendChanges() {
			if (
				(super.detectAndSendChanges(), this.maximumCost !== this.lastSentCost)
			) {
				this.lastSentCost = this.maximumCost;
				for (let e = 0; e < this.crafters.length; ++e)
					this.crafters[e].sendProgressBarUpdate(this, 0, this.maximumCost);
			}
		}
		updateProgressBar(e, t) {
			e == 0 ? (this.maximumCost = t) : super.updateProgressBar(e, t);
		}
		slotClick(e, t, n, r) {
			let i = super.slotClick(e, t, n, r);
			return this.onCraftMatrixChanged(this.inputSlots), i;
		}
		updateRepairOutput() {
			let e = this.inputSlots.getStackInSlot(0);
			this.maximumCost = 0;
			let t = 0,
				n = 0,
				r = 0;
			if (e == null) {
				this.outputSlot.setInventorySlotContents(0, null),
					(this.maximumCost = 0);
				return;
			}
			let i = e.clone(),
				a = this.inputSlots.getStackInSlot(1),
				o = Xy(i);
			(n = Yy(e) + (a == null ? 0 : Yy(a))), (this.materialCost = 0);
			let s = !1;
			if (a != null)
				if (
					((s = !a.getItem().isItemTool(a) && Yfe(a)),
					i.isItemStackDamageable() && Qfe(i, a))
				) {
					let e = Math.min(i.getItemDamage(), Math.floor(i.getMaxDamage() / 4));
					if (e <= 0) {
						this.outputSlot.setInventorySlotContents(0, null),
							(this.maximumCost = 0);
						return;
					}
					let n;
					for (n = 0; e > 0 && n < a.stackSize; ++n)
						i.setItemDamage(i.getItemDamage() - e),
							++t,
							(e = Math.min(
								i.getItemDamage(),
								Math.floor(i.getMaxDamage() / 4),
							));
					this.materialCost = n;
				} else {
					if (
						!s &&
						(i.getItem().name !== a.getItem().name ||
							!i.isItemStackDamageable())
					) {
						this.outputSlot.setInventorySlotContents(0, null),
							(this.maximumCost = 0);
						return;
					}
					if (i.isItemStackDamageable() && !s) {
						let n = e.getMaxDamage() - e.getItemDamage(),
							r =
								a.getMaxDamage() -
								a.getItemDamage() +
								Math.floor((i.getMaxDamage() * 12) / 100),
							o = i.getMaxDamage() - (n + r);
						o < i.getItemDamage() &&
							(i.setItemDamage(Math.max(0, o)), (t += 2));
					}
					let n = Xy(a),
						r = !1,
						c = !1;
					for (let [a, l] of n) {
						let n = If.getEnchantmentById(a);
						if (n == null) continue;
						let u = o.has(a) ? o.get(a) : 0,
							d = u === l ? l + 1 : Math.max(l, u),
							f = n.canApply(e);
						(this.thePlayer.abilities.creative ||
							i.getItem().name === `enchanted_book`) &&
							(f = !0);
						for (let e of o.keys()) {
							let r = If.getEnchantmentById(e);
							e !== a && r != null && !n.canApplyTogether(r) && ((f = !1), ++t);
						}
						if (!f) c = !0;
						else {
							(r = !0),
								d > n.getMaxLevel() && (d = n.getMaxLevel()),
								o.set(a, d);
							let e = Kfe(n.getWeight());
							s && (e = Math.max(1, Math.floor(e / 2))), (t += e * d);
						}
					}
					if (c && !r) {
						this.outputSlot.setInventorySlotContents(0, null),
							(this.maximumCost = 0);
						return;
					}
				}
			if (
				(this.repairItemName != null && this.repairItemName.length > 0
					? this.repairItemName !== Zfe(e) &&
						((r = 1), (t += r), Zy(i, this.repairItemName))
					: Xfe(e) && ((r = 1), (t += r), Qy(i)),
				(this.maximumCost = Math.min(n + t, qy)),
				t <= 0 && (i = null),
				r === t && r > 0 && this.maximumCost >= 40 && (this.maximumCost = 39),
				this.maximumCost >= 40 &&
					!this.thePlayer.abilities.creative &&
					(i = null),
				i != null)
			) {
				let e = Yy(i);
				a != null && e < Yy(a) && (e = Yy(a)),
					(r !== t || r === 0) && (e = Math.min(e * 2 + 1, qy)),
					qfe(i, e),
					Jfe(o, i);
			}
			this.outputSlot.setInventorySlotContents(0, i);
		}
		updateItemName(e) {
			this.repairItemName = (e ?? ``).substring(0, 35);
			let t = this.getSlot(2);
			if (t.getHasStack()) {
				let e = t.getStack();
				this.repairItemName.length === 0 ? Qy(e) : Zy(e, this.repairItemName);
			}
			this.updateRepairOutput(), this.detectAndSendChanges();
		}
		onOutputTaken(e) {
			if (this.worldObj.isClient || e.abilities.creative) return;
			let t = this.worldObj.getBlockState(this.pos).getBlock();
			Ky.has(t.name) &&
				Math.random() < 0.12 &&
				(t.name === `anvil`
					? this.worldObj.setBlockState(this.pos, G.chipped_anvil.defaultState)
					: t.name === `chipped_anvil`
						? this.worldObj.setBlockState(
								this.pos,
								G.damaged_anvil.defaultState,
							)
						: this.worldObj.setAir(this.pos));
		}
		onContainerClosed(e) {
			if ((super.onContainerClosed(e), !this.worldObj.isClient))
				for (let t = 0; t < this.inputSlots.getSizeInventory(); ++t) {
					let n = this.inputSlots.removeStackFromSlot(t);
					n != null && e.dropPlayerItemWithRandomChoice(n, !1);
				}
		}
		canInteractWith(e) {
			let t = this.worldObj.getBlockState(this.pos).getBlock();
			return Ky.has(t.name)
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
		transferStackInSlot(e, t) {
			return this.handleShiftTransfer(t, e, (e, n, r) => {
				if (t == 2) {
					if (!this.mergeItemStack(e, 3, 39, !0)) return !1;
					n.onSlotChange(e, r);
				} else if (t != 0 && t != 1) {
					if (t >= 3 && t < 39 && !this.mergeItemStack(e, 0, 2, !1)) return !1;
				} else if (!this.mergeItemStack(e, 3, 39, !1)) return !1;
				return !0;
			});
		}
	},
	eb = class extends Xp {
		constructor(e = `anvil`) {
			super(e, R.solidTransparent, z.metal);
		}
		showInCreativeMenu() {
			return this.name === `anvil`;
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return e.isClient || r.displayGui(new epe(e, t)), !0;
		}
	},
	epe = class {
		constructor(e, t) {
			(this.world = e), (this.position = t);
		}
		getName() {
			return null;
		}
		hasCustomName() {
			return !1;
		}
		createContainer(e, t) {
			return new $y(e, this.world, this.position);
		}
		getGuiID() {
			return `anvil`;
		}
	},
	tb = class e extends Xp {
		constructor(e) {
			e === `gravel`
				? super(e, R.gravelFalling, z.gravel)
				: e === `red_sand`
					? super(e, R.redSandFalling, z.sand)
					: e === `sand`
						? super(e, R.sandFalling, z.sand)
						: super(e, R.solidTransparent, z.sand),
				(this.type = e);
		}
		onBlockAdded(e, t, n) {
			e.scheduleUpdate(t, this, this.tickRate(e));
		}
		onNeighborBlockChange(e, t, n, r) {
			e.scheduleUpdate(t, this, this.tickRate(e));
		}
		updateTick(e, t, n) {
			e.isServer && this.checkFallable(e, t);
		}
		checkFallable(t, n) {
			if (e.canFallInto(t, n.down()) && n.y >= 0)
				if (
					!e.fallInstantly &&
					t.isAreaLoaded(n.add(-32, -32, -32), n.add(32, 32, 32))
				) {
					if (t.isServer) {
						let e = new rb(t, n.x + 0.5, n.y, n.z + 0.5, t.getBlockState(n));
						this.onStartFalling(e), t.spawnEntityInWorld(e);
					}
				} else {
					t.setAir(n);
					let r;
					for (r = n.down(); e.canFallInto(t, r) && r.y > 0; r = r.down());
					r.y > 0 && t.setBlockState(r.up(), this.defaultState);
				}
		}
		onStartFalling(e) {}
		tickRate(e) {
			return 2;
		}
		static canFallInto(e, t) {
			let n = e.getBlock(t);
			return n === G.fire || n.isAir() || n.type === `liquid`;
		}
		onEndFalling(e, t) {}
	},
	nb = class extends vf {
		constructor(e, t) {
			super(t), (this.entity = e), (this.cancelled = !1);
		}
	},
	rb = class extends lp {
		constructor(e, t, n, r, i) {
			super(e),
				(this.identifier = B.FALLING_BLOCK),
				(this.fallTime = 0),
				(this.shouldDropItem = !0),
				(this.canSetAsBlock = !0),
				(this.fallHurtMax = 40),
				(this.fallHurtAmount = 2),
				(this.type = `falling_block`),
				(this.fallTile = i),
				this.setSize(0.98, 0.98),
				this.setPosition(t, n, r),
				(this.motion.x = 0),
				(this.motion.y = 0),
				(this.motion.z = 0),
				(this.prevPos.x = t),
				(this.prevPos.y = n),
				(this.prevPos.z = r);
		}
		canTriggerWalking() {
			return !1;
		}
		entityInit() {}
		canBeCollidedWith() {
			return !this.dead;
		}
		update() {
			let e = this.fallTile.getBlock();
			if (e.isAir()) this.setDead();
			else {
				if (
					((this.prevPos.x = this.pos.x),
					(this.prevPos.y = this.pos.y),
					(this.prevPos.z = this.pos.z),
					this.fallTime++ == 0)
				) {
					let t = new I(this.pos.x, this.pos.y, this.pos.z);
					if (this.world.getBlockState(t).getBlock().equals(e))
						this.world.setAir(t);
					else if (this.world.isServer) {
						let e = new _f(this.fallTile, this.world, t),
							n = new nb(this, e);
						if ((this.world.handleEvent(n), n.cancelled)) return;
						this.setDead();
						return;
					}
				}
				let t = e.fallsUpward,
					n = this.motion.y;
				if (
					((this.motion.y += t ? 0.04 : -0.04),
					this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
					(this.motion.x *= 0.98),
					(this.motion.y *= 0.98),
					(this.motion.z *= 0.98),
					this.world.isServer)
				) {
					let r = new I(this.pos.x, this.pos.y, this.pos.z);
					if (t && this.isCollidedVertically && n >= 0) {
						if (
							(this.setDead(),
							this.canSetAsBlock &&
								this.world.getBlock(r).isAir() &&
								this.world.setBlockState(r, this.fallTile, 3))
						)
							return;
						this.shouldDropItem &&
							this.entityDropItem(new U(W.getItemByBlock(e), 1), 0);
						return;
					}
					if (t && this.pos.y >= 256) {
						this.setDead(),
							this.shouldDropItem &&
								this.entityDropItem(new U(W.getItemByBlock(e), 1), 0);
						return;
					}
					if (this.onGround && !t) {
						let t = new _f(this.fallTile, this.world, r),
							n = new nb(this, t);
						if ((this.world.handleEvent(n), n.cancelled)) return;
						(this.motion.x *= 0.7),
							(this.motion.z *= 0.7),
							(this.motion.y *= -0.5),
							this.world.getBlockState(r).getBlock().equals(G.moving_piston) ||
								(this.setDead(),
								this.canSetAsBlock &&
									(this.world.canBlockBePlaced(this.fallTile, r, !0, null) &&
									!tb.canFallInto(this.world, r.down()) &&
									this.world.setBlockState(r, this.fallTile, 3)
										? (e instanceof tb && e.onEndFalling(this.world, r),
											this.tileEntityData != null && e.createNewTileEntity)
										: this.shouldDropItem &&
											this.entityDropItem(new U(W.getItemByBlock(e), 1), 0)));
					} else
						((this.fallTime > 100 &&
							this.world.isServer &&
							(r.y < 1 || r.y > 256)) ||
							this.fallTime > 600) &&
							(this.shouldDropItem &&
								this.entityDropItem(new U(W.getItemByBlock(e), 1), 0),
							this.setDead());
				}
			}
		}
		fall(e, t) {
			this.hurtEntities && Math.ceil(e - 1);
		}
		EDNFZKDz() {
			return this.world;
		}
		wbhjvHjepXYNpQj(e) {
			this.hurtEntities = e;
		}
		ubKjeqZeqFLdlxR() {
			return !1;
		}
		getBlock() {
			return this.fallTile;
		}
		entityDropItem(e, t) {
			if (e.stackSize != 0 && e.getItem() != null) {
				let n = new kp(
					this.world,
					e,
					new E(this.pos.x, this.pos.y + t, this.pos.z),
				);
				return n.lmfBtSmyCgiloChiqGicA(), this.world.spawnEntityInWorld(n), n;
			} else return null;
		}
	};
function ib(e) {
	return e === G.aether_grass_block || e === G.aether_dirt;
}
var tpe = class extends Xp {
		constructor() {
			super(`aether_grass_block`, R.grass, z.grass),
				(this.needsRandomTick = !0);
		}
		getItemDropped() {
			return W.getItemByBlock(G.aether_dirt);
		}
		updateTick(e, t, n) {
			if (!e.isClient) {
				if (
					e.getLightFromNeighbors(t.up()) < 4 &&
					e.getBlockState(t.up()).getBlock().getLightOpacity() > 2
				) {
					e.setBlockState(t, G.aether_dirt.defaultState);
					return;
				}
				if (!(e.getLightFromNeighbors(t.up()) < 9))
					for (let n = 0; n < 4; ++n) {
						let n = t.add(H(3) - 1, H(5) - 3, H(3) - 1);
						e.getBlockState(n).getBlock() === G.aether_dirt &&
							e.getLightFromNeighbors(n.up()) >= 4 &&
							e.getBlockState(n.up()).getBlock().getLightOpacity() <= 2 &&
							e.setBlockState(n, G.aether_grass_block.defaultState);
					}
			}
		}
	},
	ab = class extends Dg {
		constructor(e) {
			super(e ? `gilded_cloudwood` : `cloudwood`), (this.gilded = e);
		}
		colorMultiplier() {
			return { r: 255, g: 255, b: 255 };
		}
		dropBlockAsItem(e, t, n, r) {
			e.isServer &&
				(Math.random() < 0.05 &&
					Xp.spawnAsEntity(
						e,
						t,
						new U(W.getItemByBlock(G.cloudwood_sapling), 1),
					),
				Math.random() < 0.02 && Xp.spawnAsEntity(e, t, new U(W.stick, 1)),
				Math.random() < 0.04 && Xp.spawnAsEntity(e, t, new U(W.skyberry, 1)),
				Math.random() < 0.015 && Xp.spawnAsEntity(e, t, new U(W.pale_apple, 1)),
				this.gilded &&
					Math.random() < 0.08 &&
					Xp.spawnAsEntity(e, t, new U(W.sun_amber, 1)));
		}
	},
	npe = class e extends Xp {
		constructor() {
			super(`levium_ore`, R.rock, z.stone), (this.fallsUpward = !0);
		}
		onBlockAdded(e, t, n) {
			e.scheduleUpdate(t, this, 2);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.scheduleUpdate(t, this, 2);
		}
		updateTick(t, n, r) {
			if (!t.isServer) return;
			let i = n.up();
			i.y >= 256 ||
				!e.canFloatInto(t, i) ||
				(t.isAreaLoaded(n.add(-32, -32, -32), n.add(32, 32, 32)) &&
					t.spawnEntityInWorld(new rb(t, n.x + 0.5, n.y, n.z + 0.5, r)));
		}
		static canFloatInto(e, t) {
			let n = e.getBlock(t);
			return n === G.fire || n.isAir() || n.type === `liquid`;
		}
	},
	rpe = class e extends Xp {
		static {
			this.FREEZE_RADIUS = 2;
		}
		constructor() {
			super(`frostrock`, R.ice, z.glass);
		}
		isTranslucent() {
			return !0;
		}
		onBlockAdded(t, n, r) {
			if (!t.isServer) return;
			let i = e.FREEZE_RADIUS;
			for (let e = -i; e <= i; e++)
				for (let r = -i; r <= i; r++)
					for (let a = -i; a <= i; a++) {
						let i = n.add(e, r, a),
							o = t.getBlock(i);
						o === G.water
							? t.setBlockState(i, G.ice.defaultState)
							: o === G.lava && t.setBlockState(i, G.obsidian.defaultState);
					}
		}
	},
	ipe = class e extends Xp {
		static {
			this.SLIPPERINESS = 1.04;
		}
		constructor() {
			super(`slipsand`, R.sand, z.sand), (this.slipperiness = e.SLIPPERINESS);
		}
	},
	ob = class e extends Xp {
		static {
			this.BOUNCE_MOTION_Y = 2;
		}
		constructor(e, t) {
			super(e, R.cloth, z.cloth), (this.bounce = t);
		}
		canSilkHarvest() {
			return !0;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		onEntityCollidedWithBlock(t, n, r) {
			let i = r;
			if (!(i.abilities && i.abilities.flying)) {
				if (((i.fallDistance = 0), this.bounce)) {
					if (typeof i.isSneaking == `function` && i.isSneaking()) {
						i.inCloud = !0;
						return;
					}
					r.motion.y < e.BOUNCE_MOTION_Y && (r.motion.y = e.BOUNCE_MOTION_Y);
					return;
				}
				i.inCloud = !0;
			}
		}
		isTranslucent() {
			return !0;
		}
	},
	ape = class e extends Xp {
		static {
			this.REPAIR_FRACTION = 0.25;
		}
		constructor() {
			super(`sky_altar`, R.rock, z.stone);
		}
		onBlockActivated(t, n, r, i, a, o, s, c) {
			if (t.isClient) return !0;
			let l = i.inventory.getCurrentItem();
			if (!l || !l.isItemStackDamageable() || !l.isItemDamaged())
				return (
					i.sendMessage(
						`\\gray\\Hold a damaged tool or armor piece and use a lumen shard to repair it.`,
					),
					!0
				);
			if (
				!i.abilities.creative &&
				i.inventory.consumeInventoryItem(W.lumen_shard, 1) < 1
			)
				return i.sendMessage(`\\gray\\The altar needs a lumen shard.`), !0;
			let u = l.clone(),
				d = Math.max(1, Math.ceil(l.getMaxDamage() * e.REPAIR_FRACTION));
			return (
				u.setItemDamage(Math.max(0, l.getItemDamage() - d)),
				i.inventory.setInventorySlotContents(i.inventory.currentItem, u),
				t.playSoundAtEntity(i, `random.anvil_use`, 0.6, 1.4),
				!0
			);
		}
	},
	ope = {
		grass: R.vine,
		deadbush: R.vine,
		fern: R.vine,
		lily_pad: R.solidTransparent,
	},
	sb = class extends Xp {
		constructor(e) {
			super(e, ope[e] || R.plants, z.grass),
				(this.isReplaceable =
					e === `grass` || e === `fern` || e === `deadbush`),
				(this.opaqueCube = !1),
				(this.fullBlock = !1);
		}
		getQuantityDrop(e, t) {
			switch (this.name) {
				case `grass`:
					return 1;
				default:
					return 1;
			}
		}
		getItemDropped(e, t) {
			switch (this.name) {
				case `grass`:
					return Math.random() < 0.125 ? W.wheat_seeds : null;
				default:
					return super.getItemDropped();
			}
		}
		colorMultiplier(e, t, n) {
			return this.name !== `grass` && this.name !== `fern`
				? super.colorMultiplier(e, t)
				: { r: 120, g: 172, b: 48 };
		}
		getBoundingBox(e) {
			switch (this.name) {
				case `grass`:
					this.setBlockBounds(0.25, 0, 0.25, 0.75, 0.5, 0.75);
					break;
				case `fern`:
					this.setBlockBounds(0.25, 0, 0.25, 0.75, 0.5, 0.75);
					break;
				case `poppy`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `dandelion`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `blue_orchid`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `allium`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `azure_bluet`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `red_tulip`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `orange_tulip`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `white_tulip`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `pink_tulip`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				case `oxeye_daisy`:
					this.setBlockBounds(0.4, 0, 0.4, 0.6, 0.3, 0.6);
					break;
				default:
					this.setBlockBounds(0.25, 0, 0.25, 0.75, 0.5, 0.75);
			}
			return this.bbox;
		}
		getItemTexture() {
			switch (this.name) {
				case `grass`:
					return `grass`;
				default:
					return this.name;
			}
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t)
				? this.canBlockStay(e, t) && super.canPlaceBlockAt(e, t)
				: !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		canBlockStay(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return (
				n.equals(G.grass_block) ||
				n.equals(G.dirt) ||
				n.equals(G.farmland) ||
				ib(n)
			);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
	},
	cb = class e extends sb {
		constructor(e, t) {
			super(e), (this.crop = t);
			let n = 0.125;
			this.setBlockBounds(0.5 - n, 0, 0.5 - n, 0.625, 0.25, 0.625);
		}
		hasItemForm() {
			return !1;
		}
		getStem() {
			return this.crop.equals(G.melon) ? G.melon_stem : G.pumpkin_stem;
		}
		getModel(e) {
			return new V(this.name).rotate(
				(e.getProp(`facing`).horizontalIndex * -Math.PI) / 2 + Math.PI / 2,
				P.Y,
			);
		}
		colorMultiplier(e, t, n) {
			return { r: 224, g: 199, b: 28 };
		}
		onNeighborBlockChange(e, t, n, r) {
			if (!this.canBlockStay(e, t)) {
				e.setAir(t);
				return;
			}
			let i = n.getProp(`facing`);
			e.getBlockState(t.offset(i)).getBlock().equals(this.crop) ||
				e.setBlockState(t, this.getStem().defaultState.withState(`age`, 7), 2);
		}
		getSeedItem() {
			return this.crop.equals(G.pumpkin) ? W.pumpkin_seeds : W.melon_seeds;
		}
		dropBlockAsItemWithChance(t, n, r, i, a) {
			if ((super.dropBlockAsItemWithChance(t, n, r, i, a), t.isServer)) {
				let r = this.getSeedItem();
				for (let i = 0; i < 3; ++i)
					Math.floor(Math.random() * 15) <= 7 &&
						e.spawnAsEntity(t, n, new U(r));
			}
		}
		getItemDropped(e, t) {
			return null;
		}
		getItem(e, t) {
			return this.getSeedItem();
		}
		canBlockStay(e, t) {
			return e.getBlockState(t.down()).getBlock().equals(G.farmland);
		}
	};
function lb(e) {
	let t = W.getItemByName(e);
	return t instanceof jg ? t.rows : 3;
}
var ub = class extends yh {
		constructor(e, t, n) {
			super(n, t), (this.tile = e);
		}
		markDirty() {
			super.markDirty(), this.tile.markDirty();
		}
		isItemValidForSlot(e, t) {
			return t != null && t.item instanceof jg
				? !1
				: super.isItemValidForSlot(e, t);
		}
		isUseableByPlayer(e) {
			return this.tile.isInvalid() ||
				this.tile.world == null ||
				this.tile.world.getTileEntity(this.tile.getPos()) !== this.tile
				? !1
				: this.tile.getDistanceSq(e.pos.x, e.pos.y, e.pos.z) <= 64;
		}
	},
	db = class extends hf {
		constructor() {
			super(),
				(this.name = `backpack`),
				(this.tier = `backpack`),
				(this.customName = null),
				(this.dropOnBreak = !0),
				(this.inventory = new ub(this, lb(`backpack`) * 9, `Backpack`));
		}
		setTier(e) {
			this.tier = e;
			let t = W.getItemByName(e),
				n = this.customName ?? (t ? t.getDisplayName(new U(t)) : `Backpack`);
			this.inventory = new ub(this, lb(e) * 9, n);
		}
		getInventory() {
			return this.inventory;
		}
		loadContentsFromJson(e) {
			let t = Rce(e, this.inventory.getSizeInventory());
			for (let e = 0; e < t.length; e++)
				this.inventory.setInventorySlotContents(e, t[e]);
		}
		contentsToJson() {
			let e = this.inventory.getSizeInventory(),
				t = [];
			for (let n = 0; n < e; n++) t.push(this.inventory.getStackInSlot(n));
			return Lce(t);
		}
		writeToNBT(e) {
			super.writeToNBT(e),
				(e.Tier = M.string(this.tier)),
				this.customName && (e.CustomName = M.string(this.customName));
			let t = this.contentsToJson();
			t.length > 0 && (e[Qm] = M.string(t));
		}
		readFromNBT(e) {
			super.readFromNBT(e),
				(this.customName =
					typeof e.CustomName == `string` ? e.CustomName : null),
				typeof e.Tier == `string` && this.setTier(e.Tier),
				this.loadContentsFromJson(e[Qm]);
		}
	},
	fb = 0.75 / 16,
	pb = 15.25 / 16,
	mb = 2.75 / 16,
	hb = 12 / 16,
	gb = 14.5 / 16,
	_b = class extends Jm {
		constructor(e) {
			super(e, R.solidTransparent, z.cloth),
				this.setBlockBounds(fb, 0, mb, pb, gb, hb),
				(this.lightOpacity = 0),
				(this.defaultState = this.defaultState.withState(`facing`, F.NORTH));
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		getInventoryModel() {
			return new V(this.name).rotate(Math.PI, P.Y);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		getModel(e) {
			return new V(this.name).rotate(
				(e.getProp(`facing`).horizontalIndex * -Math.PI) / 2,
				P.Y,
			);
		}
		setBlockBoundsBasedOnState(e, t) {
			this.setBoundsForFacing(e.getBlockState(t).getProp(`facing`));
		}
		getSelectedBoundingBox(e, t) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getSelectedBoundingBox(e, t)
			);
		}
		getCollisionBoundingBox(e, t, n) {
			return (
				this.setBoundsForFacing(n.getProp(`facing`)),
				super.getCollisionBoundingBox(e, t, n)
			);
		}
		setBoundsForFacing(e) {
			switch (e) {
				case F.SOUTH:
					this.setBlockBounds(1 - pb, 0, 1 - hb, 1 - fb, gb, 1 - mb);
					break;
				case F.WEST:
					this.setBlockBounds(mb, 0, 1 - pb, hb, gb, 1 - fb);
					break;
				case F.EAST:
					this.setBlockBounds(1 - hb, 0, fb, 1 - mb, gb, pb);
					break;
				case F.NORTH:
				default:
					this.setBlockBounds(fb, 0, mb, pb, gb, hb);
					break;
			}
		}
		createNewTileEntity(e) {
			let t = new db();
			return t.setTier(this.name), t;
		}
		onBlockPlacedBy(e, t, n, r, i) {
			super.onBlockPlacedBy(e, t, n, r, i);
			let a = e.getTileEntity(t);
			a instanceof db &&
				((a.customName = i.hasDisplayName() ? i.getDisplayName() : null),
				a.setTier(this.name),
				a.loadContentsFromJson(i.data?.[Qm]));
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			let c = e.getTileEntity(t);
			if (!(c instanceof db)) return !0;
			if (r.sneak) {
				let n = W.getItemByName(this.name);
				if (n != null) {
					let e = new U(n, 1),
						t = c.contentsToJson();
					t.length > 0 && (e.data = { [Qm]: t }),
						c.customName && e.setDisplayName(c.customName),
						r.inventory.addItemStackToInventory(e) && (c.dropOnBreak = !1);
				}
				return e.setBlockState(t, G.air.defaultState, 3), !0;
			}
			return r.displayGUIBackpack(c.getInventory()), !0;
		}
		breakBlock(e, t, n) {
			if (e.isServer) {
				let n = e.getTileEntity(t);
				if (n instanceof db) {
					if (n.dropOnBreak) {
						let r = W.getItemByName(this.name);
						if (r != null) {
							let i = new U(r, 1),
								a = n.contentsToJson();
							a.length > 0 && ((i.data ??= {}), (i.data[Qm] = a)),
								n.customName && i.setDisplayName(n.customName),
								Xp.spawnAsEntity(e, t, i);
						}
					}
					n.invalidate();
				}
			}
			super.breakBlock(e, t, n);
		}
		getItemDropped(e, t) {
			return null;
		}
		useDefaultItemForm() {
			return !1;
		}
	},
	vb = class e {
		static dropInventoryItems(t, n, r) {
			e.func_180174_a(t, n.x, n.y, n.z, r);
		}
		static func_180176_a(t, n, r) {
			e.func_180174_a(t, n.pos.x, n.pos.y, n.pos.z, r);
		}
		static func_180174_a(t, n, r, i, a) {
			if (!(!a || !a.getSizeInventory))
				for (let o = 0; o < a.getSizeInventory(); ++o) {
					let s = a.getStackInSlot(o);
					s != null && e.spawnItemStack(t, n, r, i, s);
				}
		}
		static spawnItemStack(e, t, n, r, i) {
			let a = Math.random() * 0.8 + 0.1,
				o = Math.random() * 0.8 + 0.1,
				s = Math.random() * 0.8 + 0.1;
			for (; i.stackSize > 0; ) {
				let c = Math.floor(Math.random() * 21) + 10;
				c > i.stackSize && (c = i.stackSize), (i.stackSize -= c);
				let l = new kp(e, new U(i.getItem(), c, i.getMetadata()));
				l.setPosition(t + a, n + o, r + s),
					i.hasTagCompound() &&
						l
							.getEntityItem()
							.setTagCompound(N.default.cloneDeep(i.getTagCompound()));
				let u = 0.05;
				(l.motion.x = qt() * u),
					(l.motion.y = qt() * u + 0.2),
					(l.motion.z = qt() * u),
					e.spawnEntityInWorld(l);
			}
		}
	},
	yb = class extends _h {
		constructor(e, t, n) {
			super(),
				(this.lowerChestInventory = t),
				(this.numRows = t.getSizeInventory() / 9),
				t.openInventory(n);
			let r = (this.numRows - 4) * 18;
			for (let e = 0; e < this.numRows; ++e)
				for (let n = 0; n < 9; ++n)
					this.addSlotToContainer(
						this.createStorageSlot(t, n + e * 9, 8 + n * 18, 18 + e * 18),
					);
			this.addPlayerInventorySlots(e, 103 + r);
		}
		createStorageSlot(e, t, n, r) {
			return new gh(e, t, n, r);
		}
		canInteractWith(e) {
			return this.lowerChestInventory.isUseableByPlayer(e);
		}
		transferStackInSlot(e, t) {
			let n = this.numRows * 9;
			return this.transferStackByRegions(
				t,
				e,
				[
					{
						from: 0,
						to: n,
						start: n,
						end: this.inventorySlots.length,
						reverse: !0,
					},
				],
				{ start: 0, end: n },
				!1,
			);
		}
		onContainerClosed(e) {
			super.onContainerClosed(e), this.lowerChestInventory.closeInventory(e);
		}
		getLowerChestInventory() {
			return this.lowerChestInventory;
		}
	},
	bb = class extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `barrel`),
				(this.barrelContents = Array(27)),
				(this.numPlayersUsing = 0),
				(this.ticksSinceSync = 0);
		}
		getSizeInventory() {
			return 27;
		}
		getStackInSlot(e) {
			return this.barrelContents[e];
		}
		decrStackSize(e, t) {
			if (this.barrelContents[e] != null)
				if (this.barrelContents[e].stackSize <= t) {
					let t = this.barrelContents[e];
					return (this.barrelContents[e] = null), this.markDirty(), t;
				} else {
					let n = this.barrelContents[e].splitStack(t);
					return (
						this.barrelContents[e].stackSize == 0 &&
							(this.barrelContents[e] = null),
						this.markDirty(),
						n
					);
				}
			else return null;
		}
		removeStackFromSlot(e) {
			if (this.barrelContents[e] != null) {
				let t = this.barrelContents[e];
				return (this.barrelContents[e] = null), t;
			} else return null;
		}
		setInventorySlotContents(e, t) {
			(this.barrelContents[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.markDirty();
		}
		getName() {
			return this.hasCustomName() ? this.customName : `Barrel`;
		}
		hasCustomName() {
			return this.customName != null && this.customName.length > 0;
		}
		setCustomName(e) {
			this.customName = e;
		}
		writeToNBT(e) {
			super.writeToNBT(e), this.writeItemsToNBT(e, this.barrelContents);
		}
		readFromNBT(e) {
			super.readFromNBT(e), this.readItemsFromNBT(e, this.barrelContents);
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			let t = this.world.getTileEntity(this.pos);
			return t == null
				? !1
				: t.pos.equals(this.pos)
					? e.pos.distanceToSquared(
							new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
						) <= 64
					: !1;
		}
		openInventory(e) {
			e.mode !== Wh.SPECTATOR &&
				(this.numPlayersUsing < 0 && (this.numPlayersUsing = 0),
				++this.numPlayersUsing,
				this.numPlayersUsing === 1 && this.setOpenState(!0));
		}
		closeInventory(e) {
			e.mode !== Wh.SPECTATOR &&
				(--this.numPlayersUsing,
				this.numPlayersUsing <= 0 &&
					((this.numPlayersUsing = 0), this.setOpenState(!1)));
		}
		setOpenState(e) {
			if (this.world == null || !this.world.isServer) return;
			let t = this.world.getBlockState(this.pos);
			t.getBlock().name === this.name &&
				t.getProp(`open`) !== e &&
				(this.world.setBlockState(this.pos, t.withState(`open`, e), 3),
				this.world.playSoundAtPosition(
					e ? `random.chestopen` : `random.chestclosed`,
					0.5,
					Math.random() * 0.1 + 0.9,
					new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
				));
		}
		update() {
			if (
				(++this.ticksSinceSync,
				!(this.world == null || !this.world.isServer) &&
					(this.ticksSinceSync + this.pos.x + this.pos.y + this.pos.z) % 200 ==
						0)
			) {
				if (this.numPlayersUsing !== 0) {
					this.numPlayersUsing = 0;
					for (let e of this.world.getEntitiesInAABBexcluding(
						null,
						new rr(
							new E(this.pos.x - 5, this.pos.y - 5, this.pos.z - 5),
							new E(this.pos.x + 1 + 5, this.pos.y + 1 + 5, this.pos.z + 1 + 5),
						),
					))
						e instanceof pg &&
							e.openContainer instanceof yb &&
							e.openContainer.getLowerChestInventory() === this &&
							++this.numPlayersUsing;
				}
				this.setOpenState(this.numPlayersUsing > 0);
			}
		}
		isItemValidForSlot(e, t) {
			return !0;
		}
		createContainer(e, t) {
			return new yb(e, this, t);
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.barrelContents.length; ++e)
				this.barrelContents[e] = null;
		}
		getContents() {
			return this.barrelContents;
		}
		getGuiID() {
			return `chest`;
		}
	},
	xb = class extends hf {
		constructor(e, t, n, r) {
			super(),
				(this.name = `piston`),
				(this.progress = 0),
				(this.lastProgress = 0),
				(this.collidingEntities = []),
				(this.pistonState = e),
				(this.pistonFacing = t),
				(this.extending = n),
				(this.shouldHeadBeRendered = r);
		}
		getPistonState() {
			return this.pistonState;
		}
		getBlockMetadata() {
			return 0;
		}
		isExtending() {
			return this.extending;
		}
		getFacing() {
			return this.pistonFacing;
		}
		shouldPistonHeadBeRendered() {
			return this.shouldHeadBeRendered;
		}
		getProgress(e) {
			return (
				e > 1 && (e = 1),
				this.lastProgress + (this.progress - this.lastProgress) * e
			);
		}
		getOffsetX(e) {
			return this.extending
				? (this.getProgress(e) - 1) * this.pistonFacing.getFrontOffsetX()
				: (1 - this.getProgress(e)) * this.pistonFacing.getFrontOffsetX();
		}
		getOffsetY(e) {
			return this.extending
				? (this.getProgress(e) - 1) * this.pistonFacing.getFrontOffsetY()
				: (1 - this.getProgress(e)) * this.pistonFacing.getFrontOffsetY();
		}
		getOffsetZ(e) {
			return this.extending
				? (this.getProgress(e) - 1) * this.pistonFacing.getFrontOffsetZ()
				: (1 - this.getProgress(e)) * this.pistonFacing.getFrontOffsetZ();
		}
		launchWithSlimeBlock(e, t) {
			this.extending ? (e = 1 - e) : --e;
			let n = G.moving_piston.getPistonBounds(
				this.world,
				this.pos,
				this.pistonState,
				e,
				this.pistonFacing,
			);
			if (n != null) {
				let e = this.world.getEntitiesWithinAABB(null, n);
				if (e.length > 0) {
					this.collidingEntities = this.collidingEntities.concat(e);
					for (let e of this.collidingEntities)
						if (
							this.pistonState.getBlock().equals(G.slime_block) &&
							this.extending
						)
							switch (this.pistonFacing.getAxis()) {
								case P.X:
									e.motion.x = this.pistonFacing.getFrontOffsetX();
									break;
								case P.Y:
									e.motion.y = this.pistonFacing.getFrontOffsetY();
									break;
								case P.Z:
									e.motion.z = this.pistonFacing.getFrontOffsetZ();
							}
						else
							e.moveEntity(
								t * this.pistonFacing.getFrontOffsetX(),
								t * this.pistonFacing.getFrontOffsetY(),
								t * this.pistonFacing.getFrontOffsetZ(),
							);
					this.collidingEntities.length = 0;
				}
			}
		}
		clearPistonTileEntity(e = !0) {
			this.lastProgress < 1 &&
				this.world != null &&
				((this.lastProgress = this.progress = 1),
				this.world.removeTileEntity(this.pos),
				this.invalidate(),
				this.world.getBlockState(this.pos).getBlock().equals(G.moving_piston) &&
					(this.world.setBlockState(this.pos, this.pistonState, e ? 3 : 1),
					this.world.notifyBlockOfStateChange(
						this.pos,
						this.pistonState.getBlock(),
					),
					this.pistonState
						.getBlock()
						.onBlockMovedByPiston(this.world, this.pos, this.pistonState)));
		}
		update() {
			(this.lastProgress = this.progress),
				this.lastProgress >= 1
					? (this.launchWithSlimeBlock(1, 0.25),
						this.world.removeTileEntity(this.pos),
						this.invalidate(),
						this.world
							.getBlockState(this.pos)
							.getBlock()
							.equals(G.moving_piston) &&
							(this.world.setBlockState(this.pos, this.pistonState, 3),
							this.world.notifyBlockOfStateChange(
								this.pos,
								this.pistonState.getBlock(),
							),
							this.pistonState
								.getBlock()
								.onBlockMovedByPiston(this.world, this.pos, this.pistonState)))
					: ((this.progress += 0.5),
						this.progress >= 1 && (this.progress = 1),
						this.extending &&
							this.launchWithSlimeBlock(
								this.progress,
								this.progress - this.lastProgress + 0.0625,
							));
		}
	},
	Sb = class {
		constructor(e, t, n, r) {
			(this.toMove = []),
				(this.toDestroy = []),
				(this.world = e),
				(this.pistonPos = t),
				r
					? ((this.moveDirection = n), (this.blockToMove = t.offset(n)))
					: ((this.moveDirection = n.getOpposite()),
						(this.blockToMove = t.offset(n, 2)));
		}
		canMove() {
			(this.toMove.length = 0), (this.toDestroy.length = 0);
			let e = this.world.getBlockState(this.blockToMove).getBlock();
			if (!wb.canPush(e, this.world, this.blockToMove, this.moveDirection, !1))
				return e.getMobilityFlag() == 1
					? (this.toDestroy.push(this.blockToMove), !0)
					: !1;
			if (this.func_177251_a(this.blockToMove)) {
				for (let e = 0; e < this.toMove.length; ++e) {
					let t = this.toMove[e];
					if (
						this.world.getBlockState(t).getBlock().equals(G.slime_block) &&
						!this.func_177250_b(t)
					)
						return !1;
				}
				return !0;
			} else return !1;
		}
		func_177251_a(e) {
			let t = this.world.getBlockState(e).getBlock(),
				n = !1;
			for (let t = 0; t < this.toMove.length; ++t)
				if (this.toMove[t].equals(e)) {
					n = !0;
					break;
				}
			if (
				t.isAir() ||
				!wb.canPush(t, this.world, e, this.moveDirection, !1) ||
				e.equals(this.pistonPos) ||
				n
			)
				return !0;
			{
				let n = 1;
				if (n + this.toMove.length > 12) return !1;
				{
					for (; t.equals(G.slime_block); ) {
						let r = e.offset(this.moveDirection.getOpposite(), n);
						if (
							((t = this.world.getBlockState(r).getBlock()),
							t.isAir() ||
								!wb.canPush(t, this.world, r, this.moveDirection, !1) ||
								r.equals(this.pistonPos))
						)
							break;
						if ((++n, n + this.toMove.length > 12)) return !1;
					}
					let r = 0;
					for (let t = n - 1; t >= 0; --t)
						this.toMove.push(e.offset(this.moveDirection.getOpposite(), t)),
							++r;
					let i = 1;
					for (;;) {
						let n = e.offset(this.moveDirection, i),
							a = this.toMove.indexOf(n);
						if (a > -1) {
							this.func_177255_a(r, a);
							for (let e = 0; e <= a + r; ++e) {
								let t = this.toMove[e];
								if (
									this.world
										.getBlockState(t)
										.getBlock()
										.equals(G.slime_block) &&
									!this.func_177250_b(t)
								)
									return !1;
							}
							return !0;
						}
						if (((t = this.world.getBlockState(n).getBlock()), t.isAir()))
							return !0;
						if (
							!wb.canPush(t, this.world, n, this.moveDirection, !0) ||
							n.equals(this.pistonPos)
						)
							return !1;
						if (t.getMobilityFlag() == 1) return this.toDestroy.push(n), !0;
						if (this.toMove.length >= 12) return !1;
						this.toMove.push(n), ++r, ++i;
					}
				}
			}
		}
		func_177255_a(e, t) {
			let n = [],
				r = [],
				i = [];
			(n = n.concat(this.toMove.splice(0, t))),
				(r = r.concat(
					this.toMove.splice(this.toMove.length - e, this.toMove.length),
				)),
				(i = i.concat(this.toMove.splice(t, this.toMove.length - e))),
				(this.toMove.length = 0),
				(this.toMove = this.toMove.concat(n)),
				(this.toMove = this.toMove.concat(r)),
				(this.toMove = this.toMove.concat(i));
		}
		func_177250_b(e) {
			for (let t of F.VALUES)
				if (
					t.getAxis() != this.moveDirection.getAxis() &&
					!this.func_177251_a(e.offset(t))
				)
					return !1;
			return !0;
		}
		getBlocksToMove() {
			return this.toMove;
		}
		getBlocksToDestroy() {
			return this.toDestroy;
		}
	},
	Cb = (function (e) {
		return (e.DEFAULT = `normal`), (e.STICKY = `sticky`), e;
	})({}),
	spe = class extends Xp {
		constructor(e) {
			super(e, R.circuits, z.piston);
		}
		getModel(e) {
			let t = e.getProp(`short`),
				n = e.getProp(`type`),
				r = e.getProp(`facing`),
				i = new V(
					`piston_head${t ? `_short` : ``}${n == `sticky` ? `_sticky` : ``}`,
				);
			switch (r) {
				case F.DOWN:
					return i.rotate(-Math.PI / 2, P.X);
				case F.UP:
					return i.rotate(Math.PI / 2, P.X);
				case F.NORTH:
					return i;
				case F.SOUTH:
					return i.rotate(Math.PI, P.Y);
				case F.WEST:
					return i.rotate(-Math.PI / 2, P.Y);
				case F.EAST:
					return i.rotate(Math.PI / 2, P.Y);
			}
		}
		hasItemForm() {
			return !1;
		}
		onBlockHarvested(e, t, n, r) {
			if (r.abilities.creative) {
				let r = n.getProp(`facing`);
				if (r != null) {
					let n = t.offset(r.getOpposite()),
						i = e.getBlockState(n).getBlock();
					(i.equals(G.piston) || i.equals(G.sticky_piston)) && e.setAir(n);
				}
			}
			super.onBlockHarvested(e, t, n, r);
		}
		breakBlock(e, t, n) {
			super.breakBlock(e, t, n);
			let r = n.getProp(`facing`).getOpposite();
			t = t.offset(r);
			let i = e.getBlockState(t);
			(i.getBlock().equals(G.piston) || i.getBlock().equals(G.sticky_piston)) &&
				i.getProp(`extended`) &&
				e.setAir(t);
		}
		canPlaceBlockAt(e, t) {
			return !1;
		}
		canPlaceBlockOnSide(e, t, n) {
			return !1;
		}
		quantityDropped() {
			return 0;
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			this.applyHeadBounds(n),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.applyCoreBounds(n),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(0, 0, 0, 1, 1, 1);
		}
		applyCoreBounds(e) {
			switch (e.getProp(`facing`)) {
				case F.DOWN:
					this.setBlockBounds(0.375, 0.25, 0.375, 0.625, 1, 0.625);
					break;
				case F.UP:
					this.setBlockBounds(0.375, 0, 0.375, 0.625, 0.75, 0.625);
					break;
				case F.NORTH:
					this.setBlockBounds(0.25, 0.375, 0.25, 0.75, 0.625, 1);
					break;
				case F.SOUTH:
					this.setBlockBounds(0.25, 0.375, 0, 0.75, 0.625, 0.75);
					break;
				case F.WEST:
					this.setBlockBounds(0.375, 0.25, 0.25, 0.625, 0.75, 1);
					break;
				case F.EAST:
					this.setBlockBounds(0, 0.375, 0.25, 0.75, 0.625, 0.75);
			}
		}
		setBlockBoundsBasedOnState(e, t) {
			this.applyHeadBounds(e.getBlockState(t));
		}
		applyHeadBounds(e) {
			let t = e.getProp(`facing`);
			if (t != null)
				switch (t) {
					case F.DOWN:
						this.setBlockBounds(0, 0, 0, 1, 0.25, 1);
						break;
					case F.UP:
						this.setBlockBounds(0, 0.75, 0, 1, 1, 1);
						break;
					case F.NORTH:
						this.setBlockBounds(0, 0, 0, 1, 1, 0.25);
						break;
					case F.SOUTH:
						this.setBlockBounds(0, 0, 0.75, 1, 1, 1);
						break;
					case F.WEST:
						this.setBlockBounds(0, 0, 0, 0.25, 1, 1);
						break;
					case F.EAST:
						this.setBlockBounds(0.75, 0, 0, 1, 1, 1);
				}
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = n.getProp(`facing`),
				a = t.offset(i.getOpposite()),
				o = e.getBlockState(a);
			!o.getBlock().equals(G.piston) && !o.getBlock().equals(G.sticky_piston)
				? e.setAir(t)
				: o.getBlock().onNeighborBlockChange(e, a, o, r);
		}
		shouldSideBeRendered(e, t, n) {
			return !0;
		}
		static getFacing(e) {
			let t = e & 7;
			return t > 5 ? null : F.getFront(t);
		}
	},
	wb = class e extends Xp {
		constructor(e, t) {
			super(e, R.circuits, z.piston), (this.name = e), (this.isSticky = t);
		}
		getModel(e) {
			let t = e.getProp(`facing`),
				n = e.getProp(`extended`),
				r;
			switch (
				((r = n
					? new V(`piston_base`)
					: this.isSticky
						? new V(`sticky_piston`)
						: new V(`piston`)),
				t)
			) {
				case F.DOWN:
					return r.rotate(-Math.PI / 2, P.X);
				case F.UP:
					return r.rotate(Math.PI / 2, P.X);
				case F.NORTH:
					return r;
				case F.SOUTH:
					return r.rotate(Math.PI, P.Y);
				case F.WEST:
					return r.rotate(-Math.PI / 2, P.Y);
				case F.EAST:
					return r.rotate(Math.PI / 2, P.Y);
			}
		}
		onBlockPlacedBy(t, n, r, i, a) {
			t.setBlockState(
				n,
				r.withState(`facing`, e.getFacingFromEntity(t, n, i)),
				2,
			),
				t.isServer && this.checkForMove(t, n, r);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.isServer && this.checkForMove(e, t, n);
		}
		onBlockAdded(e, t, n) {
			e.isServer && e.getTileEntity(t) == null && this.checkForMove(e, t, n);
		}
		getStateForPlacement(t, n, r, i, a, o, s, c) {
			return this.defaultState
				.withState(`facing`, e.getFacingFromEntity(t, n, c))
				.withState(`extended`, !1);
		}
		checkForMove(e, t, n) {
			if (!e.isRedstoneEnabled()) return;
			let r = n.getProp(`facing`),
				i = this.shouldBeExtended(e, t, r);
			i && !n.getProp(`extended`)
				? new Sb(e, t, r, !0).canMove() &&
					e.addBlockEvent(t, this, 0, r.getIndex())
				: !i &&
					n.getProp(`extended`) &&
					(e.setBlockState(t, n.withState(`extended`, !1), 2),
					e.addBlockEvent(t, this, 1, r.getIndex()));
		}
		shouldBeExtended(e, t, n) {
			for (let r of F.VALUES)
				if (r != n && e.isSidePowered(t.offset(r), r)) return !0;
			if (e.isSidePowered(t, F.DOWN)) return !0;
			{
				let n = t.up();
				for (let t of F.VALUES)
					if (t != F.DOWN && e.isSidePowered(n.offset(t), t)) return !0;
				return !1;
			}
		}
		onBlockEventReceived(t, n, r, i, a) {
			let o = r.getProp(`facing`);
			if (!o) return !1;
			if (t.isServer) {
				let e = this.shouldBeExtended(t, n, o);
				if (e && i == 1)
					return t.setBlockState(n, r.withState(`extended`, !0), 2), !1;
				if (!e && i == 0) return !1;
			}
			if (i == 0) {
				if (!this.doMove(t, n, o, !0)) return !1;
				t.setBlockState(n, r.withState(`extended`, !0), 2),
					t.playSoundAtPosition(
						`tile.piston.out`,
						0.5,
						Math.random() * 0.25 + 0.6,
						new E(n.x + 0.5, n.y + 0.5, n.y + 0.5),
					);
			} else if (i == 1) {
				let r = t.getTileEntity(n.offset(o));
				if (
					(r instanceof xb && r.clearPistonTileEntity(!1),
					t.setBlockState(
						n,
						G.moving_piston.defaultState
							.withState(`facing`, o)
							.withState(`type`, this.isSticky ? Cb.STICKY : Cb.DEFAULT),
						3,
					),
					t.setTileEntity(n, new xb(this.getStateFromMeta(a), o, !1, !0)),
					this.isSticky)
				) {
					let r = n.add(
							o.getFrontOffsetX() * 2,
							o.getFrontOffsetY() * 2,
							o.getFrontOffsetZ() * 2,
						),
						i = t.getBlockState(r).getBlock(),
						a = !1;
					if (i.equals(G.moving_piston)) {
						let e = t.getTileEntity(r);
						if (e instanceof xb) {
							let t = e;
							t.getFacing() == o &&
								t.isExtending() &&
								(t.clearPistonTileEntity(!1), (a = !0));
						}
					}
					!a &&
						!i.isAir() &&
						e.canPush(i, t, r, o.getOpposite(), !1) &&
						(i.getMobilityFlag() == 0 ||
							i.equals(G.piston) ||
							i.equals(G.sticky_piston)) &&
						this.doMove(t, n, o, !1);
				} else t.setAir(n.offset(o));
				t.playSoundAtPosition(
					`tile.piston.in`,
					0.5,
					Math.random() * 0.15 + 0.6,
					new E(n.x + 0.5, n.y + 0.5, n.y + 0.5),
				);
			}
			return !0;
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = e.getBlockState(t);
			if (n.getBlock().equals(this) && n.getProp(`extended`)) {
				let e = n.getProp(`facing`);
				if (e != null)
					switch (e) {
						case F.DOWN:
							this.setBlockBounds(0, 0.25, 0, 1, 1, 1);
							break;
						case F.UP:
							this.setBlockBounds(0, 0, 0, 1, 0.75, 1);
							break;
						case F.NORTH:
							this.setBlockBounds(0, 0, 0.25, 1, 1, 1);
							break;
						case F.SOUTH:
							this.setBlockBounds(0, 0, 0, 1, 1, 0.75);
							break;
						case F.WEST:
							this.setBlockBounds(0.25, 0, 0, 1, 1, 1);
							break;
						case F.EAST:
							this.setBlockBounds(0, 0, 0, 0.75, 1, 1);
					}
			} else this.setBlockBounds(0, 0, 0, 1, 1, 1);
		}
		setBlockBoundsForItemRender() {
			this.setBlockBounds(0, 0, 0, 1, 1, 1);
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			this.setBlockBounds(0, 0, 0, 1, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a);
		}
		getCollisionBoundingBox(e, t, n) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getCollisionBoundingBox(e, t, n)
			);
		}
		static getFacing(e) {
			let t = e & 7;
			return t > 5 ? null : F.getFront(t);
		}
		static getFacingFromEntity(e, t, n) {
			if (Math.abs(n.pos.x - t.x) < 2 && Math.abs(n.pos.z - t.z) < 2) {
				let e = n.pos.y + n.getEyeHeight();
				if (e - t.y > 2) return F.UP;
				if (t.y - e > 0) return F.DOWN;
			}
			return n.getHorizontalDirection().getOpposite();
		}
		static canPush(e, t, n, r, i) {
			if (e.equals(G.obsidian)) return !1;
			if (n.y >= 0 && (r != F.DOWN || n.y != 0))
				if (n.y <= 255 && (r != F.UP || n.y != 255)) {
					if (!e.equals(G.piston) && !e.equals(G.sticky_piston)) {
						if (e.hardness == -1 || e.getMobilityFlag() == 2) return !1;
						if (e.getMobilityFlag() == 1) return !!i;
					} else if (t.getBlockState(n).getProp(`extended`)) return !1;
					return e.createNewTileEntity === void 0;
				} else return !1;
			else return !1;
		}
		doMove(e, t, n, r) {
			r || e.setAir(t.offset(n));
			let i = new Sb(e, t, n, r),
				a = i.getBlocksToMove(),
				o = i.getBlocksToDestroy();
			if (i.canMove()) {
				let i = a.length + o.length,
					s = Array(i),
					c = r ? n : n.getOpposite();
				for (let t = o.length - 1; t >= 0; --t) {
					let n = o[t],
						r = e.getBlockState(n).getBlock();
					e.setAir(n), --i, (s[i] = r);
				}
				for (let t = a.length - 1; t >= 0; --t) {
					let o = a[t],
						l = e.getBlockState(o),
						u = l.getBlock();
					u.getMetaFromState(l),
						e.setAir(o, 1),
						(o = o.offset(c)),
						e.setBlockState(
							o,
							G.moving_piston.defaultState.withState(`facing`, n),
							4,
						),
						e.setTileEntity(o, new xb(l, n, r, !1)),
						--i,
						(s[i] = u);
				}
				let l = t.offset(n);
				if (r) {
					let t = this.isSticky ? Cb.STICKY : Cb.DEFAULT,
						r = G.piston_head.defaultState
							.withState(`facing`, n)
							.withState(`type`, t),
						i = G.moving_piston.defaultState
							.withState(`facing`, n)
							.withState(`type`, this.isSticky ? Cb.STICKY : Cb.DEFAULT);
					e.setBlockState(l, i, 4), e.setTileEntity(l, new xb(r, n, !0, !1));
				}
				for (let t = o.length - 1; t >= 0; --t)
					e.notifyNeighborsOfStateChange(o[t], s[i++]);
				for (let t = a.length - 1; t >= 0; --t)
					e.notifyNeighborsOfStateChange(a[t], s[i++]);
				return (
					r &&
						(e.notifyNeighborsOfStateChange(l, G.piston_head),
						e.notifyNeighborsOfStateChange(t, this)),
					!0
				);
			} else return !1;
		}
		getStateForEntityRender(e) {
			return this.defaultState.withState(`facing`, F.UP);
		}
		getStateFromMeta(t) {
			return this.defaultState
				.withState(`facing`, e.getFacing(t))
				.withState(`extended`, (t & 8) > 0);
		}
		getMetaFromState(e) {
			let t = 0;
			return (
				(t |= e.getProp(`facing`).getIndex()),
				e.getProp(`extended`) && (t |= 8),
				t
			);
		}
		showInCreativeMenu(e = !1) {
			return e;
		}
		getInventoryModel() {
			return new V(this.name).rotate(Math.PI / 2, P.Y);
		}
	},
	cpe = class extends Jm {
		constructor() {
			super(`barrel`, R.wood, z.wood),
				(this.defaultState = this.defaultState
					.withState(`facing`, F.UP)
					.withState(`open`, !1));
		}
		getModel(e) {
			let t = new V(e.getProp(`open`) ? `barrel_open` : `barrel`);
			switch (e.getProp(`facing`)) {
				case F.UP:
					return t;
				case F.DOWN:
					return t.rotate(Math.PI, P.X);
				case F.NORTH:
					return t.rotate(-Math.PI / 2, P.X);
				case F.SOUTH:
					return t.rotate(Math.PI / 2, P.X);
				case F.WEST:
					return t.rotate(Math.PI / 2, P.Z);
				case F.EAST:
					return t.rotate(-Math.PI / 2, P.Z);
				default:
					return t;
			}
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState
				.withState(`facing`, wb.getFacingFromEntity(e, t, s))
				.withState(`open`, !1);
		}
		onBlockPlacedBy(e, t, n, r, i) {
			if (
				(e.setBlockState(
					t,
					n.withState(`facing`, wb.getFacingFromEntity(e, t, r)),
					2,
				),
				i.hasDisplayName())
			) {
				let n = e.getTileEntity(t);
				n instanceof bb && n.setCustomName(i.getDisplayName());
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			let c = e.getTileEntity(t);
			return c instanceof bb && r.displayGUIChest(c), !0;
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof bb &&
				(vb.dropInventoryItems(e, t, r),
				e.updateComparatorOutputLevel(t, this)),
				super.breakBlock(e, t, n);
		}
		createNewTileEntity(e) {
			return new bb();
		}
		getStateForEntityRender(e) {
			return this.defaultState.withState(`facing`, F.UP);
		}
		getStateFromMeta(e) {
			return this.defaultState
				.withState(`facing`, F.getFront(e & 7))
				.withState(`open`, (e & 8) > 0);
		}
		getMetaFromState(e) {
			let t = e.getProp(`facing`).getIndex();
			return e.getProp(`open`) && (t |= 8), t;
		}
		hasComparatorInputOverride() {
			return !0;
		}
		getComparatorInputOverride(e, t) {
			let n = e.getTileEntity(t);
			return n == null ? 0 : _h.calcRedstone(n);
		}
	},
	lpe = class extends gh {
		isItemValid(e) {
			return !Op(e);
		}
	},
	Tb = class extends yb {
		createStorageSlot(e, t, n, r) {
			return new lpe(e, t, n, r);
		}
	},
	Eb = 0.1,
	Db = class e extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `shulker_box`),
				(this.contents = Array(27)),
				(this.customName = null),
				(this.numPlayersUsing = 0),
				(this.progress = 0),
				(this.prevProgress = 0),
				(this.dropOnBreak = !0),
				(this.ticksSinceSync = 0),
				(this.ticksSinceRecount = 0);
		}
		static {
			this.OPEN_SYNC_TICKS = 20;
		}
		static {
			this.CLOSED_SYNC_TICKS = 400;
		}
		update() {
			if (this.world?.isServer) {
				++this.ticksSinceRecount >= 200 &&
					((this.ticksSinceRecount = 0),
					this.numPlayersUsing !== 0 && this.recountViewers());
				let t =
					this.numPlayersUsing > 0 ? e.OPEN_SYNC_TICKS : e.CLOSED_SYNC_TICKS;
				++this.ticksSinceSync >= t &&
					((this.ticksSinceSync = 0), this.sendViewers());
			}
			this.stepLid();
		}
		recountViewers() {
			let e = 0;
			for (let t of this.world.playersIterator())
				t.openContainer instanceof Tb &&
					t.openContainer.getLowerChestInventory() === this &&
					e++;
			e !== this.numPlayersUsing &&
				((this.numPlayersUsing = e), this.sendViewers());
		}
		stepLid() {
			(this.prevProgress = this.progress),
				this.numPlayersUsing > 0
					? (this.progress = Math.min(1, this.progress + Eb))
					: (this.progress = Math.max(0, this.progress - Eb));
		}
		getProgress(e) {
			return this.prevProgress + (this.progress - this.prevProgress) * e;
		}
		receiveClientEvent(e, t) {
			return e === 1
				? ((this.numPlayersUsing = Math.max(0, t)), !0)
				: super.receiveClientEvent(e, t);
		}
		sendViewers() {
			if (this.world == null || !this.world.isServer) return;
			let e = this.world.getBlockState(this.pos).getBlock();
			this.world.addBlockEvent(this.pos, e, 1, this.numPlayersUsing);
		}
		playSound(e) {
			this.world == null ||
				!this.world.isServer ||
				this.world.playSoundAtPosition(
					e ? `random.chestopen` : `random.chestclosed`,
					0.5,
					Math.random() * 0.1 + 0.9,
					new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
				);
		}
		openInventory(e) {
			e.mode !== Wh.SPECTATOR &&
				(this.numPlayersUsing < 0 && (this.numPlayersUsing = 0),
				++this.numPlayersUsing,
				this.numPlayersUsing === 1 && this.playSound(!0),
				this.sendViewers());
		}
		closeInventory(e) {
			e.mode !== Wh.SPECTATOR &&
				((this.numPlayersUsing = Math.max(0, this.numPlayersUsing - 1)),
				this.numPlayersUsing === 0 && this.playSound(!1),
				this.sendViewers());
		}
		getSizeInventory() {
			return 27;
		}
		getStackInSlot(e) {
			return this.contents[e];
		}
		decrStackSize(e, t) {
			let n = this.contents[e];
			if (n == null) return null;
			if (n.stackSize <= t)
				return (this.contents[e] = null), this.markDirty(), n;
			let r = n.splitStack(t);
			return n.stackSize == 0 && (this.contents[e] = null), this.markDirty(), r;
		}
		removeStackFromSlot(e) {
			let t = this.contents[e];
			return (this.contents[e] = null), t ?? null;
		}
		setInventorySlotContents(e, t) {
			(this.contents[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.markDirty();
		}
		getName() {
			return this.hasCustomName() ? this.customName : `Shulker Box`;
		}
		hasCustomName() {
			return this.customName != null && this.customName.length > 0;
		}
		setCustomName(e) {
			this.customName = e;
		}
		getCustomName() {
			return this.customName;
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			return this.isInvalid() ||
				this.world == null ||
				this.world.getTileEntity(this.pos) !== this
				? !1
				: this.getDistanceSq(e.pos.x, e.pos.y, e.pos.z) <= 64;
		}
		isItemValidForSlot(e, t) {
			return !Op(t);
		}
		createContainer(e, t) {
			return new Tb(e, this, t);
		}
		getGuiID() {
			return `chest`;
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.contents.length; ++e) this.contents[e] = null;
		}
		getContents() {
			return this.contents;
		}
		isEmpty() {
			return this.contents.every((e) => e == null || e.stackSize <= 0);
		}
		writeToNBT(e) {
			super.writeToNBT(e), this.writeItemsToNBT(e, this.contents);
		}
		readFromNBT(e) {
			super.readFromNBT(e), this.readItemsFromNBT(e, this.contents);
		}
	};
function Ob(e, t) {
	switch (t) {
		case F.DOWN:
			return e.rotate(Math.PI, P.X);
		case F.NORTH:
			return e.rotate(-Math.PI / 2, P.X);
		case F.SOUTH:
			return e.rotate(Math.PI / 2, P.X);
		case F.WEST:
			return e.rotate(Math.PI / 2, P.Z);
		case F.EAST:
			return e.rotate(-Math.PI / 2, P.Z);
		case F.UP:
		default:
			return e;
	}
}
var kb = class e extends Jm {
		constructor(e) {
			super(e, R.clay, z.stone),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				(this.lightOpacity = 0),
				(this.defaultState = this.defaultState.withState(`facing`, F.UP));
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		getModel(e) {
			return Ob(
				new V(`template_shulker_box_base`, { all: this.name }),
				e.getProp(`facing`),
			);
		}
		getLidModel(e) {
			return Ob(new V(`template_shulker_box_lid`, { all: this.name }), e);
		}
		getInventoryModel() {
			return new V(this.name);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(`facing`, n ?? F.UP);
		}
		onBlockPlacedBy(e, t, n, r, i) {
			if (i.hasDisplayName()) {
				let n = e.getTileEntity(t);
				n instanceof Db && n.setCustomName(i.getDisplayName());
			}
		}
		static lidBlocked(e, t, n) {
			let r = n.getProp(`facing`) ?? F.UP;
			return e.getBlockState(t.offset(r)).getBlock().opaqueCube;
		}
		onBlockActivated(t, n, r, i, a, o, s, c) {
			if (t.isClient) return !0;
			let l = t.getTileEntity(n);
			return (
				!(l instanceof Db) ||
					(l.progress === 0 &&
						l.numPlayersUsing === 0 &&
						e.lidBlocked(t, n, r)) ||
					i.displayGUIChest(l),
				!0
			);
		}
		onBlockHarvested(e, t, n, r) {
			let i = e.getTileEntity(t);
			i instanceof Db &&
				r.abilities.creative &&
				i.isEmpty() &&
				(i.dropOnBreak = !1),
				super.onBlockHarvested(e, t, n, r);
		}
		breakBlock(t, n, r) {
			if (t.isServer) {
				let r = t.getChunk(n)?.chunkTileEntityMap.get(n);
				if (r instanceof Db)
					r.dropOnBreak && e.dropWithContents(t, n, this, r),
						r.clear(),
						r.invalidate(),
						t.updateComparatorOutputLevel(n, this);
				else if (r == null) {
					let e = W.getItemByName(this.name);
					e != null && Xp.spawnAsEntity(t, n, new U(e, 1));
				}
			}
			super.breakBlock(t, n, r);
		}
		static dropWithContents(e, t, n, r) {
			let i = W.getItemByName(n.name);
			if (i == null) {
				vb.dropInventoryItems(e, t, r);
				return;
			}
			let a = new U(i, 1);
			if (!r.isEmpty()) {
				let n = rm(r);
				n == null
					? vb.dropInventoryItems(e, t, r)
					: (a.data = { ...(a.data ?? {}), BlockEntityTag: n });
			}
			let o = r.getCustomName();
			o && a.setDisplayName(o), Xp.spawnAsEntity(e, t, a);
		}
		getItemDropped(e, t) {
			return null;
		}
		createNewTileEntity(e) {
			return new Db();
		}
		getLoadTickDelay(e, t, n) {
			return 1;
		}
		updateTick(e, t, n) {
			if (!e.isServer) return;
			let r = e.getChunk(t);
			r == null ||
				r.chunkTileEntityMap.get(t) != null ||
				(e.setTileEntity(t, this.createNewTileEntity(e)),
				e.addBlockEvent(t, this, 1, 0));
		}
		onBlockEventReceived(e, t, n, r, i) {
			if (e.isClient && r === 1) {
				let n = e.getChunk(t);
				n != null &&
					n.chunkTileEntityMap.get(t) == null &&
					e.setTileEntity(t, this.createNewTileEntity(e));
			}
			return super.onBlockEventReceived(e, t, n, r, i);
		}
		getStateForEntityRender(e) {
			return this.defaultState;
		}
		hasComparatorInputOverride() {
			return !0;
		}
		getComparatorInputOverride(e, t) {
			let n = e.getTileEntity(t);
			return n == null ? 0 : _h.calcRedstone(n);
		}
	},
	upe = class extends Xp {
		constructor() {
			super(`barrier`, R.barrier, z.stone), (this.lightOpacity = 0);
		}
		getItemTexture() {
			return `barrier`;
		}
		getRenderType() {
			return Yp.NO_RENDER;
		}
		getAmbientOcclusionLightValue() {
			return 1;
		}
		getQuantityDrop(e, t) {
			return 0;
		}
		showInCreativeMenu() {
			return !1;
		}
	},
	Ab = class e extends sb {
		constructor(e) {
			super(e),
				(this.needsRandomTick = !0),
				this.setBlockBounds(0.1, 0, 0.1, 0.9, 0.25, 0.9);
		}
		hasItemForm() {
			return !1;
		}
		getModel(e) {
			let t = e.getProp(`age`),
				n = this.name === `wheat` ? t : Math.floor(t / 2);
			return new V(`${this.name}_stage${n}`);
		}
		canPlaceBlockOn(e) {
			return e == G.farmland;
		}
		updateTick(t, n, r) {
			super.updateTick(t, n, r);
			{
				let i = r.getProp(`age`);
				if (i < 7) {
					let a = e.getGrowthChance(this, t, n);
					Math.floor(Math.random() * (25 / a + 1)) == 0 &&
						t.setBlockState(n, r.withState(`age`, i + 1), 2);
				}
			}
		}
		grow(e, t, n) {
			let r = n.getProp(`age`) + Math.floor(Math.random() * 4) + 2;
			r > 7 && (r = 7), e.setBlockState(t, n.withState(`age`, r), 2);
		}
		static getGrowthChance(e, t, n) {
			let r = 1,
				i = n.down();
			for (let e = -1; e <= 1; ++e)
				for (let n = -1; n <= 1; ++n) {
					let a = 0,
						o = t.getBlockState(i.add(e, 0, n));
					o.getBlock().equals(G.farmland) &&
						((a = 1), o.getProp(`moisture`) > 0 && (a = 3)),
						(e != 0 || n != 0) && (a /= 4),
						(r += a);
				}
			let a = n.north(),
				o = n.south(),
				s = n.west(),
				c = n.east(),
				l =
					e.equals(t.getBlockState(s).getBlock()) ||
					e.equals(t.getBlockState(c).getBlock()),
				u =
					e.equals(t.getBlockState(a).getBlock()) ||
					e.equals(t.getBlockState(o).getBlock());
			return (
				((l && u) ||
					e.equals(t.getBlockState(s.north()).getBlock()) ||
					e.equals(t.getBlockState(c.north()).getBlock()) ||
					e.equals(t.getBlockState(c.south()).getBlock()) ||
					e.equals(t.getBlockState(s.south()).getBlock())) &&
					(r /= 2),
				r
			);
		}
		canBlockStay(e, t) {
			return this.canPlaceBlockOn(e.getBlockState(t.down()).getBlock());
		}
		getSeed() {
			return W.wheat_seeds;
		}
		getCrop() {
			return W.wheat;
		}
		dropBlockAsItemWithChance(t, n, r, i, a) {
			if ((super.dropBlockAsItemWithChance(t, n, r, i, 0), t.isServer)) {
				let i = r.getProp(`age`);
				if (i >= 7) {
					let r = 3 + a;
					for (let a = 0; a < r; ++a)
						Math.floor(Math.random() * 15) <= i &&
							e.spawnAsEntity(t, n, new U(this.getSeed(), 1, 0));
				}
			}
		}
		getItemDropped(e, t) {
			return e.getProp(`age`) == 7 ? this.getCrop() : this.getSeed();
		}
		getQuantityDrop(e, t) {
			return 1;
		}
		getItem(e, t) {
			return this.getSeed();
		}
		canGrow(e, t, n, r) {
			return n.getProp(`age`) < 7;
		}
		canUseBonemeal(e, t, n) {
			return !0;
		}
		getStateFromMeta(e) {
			return this.defaultState.withState(`age`, e);
		}
		getMetaFromState(e) {
			return e.getProp(`age`);
		}
	},
	jb = 3,
	dpe = class e extends Ab {
		constructor() {
			super(`beetroots`);
		}
		getModel(e) {
			return new V(`beetroots_stage${e.getProp(`age`)}`);
		}
		getSeed() {
			return W.beetroot_seeds;
		}
		getCrop() {
			return W.beetroot;
		}
		updateTick(e, t, n) {
			if (!this.canBlockStay(e, t)) {
				e.setAir(t);
				return;
			}
			let r = n.getProp(`age`);
			if (r < jb) {
				let i = Ab.getGrowthChance(this, e, t);
				Math.floor(Math.random() * (25 / i + 1)) == 0 &&
					e.setBlockState(t, n.withState(`age`, r + 1), 2);
			}
		}
		grow(e, t, n) {
			let r = n.getProp(`age`) + Math.floor(Math.random() * 2) + 1;
			r > jb && (r = jb), e.setBlockState(t, n.withState(`age`, r), 2);
		}
		canGrow(e, t, n, r) {
			return n.getProp(`age`) < jb;
		}
		getItemDropped(e, t) {
			return e.getProp(`age`) >= jb ? this.getCrop() : this.getSeed();
		}
		dropBlockAsItemWithChance(t, n, r, i, a) {
			if (
				(super.dropBlockAsItemWithChance(t, n, r, i, 0),
				t.isServer && r.getProp(`age`) >= jb)
			) {
				let i = 3 + a;
				for (let a = 0; a < i; ++a)
					Math.floor(Math.random() * 15) <= r.getProp(`age`) &&
						e.spawnAsEntity(t, n, new U(this.getSeed(), 1, 0));
			}
		}
	},
	fpe = class extends Xp {
		constructor() {
			super(`bookshelf`, R.wood, z.wood);
		}
		getItemDropped() {
			return W.book;
		}
		getQuantityDrop(e, t) {
			return 3;
		}
	},
	Mb = class e extends Xp {
		static {
			this.FACE = new Gp(`face`, [`floor`, `wall`, `ceiling`]);
		}
		static {
			this.FACING = new Wp(`facing`, F.VALUES);
		}
		static {
			this.POWERED = new Up(`powered`);
		}
		constructor(e, t) {
			super(e, R.circuits, t ? z.wood : z.stone), (this.wooden = t);
		}
		getModel(e) {
			let t = e.getProp(`powered`),
				n = new V(`${this.name}${t ? `_pressed` : ``}`),
				r = e.getProp(`face`),
				i = e.getProp(`facing`);
			switch (r) {
				case `floor`:
					switch (i.getAxis()) {
						case P.X:
							return n.rotate(Math.PI / 2, P.Y);
						case P.Z:
						default:
							return n;
					}
					break;
				case `wall`:
					switch (i) {
						case F.EAST:
							return n.rotate(-Math.PI / 2, P.Z).rotate(Math.PI / 2, P.X);
						case F.WEST:
							return n.rotate(Math.PI / 2, P.Z).rotate(Math.PI / 2, P.X);
						case F.SOUTH:
							return n.rotate(Math.PI / 2, P.X);
						case F.NORTH:
							return n.rotate(-Math.PI / 2, P.X).rotate(Math.PI, P.Z);
					}
					break;
				case `ceiling`:
					switch (i.getAxis()) {
						case P.X:
							return n.rotate(Math.PI / 2, P.Y).rotate(Math.PI, P.Z);
						case P.Z:
							return n.rotate(Math.PI, P.Z);
					}
					break;
			}
			return n;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		tickRate(e) {
			return this.wooden ? 30 : 20;
		}
		getLoadTickDelay(e, t) {
			return t.getProp(`powered`) ? this.tickRate(e) : -1;
		}
		canPlaceBlockOnSide(t, n, r) {
			return e.canPlaceOnSurface(t, n, r.getOpposite());
		}
		canPlaceBlockAt(t, n) {
			for (let r of F.VALUES) if (e.canPlaceOnSurface(t, n, r)) return !0;
			return !1;
		}
		static canPlaceOnSurface(e, t, n) {
			let r = t.offset(n),
				i = e.getBlockState(r);
			return n == F.DOWN
				? qm.doesBlockHaveSolidTopSurface(e, r)
				: e.getBlockState(r).getBlock().isNormalCube(i);
		}
		getStateForPlacement(t, n, r, i, a, o, s, c) {
			let l = this.defaultState.withState(`powered`, !1),
				u = c.getHorizontalDirection();
			if (
				(l.withState(`facing`, u), e.canPlaceOnSurface(t, n, r.getOpposite()))
			)
				return l
					.withState(`face`, e.forFaces(r, u))
					.withState(`facing`, e.forFacings(r, u));
			for (let i of Qd.getHorizontal())
				if (i != r && e.canPlaceOnSurface(t, n, i.getOpposite()))
					return l
						.withState(`face`, e.forFaces(i, u))
						.withState(`facing`, e.forFacings(i, u));
			return qm.doesBlockHaveSolidTopSurface(t, n.down())
				? l
						.withState(`face`, e.forFaces(F.UP, u))
						.withState(`facing`, e.forFacings(F.UP, u))
				: l;
		}
		onNeighborBlockChange(t, n, r, i) {
			let a = r.getProp(`face`),
				o = r.getProp(`facing`),
				s = a == `floor` ? F.UP : a == `wall` ? o : F.DOWN;
			this.checkForDrop(t, n, r) &&
				!e.canPlaceOnSurface(t, n, s.getOpposite()) &&
				(this.dropBlockAsItem(t, n, r, 0), t.setAir(n));
		}
		checkForDrop(e, t, n) {
			return this.canPlaceBlockAt(e, t)
				? !0
				: (this.dropBlockAsItem(e, t, n, 0), e.setAir(t), !1);
		}
		setBlockBoundsBasedOnState(e, t) {
			this.updateBlockBounds(e.getBlockState(t));
		}
		updateBlockBounds(e) {
			let t = e.getProp(`face`),
				n = e.getProp(`facing`),
				r = (e.getProp(`powered`) ? 1 : 2) / 16;
			switch (t) {
				case `floor`:
					switch (n.getAxis()) {
						case P.X:
							return this.setBlockBounds(
								0.375,
								0,
								0.3125,
								0.625,
								0 + r,
								0.6875,
							);
						case P.Z:
						default:
							return this.setBlockBounds(
								0.3125,
								0,
								0.375,
								0.6875,
								0 + r,
								0.625,
							);
					}
				case `wall`:
					switch (n) {
						case F.EAST:
							return this.setBlockBounds(0, 0.375, 0.3125, r, 0.625, 0.6875);
						case F.WEST:
							return this.setBlockBounds(
								1 - r,
								0.375,
								0.3125,
								1,
								0.625,
								0.6875,
							);
						case F.SOUTH:
							return this.setBlockBounds(0.3125, 0.375, 0, 0.6875, 0.625, r);
						case F.NORTH:
						default:
							return this.setBlockBounds(
								0.3125,
								0.375,
								1 - r,
								0.6875,
								0.625,
								1,
							);
					}
				case `ceiling`:
					switch (n.getAxis()) {
						case P.X:
							return this.setBlockBounds(
								0.375,
								1 - r,
								0.3125,
								0.625,
								1,
								0.6875,
							);
						case P.Z:
						default:
							return this.setBlockBounds(
								0.3125,
								1 - r,
								0.375,
								0.6875,
								1,
								0.625,
							);
					}
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return n.getProp(`powered`)
				? !0
				: (e.setBlockState(t, n.withState(`powered`, !0), 3),
					e.isServer &&
						e.playSoundAtPosition(
							`random.click`,
							0.3,
							0.6,
							t.add(0.5, 0.5, 0.5).toVec3(),
						),
					this.notifyNeighbors(e, t, n.getProp(`facing`)),
					e.scheduleUpdate(t, this, this.tickRate(e)),
					!0);
		}
		breakBlock(e, t, n) {
			n.getProp(`powered`) && this.notifyNeighbors(e, t, n.getProp(`facing`)),
				super.breakBlock(e, t, n);
		}
		getWeakPower(e, t, n, r) {
			return n.getProp(`powered`) ? 15 : 0;
		}
		getStrongPower(e, t, n, r) {
			if (!n.getProp(`powered`)) return 0;
			let i = n.getProp(`face`);
			return (i === `floor`
				? F.UP
				: i === `ceiling`
					? F.DOWN
					: n.getProp(`facing`)) == r
				? 15
				: 0;
		}
		canProvidePower() {
			return !0;
		}
		updateTick(e, t, n) {
			e.isServer &&
				n.getProp(`powered`) &&
				(this.wooden
					? this.checkForArrows(e, t, n)
					: (e.setBlockState(t, n.withState(`powered`, !1)),
						this.notifyNeighbors(e, t, n.getProp(`facing`)),
						e.isServer &&
							e.playSoundAtPosition(
								`random.click`,
								0.3,
								0.5,
								t.add(0.5, 0.5, 0.5).toVec3(),
							)));
		}
		setBlockBoundsForItemRender() {
			this.setBlockBounds(0.3125, 0.375, 0.375, 0.6875, 0.625, 0.625);
		}
		onEntityCollidedWithBlock(e, t, n) {
			if (e.isServer) {
				let n = e.getBlockState(t);
				this.wooden && (n.getProp(`powered`) || this.checkForArrows(e, t, n));
			}
		}
		checkForArrows(e, t, n) {
			this.updateBlockBounds(n);
			let r =
					e.getEntitiesWithinAABB(
						`EntityArrow`,
						new rr(
							new E(
								t.x + this.bbox.min.x,
								t.y + this.bbox.min.y,
								t.z + this.bbox.min.z,
							),
							new E(
								t.x + this.bbox.max.x,
								t.y + this.bbox.max.y,
								t.z + this.bbox.max.z,
							),
						),
					).length > 0,
				i = n.getProp(`powered`);
			r &&
				!i &&
				(e.setBlockState(t, n.withState(`powered`, !0)),
				this.notifyNeighbors(e, t, n.getProp(`facing`)),
				e.isServer &&
					e.playSoundAtPosition(
						`random.click`,
						0.3,
						0.6,
						t.add(0.5, 0.5, 0.5).toVec3(),
					)),
				!r &&
					i &&
					(e.setBlockState(t, n.withState(`powered`, !1)),
					this.notifyNeighbors(e, t, n.getProp(`facing`)),
					e.isServer &&
						e.playSoundAtPosition(
							`random.click`,
							0.3,
							0.5,
							t.add(0.5, 0.5, 0.5).toVec3(),
						)),
				r && e.scheduleUpdate(t, this, this.tickRate(e));
		}
		notifyNeighbors(e, t, n) {
			e.notifyNeighborsOfStateChange(t, this),
				e.notifyNeighborsOfStateChange(t.offset(n.getOpposite()), this);
		}
		static forFaces(e, t) {
			switch (e) {
				case F.DOWN:
					return `ceiling`;
				case F.UP:
					return `floor`;
				case F.NORTH:
				case F.SOUTH:
				case F.WEST:
				case F.EAST:
					return `wall`;
				default:
					throw `Invalid facing: ` + e;
			}
		}
		static forFacings(e, t) {
			switch (e) {
				case F.UP:
				case F.DOWN:
					return t;
				case F.NORTH:
					return F.NORTH;
				case F.SOUTH:
					return F.SOUTH;
				case F.WEST:
					return F.WEST;
				case F.EAST:
					return F.EAST;
				default:
					throw `Invalid facing: ` + e;
			}
		}
		getInventoryModel() {
			return new V(`${this.name}_inventory`);
		}
	},
	Nb = class extends Mb {
		constructor(e = `stone_button`) {
			super(e, !1);
		}
	},
	Pb = class extends Mb {
		constructor(e) {
			super(e + `_button`, !0);
		}
	},
	ppe = class extends Xp {
		constructor() {
			super(`cactus`, R.cactus, z.cloth),
				this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 1, 0.9375);
		}
		getModel(e) {
			return new V(`cactus`);
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) ? this.canBlockStay(e, t) : !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		canBlockStay(e, t) {
			return e.getBlockState(t.down()).getBlock().material.isSolid();
		}
		onEntityCollidedWithBlock(e, t, n) {
			n.attackEntityFrom(hg.CACTUS, 1);
		}
	},
	mpe = class extends Xp {
		constructor() {
			super(`cake`, R.cake, z.cloth),
				this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 0.5, 0.9375);
		}
		getModel(e) {
			let t = e ? e.getProp(`bites`) : 6;
			return new V(t === 0 ? `cake` : `cake_slice` + t);
		}
		getQuantityDrop(e, t) {
			return 0;
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = 0.0625,
				r = (1 + e.getBlockState(t).getProp(`bites`) * 2) / 16;
			this.setBlockBounds(r, 0, n, 1 - n, 0.5, 1 - n);
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) ? this.canBlockStay(e, t) : !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		canBlockStay(e, t) {
			return e.getBlockState(t.down()).getBlock().material.isSolid();
		}
		getItemTexture() {
			return `cake`;
		}
		getCollisionBoundingBox(e, t, n) {
			let r = 0.0625,
				i = (1 + n.getProp(`bites`) * 2) / 16;
			return new rr(
				new E(t.x + i, t.y, t.z + r),
				new E(t.x + 1 - r, t.y + 0.5, t.z + 1 - r),
			);
		}
		getSelectedBoundingBox(e, t) {
			return this.getCollisionBoundingBox(e, t, e.getBlockState(t));
		}
		eatCake(e, t, n, r) {
			if (r.GbFofo(!1)) {
				r.getFoodStats().addStats(2, 0.1);
				let i = n.getProp(`bites`);
				i < 6
					? e.setBlockState(t, n.withState(`bites`, i + 1), 3)
					: e.setAir(t);
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return this.eatCake(e, t, n, r), !0;
		}
		getComparatorInputOverride(e, t) {
			return (7 - e.getBlockState(t).getProp(`bites`)) * 2;
		}
		hasComparatorInputOverride() {
			return !0;
		}
	},
	Fb = class extends Xp {
		constructor(e, t) {
			super(e, R.wood, z.wood),
				(this.fireDamage = t),
				this.setBlockBounds(0, 0, 0, 1, 0.4375, 1),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				(this.lightOpacity = 0);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState
				.withState(`facing`, s.getHorizontalDirection().getOpposite())
				.withState(`lit`, !0)
				.withState(`signal_fire`, this.isSignalBase(e, t));
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = this.isSignalBase(e, t);
			n.getProp(`signal_fire`) !== i &&
				e.setBlockState(t, n.withState(`signal_fire`, i));
		}
		isSignalBase(e, t) {
			return e.getBlockState(t.down()).getBlock() === G.hay_block;
		}
		onEntityCollidedWithBlock(e, t, n) {
			e.getBlockState(t).getProp(`lit`) &&
				(!(n instanceof vp) ||
					n.isShieldedFromFire() ||
					n.attackEntityFrom(hg.IN_FIRE, this.fireDamage));
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			let c = r.inventory.getCurrentItem(),
				l = n.getProp(`lit`);
			return l && c?.item instanceof $g
				? (e.isServer &&
						(e.setBlockState(t, n.withState(`lit`, !1)),
						e.playSoundAtPosition(
							`random.fizz`,
							0.5,
							2.6 + (Math.random() - Math.random()) * 0.8,
							t.toVec3(),
						),
						c.damageItem(1, r)),
					!0)
				: !l && c?.item instanceof Wg
					? (e.isServer &&
							(e.setBlockState(t, n.withState(`lit`, !0)),
							e.playSoundAtPosition(
								`fire.ignite`,
								1,
								Math.random() * 0.4 + 0.8,
								t.toVec3(),
							),
							c.damageItem(1, r)),
						!0)
					: !1;
		}
		getItemDropped(e, t) {
			return W.getItemByName(
				this.name === `campfire` ? `charcoal` : `soul_soil`,
			);
		}
		getQuantityDrop(e, t) {
			return this.name === `campfire` ? 2 : 1;
		}
		getModel(e) {
			let t = new V(e.getProp(`lit`) ? this.name : `campfire_off`);
			return (
				t.rotate((e.getProp(`facing`).horizontalIndex * -Math.PI) / 2, P.Y), t
			);
		}
		randomDisplayTick(e, t, n) {
			if (!n.getProp(`lit`)) return;
			Math.random() < 0.1 &&
				e.playSoundAtPosition(
					`block.campfire.crackle`,
					0.5 + Math.random() * 0.5,
					0.6 + Math.random() * 0.7,
					t.toVec3(),
				);
			let r = n.getProp(`signal_fire`) ? 0.14 : 0.07,
				i = t.x + 0.25 + Math.random() * 0.5,
				a = t.z + 0.25 + Math.random() * 0.5;
			e.spawnParticle(L.SMOKE_LARGE, i, t.y + 0.45, a, 0, r, 0),
				Math.random() < 0.4 &&
					e.spawnParticle(L.SMOKE_NORMAL, i, t.y + 0.4, a, 0, r * 0.7, 0);
		}
	},
	Ib = class extends Xp {
		constructor(e) {
			super(e + `_carpet`, R.carpet, z.cloth),
				(this.type = `carpet`),
				(this.color = e),
				this.setBlockBounds(0, 0, 0, 1, 0.0625, 1);
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) ? this.canBlockStay(e, t) : !1;
		}
		canBlockStay(e, t) {
			return e.getBlockState(t.down()).getBlock().material.isSolid();
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
	},
	hpe = class extends Ab {
		getSeed() {
			return W.carrot;
		}
		getCrop() {
			return W.carrot;
		}
	};
function Lb(e, t) {
	if (e.isServer) {
		if (
			e.getBlockState(t.down()).block === G.snow_block &&
			e.getBlockState(t.down().down()).block === G.snow_block
		) {
			e.setAir(t), e.setAir(t.down()), e.setAir(t.down().down());
			let n = new H_(e);
			n.setLocationAndAngles(t.x + 0.5, t.y - 2, t.z + 0.5, 0, 0),
				e.spawnEntityInWorld(n);
			return;
		}
		gpe(e, t);
	}
}
function gpe(e, t) {
	let n = (t) => e.getBlockState(t).block === G.iron_block,
		r = t.down(),
		i = r.down();
	if (!(!n(r) || !n(i)))
		for (let [a, o] of [
			[r.west(), r.east()],
			[r.north(), r.south()],
		]) {
			if (!n(a) || !n(o)) continue;
			e.setAir(t), e.setAir(r), e.setAir(i), e.setAir(a), e.setAir(o);
			let s = new V_(e);
			s.setPlayerCreated(!0),
				s.setLocationAndAngles(t.x + 0.5, t.y - 2, t.z + 0.5, 0, 0),
				e.spawnEntityInWorld(s);
			return;
		}
}
var _pe = class extends Xp {
		constructor() {
			super(`carved_pumpkin`, R.gourd, z.wood), (this.type = `carved_pumpkin`);
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n), Lb(e, t);
		}
		getInventoryModel() {
			return new V(this.name).rotate(Math.PI / 2, P.Y);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		getModel(e) {
			return new V(this.name).rotate(
				(e.getProp(`facing`).horizontalIndex * -Math.PI) / 2,
				P.Y,
			);
		}
	},
	vpe = class extends gh {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		isItemValid(e) {
			return e != null && e.getItem().isPotionIngredient(e);
		}
		getItemStackLimit(e) {
			return 64;
		}
	},
	Rb = class e extends gh {
		constructor(e, t, n, r, i) {
			super(t, n, r, i), (this.thePlayer = e);
		}
		isItemValid(t) {
			return e.canHoldPotion(t);
		}
		getItemStackLimit(e) {
			return 1;
		}
		static canHoldPotion(e) {
			return (
				e != null &&
				(e.getItem().equals(W.potion) || e.getItem().equals(W.glass_bottle))
			);
		}
	},
	zb = class extends _h {
		constructor(e, t) {
			super(),
				(this.tileBrewingStand = t),
				this.addSlotToContainer(new Rb(e.player, t, 0, 56, 46)),
				this.addSlotToContainer(new Rb(e.player, t, 1, 79, 53)),
				this.addSlotToContainer(new Rb(e.player, t, 2, 102, 46)),
				(this.theIngredientSlot = this.addSlotToContainer(
					new vpe(t, 3, 79, 17),
				)),
				this.addPlayerInventorySlots(e, 84);
		}
		onCraftGuiOpened(e) {
			super.onCraftGuiOpened(e), e.sendAllUpdates(this, this.tileBrewingStand);
		}
		detectAndSendChanges() {
			super.detectAndSendChanges();
			for (let e = 0; e < this.crafters.length; ++e) {
				let t = this.crafters[e];
				this.brewTime != this.tileBrewingStand.getField(0) &&
					t.sendProgressBarUpdate(this, 0, this.tileBrewingStand.getField(0));
			}
			this.brewTime = this.tileBrewingStand.getField(0);
		}
		updateProgressBar(e, t) {
			this.tileBrewingStand.setField(e, t);
		}
		canInteractWith(e) {
			return this.tileBrewingStand.isUseableByPlayer(e);
		}
		transferStackInSlot(e, t) {
			return this.handleShiftTransfer(t, e, (e, n, r) => {
				if (t < 0 || t > 3) {
					if (
						!this.theIngredientSlot.getHasStack() &&
						this.theIngredientSlot.isItemValid(e)
					) {
						if (!this.mergeItemStack(e, 3, 4, !1)) return !1;
					} else if (Rb.canHoldPotion(e)) {
						if (!this.mergeItemStack(e, 0, 3, !1)) return !1;
					} else if (t >= 4 && t < 31) {
						if (!this.mergeItemStack(e, 31, 40, !1)) return !1;
					} else if (t >= 31 && t < 40) {
						if (!this.mergeItemStack(e, 4, 31, !1)) return !1;
					} else if (!this.mergeItemStack(e, 4, 40, !1)) return !1;
				} else {
					if (!this.mergeItemStack(e, 4, 40, !0)) return !1;
					n.onSlotChange(e, r);
				}
				return !0;
			});
		}
		getTileBrewingStand() {
			return this.tileBrewingStand;
		}
	},
	Bb = class e extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `brewing_stand`),
				(this.brewingItemStacks = [, , , ,]),
				(this.brewTime = 0);
		}
		static {
			this.BREW_TIME_TOTAL = 400;
		}
		static {
			this.inputSlots = [3];
		}
		static {
			this.outputSlots = [0, 1, 2];
		}
		getName() {
			return this.hasCustomName() ? this.customName : `container.brewing`;
		}
		hasCustomName() {
			return this.customName != null && this.customName.length > 0;
		}
		setCustomInventoryName(e) {
			this.customName = e;
		}
		getSizeInventory() {
			return this.brewingItemStacks.length;
		}
		getStackInSlot(e) {
			return e >= 0 && e < this.brewingItemStacks.length
				? this.brewingItemStacks[e]
				: null;
		}
		decrStackSize(e, t) {
			if (this.brewingItemStacks[e] != null) {
				if (this.brewingItemStacks[e].stackSize <= t)
					return this.removeStackFromSlot(e);
				{
					let n = this.brewingItemStacks[e].splitStack(t);
					return (
						this.brewingItemStacks[e].stackSize == 0 &&
							(this.brewingItemStacks[e] = null),
						n
					);
				}
			} else return null;
		}
		removeStackFromSlot(e) {
			if (this.brewingItemStacks[e] != null) {
				let t = this.brewingItemStacks[e];
				return (this.brewingItemStacks[e] = null), t;
			} else return null;
		}
		setInventorySlotContents(e, t) {
			e >= 0 &&
				e < this.brewingItemStacks.length &&
				(this.brewingItemStacks[e] = t);
		}
		getInventoryStackLimit() {
			return 64;
		}
		update() {
			if (this.world == null || !this.world.isServer) return;
			this.brewTime > 0
				? (--this.brewTime,
					this.brewTime == 0
						? (this.brewPotions(), this.markDirty())
						: this.canBrew()
							? (this.brewingItemStacks[3] == null ||
									this.ingredientID == null ||
									!this.ingredientID.equals(
										this.brewingItemStacks[3].getItem(),
									)) &&
								((this.brewTime = 0), this.markDirty())
							: ((this.brewTime = 0), this.markDirty()))
				: this.canBrew() &&
					((this.brewTime = e.BREW_TIME_TOTAL),
					(this.ingredientID = this.brewingItemStacks[3].getItem()));
			let t = this.getFilledSlots();
			if (t != this.filledSlots) {
				this.filledSlots = t;
				let e = this.world.getBlockState(this.pos);
				if (e.getBlock() instanceof Vb) {
					for (let n = 0; n < 3; ++n)
						e = e.withState(`has_bottle_${n}`, (t & (1 << n)) != 0);
					this.world.setBlockState(this.pos, e, 2);
				}
			}
		}
		effectsOf(e) {
			let t = W.potion.getEffects(e);
			return t != null && t.length > 0 ? t : null;
		}
		effectListsEqual(e, t) {
			if (e == null || t == null) return e == t;
			if (e.length != t.length) return !1;
			for (let n = 0; n < e.length; ++n)
				if (
					e[n].getPotionID() != t[n].getPotionID() ||
					e[n].getDuration() != t[n].getDuration() ||
					e[n].getAmplifier() != t[n].getAmplifier()
				)
					return !1;
			return !0;
		}
		canBrew() {
			let e = this.brewingItemStacks[3];
			if (e == null || e.stackSize <= 0) return !1;
			if (e.getItem().isPotionIngredient(e)) {
				for (let t = 0; t < 3; ++t) {
					let n = this.brewingItemStacks[t];
					if (n != null && n.getItem().equals(W.potion)) {
						let t = n.getMetadata(),
							r = this.getPotionResult(t, e);
						if (!u_.isSplash(t) && u_.isSplash(r)) return !0;
						let i = this.effectsOf(t),
							a = this.effectsOf(r);
						if (
							(t <= 0 || i != a) &&
							(i == null || (!this.effectListsEqual(i, a) && a != null)) &&
							t != r
						)
							return !0;
					}
				}
				return !1;
			} else return !1;
		}
		brewPotions() {
			if (!this.canBrew()) return;
			let e = this.brewingItemStacks[3];
			for (let t = 0; t < 3; ++t) {
				let n = this.brewingItemStacks[t];
				if (n != null && n.getItem().equals(W.potion)) {
					let t = n.getMetadata(),
						r = this.getPotionResult(t, e),
						i = this.effectsOf(t),
						a = this.effectsOf(r);
					(t <= 0 || i != a) &&
					(i == null || (!this.effectListsEqual(i, a) && a != null))
						? t != r && n.setItemDamage(r)
						: !u_.isSplash(t) && u_.isSplash(r) && n.setItemDamage(r);
				}
			}
			let t = e.getItem().getContainerItem();
			t == null
				? (--e.stackSize,
					e.stackSize <= 0 && (this.brewingItemStacks[3] = null))
				: (this.brewingItemStacks[3] = new U(t));
		}
		getPotionResult(e, t) {
			return t == null || !t.getItem().isPotionIngredient(t)
				? e
				: hp.applyIngredient(e, t.getItem().getPotionEffect(t));
		}
		getFilledSlots() {
			let e = 0;
			for (let t = 0; t < 3; ++t)
				this.brewingItemStacks[t] != null && (e |= 1 << t);
			return e;
		}
		isUseableByPlayer(e) {
			return this.world.getTileEntity(this.pos) == this
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
		openInventory(e) {}
		closeInventory(e) {}
		isItemValidForSlot(e, t) {
			return e == 3
				? t != null && t.getItem().isPotionIngredient(t)
				: t != null &&
						(t.getItem().equals(W.potion) ||
							t.getItem().equals(W.glass_bottle));
		}
		getSlotsForFace(t) {
			return t == F.UP ? e.inputSlots : e.outputSlots;
		}
		canInsertItem(e, t, n) {
			return this.isItemValidForSlot(e, t);
		}
		canExtractItem(e, t, n) {
			return !0;
		}
		getGuiID() {
			return `brewing_stand`;
		}
		createContainer(e, t) {
			return new zb(e, this);
		}
		getField(e) {
			return e == 0 ? this.brewTime : 0;
		}
		setField(e, t) {
			e == 0 && (this.brewTime = t);
		}
		getFieldCount() {
			return 1;
		}
		clear() {
			for (let e = 0; e < this.brewingItemStacks.length; ++e)
				this.brewingItemStacks[e] = null;
		}
		readFromNBT(e) {
			this.readItemsFromNBT(e, this.brewingItemStacks),
				(this.brewTime = e.BrewTime ?? 0),
				e.CustomName && (this.customName = e.CustomName),
				super.readFromNBT(e);
		}
		writeToNBT(e) {
			super.writeToNBT(e),
				(e.BrewTime = M.short(this.brewTime)),
				this.writeItemsToNBT(e, this.brewingItemStacks),
				this.hasCustomName() && (e.CustomName = M.string(this.customName));
		}
	},
	Vb = class extends Jm {
		constructor() {
			super(`brewing_stand`, R.iron, z.stone),
				(this.defaultState = this.defaultState
					.withState(`has_bottle_0`, !1)
					.withState(`has_bottle_1`, !1)
					.withState(`has_bottle_2`, !1));
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = e.getTileEntity(t);
				return n instanceof Bb && r.displayGUIChest(n), !0;
			}
		}
		randomDisplayTick(e, t, n) {
			let r = t.x + 0.4 + Math.random() * 0.2,
				i = t.y + 0.7 + Math.random() * 0.3,
				a = t.z + 0.4 + Math.random() * 0.2;
			e.spawnParticle(L.SMOKE_NORMAL, r, i, a, 0, 0, 0, null);
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof Bb && vb.dropInventoryItems(e, t, r),
				super.breakBlock(e, t, n);
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			this.setBlockBounds(0.4375, 0, 0.4375, 0.5625, 0.875, 0.5625),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBoundsForItemRender(),
				super.addCollisionBoxesToList(e, t, n, r, i, a);
		}
		setBlockBoundsForItemRender() {
			this.setBlockBounds(0, 0, 0, 1, 0.125, 1);
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		createNewTileEntity(e) {
			return new Bb();
		}
		getModel(e) {
			let t = new V(`brewing_stand`);
			for (let n = 0; n < 3; ++n)
				t.merge(
					new V(
						e.getProp(`has_bottle_${n}`)
							? `brewing_stand_bottle${n}`
							: `brewing_stand_empty${n}`,
					),
				);
			return t;
		}
		getItemTexture() {
			return `brewing_stand_item`;
		}
	},
	Hb = class extends Xp {
		constructor(e) {
			super(e, R.solidTransparent, z.metal);
		}
		getModel(e) {
			if (e.block.name === `water_cauldron`) {
				let t = e.getProp(`level`);
				return new V(
					t == 3 ? `water_cauldron_full` : `water_cauldron_level` + t,
				);
			}
			return new V(`cauldron`);
		}
		hasItemForm() {
			return this.name === `cauldron`;
		}
		getItemTexture() {
			return `cauldron`;
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			this.setBlockBounds(0, 0, 0, 1, 0.3125, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a);
			let o = 0.125;
			this.setBlockBounds(0, 0, 0, o, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(0, 0, 0, 1, 1, o),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(1 - o, 0, 0, 1, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(0, 0, 1 - o, 1, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBoundsForItemRender();
		}
		setBlockBoundsForItemRender() {
			this.setBlockBounds(0, 0, 0, 1, 1, 1);
		}
		onEntityCollidedWithBlock(e, t, n) {
			let r = e.getBlockState(t),
				i = r.getProp(`level`),
				a = t.y + (6 + 3 * i) / 16;
			e.isServer &&
				n.fire &&
				i > 0 &&
				n.getEntityBoundingBox().min.y <= a &&
				((n.fire = 0), this.setWaterLevel(e, t, r, i - 1));
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let i = r.inventory.getCurrentItem();
				if (i == null) return !0;
				{
					let a = n.getProp(`level`),
						o = i.getItem();
					if (o.equals(W.water_bucket))
						return (
							(a < 3 || a == null) &&
								(r.abilities.creative ||
									r.inventory.setInventorySlotContents(
										r.inventory.currentItem,
										new U(W.bucket),
									),
								this.setWaterLevel(e, t, n, 3)),
							!0
						);
					if (o.equals(W.glass_bottle)) {
						if (a > 0) {
							if (!r.abilities.creative) {
								let e = new U(W.potion, 1, 0);
								--i.stackSize,
									i.stackSize <= 0
										? r.inventory.setInventorySlotContents(
												r.inventory.currentItem,
												e,
											)
										: r.inventory.addItemStackToInventory(e) ||
											r.doDlwbiPXvDnNCYMF(e);
							}
							this.setWaterLevel(e, t, n, a - 1);
						}
						return !0;
					} else
						return a > 0 &&
							o instanceof Cf &&
							o.getArmorMaterial() === Sf.LEATHER
							? (this.setWaterLevel(e, t, n, a - 1), !0)
							: !1;
				}
			}
		}
		setWaterLevel(e, t, n, r) {
			r <= 0
				? e.setBlockState(t, G.cauldron.defaultState, 2)
				: e.setBlockState(
						t,
						G.water_cauldron.defaultState.withState(
							`level`,
							(0, N.clamp)(r, 0, 3),
						),
						2,
					),
				e.updateComparatorOutputLevel(t, this);
		}
		fillWithRain(e, t) {
			if (Math.floor(Math.random() * 20) == 1) {
				let n = e.getBlockState(t),
					r = Number(n.getProp(`level`));
				r < 3 && this.setWaterLevel(e, t, n, r + 1);
			}
		}
		hasComparatorInputOverride() {
			return !0;
		}
		getComparatorInputOverride(e, t) {
			return parseInt(e.getBlockState(t).getProp(`level`));
		}
	},
	Ub = class {
		constructor(e, t, n) {
			(this.name = e),
				(t ??= n),
				(n ??= t),
				(this.upperChest = t),
				(this.lowerChest = n);
		}
		getSizeInventory() {
			return (
				this.upperChest.getSizeInventory() + this.lowerChest.getSizeInventory()
			);
		}
		isPartOfLargeChest(e) {
			return this.upperChest == e || this.lowerChest == e;
		}
		getName() {
			return this.upperChest.hasCustomName()
				? this.upperChest.getName()
				: this.lowerChest.hasCustomName()
					? this.lowerChest.getName()
					: this.name;
		}
		hasCustomName() {
			return this.upperChest.hasCustomName() || this.lowerChest.hasCustomName();
		}
		getStackInSlot(e) {
			return e >= this.upperChest.getSizeInventory()
				? this.lowerChest.getStackInSlot(e - this.upperChest.getSizeInventory())
				: this.upperChest.getStackInSlot(e);
		}
		decrStackSize(e, t) {
			return e >= this.upperChest.getSizeInventory()
				? this.lowerChest.decrStackSize(
						e - this.upperChest.getSizeInventory(),
						t,
					)
				: this.upperChest.decrStackSize(e, t);
		}
		removeStackFromSlot(e) {
			return e >= this.upperChest.getSizeInventory()
				? this.lowerChest.removeStackFromSlot(
						e - this.upperChest.getSizeInventory(),
					)
				: this.upperChest.removeStackFromSlot(e);
		}
		setInventorySlotContents(e, t) {
			e >= this.upperChest.getSizeInventory()
				? this.lowerChest.setInventorySlotContents(
						e - this.upperChest.getSizeInventory(),
						t,
					)
				: this.upperChest.setInventorySlotContents(e, t);
		}
		getInventoryStackLimit() {
			return this.upperChest.getInventoryStackLimit();
		}
		markDirty() {
			this.upperChest.markDirty(), this.lowerChest.markDirty();
		}
		isUseableByPlayer(e) {
			return (
				this.upperChest.isUseableByPlayer(e) &&
				this.lowerChest.isUseableByPlayer(e)
			);
		}
		openInventory(e) {
			this.upperChest.openInventory(e), this.lowerChest.openInventory(e);
		}
		closeInventory(e) {
			this.upperChest.closeInventory(e), this.lowerChest.closeInventory(e);
		}
		isItemValidForSlot(e, t) {
			return !0;
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		getGuiID() {
			return this.upperChest.getGuiID();
		}
		createContainer(e, t) {
			return new yb(e, this, t);
		}
		clear() {
			this.upperChest.clear(), this.lowerChest.clear();
		}
	},
	Wb = class e extends hf {
		constructor() {
			super(),
				(this.name = `chest`),
				(this.chestContents = Array(27)),
				(this.lidAngle = 0),
				(this.prevLidAngle = 0),
				(this.numPlayersUsing = 0),
				(this.ticksSinceSync = 0);
		}
		getSizeInventory() {
			return 27;
		}
		getStackInSlot(e) {
			return this.chestContents[e];
		}
		decrStackSize(e, t) {
			if (this.chestContents[e] != null)
				if (this.chestContents[e].stackSize <= t) {
					let t = this.chestContents[e];
					return (this.chestContents[e] = null), this.markDirty(), t;
				} else {
					let n = this.chestContents[e].splitStack(t);
					return (
						this.chestContents[e].stackSize == 0 &&
							(this.chestContents[e] = null),
						this.markDirty(),
						n
					);
				}
			else return null;
		}
		removeStackFromSlot(e) {
			if (this.chestContents[e] != null) {
				let t = this.chestContents[e];
				return (this.chestContents[e] = null), t;
			} else return null;
		}
		setInventorySlotContents(e, t) {
			(this.chestContents[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.markDirty();
		}
		getName() {
			return this.hasCustomName() ? this.customName : `Chest`;
		}
		hasCustomName() {
			return this.customName != null && this.customName.length > 0;
		}
		setCustomName(e) {
			this.customName = e;
		}
		writeToNBT(e) {
			super.writeToNBT(e), this.writeItemsToNBT(e, this.chestContents);
		}
		readFromNBT(e) {
			super.readFromNBT(e), this.readItemsFromNBT(e, this.chestContents);
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			let t = this.world.getTileEntity(this.pos);
			return t == null
				? !1
				: t.pos.equals(this.pos)
					? e.pos.distanceToSquared(
							new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
						) <= 64
					: !1;
		}
		updateContainingBlockInfo() {
			super.updateContainingBlockInfo(), (this.adjacentChestChecked = !1);
		}
		updateAdjacentCheck(e, t) {
			if (e.isInvalid()) this.adjacentChestChecked = !1;
			else if (this.adjacentChestChecked)
				switch (t) {
					case F.NORTH:
						this.adjacentChestZNeg != e && (this.adjacentChestChecked = !1);
						break;
					case F.SOUTH:
						this.adjacentChestZPos != e && (this.adjacentChestChecked = !1);
						break;
					case F.EAST:
						this.adjacentChestXPos != e && (this.adjacentChestChecked = !1);
						break;
					case F.WEST:
						this.adjacentChestXNeg != e && (this.adjacentChestChecked = !1);
				}
		}
		checkForAdjacentChests() {
			this.adjacentChestChecked ||=
				((this.adjacentChestXNeg = this.getAdjacentChest(F.WEST)),
				(this.adjacentChestXPos = this.getAdjacentChest(F.EAST)),
				(this.adjacentChestZNeg = this.getAdjacentChest(F.NORTH)),
				(this.adjacentChestZPos = this.getAdjacentChest(F.SOUTH)),
				!0);
		}
		getAdjacentChest(t) {
			let n = this.pos.offset(t);
			if (this.isChestAt(n)) {
				let r = this.getFacing();
				if (
					r != null &&
					!t.getAxis().equals(r.getAxis()) &&
					this.world.getBlockState(n).getProp(`facing`) === r
				) {
					let r = this.world.getTileEntity(n);
					if (r instanceof e) {
						let e = r;
						return e.updateAdjacentCheck(this, t.getOpposite()), e;
					}
				}
			}
			return null;
		}
		getFacing() {
			if (this.world == null) return null;
			let e = this.world.getBlockState(this.pos);
			return e.block instanceof Gb ? e.getProp(`facing`) : null;
		}
		isChestAt(e) {
			return this.world == null
				? !1
				: this.world.getBlockState(e).block instanceof Gb;
		}
		update() {
			this.checkForAdjacentChests();
			let e = this.pos.x,
				t = this.pos.y,
				n = this.pos.z;
			if (
				(++this.ticksSinceSync,
				this.world.isServer &&
					this.numPlayersUsing != 0 &&
					(this.ticksSinceSync + e + t + n) % 200 == 0)
			) {
				this.numPlayersUsing = 0;
				for (let r of this.world.getEntitiesInAABBexcluding(
					null,
					new rr(
						new E(e - 5, t - 5, n - 5),
						new E(e + 1 + 5, t + 1 + 5, n + 1 + 5),
					),
				)) {
					if (!(r instanceof pg)) return;
					if (r.openContainer instanceof yb) {
						let e = r.openContainer.getLowerChestInventory();
						(e == this || (e instanceof Ub && e.isPartOfLargeChest(this))) &&
							++this.numPlayersUsing;
					}
				}
			}
			this.prevLidAngle = this.lidAngle;
			let r = 0.1;
			if (
				this.numPlayersUsing > 0 &&
				this.lidAngle == 0 &&
				this.adjacentChestZNeg == null &&
				this.adjacentChestXNeg == null
			) {
				let r = e + 0.5,
					i = n + 0.5;
				this.adjacentChestZPos != null && (i += 0.5),
					this.adjacentChestXPos != null && (r += 0.5),
					this.world.isServer &&
						this.world.playSoundAtPosition(
							`random.chestopen`,
							0.5,
							Math.random() * 0.1 + 0.9,
							new E(r, t + 0.5, i),
						);
			}
			if (
				(this.numPlayersUsing == 0 && this.lidAngle > 0) ||
				(this.numPlayersUsing > 0 && this.lidAngle < 1)
			) {
				let i = this.lidAngle;
				this.numPlayersUsing > 0 ? (this.lidAngle += r) : (this.lidAngle -= r),
					this.lidAngle > 1 && (this.lidAngle = 1);
				let a = 0.5;
				if (
					this.lidAngle < a &&
					i >= a &&
					this.adjacentChestZNeg == null &&
					this.adjacentChestXNeg == null
				) {
					let r = e + 0.5,
						i = n + 0.5;
					this.adjacentChestZPos != null && (i += 0.5),
						this.adjacentChestXPos != null && (r += 0.5),
						this.world.isServer &&
							this.world.playSoundAtPosition(
								`random.chestclosed`,
								0.5,
								Math.random() * 0.1 + 0.9,
								new E(r, t + 0.5, i),
							);
				}
				this.lidAngle < 0 && (this.lidAngle = 0);
			}
		}
		receiveClientEvent(e, t) {
			return e == 1
				? ((this.numPlayersUsing = t), !0)
				: super.receiveClientEvent(e, t);
		}
		openInventory(e) {
			if (e.mode !== Wh.SPECTATOR) {
				++this.numPlayersUsing;
				let e = this.world.getBlock(this.pos);
				this.world.addBlockEvent(this.pos, e, 1, this.numPlayersUsing),
					this.world.notifyNeighborsOfStateChange(this.pos, e),
					this.world.notifyNeighborsOfStateChange(this.pos.down(), e);
			}
		}
		closeInventory(e) {
			if (e.mode !== Wh.SPECTATOR) {
				--this.numPlayersUsing;
				let e = this.world.getBlock(this.pos);
				this.world.addBlockEvent(this.pos, e, 1, this.numPlayersUsing),
					this.world.notifyNeighborsOfStateChange(this.pos, e),
					this.world.notifyNeighborsOfStateChange(this.pos.down(), e);
			}
		}
		isItemValidForSlot(e, t) {
			return !0;
		}
		invalidate() {
			super.invalidate(),
				this.updateContainingBlockInfo(),
				this.checkForAdjacentChests();
		}
		createContainer(e, t) {
			return new yb(e, this, t);
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.chestContents.length; ++e)
				this.chestContents[e] = null;
		}
		getContents() {
			return this.chestContents;
		}
		getGuiID() {
			return `chest`;
		}
	},
	Gb = class extends Jm {
		constructor() {
			super(`chest`, R.wood, z.wood),
				this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 0.875, 0.9375),
				(this.lightOpacity = 0);
		}
		getPartnerDir(e, t, n) {
			if (n == null) return null;
			let r = null;
			for (let i of Qd.getHorizontal()) {
				if (i.getAxis().equals(n.getAxis())) continue;
				let a = e.getBlockState(t.offset(i));
				if (a.getBlock().equals(this) && a.getProp(`facing`) === n) {
					if (r != null) return null;
					r = i;
				}
			}
			return r;
		}
		isChestAt(e, t) {
			return e.getBlockState(t).getBlock().equals(this);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = e.getBlockState(t).getProp(`facing`),
				r = this.getPartnerDir(e, t, n),
				i = 0.0625,
				a = 0.0625,
				o = 0.9375,
				s = 0.9375;
			r === F.NORTH
				? (a = 0)
				: r === F.SOUTH
					? (s = 1)
					: r === F.WEST
						? (i = 0)
						: r === F.EAST && (o = 1),
				this.setBlockBounds(i, 0, a, o, 0.875, s);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		canPlaceBlockAt(e, t) {
			for (let [n, r] of [
				[F.WEST, F.EAST],
				[F.NORTH, F.SOUTH],
			]) {
				let i = this.isChestAt(e, t.offset(n)),
					a = this.isChestAt(e, t.offset(r));
				if (
					(i && a) ||
					(i && this.isChestAt(e, t.offset(n).offset(n))) ||
					(a && this.isChestAt(e, t.offset(r).offset(r)))
				)
					return !1;
			}
			return !0;
		}
		onNeighborBlockChange(e, t, n, r) {
			super.onNeighborBlockChange(e, t, n, r);
			let i = e.getTileEntity(t);
			i instanceof Wb && i.updateContainingBlockInfo();
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r && r.markDirty !== void 0 && vb.dropInventoryItems(e, t, r),
				super.breakBlock(e, t, n);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = this.getContainer(e, t);
				return n != null && r.displayGUIChest(n), !0;
			}
		}
		isBlocked(e, t) {
			return this.isBelowSolidBlock(e, t);
		}
		isBelowSolidBlock(e, t) {
			let n = e.getBlockState(t.up());
			return n.getBlock().isNormalCube(n);
		}
		getContainer(e, t) {
			let n = e.getTileEntity(t);
			if (!(n instanceof Wb) || this.isBlocked(e, t)) return null;
			let r = e.getBlockState(t).getProp(`facing`),
				i = this.getPartnerDir(e, t, r);
			if (i != null) {
				let r = t.offset(i);
				if (this.isBlocked(e, r)) return null;
				let a = e.getTileEntity(r);
				a instanceof Wb &&
					(n =
						i != F.WEST && i != F.NORTH
							? new Ub(`container.chestDouble`, n, a)
							: new Ub(`container.chestDouble`, a, n));
			}
			return n;
		}
		createNewTileEntity(e) {
			return new Wb();
		}
		getMetaFromState(e) {
			return e.getProp(`facing`).getIndex();
		}
		getRenderType() {
			return Yp.TESR;
		}
		hasComparatorInputOverride() {
			return !0;
		}
	},
	ype = class extends Xp {
		constructor() {
			super(`chiseled_marble_block`, R.rock, z.stone);
		}
	},
	bpe = class extends Xp {
		constructor() {
			super(`cloud_block`, R.cloth, z.cloth);
		}
		canSilkHarvest() {
			return !0;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		onEntityCollidedWithBlock(e, t, n) {
			(n.abilities && n.abilities.flying) ||
				((n.inCloud = !0), (n.fallDistance = 0));
		}
		isTranslucent() {
			return !0;
		}
	},
	xpe = class extends Xp {
		constructor() {
			super(`cocoa`, R.plants, z.wood),
				(this.needsRandomTick = !0),
				(this.opaqueCube = !1),
				(this.fullBlock = !1);
		}
		hasItemForm() {
			return !1;
		}
		canBlockStay(e, t, n) {
			return (
				e.getBlockState(t.offset(n.getProp(`facing`))).getBlock() ===
				G.jungle_log
			);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t, n) ||
				(e.isServer && this.dropBlockAsItem(e, t, n, 0), e.setAir(t));
		}
		updateTick(e, t, n) {
			if (e.isClient || !this.canBlockStay(e, t, n)) return;
			let r = n.getProp(`age`);
			r < 2 &&
				Math.floor(Math.random() * 5) === 0 &&
				e.setBlockState(t, n.withState(`age`, r + 1), 2);
		}
		canGrow(e, t, n, r) {
			return n.getProp(`age`) < 2;
		}
		canUseBonemeal(e, t, n) {
			return !0;
		}
		grow(e, t, n) {
			e.setBlockState(t, n.withState(`age`, n.getProp(`age`) + 1), 2);
		}
		getItemDropped(e, t) {
			return W.cocoa_beans;
		}
		getQuantityDrop(e, t = 0) {
			return e.getProp(`age`) >= 2 ? 3 : 1;
		}
		quantityDroppedWithBonus(e, t) {
			return this.getQuantityDrop(e, t);
		}
		getBoundingBox(e) {
			let t = e.getProp(`age`),
				n = (4 + t * 2) / 16,
				r = (5 + t * 2) / 16,
				i = n / 2,
				a = 0.75 - r;
			switch (e.getProp(`facing`)) {
				case F.SOUTH:
					this.setBlockBounds(0.5 - i, a, 0.9375 - n, 0.5 + i, 0.75, 0.9375);
					break;
				case F.NORTH:
					this.setBlockBounds(0.5 - i, a, 0.0625, 0.5 + i, 0.75, 0.0625 + n);
					break;
				case F.WEST:
					this.setBlockBounds(0.0625, a, 0.5 - i, 0.0625 + n, 0.75, 0.5 + i);
					break;
				case F.EAST:
					this.setBlockBounds(0.9375 - n, a, 0.5 - i, 0.9375, 0.75, 0.5 + i);
					break;
			}
			return this.bbox;
		}
		getCollisionBoundingBox(e, t, n) {
			return this.getBoundingBox(n), super.getCollisionBoundingBox(e, t, n);
		}
		getModel(e) {
			let t = new V(`cocoa_stage${e.getProp(`age`)}`);
			return (
				t.rotate(
					Math.PI - (e.getProp(`facing`).horizontalIndex * Math.PI) / 2,
					P.Y,
				),
				t
			);
		}
	},
	Kb = class e extends A {
		constructor(e) {
			super(), (this.commands = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `CPacketUpdateCommandBlock`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `pos`, kind: `message`, T: of },
				{ no: 2, name: `command`, kind: `scalar`, T: 9, opt: !0 },
				{ no: 3, name: `commands`, kind: `scalar`, T: 9, repeated: !0 },
				{ no: 4, name: `repeat`, kind: `scalar`, T: 5, opt: !0 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Spe = class e {
		constructor() {
			(this.successCount = 0),
				(this.trackOutput = !0),
				(this.lastOutput = null),
				(this.commandsStored = [``]),
				(this.customName = `@`),
				(this.repeat = null);
		}
		getUUID() {
			return `command_block`;
		}
		getHeading() {
			return [0, 0];
		}
		isVerified() {
			return !0;
		}
		getPosition() {
			return new I(0, 0, 0);
		}
		sendCommandFeedback(e) {}
		getSuccessCount() {
			return this.successCount;
		}
		static sanitizeCommands(e) {
			let t = (Array.isArray(e) ? Array.from(e) : [e]).map((e) =>
				typeof e == `string` ? e : ``,
			);
			return t.length > 0 ? t : [``];
		}
		writeDataToNBT(t) {
			(t.Command = M.list(M.string(e.sanitizeCommands(this.commandsStored)))),
				(t.SuccessCount = M.int(this.successCount || 0)),
				(t.Repeat = M.int(this.repeat || 0));
		}
		readDataFromNBT(t) {
			(this.commandsStored = e.sanitizeCommands(t.Command)),
				(this.successCount =
					typeof t.SuccessCount == `number` ? t.SuccessCount : 0),
				t.CustomName && (this.customName = t.CustomName),
				t.TrackOutput && (this.trackOutput = t.TrackOutput),
				t.Repeat && (this.repeat = t.Repeat);
		}
		canCommandSenderUseCommand(e, t) {
			return e <= 2;
		}
		setCommands(t) {
			this.commandsStored = e.sanitizeCommands(t);
		}
		setCommand(e, t = 0) {
			(this.commandsStored[t] = typeof e == `string` ? e : ``),
				(this.successCount = 0);
		}
		getCommands() {
			return this.commandsStored;
		}
		setRepeat(e) {
			this.repeat = e || null;
		}
		isRepeat() {
			return this.repeat != null;
		}
		getRepeat() {
			return this.repeat;
		}
		trigger(e) {
			e.isClient && (this.successCount = 0);
			try {
				this.lastOutput = null;
				for (let t of this.commandsStored)
					e.getCommandRegistry()
						.executeCommand(this, t)
						.then((e) => {
							this.successCount += e;
						})
						.catch((e) => {
							S.error(e);
						});
			} catch (e) {
				S.error(e);
			}
		}
		getName() {
			return this.customName;
		}
		getDisplayName() {
			return this.getName();
		}
		setName(e) {
			this.customName = e;
		}
		addChatMessage(e) {}
		getCommandSenderEntity() {}
		setLastOutput(e) {
			this.lastOutput = e;
		}
		setTrackOutput(e) {
			this.trackOutput = e;
		}
		shouldTrackOutput() {
			return this.trackOutput;
		}
		tryOpenEditCommandBlock(e) {
			return e.abilities.creative
				? (e.world.isClient && e.ftJipWYQOWTuwxvfCQuC(this), !0)
				: !1;
		}
	},
	Cpe = class extends Spe {
		constructor(e) {
			super(), (this.commandblock = e);
		}
		getPosition() {
			return this.commandblock.pos;
		}
		getPositionVector() {
			return new E(
				this.commandblock.pos.getX() + 0.5,
				this.commandblock.pos.getY() + 0.5,
				this.commandblock.pos.getZ() + 0.5,
			);
		}
		getEntityWorld() {
			return this.commandblock.world;
		}
		setCommand(e) {
			super.setCommand(e), this.commandblock.markDirty();
		}
		setRepeat(e) {
			super.setRepeat(e), this.commandblock.markDirty();
		}
		updateCommand() {}
		func_145751_f() {
			return 0;
		}
		func_145757_a(e) {
			e.writeInt(this.commandblock.pos.getX()),
				e.writeInt(this.commandblock.pos.getY()),
				e.writeInt(this.commandblock.pos.getZ());
		}
		getCommandSenderEntity() {
			return this.commandblock;
		}
	},
	qb = class extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `command_block`),
				(this.commandBlockLogic = new Cpe(this)),
				(this.counter = 0);
		}
		update() {
			if (this.world.isClient) return;
			let e = this.world.getBlockState(this.pos).block;
			if (e instanceof Jb && this.commandBlockLogic.isRepeat())
				if (this.counter === 0) {
					let t = this.commandBlockLogic.getRepeat() || 1;
					this.world.scheduleUpdate(this.pos, e, 0), (this.counter = t);
				} else this.counter--;
		}
		writeToNBT(e) {
			super.writeToNBT(e), this.commandBlockLogic.writeDataToNBT(e);
		}
		readFromNBT(e) {
			super.readFromNBT(e), this.commandBlockLogic.readDataFromNBT(e);
		}
		getDescriptionPacket() {
			return new Kb({
				pos: this.pos.toProto(),
				commands: this.commandBlockLogic.getCommands(),
				repeat: this.commandBlockLogic.getRepeat() || void 0,
			});
		}
		func_183000_F() {
			return !0;
		}
		getCommandBlockLogic() {
			return this.commandBlockLogic;
		}
	},
	Jb = class extends Jm {
		static {
			this.CONDITIONAL = new Up(`conditional`);
		}
		constructor(e = `command_block`) {
			super(e, R.iron, z.piston),
				(this.defaultState = this.defaultState.withState(`conditional`, !1));
		}
		createNewTileEntity(e) {
			return new qb();
		}
		onNeighborBlockChange(e, t, n, r) {
			if (!e.isClient) {
				let r = e.isBlockPowered(t),
					i = n.getProp(`conditional`);
				r && !i
					? (e.setBlockState(t, n.withState(`conditional`, !0), 4),
						e.scheduleUpdate(t, this, this.tickRate(e)))
					: !r && i && e.setBlockState(t, n.withState(`conditional`, !1), 4);
			}
		}
		updateTick(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof qb &&
				(r.getCommandBlockLogic().trigger(e),
				e.updateComparatorOutputLevel(t, this));
		}
		tickRate(e) {
			return 1;
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			let c = e.getTileEntity(t);
			return c instanceof qb
				? c.getCommandBlockLogic().tryOpenEditCommandBlock(r)
				: !1;
		}
		hasComparatorInputOverride() {
			return !0;
		}
		getComparatorInputOverride(e, t) {
			let n = e.getTileEntity(t);
			return n instanceof qb ? n.getCommandBlockLogic().getSuccessCount() : 0;
		}
		onBlockPlacedBy(e, t, n, r, i) {
			let a = e.getTileEntity(t);
			if (a instanceof qb) {
				let e = a.getCommandBlockLogic();
				i.hasDisplayName() && e.setName(i.getDisplayName());
			}
		}
		getQuantityDrop(e, t) {
			return 0;
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(`conditional`, !1);
		}
	},
	Yb = class extends Xp {
		constructor(e) {
			super(`${e}_concrete`, R.rock, z.stone);
		}
	},
	Xb = class extends tb {
		constructor(e) {
			super(`${e}_concrete_powder`), (this.color = e);
		}
		updateTick(e, t, n) {
			(e.isServer && this.tryHarden(e, t)) || super.updateTick(e, t, n);
		}
		tryHarden(e, t) {
			for (let n of F.VALUES)
				if (e.getBlock(t.offset(n)) === G.water)
					return (
						e.setBlockState(
							t,
							G.fromName(`${this.color}_concrete`).defaultState,
						),
						!0
					);
			return !1;
		}
	},
	Zb = class extends Xp {
		constructor(e, t, n) {
			super(e, t, n || z.stone);
		}
	},
	wpe = class extends Zb {
		constructor() {
			super(`clay`, R.clay, z.gravel);
		}
		getItemDropped(e, t) {
			return W.clay_ball;
		}
		getQuantityDrop(e, t = 0) {
			return 4;
		}
	},
	Tpe = 6,
	Qb = 64,
	Epe = class extends Zb {
		constructor(e, t, n) {
			super(e, t, n);
		}
		onBlockAdded(e, t, n) {
			this.tryAbsorb(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.tryAbsorb(e, t);
		}
		tryAbsorb(e, t) {
			if (!e.isServer) return;
			let n = [[t, 0]],
				r = new Set();
			r.add(`${t.x},${t.y},${t.z}`);
			let i = 0;
			for (; n.length > 0 && i < Qb; ) {
				let [t, a] = n.shift();
				for (let o of F.VALUES) {
					let s = t.offset(o),
						c = `${s.x},${s.y},${s.z}`;
					if (!r.has(c) && (r.add(c), e.getBlock(s) === G.water)) {
						if ((e.setBlockState(s, G.air.defaultState, 2), ++i >= Qb)) break;
						a < Tpe && n.push([s, a + 1]);
					}
				}
			}
			i > 0 && e.setBlockState(t, G.wet_sponge.defaultState, 2);
		}
	},
	$b = class extends Xp {
		constructor(e) {
			super(e, R.ground, z.gravel);
		}
	},
	ex = new Set([`tall_grass`, `large_fern`]),
	tx = class extends Xp {
		constructor(e) {
			super(e, R.plants, z.grass),
				(this.opaqueCube = !1),
				(this.fullBlock = !1);
		}
		groundOk(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return (
				n.equals(G.grass_block) || n.equals(G.dirt) || n.equals(G.farmland)
			);
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t)
				? this.groundOk(e, t) &&
						e.getBlockState(t.up()).getBlock().isReplaceable
				: !1;
		}
		onBlockAdded(e, t, n) {
			n.getProp(`half`) === `lower` &&
				e.getBlockState(t.up()).getBlock().isReplaceable &&
				e.setBlockState(t.up(), this.defaultState.withState(`half`, `upper`));
		}
		onNeighborBlockChange(e, t, n, r) {
			if (n.getProp(`half`) === `upper`) {
				e.getBlockState(t.down()).getBlock() !== this && e.setAir(t);
				return;
			}
			if (e.getBlockState(t.up()).getBlock() !== this) {
				e.setAir(t);
				return;
			}
			this.groundOk(e, t) ||
				(e.isServer && this.dropBlockAsItem(e, t, n, 0),
				e.setAir(t),
				e.setAir(t.up()));
		}
		getItemDropped(e, t) {
			return ex.has(this.name) ? null : W.getItemByBlock(this);
		}
		colorMultiplier(e, t, n = -1) {
			return ex.has(this.name)
				? { r: 120, g: 172, b: 48 }
				: super.colorMultiplier(e, t);
		}
		getModel(e) {
			return new V(
				e.getProp(`half`) === `upper`
					? `${this.name}_top`
					: `${this.name}_bottom`,
			);
		}
		getInventoryModel() {
			return new V(`${this.name}_top`);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
	},
	Dpe = class extends Xp {
		constructor() {
			super(`dirt_path`, R.ground, z.grass),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				this.setBlockBounds(0, 0, 0, 1, 0.9375, 1);
		}
		getItemDropped() {
			return W.getItemByBlock(G.dirt);
		}
	},
	nx = class e {
		dispense(e, t) {
			let n = this.dispenseStack(e, t);
			return (
				this.spawnDispenseParticles(e, sx.getFacing(e.getBlockMetadata())), n
			);
		}
		dispenseStack(t, n) {
			let r = sx.getFacing(t.getBlockMetadata()),
				i = sx.getDispensePosition(t);
			if (n.stackSize <= 0) return n;
			let a = n.splitStack(1);
			return e.doDispense(t.getWorld(), a, 6, r, i), n;
		}
		static doDispense(e, t, n, r, i) {
			let a = i.x,
				o = i.y,
				s = i.z;
			r.getAxis() == P.Y ? (o -= 0.125) : (o -= 0.15625);
			let c = new kp(e, t, new E(a, o, s)),
				l = Math.random() * 0.1 + 0.2;
			(c.motion.x = r.getFrontOffsetX() * l),
				(c.motion.y = 0.2),
				(c.motion.z = r.getFrontOffsetZ() * l),
				(c.motion.x += qt() * 0.0075 * n),
				(c.motion.y += qt() * 0.0075 * n),
				(c.motion.z += qt() * 0.0075 * n),
				e.spawnEntityInWorld(c);
		}
		playDispenseSound(e) {
			e.getWorld().playAuxSFX(1e3, e.getBlockPos(), 0);
		}
		spawnDispenseParticles(e, t) {
			e.getWorld().playAuxSFX(2e3, e.getBlockPos(), this.func_82488_a(t));
		}
		func_82488_a(e) {
			return e.getFrontOffsetX() + 1 + (e.getFrontOffsetZ() + 1) * 3;
		}
	},
	Ope = class extends nx {
		dispenseStack(e, t) {
			if (t.stackSize <= 0) return t;
			let n = t.getItem();
			return n instanceof Mg
				? n.liquid === G.air
					? this.fill(e, t)
					: this.pour(e, t, n)
				: super.dispenseStack(e, t);
		}
		pour(e, t, n) {
			let r = e.getWorld(),
				i = e.getBlockPos().offset(sx.getFacing(e.getBlockMetadata())),
				a = r.getBlockState(i);
			if (!r.isAir(i) && a.block.material.isSolid())
				return super.dispenseStack(e, t);
			let o = new E(i.x + 0.5, i.y + 0.5, i.z + 0.5);
			if (r.dimensionId === -1 && n.liquid === G.water) {
				r.playSoundAtPosition(
					`random.fizz`,
					0.5,
					2.6 + (Math.random() - Math.random()) * 0.8,
					o,
				);
				for (let e = 0; e < 8; ++e)
					r.spawnParticle(
						L.SMOKE_LARGE,
						i.x + Math.random(),
						i.y + Math.random(),
						i.z + Math.random(),
						0,
						0,
						0,
						0,
					);
			} else
				r.setBlockState(i, n.liquid.defaultState, 3),
					n.liquid === G.water &&
						r.playSoundAtPosition(`random.splash`, 0.3, 1.7, o);
			return --t.stackSize <= 0
				? new U(W.bucket)
				: (this.stashOrDrop(e, new U(W.bucket)), t);
		}
		fill(e, t) {
			let n = e.getWorld(),
				r = e.getBlockPos().offset(sx.getFacing(e.getBlockMetadata())),
				i = n.getBlockState(r),
				a = null;
			return (
				i.block === G.water && i.getProp(`level`) == 0
					? (a = new U(W.water_bucket))
					: i.block === G.lava &&
						i.getProp(`level`) == 0 &&
						(a = new U(W.lava_bucket)),
				a == null
					? super.dispenseStack(e, t)
					: (n.setAir(r),
						i.block === G.water &&
							n.playSoundAtPosition(
								`random.splash`,
								0.3,
								1.7,
								new E(r.x + 0.5, r.y + 0.5, r.z + 0.5),
							),
						--t.stackSize <= 0 ? a : (this.stashOrDrop(e, a), t))
			);
		}
		stashOrDrop(e, t) {
			let n = e.getBlockTileEntity();
			(typeof n?.addItemStack == `function` && n.addItemStack(t) >= 0) ||
				super.dispenseStack(e, t);
		}
	};
function rx(e) {
	let t = e.getItem();
	return t instanceof Cf ? t.armorType + 1 : t?.isWings() ? 2 : +!!vh(t?.name);
}
function kpe(e) {
	return e.isEntityAlive()
		? e instanceof pg
			? !e.isSpectator()
			: e instanceof d_
		: !1;
}
var Ape = class extends nx {
		dispenseStack(e, t) {
			if (t.stackSize <= 0) return t;
			let n = rx(t);
			if (n === 0) return super.dispenseStack(e, t);
			let r = sx.getFacing(e.getBlockMetadata()),
				i = e.getBlockPos().offset(r),
				a = new rr(
					new E(i.getX(), i.getY(), i.getZ()),
					new E(i.getX() + 1, i.getY() + 1, i.getZ() + 1),
				),
				o = e
					.getWorld()
					.getEntitiesWithinAABB(null, a)
					.find((e) => kpe(e) && e.getEquipmentInSlot(n) == null);
			if (!o) return super.dispenseStack(e, t);
			let s = t.splitStack(1);
			return o.setCurrentItemOrArmor(n, s), t;
		}
	},
	jpe = class extends nx {
		dispenseStack(e, t) {
			if (t.stackSize <= 0) return t;
			let n = t.getItem();
			if (!(n instanceof Hy)) return super.dispenseStack(e, t);
			let r = sx.getFacing(e.getBlockMetadata()),
				i = e.getX() + r.getFrontOffsetX(),
				a = e.getBlockPos().getY() + 0.2,
				o = e.getZ() + r.getFrontOffsetZ();
			return n.spawnMob(e.getWorld(), i, a, o), t.splitStack(1), t;
		}
	},
	Mpe = class extends nx {
		dispenseStack(e, t) {
			let n = e.getWorld(),
				r = e.getBlockPos().offset(sx.getFacing(e.getBlockMetadata())),
				i = new vm(n, r.x + 0.5, r.y, r.z + 0.5, null);
			return (
				n.spawnEntityInWorld(i),
				n.playSoundAtEntity(i, `game.tnt.primed`, 1, 1),
				t.stackSize > 0 && --t.stackSize,
				t
			);
		}
	},
	ix = class extends _h {
		constructor(e, t) {
			super(), (this.dispenserInventory = t);
			for (let e = 0; e < 3; ++e)
				for (let n = 0; n < 3; ++n)
					this.addSlotToContainer(
						new gh(t, n + e * 3, 62 + n * 18, 17 + e * 18),
					);
			this.addPlayerInventorySlots(e, 84);
		}
		canInteractWith(e) {
			return this.dispenserInventory.isUseableByPlayer(e);
		}
		transferStackInSlot(e, t) {
			return this.transferStackByRegions(
				t,
				e,
				[{ from: 0, to: 9, start: 9, end: 45, reverse: !0 }],
				{ start: 0, end: 9 },
			);
		}
	},
	ax = class extends hf {
		constructor(...e) {
			super(...e), (this.name = `dispenser`), (this.stacks = Array(9));
		}
		writeToNBT(e) {
			super.writeToNBT(e), this.writeItemsToNBT(e, this.stacks);
		}
		readFromNBT(e) {
			super.readFromNBT(e), this.readItemsFromNBT(e, this.stacks);
		}
		getSizeInventory() {
			return 9;
		}
		getStackInSlot(e) {
			return this.stacks[e];
		}
		decrStackSize(e, t) {
			if (this.stacks[e] != null)
				if (this.stacks[e].stackSize <= t) {
					let t = this.stacks[e];
					return (this.stacks[e] = null), this.markDirty(), t;
				} else {
					let n = this.stacks[e].splitStack(t);
					return (
						this.stacks[e].stackSize == 0 && (this.stacks[e] = null),
						this.markDirty(),
						n
					);
				}
			else return null;
		}
		removeStackFromSlot(e) {
			if (this.stacks[e] != null) {
				let t = this.stacks[e];
				return (this.stacks[e] = null), t;
			} else return null;
		}
		getDispenseSlot() {
			let e = -1,
				t = 1;
			for (let n = 0; n < this.stacks.length; ++n)
				this.stacks[n] != null && H(t++) == 0 && (e = n);
			return e;
		}
		setInventorySlotContents(e, t) {
			(this.stacks[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.markDirty();
		}
		addItemStack(e) {
			for (let t = 0; t < this.stacks.length; ++t)
				if (this.stacks[t] == null || this.stacks[t].getItem() == null)
					return this.setInventorySlotContents(t, e), t;
			return -1;
		}
		getName() {
			return this.hasCustomName() ? this.customName : `container.dispenser`;
		}
		setCustomName(e) {
			this.customName = e;
		}
		hasCustomName() {
			return this.customName != null;
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			return this.world.getTileEntity(this.pos) == this
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
		openInventory(e) {}
		closeInventory(e) {}
		isItemValidForSlot(e, t) {
			return !0;
		}
		getGuiID() {
			return `dispenser`;
		}
		createContainer(e, t) {
			return new ix(e, this);
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.stacks.length; ++e) this.stacks[e] = null;
		}
	},
	ox = class {
		constructor(e, t) {
			(this.worldObj = e), (this.pos = t);
		}
		getWorld() {
			return this.worldObj;
		}
		getX() {
			return this.pos.x + 0.5;
		}
		getY() {
			return this.pos.y + 0.5;
		}
		getZ() {
			return this.pos.z + 0.5;
		}
		getBlockPos() {
			return this.pos;
		}
		getBlockMetadata() {
			let e = this.worldObj.getBlockState(this.pos);
			return e.getBlock().getMetaFromState(e);
		}
		getBlockTileEntity() {
			return this.worldObj.getTileEntity(this.pos);
		}
	},
	sx = class e extends Jm {
		static {
			this.FACING = new Wp(`facing`, Qd.getHorizontal());
		}
		static {
			this.TRIGGERED = new Up(`triggered`);
		}
		static {
			this.defaultDispenseBehavior = new nx();
		}
		static {
			this.armorDispenseBehavior = new Ape();
		}
		static {
			this.dispenseBehaviorRegistry = new Map();
		}
		static {
			this.registryInitialized = !1;
		}
		constructor(e = `dispenser`) {
			super(e, R.rock, z.piston),
				(this.defaultState = this.defaultState
					.withState(`facing`, F.NORTH)
					.withState(`triggered`, !1));
		}
		getModel(e) {
			let t = new V(this.name);
			return (
				t.rotate((e.getProp(`facing`).horizontalIndex * -Math.PI) / 2, P.Y), t
			);
		}
		tickRate(e) {
			return 4;
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n), this.setDefaultDirection(e, t, n);
		}
		setDefaultDirection(e, t, n) {
			if (e.isServer) {
				let r = n.getProp(`facing`),
					i = e.getBlockState(t.north()).getBlock().isFullBlock(),
					a = e.getBlockState(t.south()).getBlock().isFullBlock();
				if (r == F.NORTH && i && !a) r = F.SOUTH;
				else if (r == F.SOUTH && a && !i) r = F.NORTH;
				else {
					let n = e.getBlockState(t.west()).getBlock().isFullBlock(),
						i = e.getBlockState(t.east()).getBlock().isFullBlock();
					r == F.WEST && n && !i
						? (r = F.EAST)
						: r == F.EAST && i && !n && (r = F.WEST);
				}
				e.setBlockState(
					t,
					n.withState(`facing`, r).withState(`triggered`, !1),
					2,
				);
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = e.getTileEntity(t);
				return n instanceof ax && r.displayGUIChest(n), !0;
			}
		}
		dispense(e, t) {
			let n = new ox(e, t),
				r = n.getBlockTileEntity();
			if (r != null) {
				let e = r.getDispenseSlot();
				if (!(e < 0)) {
					let t = r.getStackInSlot(e),
						i = this.getBehavior(t);
					if (i) {
						let a = i.dispense(n, t);
						r.setInventorySlotContents(e, a.stackSize <= 0 ? null : a);
					}
				}
			}
		}
		static registerDispenseBehaviors() {
			if (e.registryInitialized) return;
			e.registryInitialized = !0;
			let t = W.getItemByName(`tnt`);
			t != null && e.dispenseBehaviorRegistry.set(t, new Mpe());
			let n = new Ope();
			for (let t of [`bucket`, `water_bucket`, `lava_bucket`]) {
				let r = W.getItemByName(t);
				r != null && e.dispenseBehaviorRegistry.set(r, n);
			}
			let r = new jpe();
			for (let t of W.itemsIterator())
				t instanceof Hy && e.dispenseBehaviorRegistry.set(t, r);
		}
		getBehavior(t) {
			return (
				e.registerDispenseBehaviors(),
				e.dispenseBehaviorRegistry.get(t.getItem()) ||
					(rx(t) === 0 ? e.defaultDispenseBehavior : e.armorDispenseBehavior)
			);
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = e.isBlockPowered(t) || e.isBlockPowered(t.up()),
				a = n.getProp(`triggered`);
			i && !a
				? (e.scheduleUpdate(t, this, this.tickRate(e)),
					e.setBlockState(t, n.withState(`triggered`, !0), 4))
				: !i && a && e.setBlockState(t, n.withState(`triggered`, !1), 4);
		}
		updateTick(e, t, n) {
			e.isServer && this.dispense(e, t);
		}
		createNewTileEntity(e) {
			return new ax();
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState
				.withState(`facing`, wb.getFacingFromEntity(e, t, s))
				.withState(`triggered`, !1);
		}
		onBlockPlacedBy(e, t, n, r, i) {
			if (
				(e.setBlockState(
					t,
					n.withState(`facing`, wb.getFacingFromEntity(e, t, r)),
					2,
				),
				i.hasDisplayName())
			) {
				let n = e.getTileEntity(t);
				n instanceof ax && n.setCustomName(i.getDisplayName());
			}
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof ax &&
				(vb.dropInventoryItems(e, t, r),
				e.updateComparatorOutputLevel(t, this)),
				super.breakBlock(e, t, n);
		}
		static getDispensePosition(t) {
			let n = e.getFacing(t.getBlockMetadata());
			return new E(
				t.getX() + 0.7 * n.getFrontOffsetX(),
				t.getY() + 0.7 * n.getFrontOffsetY(),
				t.getZ() + 0.7 * n.getFrontOffsetZ(),
			);
		}
		static getFacing(e) {
			return F.getFront(e & 7);
		}
		hasComparatorInputOverride() {
			return !0;
		}
		getComparatorInputOverride(e, t) {
			let n = e.getTileEntity(t);
			return n == null ? 0 : _h.calcRedstone(n);
		}
		getRenderType() {
			return 3;
		}
		getStateForEntityRender(e) {
			return this.defaultState.withState(`facing`, F.SOUTH);
		}
		getStateFromMeta(t) {
			return this.defaultState
				.withState(`facing`, e.getFacing(t))
				.withState(`triggered`, (t & 8) > 0);
		}
		getMetaFromState(e) {
			let t = 0;
			return (
				(t |= e.getProp(`facing`).getIndex()),
				e.getProp(`triggered`) && (t |= 8),
				t
			);
		}
	},
	Npe = class extends Xp {
		constructor(e) {
			super(e, R.solidTransparent, z.piston),
				this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 1, 0.9375);
		}
		getModel(e) {
			return new V(this.name);
		}
		onBlockAdded(e, t, n) {
			e.scheduleUpdate(t, this, this.tickRate(e));
		}
		onNeighborBlockChange(e, t, n, r) {
			e.scheduleUpdate(t, this, this.tickRate(e));
		}
		updateTick(e, t, n) {
			new yf(new _f(n, e, t), n).cancelled || this.checkFall(e, t);
		}
		checkFall(e, t) {
			if (tb.canFallInto(e, t.down()) && t.y >= 0)
				if (
					!tb.fallInstantly &&
					e.isAreaLoaded(t.add(-32, -32, -32), t.add(32, 32, 32))
				)
					e.spawnEntityInWorld(
						new rb(e, t.x + 0.5, t.y, t.z + 0.5, this.defaultState),
					);
				else {
					e.setAir(t);
					let n;
					for (n = t; tb.canFallInto(e, n) && n.y > 0; n = n.down());
					n.y > 0 && e.setBlockState(n, this.defaultState, 2);
				}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return e.isClient || this.teleport(e, t), !0;
		}
		onBlockClicked(e, t, n) {
			this.teleport(e, t);
		}
		teleport(e, t) {
			let n = e.getBlockState(t);
			if (n.getBlock().equals(this))
				for (let r = 0; r < 1e3; ++r) {
					let r = t.add(
						Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16),
						Math.floor(Math.random() * 8) - Math.floor(Math.random() * 8),
						Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16),
					);
					if (e.getBlockState(r).getBlock().isAir()) {
						for (let n = 0; n < 128; ++n) {
							let n = Math.random(),
								i = (Math.random() - 0.5) * 0.2,
								a = (Math.random() - 0.5) * 0.2,
								o = (Math.random() - 0.5) * 0.2,
								s = r.x + (t.x - r.x) * n + (Math.random() - 0.5) * 1 + 0.5,
								c = r.y + (t.y - r.y) * n + Math.random() * 1 - 0.5,
								l = r.z + (t.z - r.z) * n + (Math.random() - 0.5) * 1 + 0.5;
							e.spawnParticle(L.PORTAL, s, c, l, i, a, o, null);
						}
						e.setBlockState(r, n, 2), e.setAir(t);
						return;
					}
				}
		}
		tickRate(e) {
			return 5;
		}
		shouldSideBeRendered(e, t, n) {
			return !0;
		}
		getItem(e, t) {
			return null;
		}
	},
	cx = class extends ax {
		constructor(...e) {
			super(...e), (this.name = `dropper`);
		}
		getName() {
			return this.hasCustomName() ? this.customName : `container.dropper`;
		}
		getGuiID() {
			return `dropper`;
		}
		createContainer(e, t) {
			return new ix(e, this);
		}
	},
	lx = class extends _h {
		constructor(e, t) {
			super(), (this.hopperInventory = t);
			for (let e = 0; e < t.getSizeInventory(); ++e)
				this.addSlotToContainer(new gh(t, e, 44 + e * 18, 20));
			this.addPlayerInventorySlots(e, 51);
		}
		canInteractWith(e) {
			return this.hopperInventory.isUseableByPlayer(e);
		}
		transferStackInSlot(e, t) {
			return this.transferStackByRegions(
				t,
				e,
				[{ from: 0, to: 5, start: 5, end: 41, reverse: !0 }],
				{ start: 0, end: 5 },
			);
		}
	};
function Ppe(e, t) {
	let n = Math.floor((e - 2) / 16),
		r = Math.floor((t + 2) / 16);
	return [Math.min(Math.max(n, 0), 15), Math.min(Math.max(r, 0), 15)];
}
function ux(e) {
	return typeof e.getSlotsForFace == `function`;
}
var dx = class e extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `hopper`),
				(this.stacks = [, , , , ,]),
				(this.transferCooldown = -1),
				(this.asleep = !1),
				(this.sleepChunk = null),
				(this.sleepItemCounts = []),
				(this.sleepSectionLo = 0),
				(this.sleepSectionHi = 0),
				(this.sleepStamp = 0),
				(this.sleepRedstone = !1),
				(this.sleepNeedsItems = !1);
		}
		static {
			this.scannedItems = !1;
		}
		static {
			this.partialCapture = !1;
		}
		writeToNBT(e) {
			super.writeToNBT(e),
				this.writeItemsToNBT(e, this.stacks),
				(e.TransferCooldown = M.int(this.transferCooldown));
		}
		readFromNBT(e) {
			super.readFromNBT(e),
				this.readItemsFromNBT(e, this.stacks),
				e.TransferCooldown != null &&
					(this.transferCooldown = e.TransferCooldown);
		}
		getSizeInventory() {
			return this.stacks.length;
		}
		getStackInSlot(e) {
			return this.stacks[e];
		}
		decrStackSize(e, t) {
			if (this.stacks[e] != null)
				if (this.stacks[e].stackSize <= t) {
					let t = this.stacks[e];
					return (this.stacks[e] = null), t;
				} else {
					let n = this.stacks[e].splitStack(t);
					return this.stacks[e].stackSize == 0 && (this.stacks[e] = null), n;
				}
			else return null;
		}
		removeStackFromSlot(e) {
			if (this.stacks[e] != null) {
				let t = this.stacks[e];
				return (this.stacks[e] = null), t;
			} else return null;
		}
		setInventorySlotContents(e, t) {
			(this.stacks[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.markDirty();
		}
		getName() {
			return this.hasCustomName() ? this.customName : `container.hopper`;
		}
		setCustomName(e) {
			this.customName = e;
		}
		hasCustomName() {
			return this.customName != null;
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			return this.world.getTileEntity(this.pos) == this
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
		openInventory(e) {}
		closeInventory(e) {}
		isItemValidForSlot(e, t) {
			return !0;
		}
		getGuiID() {
			return `hopper`;
		}
		createContainer(e, t) {
			return new lx(e, this);
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.stacks.length; ++e) this.stacks[e] = null;
		}
		update() {
			if (
				this.world != null &&
				this.world.isServer &&
				(--this.transferCooldown, !this.isOnTransferCooldown())
			)
				if (
					(this.setTransferCooldown(0), this.world.sleepingHoppersEnabled?.())
				) {
					if (this.asleep && this.staysAsleep()) return;
					this.runAwake();
				} else (this.asleep = !1), this.updateHopper();
		}
		staysAsleep() {
			if (
				this.sleepChunk.tileStamp !== this.sleepStamp ||
				this.world.isRedstoneEnabled() !== this.sleepRedstone
			)
				return !1;
			if (this.sleepNeedsItems) {
				let e = this.sleepItemCounts;
				for (let t = 0; t < e.length; t++) {
					let n = e[t];
					for (let e = this.sleepSectionLo; e <= this.sleepSectionHi; e++)
						if (n[e] !== 0) return !1;
				}
			}
			return !0;
		}
		runAwake() {
			let t = this.world,
				n = this.pos,
				r = t.getChunkByID(n.x >> 4, n.z >> 4),
				i = r.tileStamp,
				a = t.tileWakeDeferred,
				o = [];
			(t.tileWakeDeferred = o), (e.scannedItems = !1), (e.partialCapture = !1);
			let s = !1;
			try {
				s = this.updateHopper();
			} finally {
				t.tileWakeDeferred = a;
			}
			if (s || e.partialCapture) {
				for (let e = 0; e < o.length; e += 2)
					a === null
						? t.bumpTileStampAt(o[e], o[e + 1])
						: a.push(o[e], o[e + 1]);
				this.asleep = !1;
				return;
			}
			if (
				((this.asleep = !0),
				(this.sleepChunk = r),
				(this.sleepStamp = i),
				(this.sleepRedstone = t.isRedstoneEnabled()),
				(this.sleepNeedsItems = e.scannedItems),
				this.sleepNeedsItems)
			) {
				let e = [];
				t.collectItemQueryChunks(n.x, n.z, n.x + 1, n.z + 1, e),
					(this.sleepItemCounts = e.map((e) => e.itemCounts)),
					([this.sleepSectionLo, this.sleepSectionHi] = Ppe(n.y, n.y + 2));
			}
		}
		isAsleep() {
			return this.asleep;
		}
		updateHopper() {
			if (
				this.world != null &&
				this.world.isServer &&
				!this.isOnTransferCooldown() &&
				this.isTransferEnabled()
			) {
				let t = !1;
				if (
					(this.isInventoryEmpty() || (t = this.transferItemsOut()),
					this.isFull() || (t = e.captureDroppedItems(this) || t),
					t)
				)
					return this.setTransferCooldown(8), this.markDirty(), !0;
			}
			return !1;
		}
		isTransferEnabled() {
			let e = !this.world.isBlockPowered(this.pos),
				t = this.getBlockState();
			return (
				t.getProp(`enabled`) !== e &&
					this.world.setBlockState(this.pos, t.withState(`enabled`, e), 2),
				e
			);
		}
		getBlockState() {
			return this.world.getBlockState(this.pos);
		}
		isInventoryEmpty() {
			for (let e of this.stacks) if (e != null) return !1;
			return !0;
		}
		isFull() {
			for (let e of this.stacks)
				if (e == null || e.stackSize != e.getMaxStackSize()) return !1;
			return !0;
		}
		transferItemsOut() {
			let t = this.getBlockState().getProp(`facing`);
			if (t == null) return !1;
			let n = e.getInventoryAtPosition(
				this.world,
				this.pos.x + t.getFrontOffsetX(),
				this.pos.y + t.getFrontOffsetY(),
				this.pos.z + t.getFrontOffsetZ(),
			);
			if (n == null) return !1;
			{
				let r = t.getOpposite();
				if (e.isInventoryFull(n, r)) return !1;
				for (let t = 0; t < this.getSizeInventory(); ++t)
					if (this.getStackInSlot(t) != null) {
						let i = this.getStackInSlot(t).clone(),
							a = e.putStackInInventoryAllSlots(n, this.decrStackSize(t, 1), r);
						if (a == null || a.stackSize == 0) return n.markDirty(), !0;
						this.setInventorySlotContents(t, i);
					}
				return !1;
			}
		}
		static isInventoryFull(e, t) {
			if (ux(e))
				for (let n of e.getSlotsForFace(t)) {
					let t = e.getStackInSlot(n);
					if (t == null || t.stackSize != t.getMaxStackSize()) return !1;
				}
			else {
				let t = e.getSizeInventory();
				for (let n = 0; n < t; ++n) {
					let t = e.getStackInSlot(n);
					if (t == null || t.stackSize != t.getMaxStackSize()) return !1;
				}
			}
			return !0;
		}
		static isInventoryEmptyFrom(e, t) {
			if (ux(e)) {
				for (let n of e.getSlotsForFace(t))
					if (e.getStackInSlot(n) != null) return !1;
			} else {
				let t = e.getSizeInventory();
				for (let n = 0; n < t; ++n) if (e.getStackInSlot(n) != null) return !1;
			}
			return !0;
		}
		static captureDroppedItems(t) {
			let n = e.getHopperInventory(t);
			if (n != null) {
				let r = F.DOWN;
				if (e.isInventoryEmptyFrom(n, r)) return !1;
				if (ux(n)) {
					for (let i of n.getSlotsForFace(r))
						if (e.pullItemFromSlot(t, n, i, r)) return !0;
				} else {
					let i = n.getSizeInventory();
					for (let a = 0; a < i; ++a)
						if (e.pullItemFromSlot(t, n, a, r)) return !0;
				}
			} else {
				e.scannedItems = !0;
				for (let n of e.getCaptureItems(
					t.getWorld(),
					t.getXPos(),
					t.getYPos(),
					t.getZPos(),
				))
					if (e.putDropInInventoryAllSlots(t, n)) return !0;
			}
			return !1;
		}
		static pullItemFromSlot(t, n, r, i) {
			let a = n.getStackInSlot(r);
			if (a != null && e.canExtractItemFromSlot(n, a, r, i)) {
				let i = a.clone(),
					o = e.putStackInInventoryAllSlots(t, n.decrStackSize(r, 1), null);
				if (o == null || o.stackSize == 0) return n.markDirty(), !0;
				n.setInventorySlotContents(r, i);
			}
			return !1;
		}
		static putDropInInventoryAllSlots(t, n) {
			let r = !1;
			if (n == null || n.dead) return !1;
			{
				let i = n.getEntityItem().clone(),
					a = e.putStackInInventoryAllSlots(t, i, null);
				return (
					a != null && a.stackSize != 0
						? (a.stackSize !== n.getEntityItem().stackSize &&
								(e.partialCapture = !0),
							n.PuAVJfFjzBxEwzTzNA(a))
						: ((r = !0), (n.getEntityItem().stackSize = 0), n.setDead()),
					r
				);
			}
		}
		static putStackInInventoryAllSlots(t, n, r) {
			if (ux(t) && r != null) {
				let i = t.getSlotsForFace(r);
				for (let a = 0; a < i.length && n != null && n.stackSize > 0; ++a)
					n = e.insertStack(t, n, i[a], r);
			} else {
				let i = t.getSizeInventory();
				for (let a = 0; a < i && n != null && n.stackSize > 0; ++a)
					n = e.insertStack(t, n, a, r);
			}
			return n != null && n.stackSize == 0 && (n = null), n;
		}
		static canInsertItemToSlot(e, t, n, r) {
			let i = e.isItemValidForSlot;
			return (
				(typeof i != `function` || i.call(e, n, t)) &&
				(!ux(e) || r == null || e.canInsertItem(n, t, r))
			);
		}
		static canExtractItemFromSlot(e, t, n, r) {
			return !ux(e) || e.canExtractItem(n, t, r);
		}
		static insertStack(t, n, r, i) {
			let a = t.getStackInSlot(r);
			if (e.canInsertItemToSlot(t, n, r, i)) {
				let i = !1;
				if (a == null) t.setInventorySlotContents(r, n), (n = null), (i = !0);
				else if (e.canCombine(a, n)) {
					let e = n.getMaxStackSize() - a.stackSize,
						t = Math.min(n.stackSize, e);
					(n.stackSize -= t), (a.stackSize += t), (i = t > 0);
				}
				i &&
					(t instanceof e && !t.mayTransfer() && t.setTransferCooldown(8),
					t.markDirty());
			}
			return n;
		}
		static canCombine(e, t) {
			return (
				e.getItem() == t.getItem() &&
				e.getMetadata() == t.getMetadata() &&
				e.stackSize <= e.getMaxStackSize() &&
				U.areItemStackTagsEqual(e, t)
			);
		}
		static getHopperInventory(t) {
			return e.getInventoryAtPosition(
				t.getWorld(),
				t.getXPos(),
				t.getYPos() + 1,
				t.getZPos(),
			);
		}
		static getCaptureItems(e, t, n, r) {
			let i = new rr(
				new E(t - 0.5, n - 0.5, r - 0.5),
				new E(t + 0.5, n + 1.5, r + 0.5),
			);
			return e.getEntitiesWithinAABB(`item`, i).filter((e) => !e.dead);
		}
		static getInventoryAtPosition(e, t, n, r) {
			let i = new I(Math.floor(t), Math.floor(n), Math.floor(r)),
				a = e.getBlockState(i).getBlock();
			if (!a.isTileEntity) return null;
			if (a instanceof Gb) return a.getContainer(e, i);
			let o = e.getTileEntity(i);
			return o != null && typeof o.getSizeInventory == `function` ? o : null;
		}
		getWorld() {
			return this.world;
		}
		getXPos() {
			return this.pos.x + 0.5;
		}
		getYPos() {
			return this.pos.y + 0.5;
		}
		getZPos() {
			return this.pos.z + 0.5;
		}
		setTransferCooldown(e) {
			this.transferCooldown = e;
		}
		isOnTransferCooldown() {
			return this.transferCooldown > 0;
		}
		mayTransfer() {
			return this.transferCooldown > 8;
		}
	},
	Fpe = class extends sx {
		constructor() {
			super(`dropper`);
		}
		getBehavior(e) {
			return sx.defaultDispenseBehavior;
		}
		dispense(e, t) {
			let n = new ox(e, t),
				r = n.getBlockTileEntity();
			if (r == null) return;
			let i = r.getDispenseSlot();
			if (i < 0) return;
			let a = r.getStackInSlot(i);
			if (a == null) return;
			let o = e.getBlockState(t).getProp(`facing`),
				s = t.offset(o),
				c = dx.getInventoryAtPosition(e, s.x, s.y, s.z),
				l;
			if (c == null)
				(l = this.getBehavior(a).dispense(n, a)),
					l != null && l.stackSize <= 0 && (l = null);
			else {
				let e = dx.putStackInInventoryAllSlots(
					c,
					a.clone().splitStack(1),
					o.getOpposite(),
				);
				e == null || e.stackSize == 0
					? ((l = a.clone()), --l.stackSize <= 0 && (l = null))
					: (l = a.clone());
			}
			r.setInventorySlotContents(i, l);
		}
		createNewTileEntity(e) {
			return new cx();
		}
	},
	Ipe = class extends gh {
		isItemValid(e) {
			return !0;
		}
		getSlotStackLimit() {
			return 1;
		}
	},
	Lpe = class extends gh {
		isItemValid(e) {
			return e.getItem() == W.lapis_lazuli;
		}
	},
	fx = class extends _h {
		constructor(e, t, n = I.ORIGIN) {
			super(),
				(this.lastEnchantLevels = [-2, -2, -2]),
				(this.lastEnchantId = [-2, -2, -2]),
				(this.enchantClue = [null, null, null]),
				(this.tableInventory = new yh(`Enchant`, 2)),
				(this.enchantLevels = [0, 0, 0]),
				(this.enchantId = [-1, -1, -1]),
				(this.worldPointer = t),
				(this.position = n),
				this.addSlotToContainer(new Ipe(this.tableInventory, 0, 15, 47)),
				this.addSlotToContainer(new Lpe(this.tableInventory, 1, 35, 47)),
				this.addPlayerInventorySlots(e, 84);
		}
		onCraftGuiOpened(e) {
			super.onCraftGuiOpened(e),
				e.sendProgressBarUpdate(this, 0, this.enchantLevels[0]),
				e.sendProgressBarUpdate(this, 1, this.enchantLevels[1]),
				e.sendProgressBarUpdate(this, 2, this.enchantLevels[2]),
				e.sendProgressBarUpdate(this, 4, this.enchantId[0]),
				e.sendProgressBarUpdate(this, 5, this.enchantId[1]),
				e.sendProgressBarUpdate(this, 6, this.enchantId[2]);
		}
		detectAndSendChanges() {
			super.detectAndSendChanges();
			for (let e = 0; e < this.crafters.length; ++e) {
				let t = this.crafters[e];
				for (let e = 0; e < 3; ++e)
					this.enchantLevels[e] !== this.lastEnchantLevels[e] &&
						t.sendProgressBarUpdate(this, e, this.enchantLevels[e]),
						this.enchantId[e] !== this.lastEnchantId[e] &&
							t.sendProgressBarUpdate(this, e + 4, this.enchantId[e]);
			}
			for (let e = 0; e < 3; ++e)
				(this.lastEnchantLevels[e] = this.enchantLevels[e]),
					(this.lastEnchantId[e] = this.enchantId[e]);
		}
		slotClick(e, t, n, r) {
			let i = super.slotClick(e, t, n, r);
			return this.onCraftMatrixChanged(this.tableInventory), i;
		}
		updateProgressBar(e, t) {
			e >= 0 && e <= 2
				? (this.enchantLevels[e] = t)
				: e == 3 ||
					(e >= 4 && e <= 6
						? (this.enchantId[e - 4] = t)
						: super.updateProgressBar(e, t));
		}
		onCraftMatrixChanged(e) {
			if (e == this.tableInventory) {
				let t = e.getStackInSlot(0);
				if (t != null && t.isItemEnchantable()) {
					if (!this.worldPointer.isClient) {
						let e = 0;
						for (let t = -1; t <= 1; ++t)
							for (let n = -1; n <= 1; ++n)
								(t != 0 || n != 0) &&
									this.worldPointer.isAir(this.position.add(n, 0, t)) &&
									this.worldPointer.isAir(this.position.add(n, 1, t)) &&
									(this.worldPointer
										.getBlockState(this.position.add(n * 2, 0, t * 2))
										.getBlock() == G.bookshelf && ++e,
									this.worldPointer
										.getBlockState(this.position.add(n * 2, 1, t * 2))
										.getBlock() == G.bookshelf && ++e,
									n != 0 &&
										t != 0 &&
										(this.worldPointer
											.getBlockState(this.position.add(n * 2, 0, t))
											.getBlock() == G.bookshelf && ++e,
										this.worldPointer
											.getBlockState(this.position.add(n * 2, 1, t))
											.getBlock() == G.bookshelf && ++e,
										this.worldPointer
											.getBlockState(this.position.add(n, 0, t * 2))
											.getBlock() == G.bookshelf && ++e,
										this.worldPointer
											.getBlockState(this.position.add(n, 1, t * 2))
											.getBlock() == G.bookshelf && ++e));
						for (let n = 0; n < 3; ++n)
							(this.enchantLevels[n] = Ep.calcItemStackEnchantability(n, e, t)),
								(this.enchantId[n] = -1),
								this.enchantLevels[n] < n + 1 && (this.enchantLevels[n] = 0);
						for (let e = 0; e < 3; ++e)
							if (((this.enchantClue[e] = null), this.enchantLevels[e] > 0)) {
								let n = this.func_178148_a(t, e, this.enchantLevels[e]);
								if (n != null && n.length) {
									this.enchantClue[e] = n;
									let t = n[0];
									this.enchantId[e] =
										t.enchantmentobj.effectId | (t.enchantmentLevel << 8);
								} else (this.enchantLevels[e] = 0), (this.enchantId[e] = -1);
							}
						this.detectAndSendChanges();
					}
				} else
					for (let e = 0; e < 3; ++e)
						(this.enchantLevels[e] = 0),
							(this.enchantId[e] = -1),
							(this.enchantClue[e] = null);
			}
		}
		enchantItem(e, t) {
			let n = this.tableInventory.getStackInSlot(0),
				r = this.tableInventory.getStackInSlot(1),
				i = t + 1,
				a = this.worldPointer.enchantingRequiresLapis();
			if (a && (r == null || r.stackSize < i) && !e.abilities.creative)
				return !1;
			if (
				this.enchantLevels[t] > 0 &&
				n != null &&
				((e.experienceLevel >= i &&
					e.experienceLevel >= this.enchantLevels[t]) ||
					e.abilities.creative)
			) {
				if (!this.worldPointer.isClient) {
					let o =
							this.enchantClue[t] ??
							this.func_178148_a(n, t, this.enchantLevels[t]),
						s = n.getItem() == W.book;
					if (o != null && o.length > 0) {
						e.AfsXNdaoUxvEsvfCiMojl(i);
						for (let e = 0; e < o.length; ++e) {
							let t = o[e];
							s || n.addEnchantment(t.enchantmentobj, t.enchantmentLevel);
						}
						!e.abilities.creative &&
							a &&
							((r.stackSize -= i),
							r.stackSize <= 0 &&
								this.tableInventory.setInventorySlotContents(1, null)),
							this.tableInventory.markDirty(),
							this.onCraftMatrixChanged(this.tableInventory);
					}
				}
				return !0;
			} else return !1;
		}
		func_178148_a(e, t, n) {
			let r = Ep.buildEnchantmentList(e, n);
			return (
				e.getItem() == W.book &&
					r != null &&
					r.length > 1 &&
					r.splice(H(r.length), 1),
				r ?? []
			);
		}
		getLapisAmount() {
			let e = this.tableInventory.getStackInSlot(1);
			return e == null ? 0 : e.stackSize;
		}
		onContainerClosed(e) {
			if ((super.onContainerClosed(e), !this.worldPointer.isClient))
				for (let t = 0; t < this.tableInventory.getSizeInventory(); ++t) {
					let n = this.tableInventory.removeStackFromSlot(t);
					n != null && e.dropPlayerItemWithRandomChoice(n, !1);
				}
		}
		canInteractWith(e) {
			return this.worldPointer.getBlockState(this.position).getBlock() ==
				G.enchanting_table
				? e.pos.distanceToSquared(
						new E(
							this.position.getX() + 0.5,
							this.position.getY() + 0.5,
							this.position.getZ() + 0.5,
						),
					) <= 64
				: !1;
		}
		transferStackInSlot(e, t) {
			return this.handleShiftTransfer(t, e, (e) => {
				if (t == 0) {
					if (!this.mergeItemStack(e, 2, 38, !0)) return !1;
				} else if (t == 1) {
					if (!this.mergeItemStack(e, 2, 38, !0)) return !1;
				} else if (e.getItem() == W.lapis_lazuli) {
					if (!this.mergeItemStack(e, 1, 2, !0)) return !1;
				} else {
					if (
						this.inventorySlots[0].getHasStack() ||
						!this.inventorySlots[0].isItemValid(e)
					)
						return !1;
					e.hasTagCompound() && e.stackSize == 1
						? (this.inventorySlots[0].putStack(e.clone()), (e.stackSize = 0))
						: e.stackSize >= 1 &&
							(this.inventorySlots[0].putStack(
								new U(e.getItem(), 1, e.getMetadata()),
							),
							--e.stackSize);
				}
				return !0;
			});
		}
	},
	px = class extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `enchanting_table`),
				(this.tickCount = 0),
				(this.pageFlip = 0),
				(this.pageFlipPrev = 0),
				(this.field_145932_k = 0),
				(this.field_145929_l = 0),
				(this.bookSpread = 0),
				(this.bookSpreadPrev = 0),
				(this.bookRotation = 0),
				(this.bookRotationPrev = 0),
				(this.field_145924_q = 0);
		}
		writeToNBT(e) {
			super.writeToNBT(e);
		}
		readFromNBT(e) {
			super.readFromNBT(e);
		}
		update() {
			(this.bookSpreadPrev = this.bookSpread),
				(this.bookRotationPrev = this.bookRotation);
			let e = this.world.getClosestPlayer(
				this.pos.getX() + 0.5,
				this.pos.getY() + 0.5,
				this.pos.getZ() + 0.5,
				3,
			);
			if (e != null) {
				let t = e.pos.x - (this.pos.getX() + 0.5),
					n = e.pos.z - (this.pos.getZ() + 0.5);
				if (
					((this.field_145924_q = Math.atan2(n, t)),
					(this.bookSpread += 0.1),
					this.bookSpread < 0.5 || H(40) == 0)
				) {
					let e = this.field_145932_k;
					do this.field_145932_k += H(4) - H(4);
					while (e == this.field_145932_k);
				}
			} else (this.field_145924_q += 0.02), (this.bookSpread -= 0.1);
			for (; this.bookRotation >= Math.PI; ) this.bookRotation -= Math.PI * 2;
			for (; this.bookRotation < -Math.PI; ) this.bookRotation += Math.PI * 2;
			for (; this.field_145924_q >= Math.PI; )
				this.field_145924_q -= Math.PI * 2;
			for (; this.field_145924_q < -Math.PI; )
				this.field_145924_q += Math.PI * 2;
			let t = this.field_145924_q - this.bookRotation;
			for (; t >= Math.PI; ) t -= Math.PI * 2;
			for (; t < -Math.PI; ) t += Math.PI * 2;
			(this.bookRotation += t * 0.4),
				(this.bookSpread = (0, N.clamp)(this.bookSpread, 0, 1)),
				++this.tickCount,
				(this.pageFlipPrev = this.pageFlip);
			let n = (this.field_145932_k - this.pageFlip) * 0.4;
			(n = (0, N.clamp)(n, -0.2, 0.2)),
				(this.field_145929_l += (n - this.field_145929_l) * 0.9),
				(this.pageFlip += this.field_145929_l);
		}
		getName() {
			return this.hasCustomName() ? this.customName : `container.enchant`;
		}
		hasCustomName() {
			return this.customName != null && this.customName.length > 0;
		}
		createContainer(e, t) {
			return new fx(e, this.world, this.pos);
		}
		getGuiID() {
			return `enchanting_table`;
		}
	},
	Rpe = class extends Jm {
		constructor() {
			super(`enchanting_table`, R.slab, z.stone),
				this.setBlockBounds(0, 0, 0, 1, 0.75, 1);
		}
		getModel(e) {
			return new V(`enchanting_table`);
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		randomDisplayTick(e, t, n) {
			super.randomDisplayTick(e, t, n);
			for (let n = -2; n <= 2; ++n)
				for (let r = -2; r <= 2; ++r)
					if (
						(n > -2 && n < 2 && r == -1 && (r = 2),
						Math.floor(Math.random() * 16) == 0)
					)
						for (let i = 0; i <= 1; ++i) {
							let a = t.add(n, i, r);
							if (e.getBlockState(a).getBlock().equals(G.bookshelf)) {
								if (!e.isAir(t.add(n / 2, 0, r / 2))) break;
								e.spawnParticle(
									L.ENCHANTMENT_TABLE,
									t.x + 0.5,
									t.y + 2,
									t.z + 0.5,
									n + Math.random() - 0.5,
									i - Math.random() - 1,
									r + Math.random() - 0.5,
									null,
								);
							}
						}
		}
		createNewTileEntity(e) {
			return new px();
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = e.getTileEntity(t);
				return n instanceof px && r.displayGui(n), !0;
			}
		}
		onBlockPlacedBy(e, t, n, r, i) {
			super.onBlockPlacedBy(e, t, n, r, i);
		}
	},
	mx = class e extends hf {
		constructor(...e) {
			super(...e),
				(this.name = `ender_chest`),
				(this.lidAngle = 0),
				(this.prevLidAngle = 0),
				(this.numPlayersUsing = 0),
				(this.ticksSinceSync = 0);
		}
		static {
			this.OPEN_SYNC_TICKS = 20;
		}
		static {
			this.CLOSED_SYNC_TICKS = 400;
		}
		update() {
			let t =
				this.numPlayersUsing > 0 ? e.OPEN_SYNC_TICKS : e.CLOSED_SYNC_TICKS;
			++this.ticksSinceSync >= t &&
				((this.ticksSinceSync = 0),
				this.world.addBlockEvent(
					this.pos,
					G.ender_chest,
					1,
					this.numPlayersUsing,
				)),
				(this.prevLidAngle = this.lidAngle);
			let n = this.pos.x,
				r = this.pos.y,
				i = this.pos.z,
				a = 0.1;
			if (this.numPlayersUsing > 0 && this.lidAngle == 0) {
				let e = n + 0.5,
					t = i + 0.5;
				this.world.isServer &&
					this.world.playSoundAtPosition(
						`random.chestopen`,
						0.5,
						Math.random() * 0.1 + 0.9,
						new E(e, r + 0.5, t),
					);
			}
			if (
				(this.numPlayersUsing == 0 && this.lidAngle > 0) ||
				(this.numPlayersUsing > 0 && this.lidAngle < 1)
			) {
				let e = this.lidAngle;
				this.numPlayersUsing > 0 ? (this.lidAngle += a) : (this.lidAngle -= a),
					this.lidAngle > 1 && (this.lidAngle = 1);
				let t = 0.5;
				if (this.lidAngle < t && e >= t) {
					let e = n + 0.5,
						t = i + 0.5;
					this.world.isServer &&
						this.world.playSoundAtPosition(
							`random.chestclosed`,
							0.5,
							Math.random() * 0.1 + 0.9,
							new E(e, r + 0.5, t),
						);
				}
				this.lidAngle < 0 && (this.lidAngle = 0);
			}
		}
		receiveClientEvent(e, t) {
			return e == 1
				? ((this.numPlayersUsing = t), !0)
				: super.receiveClientEvent(e, t);
		}
		invalidate() {
			this.updateContainingBlockInfo(), super.invalidate();
		}
		openChest() {
			++this.numPlayersUsing,
				this.world.addBlockEvent(
					this.pos,
					G.ender_chest,
					1,
					this.numPlayersUsing,
				);
		}
		closeChest() {
			--this.numPlayersUsing,
				this.world.addBlockEvent(
					this.pos,
					G.ender_chest,
					1,
					this.numPlayersUsing,
				);
		}
		canBeUsed(e) {
			return this.world.getTileEntity(this.pos) == this
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
	},
	zpe = class extends Jm {
		constructor() {
			super(`ender_chest`, R.rock, z.stone),
				this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 0.875, 0.9375),
				(this.lightOpacity = 0);
		}
		getRenderType() {
			return Yp.TESR;
		}
		getItemDropped(e, t) {
			return W.getItemByName(`obsidian`);
		}
		quantityDropped() {
			return 8;
		}
		canSilkHarvest() {
			return !0;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		onBlockPlacedBy(e, t, n, r, i) {
			e.setBlockState(
				t,
				n.withState(`facing`, r.getHorizontalDirection().getOpposite()),
				2,
			);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			let c = r.NmGyPDlEVZTTmzBlpiFoIy(),
				l = e.getTileEntity(t);
			if (c != null && l instanceof mx) {
				let n = e.getBlockState(t.up());
				return e.getBlockState(t.up()).getBlock().isNormalCube(n) || e.isClient
					? !0
					: (c.setChestTileEntity(l), r.displayGUIChest(c), !0);
			} else return !0;
		}
		createNewTileEntity(e) {
			return new mx();
		}
		randomDisplayTick(e, t, n) {
			for (let n = 0; n < 3; ++n) {
				let n = Math.floor(Math.random() * 2) * 2 - 1,
					r = Math.floor(Math.random() * 2) * 2 - 1,
					i = t.x + 0.5 + 0.25 * n,
					a = t.y + Math.random(),
					o = t.z + 0.5 + 0.25 * r,
					s = Math.random() * n,
					c = (Math.random() - 0.5) * 0.125,
					l = Math.random() * r;
				e.spawnParticle(L.PORTAL, i, a, o, s, c, l, null);
			}
		}
		getStateFromMeta(e) {
			let t = F.getFront(e);
			return (
				t.getAxis() == P.Y && (t = F.NORTH),
				this.defaultState.withState(`facing`, t)
			);
		}
		getMetaFromState(e) {
			return e.getProp(`facing`).getIndex();
		}
	},
	Bpe = class extends vf {
		constructor(e, t) {
			super(e), (this.newBlockState = t), (this.cancelled = !1);
		}
	},
	Vpe = class e extends Xp {
		constructor() {
			super(`farmland`, R.ground, z.gravel),
				(this.needsRandomTick = !0),
				this.setBlockBounds(0, 0, 0, 1, 0.9375, 1);
		}
		showInCreativeMenu() {
			return !1;
		}
		hasItemForm() {
			return !1;
		}
		getModel(e) {
			return e.getProp(`moisture`) > 0
				? new V(`farmland_moist`)
				: new V(`farmland`);
		}
		getCollisionBoundingBox(e, t, n) {
			return new rr(new E(t.x, t.y, t.z), new E(t.x + 1, t.y + 1, t.z + 1));
		}
		updateTick(e, t, n) {
			let r = n.getProp(`moisture`);
			!this.hasWater(e, t) && !e.isRainingAt(t.up())
				? r > 0
					? e.setBlockState(t, n.withState(`moisture`, r - 1), 2)
					: this.hasCrops(e, t) || e.setBlockState(t, G.dirt.defaultState)
				: r < 7 && e.setBlockState(t, n.withState(`moisture`, 7), 2);
		}
		onFallenUpon(t, n, r, i) {
			if (r instanceof vp) {
				if (t.isServer && Math.random() < i - 0.5) {
					if (!(r instanceof pg) && !t.getMobGriefing()) return;
					e.turnToDirt(n, t);
				}
				super.onFallenUpon(t, n, r, i);
			}
		}
		hasCrops(e, t) {
			let n = e.getBlockState(t.up()).getBlock();
			return n instanceof Ab || !!n.def?.crop;
		}
		hasWater(e, t) {
			for (let n of I.getAllInBoxMutable(t.add(-4, 0, -4), t.add(4, 1, 4)))
				if (e.getBlockState(n).getBlock().type == `liquid`) return !0;
			return !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			super.onNeighborBlockChange(e, t, n, r),
				e.getBlockState(t.up()).getBlock().material.isSolid() &&
					e.setBlockState(t, G.dirt.defaultState);
		}
		getItemDropped(e, t) {
			return W.getItemByBlock(G.dirt);
		}
		getItem(e, t) {
			return W.getItemByBlock(G.dirt);
		}
		getStateFromMeta(e) {
			return this.defaultState.withState(`moisture`, e & 7);
		}
		getMetaFromState(e) {
			return e.getProp(`moisture`);
		}
		static turnToDirt(e, t) {
			let n = new Bpe(new _f(t.getBlockState(e), t, e), G.dirt.defaultState);
			t.handleEvent(n), !n.cancelled && t.setBlockState(e, G.dirt.defaultState);
		}
	},
	hx = class extends Xp {
		constructor(e = `fire`) {
			super(e, R.fire, z.cloth),
				(this.type = `fire`),
				(this.isReplaceable = !0);
		}
		getModel(e) {
			let t = [],
				n = !0;
			for (let r in Me)
				e.getProp(r)
					? t.push(new V(`${this.name}_side0`).rotate(Me[r], P.Y))
					: (n = !1);
			return (
				e.getProp(`up`) && t.push(new V(`${this.name}_up0`)),
				n && t.push(new V(`${this.name}_floor0`)),
				t.length === 0 && t.push(new V(`${this.name}_floor0`)),
				t.reduce((e, t) => e.merge(t))
			);
		}
		hasItemForm() {
			return !1;
		}
		getQuantityDrop(e, t) {
			return 0;
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {}
		updateTick(e, t, n) {
			Math.random() > 0.9 && e.setAir(t);
		}
		blocksMovement() {
			return !1;
		}
		getBlockStateWithFaces(e, t) {
			let n = !1,
				r = !1,
				i = !1,
				a = !1,
				o = !1;
			return (
				e.getBlock(t.down()).blocksMovement()
					? (r = a = i = o = !0)
					: (e.getBlock(t.up()) !== G.air && (n = !0),
						e.getBlock(t.east()) !== G.air && (i = !0),
						e.getBlock(t.west()) !== G.air && (o = !0),
						e.getBlock(t.north()) !== G.air && (r = !0),
						e.getBlock(t.south()) !== G.air && (a = !0)),
				this.blockStateManager.getBlockState({
					age: 0,
					up: n,
					north: r,
					east: i,
					south: a,
					west: o,
				})
			);
		}
		onBlockAdded(e, t, n) {
			this.name === `fire` && G.hell_portal.checkForPortal(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = this.getBlockStateWithFaces(e, t),
				a = i.properties;
			a.up || a.north || a.east || a.south || a.west
				? e.setBlockState(t, i, 2)
				: e.setAir(t);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.getBlockStateWithFaces(e, t);
		}
	},
	gx = class e extends Xp {
		static {
			this.byContent = new Map();
		}
		constructor(t, n = null) {
			super(t, R.circuits, z.stone),
				(this.contentName = n),
				this.setBlockBounds(0.3125, 0, 0.3125, 0.6875, 0.375, 0.6875),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				n != null && e.byContent.set(n, this);
		}
		isEmptyPot() {
			return this.contentName == null;
		}
		static pottedByContent(t) {
			return e.byContent.get(t);
		}
		hasItemForm() {
			return this.contentName == null;
		}
		onBlockActivated(t, n, r, i, a, o, s, c) {
			if (t.isClient) return !0;
			let l = i.inventory.getCurrentItem();
			if (this.contentName == null) {
				let r = l?.item.getBlockForm(),
					a = r == null ? void 0 : e.byContent.get(r.name);
				return a == null
					? !0
					: (t.setBlockState(n, a.defaultState),
						i.abilities.creative ||
							i.inventory.decrStackSize(i.inventory.currentItem, 1),
						!0);
			}
			let u = W.getItemByName(this.contentName);
			if (u != null) {
				let e = new U(u, 1);
				l == null
					? i.inventory.setInventorySlotContents(i.inventory.currentItem, e)
					: i.inventory.addItemStackToInventory(e) || Xp.spawnAsEntity(t, n, e);
			}
			return t.setBlockState(n, G.flower_pot.defaultState), !0;
		}
		canPlaceBlockAt(e, t) {
			return (
				super.canPlaceBlockAt(e, t) &&
				qm.doesBlockHaveSolidTopSurface(e, t.down())
			);
		}
		onNeighborBlockChange(e, t, n, r) {
			qm.doesBlockHaveSolidTopSurface(e, t.down()) ||
				(this.dropBlockAsItem(e, t, n, 0), e.setAir(t));
		}
		getItemDropped(e, t) {
			return W.getItemByBlock(G.flower_pot);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			if (
				(super.dropBlockAsItemWithChance(e, t, n, r, i),
				this.contentName == null || !e.isServer)
			)
				return;
			let a = W.getItemByName(this.contentName);
			a != null && Xp.spawnAsEntity(e, t, new U(a, 1));
		}
	},
	_x = class e extends gh {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		isItemValid(t) {
			return yx.isItemFuel(t) || e.isBucket(t);
		}
		getItemStackLimit(t) {
			return e.isBucket(t) ? 1 : super.getItemStackLimit(t);
		}
		static isBucket(e) {
			return e != null && e.getItem() != null && e.getItem().equals(W.bucket);
		}
	},
	Hpe = class extends gh {
		constructor(e, t, n, r, i) {
			super(t, n, r, i), (this.thePlayer = e);
		}
		isItemValid(e) {
			return !1;
		}
		decrStackSize(e) {
			return (
				this.getHasStack() &&
					(this.field_75228_b += Math.min(e, this.getStack().stackSize)),
				super.decrStackSize(e)
			);
		}
		onPickupFromSlot(e, t) {
			this.onCrafting(t), super.onPickupFromSlot(e, t);
		}
		canTakePartial() {
			return !1;
		}
		onCrafting(e, t) {
			if (
				(t && (this.field_75228_b += t),
				e.onCrafting(this.thePlayer.world, this.thePlayer, this.field_75228_b),
				!this.thePlayer.world.isClient)
			) {
				let t = this.field_75228_b,
					n = Oh.getSmeltingExperience(e);
				if (n == 0) t = 0;
				else if (n < 1) {
					let e = Math.floor(t * n);
					e < Math.ceil(t * n) && Math.random() < t * n - e && ++e, (t = e);
				}
				for (; t > 0; ) {
					let e = dp.getXPSplit(t);
					(t -= e),
						this.thePlayer.world.spawnEntityInWorld(
							new dp(
								this.thePlayer.world,
								this.thePlayer.pos.x,
								this.thePlayer.pos.y + 0.5,
								this.thePlayer.pos.z + 0.5,
								e,
							),
						);
				}
			}
			this.field_75228_b = 0;
		}
	},
	vx = class extends _h {
		constructor(e, t) {
			super(),
				(this.tileFurnace = t),
				this.addSlotToContainer(new gh(t, 0, 56, 17)),
				this.addSlotToContainer(new _x(t, 1, 56, 53)),
				this.addSlotToContainer(new Hpe(e.player, t, 2, 116, 35)),
				this.addPlayerInventorySlots(e, 84);
		}
		onCraftGuiOpened(e) {
			super.onCraftGuiOpened(e), e.sendAllUpdates(this, this.tileFurnace);
		}
		detectAndSendChanges() {
			super.detectAndSendChanges();
			for (let e = 0; e < this.crafters.length; ++e) {
				let t = this.crafters[e];
				this.cookTime != this.tileFurnace.getField(2) &&
					t.sendProgressBarUpdate(this, 2, this.tileFurnace.getField(2)),
					this.furnaceBurnTime != this.tileFurnace.getField(0) &&
						t.sendProgressBarUpdate(this, 0, this.tileFurnace.getField(0)),
					this.currentItemBurnTime != this.tileFurnace.getField(1) &&
						t.sendProgressBarUpdate(this, 1, this.tileFurnace.getField(1)),
					this.totalCookTime != this.tileFurnace.getField(3) &&
						t.sendProgressBarUpdate(this, 3, this.tileFurnace.getField(3));
			}
			(this.cookTime = this.tileFurnace.getField(2)),
				(this.furnaceBurnTime = this.tileFurnace.getField(0)),
				(this.currentItemBurnTime = this.tileFurnace.getField(1)),
				(this.totalCookTime = this.tileFurnace.getField(3));
		}
		updateProgressBar(e, t) {
			this.tileFurnace.setField(e, t);
		}
		canInteractWith(e) {
			return this.tileFurnace.isUseableByPlayer(e);
		}
		transferStackInSlot(e, t) {
			return this.handleShiftTransfer(t, e, (e, n, r) => {
				if (t == 2) {
					if (!this.mergeItemStack(e, 3, 39, !0)) return !1;
					n.onSlotChange(e, r);
				} else if (t != 1 && t != 0) {
					if (Oh.getSmeltingResult(e) != null) {
						if (!this.mergeItemStack(e, 0, 1, !1)) return !1;
					} else if (yx.isItemFuel(e)) {
						if (!this.mergeItemStack(e, 1, 2, !1)) return !1;
					} else if (t >= 3 && t < 30) {
						if (!this.mergeItemStack(e, 30, 39, !1)) return !1;
					} else if (t >= 30 && t < 39 && !this.mergeItemStack(e, 3, 30, !1))
						return !1;
				} else if (!this.mergeItemStack(e, 3, 39, !1)) return !1;
				return !0;
			});
		}
		getTileFurnace() {
			return this.tileFurnace;
		}
	},
	yx = class e extends hf {
		constructor(...e) {
			super(...e), (this.name = `furnace`), (this.furnaceItemStacks = [, , ,]);
		}
		static {
			this.slotsTop = [0];
		}
		static {
			this.slotsBottom = [2, 1];
		}
		static {
			this.slotsSides = [1];
		}
		getSizeInventory() {
			return this.furnaceItemStacks.length;
		}
		getStackInSlot(e) {
			return this.furnaceItemStacks[e];
		}
		decrStackSize(e, t) {
			if (this.furnaceItemStacks[e] != null)
				if (this.furnaceItemStacks[e].stackSize <= t) {
					let t = this.furnaceItemStacks[e];
					return (this.furnaceItemStacks[e] = null), t;
				} else {
					let n = this.furnaceItemStacks[e].splitStack(t);
					return (
						this.furnaceItemStacks[e].stackSize == 0 &&
							(this.furnaceItemStacks[e] = null),
						n
					);
				}
			else return null;
		}
		removeStackFromSlot(e) {
			if (this.furnaceItemStacks[e] != null) {
				let t = this.furnaceItemStacks[e];
				return (this.furnaceItemStacks[e] = null), t;
			} else return null;
		}
		setInventorySlotContents(e, t) {
			let n = t != null && t.equals(this.furnaceItemStacks[e]);
			(this.furnaceItemStacks[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				e == 0 &&
					!n &&
					((this.totalCookTime = this.getCookTime(t)),
					(this.cookTime = 0),
					this.markDirty());
		}
		getName() {
			return this.hasCustomName()
				? this.furnaceCustomName
				: `container.furnace`;
		}
		hasCustomName() {
			return (
				this.furnaceCustomName != null && this.furnaceCustomName.length > 0
			);
		}
		setCustomInventoryName(e) {
			this.furnaceCustomName = e;
		}
		getInventoryStackLimit() {
			return 64;
		}
		isBurning() {
			return this.furnaceBurnTime > 0;
		}
		static isBurning(e) {
			return e.getField(0) > 0;
		}
		update() {
			let t = this.isBurning(),
				n = !1;
			if ((this.isBurning() && --this.furnaceBurnTime, this.world.isServer)) {
				if (
					this.isBurning() ||
					(this.furnaceItemStacks[1] != null &&
						this.furnaceItemStacks[0] != null)
				) {
					if (
						!this.isBurning() &&
						this.canSmelt() &&
						((this.currentItemBurnTime = this.furnaceBurnTime =
							e.getItemBurnTime(this.furnaceItemStacks[1])),
						this.isBurning() &&
							((n = !0),
							this.furnaceItemStacks[1] != null &&
								(--this.furnaceItemStacks[1].stackSize,
								this.furnaceItemStacks[1].stackSize == 0)))
					) {
						let e = this.furnaceItemStacks[1].item.getContainerItem();
						this.furnaceItemStacks[1] = e == null ? null : new U(e);
					}
					this.isBurning() && this.canSmelt()
						? (++this.cookTime,
							this.cookTime == this.totalCookTime &&
								((this.cookTime = 0),
								(this.totalCookTime = this.getCookTime(
									this.furnaceItemStacks[0],
								)),
								this.smeltItem(),
								(n = !0)))
						: (this.cookTime = 0);
				} else
					!this.isBurning() &&
						this.cookTime > 0 &&
						(this.cookTime = (0, N.clamp)(
							this.cookTime - 2,
							0,
							this.totalCookTime,
						));
				t != this.isBurning() &&
					((n = !0), bx.setState(this.isBurning(), this.world, this.pos));
			}
			n && this.markDirty();
		}
		getCookTime(e) {
			return 200;
		}
		canSmelt() {
			if (this.furnaceItemStacks[0] == null) return !1;
			{
				let e = Oh.getSmeltingResult(this.furnaceItemStacks[0]);
				if (e == null) return !1;
				if (this.furnaceItemStacks[2] == null) return !0;
				if (!this.furnaceItemStacks[2].item.equals(e.item)) return !1;
				let t = this.furnaceItemStacks[2].stackSize + e.stackSize;
				return (
					t <= this.getInventoryStackLimit() &&
					t <= this.furnaceItemStacks[2].getMaxStackSize()
				);
			}
		}
		smeltItem() {
			if (!this.canSmelt()) return;
			let e = Oh.getSmeltingResult(this.furnaceItemStacks[0]);
			this.furnaceItemStacks[2] == null
				? (this.furnaceItemStacks[2] = e.clone())
				: this.furnaceItemStacks[2].getItem().equals(e.getItem()) &&
					(this.furnaceItemStacks[2].stackSize += e.stackSize),
				this.furnaceItemStacks[0]
					.getItem()
					.equals(W.getItemByBlock(G.sponge)) &&
					this.furnaceItemStacks[1] != null &&
					this.furnaceItemStacks[1].getItem().equals(W.bucket) &&
					(this.furnaceItemStacks[1] = new U(W.water_bucket)),
				--this.furnaceItemStacks[0].stackSize,
				this.furnaceItemStacks[0].stackSize <= 0 &&
					(this.furnaceItemStacks[0] = null);
		}
		static getItemBurnTime(e) {
			if (e == null) return 0;
			{
				let t = e.item,
					n = Oh.getDynamicFuelTicks(t.name);
				if (n > 0) return n;
				let r = t instanceof im ? t.block : null;
				if (r != null && !r.equals(G.air)) {
					if (r.type === `slab`) return 150;
					if (r.material === R.wood) return 300;
					if (r.equals(G.coal_block)) return 16e3;
				}
				return (t instanceof Nf && e.getTextureName().includes(`wood`)) ||
					(t instanceof jf && e.getTextureName().includes(`wood`)) ||
					(t instanceof Kg && e.getTextureName().includes(`wood`)) ||
					t instanceof n_
					? 200
					: t.equals(W.stick)
						? 100
						: t.equals(W.coal) || t.equals(W.charcoal)
							? 1600
							: t.equals(W.lava_bucket)
								? 2e4
								: t.name.includes(`sapling`)
									? 100
									: 0;
			}
			return 0;
		}
		static isItemFuel(t) {
			return e.getItemBurnTime(t) > 0;
		}
		isUseableByPlayer(e) {
			return this.world.getTileEntity(this.pos) == this
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
		openInventory(e) {}
		closeInventory(e) {}
		isItemValidForSlot(t, n) {
			return t == 2 ? !1 : t == 1 ? e.isItemFuel(n) || _x.isBucket(n) : !0;
		}
		getSlotsForFace(t) {
			return t == F.DOWN
				? e.slotsBottom
				: t == F.UP
					? e.slotsTop
					: e.slotsSides;
		}
		canInsertItem(e, t, n) {
			return this.isItemValidForSlot(e, t);
		}
		canExtractItem(e, t, n) {
			if (n == F.DOWN && e == 1) {
				let e = t.getItem();
				if (!e.equals(W.water_bucket) && !e.equals(W.bucket)) return !1;
			}
			return !0;
		}
		getGuiID() {
			return `furnace`;
		}
		createContainer(e, t) {
			return new vx(e, this);
		}
		getField(e) {
			switch (e) {
				case 0:
					return this.furnaceBurnTime;
				case 1:
					return this.currentItemBurnTime;
				case 2:
					return this.cookTime;
				case 3:
					return this.totalCookTime;
				default:
					return 0;
			}
		}
		setField(e, t) {
			switch (e) {
				case 0:
					this.furnaceBurnTime = t;
					break;
				case 1:
					this.currentItemBurnTime = t;
					break;
				case 2:
					this.cookTime = t;
					break;
				case 3:
					this.totalCookTime = t;
			}
		}
		getFieldCount() {
			return 4;
		}
		clear() {
			for (let e = 0; e < this.furnaceItemStacks.length; ++e)
				this.furnaceItemStacks[e] = null;
		}
		readFromNBT(t) {
			this.readItemsFromNBT(t, this.furnaceItemStacks),
				(this.furnaceBurnTime = t.BurnTime),
				(this.cookTime = t.CookTime),
				(this.totalCookTime = t.CookTimeTotal),
				(this.currentItemBurnTime = e.getItemBurnTime(
					this.furnaceItemStacks[1],
				)),
				t.CustomName && (this.furnaceCustomName = t.CustomName),
				super.readFromNBT(t);
		}
		writeToNBT(e) {
			super.writeToNBT(e),
				(e.BurnTime = M.short(this.furnaceBurnTime)),
				(e.CookTime = M.short(this.cookTime)),
				(e.CookTimeTotal = M.short(this.totalCookTime)),
				this.writeItemsToNBT(e, this.furnaceItemStacks),
				this.hasCustomName() &&
					(e.CustomName = M.string(this.furnaceCustomName));
		}
	},
	bx = class extends Jm {
		static {
			this.FACING = new Wp(`facing`, Qd.getHorizontal());
		}
		constructor(e = !1) {
			super(`furnace`, R.rock, z.piston),
				(this.isBurning = e),
				(this.defaultState = this.defaultState.withState(`facing`, F.NORTH));
		}
		onBlockAdded(e, t, n) {
			this.setDefaultFacing(e, t, n);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		setDefaultFacing(e, t, n) {
			if (e.isServer) {
				let r = e.getBlockState(t.north()).getBlock(),
					i = e.getBlockState(t.south()).getBlock(),
					a = e.getBlockState(t.west()).getBlock(),
					o = e.getBlockState(t.east()).getBlock(),
					s = n.getProp(`facing`);
				s == F.NORTH && r.isFullBlock() && !i.isFullBlock()
					? (s = F.SOUTH)
					: s == F.SOUTH && i.isFullBlock() && !r.isFullBlock()
						? (s = F.NORTH)
						: s == F.WEST && a.isFullBlock() && !o.isFullBlock()
							? (s = F.EAST)
							: s == F.EAST &&
								o.isFullBlock() &&
								!a.isFullBlock() &&
								(s = F.WEST),
					e.setBlockState(t, n.withState(`facing`, s), 2);
			}
		}
		randomDisplayTick(e, t, n) {
			if (this.isBurning) {
				let r = n.getProp(`facing`),
					i = t.x + 0.5,
					a = t.y + (Math.random() * 6) / 16,
					o = t.z + 0.5,
					s = 0.52,
					c = Math.random() * 0.6 - 0.3;
				switch (r) {
					case F.WEST:
						e.spawnParticle(L.SMOKE_NORMAL, i - s, a, o + c, 0, 0, 0, null),
							e.spawnParticle(L.FLAME, i - s, a, o + c, 0, 0, 0, null);
						break;
					case F.EAST:
						e.spawnParticle(L.SMOKE_NORMAL, i + s, a, o + c, 0, 0, 0, null),
							e.spawnParticle(L.FLAME, i + s, a, o + c, 0, 0, 0, null);
						break;
					case F.NORTH:
						e.spawnParticle(L.SMOKE_NORMAL, i + c, a, o - s, 0, 0, 0, null),
							e.spawnParticle(L.FLAME, i + c, a, o - s, 0, 0, 0, null);
						break;
					case F.SOUTH:
						e.spawnParticle(L.SMOKE_NORMAL, i + c, a, o + s, 0, 0, 0, null),
							e.spawnParticle(L.FLAME, i + c, a, o + s, 0, 0, 0, null);
				}
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = e.getTileEntity(t);
				return n instanceof yx && r.displayGUIChest(n), !0;
			}
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof yx && vb.dropInventoryItems(e, t, r),
				super.breakBlock(e, t, n);
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		createNewTileEntity(e) {
			return new yx();
		}
		static setState(e, t, n) {
			let r = t.getBlockState(n);
			t.setBlockState(n, r.withState(`lit`, e));
		}
		getModel(e) {
			let t = new V(e.getProp(`lit`) ? `furnace_on` : `furnace`);
			return (
				t.rotate((e.getProp(`facing`).horizontalIndex * -Math.PI) / 2, P.Y), t
			);
		}
		getInventoryModel() {
			return new V(`furnace`).rotate(Math.PI, P.Y);
		}
	},
	xx = class extends Xp {
		constructor(e) {
			let t = e ? `${e}_stained_glass` : `glass`;
			super(t, R.glass, z.glass), (this.type = `glass`);
		}
		getQuantityDrop(e, t) {
			return 0;
		}
		isTranslucent() {
			return this.name.includes(`stained`);
		}
	},
	Sx = class extends Xp {
		constructor(e) {
			super(`${e}_glazed_terracotta`, R.rock, z.stone);
		}
		getInventoryModel() {
			return new V(this.name).rotate(Math.PI / 2, P.Y);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		getModel(e) {
			return new V(this.name).rotate(
				(e.getProp(`facing`).horizontalIndex * -Math.PI) / 2,
				P.Y,
			);
		}
	},
	Upe = class extends Xp {
		constructor() {
			super(`glowstone`, R.glass, z.glass), (this.type = `glowstone`);
		}
	},
	Wpe = class extends Xp {
		constructor() {
			super(`grass_block`, R.grass, z.grass), (this.needsRandomTick = !0);
		}
		getItemDropped() {
			return W.getItemByBlock(G.dirt);
		}
		colorMultiplier(e, t, n) {
			return n === 0 ? { r: 120, g: 172, b: 48 } : super.colorMultiplier(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = e.getBlockState(t.up()).block,
				a = i == G.snow || i == G.snow_block;
			n.getProp(`snowy`) !== a &&
				e.setBlockState(t, n.withState(`snowy`, a), 0);
		}
		getModel(e) {
			return e.getProp(`snowy`)
				? new V(`grass_block_snow`)
				: new V(`grass_block`);
		}
		updateTick(e, t, n) {
			if (!e.isClient) {
				if (
					e.getLightFromNeighbors(t.up()) < 4 &&
					e.getBlockState(t.up()).getBlock().getLightOpacity() > 2
				)
					e.setBlockState(t, G.dirt.defaultState);
				else if (e.getLightFromNeighbors(t.up()) >= 9)
					for (let n = 0; n < 4; ++n) {
						let n = t.add(H(3) - 1, H(5) - 3, H(3) - 1),
							r = e.getBlockState(n.up()).getBlock();
						e.getBlockState(n).getBlock() == G.dirt &&
							e.getLightFromNeighbors(n.up()) >= 4 &&
							r.getLightOpacity() <= 2 &&
							e.setBlockState(n, G.grass_block.defaultState);
					}
			}
		}
	},
	Gpe = class extends tb {
		constructor() {
			super(`gravel`);
		}
		getItemDropped(e, t = 0) {
			return (
				t > 3 && (t = 3), H(10 - t * 3) == 0 ? W.flint : W.getItemByBlock(this)
			);
		}
	},
	Cx = class extends Xp {
		constructor(e) {
			super(e ? `${e}_terracotta` : `terracotta`, R.rock, z.stone);
		}
	},
	Kpe = class extends sb {
		constructor(e) {
			super(e),
				(this.needsRandomTick = !0),
				this.setBlockBounds(0.1, 0, 0.1, 0.9, 0.25, 0.9);
		}
		hasItemForm() {
			return !1;
		}
		getModel(e) {
			let t = e.getProp(`age`);
			return new V(`hell_fungus_stage${t < 2 ? `0` : t - 1}`);
		}
		canPlaceBlockOn(e) {
			return e == G.soul_sand;
		}
		canBlockStay(e, t) {
			return this.canPlaceBlockOn(e.getBlockState(t.down()).getBlock());
		}
		updateTick(e, t, n) {
			let r = n.getProp(`age`);
			r < 3 &&
				Math.floor(Math.random() * 10) == 0 &&
				((n = n.withState(`age`, r + 1)), e.setBlockState(t, n, 2)),
				super.updateTick(e, t, n);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			if (e.isServer) {
				let r = 1;
				n.getProp(`age`) >= 3 &&
					((r = 2 + Math.floor(Math.random() * 3)),
					i > 0 && (r += Math.floor(Math.random() * i + 1)));
				for (let n = 0; n < r; ++n)
					Xp.spawnAsEntity(e, t, new U(W.nether_wart));
			}
		}
		getItemDropped(e, t) {
			return null;
		}
		quantityDropped() {
			return 0;
		}
	},
	qpe = class extends Xp {
		constructor() {
			super(`hell_portal`, R.portal, z.glass),
				(this.neighborsToCheck = {
					x: [F.EAST, F.WEST, F.UP, F.DOWN],
					y: [F.NORTH, F.SOUTH, F.EAST, F.WEST],
					z: [F.NORTH, F.SOUTH, F.UP, F.DOWN],
				});
		}
		hasItemForm() {
			return !1;
		}
		blocksMovement() {
			return !1;
		}
		isTranslucent() {
			return !0;
		}
		colorMultiplier(e, t, n) {
			return { r: 255, g: 120, b: 0 };
		}
		getModel(e) {
			if (e.properties.axis === `x`) return new V(`hell_portal_ns`);
			if (e.properties.axis === `y`)
				return new V(`hell_portal_ew`).rotate(Math.PI / 2, P.Z);
			if (e.properties.axis === `z`) return new V(`hell_portal_ew`);
			throw Error(`Invalid axis`);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		isValid(e, t, n) {
			for (let r of this.neighborsToCheck[n.properties.axis]) {
				let n = e.getBlock(t.offset(r));
				if (n !== this && n !== G.obsidian) return !1;
			}
			return !0;
		}
		isFullBlock() {
			return !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.isValid(e, t, n) || e.setAir(t);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = P.byName(e.getBlockState(t).getProp(`axis`)),
				r = 0.125,
				i = 0.125,
				a = 0.125;
			n == P.X && ((r = 0.5), (i = 0.5)),
				n == P.Y && ((a = 0.5), (r = 0.5)),
				n == P.Z && ((a = 0.5), (i = 0.5)),
				this.setBlockBounds(
					0.5 - r,
					0.5 - i,
					0.5 - a,
					0.5 + r,
					0.5 + i,
					0.5 + a,
				);
		}
		hasObsidianNeighbor(e, t) {
			for (let n of F.VALUES)
				if (e.getBlock(t.offset(n)) === G.obsidian) return !0;
			return !1;
		}
		randomDisplayTick(e, t, n) {
			Math.random() * 100 < 1 &&
				e.playSoundAtPosition(
					`portal.portal`,
					0.5,
					Math.random() * 0.4 + 0.8,
					t.toVec3(),
				);
			for (let n = 0; n < 4; ++n) {
				let n = t.x + Math.random(),
					r = t.y + Math.random(),
					i = t.z + Math.random(),
					a = (Math.random() - 0.5) * 0.5,
					o = (Math.random() - 0.5) * 0.5,
					s = (Math.random() - 0.5) * 0.5,
					c = Math.random() < 0.5 ? -1 : 1;
				e.getBlockState(t.west()).getBlock() !== this &&
				e.getBlockState(t.east()).getBlock() !== this
					? ((n = t.x + 0.5 + 0.25 * c), (a = Math.random() * 2 * c))
					: ((i = t.z + 0.5 + 0.25 * c), (s = Math.random() * 2 * c)),
					e.spawnParticle(L.PORTAL, n, r, i, a, o, s);
			}
		}
		checkForPortal(e, t) {
			if (!this.hasObsidianNeighbor(e, t)) return;
			let n = {};
			for (let r of F.VALUES)
				for (let i = 1; i < 16; i++) {
					let a = e.getBlock(t.offset(r, i));
					if (a === G.obsidian) {
						n[r.name] = i;
						break;
					}
					if (!a.isAir()) break;
				}
			if (!(Object.keys(n).length < 4))
				for (let r of P.VALUES) {
					let [i, a] = r.inverseCrossProduct(),
						[o, s] = [i.getOpposite(), a.getOpposite()],
						c = n[i.name],
						l = n[a.name],
						u = n[o.name],
						d = n[s.name];
					if (c == null || l == null || u == null || d == null) continue;
					let f = t.offset(i, c - 1).offset(a, l - 1),
						p = t.offset(o, u - 1).offset(s, d - 1);
					if (!e.areaPassesCheck(f, p, (e) => e === G.air || e === G.fire))
						continue;
					let m = [
							[
								[c - 1, l],
								[-(u - 1), l],
							],
							[
								[c - 1, -d],
								[-(u - 1), -d],
							],
							[
								[c, l - 1],
								[c, -(d - 1)],
							],
							[
								[-u, l - 1],
								[-u, -(d - 1)],
							],
						],
						h = (e) => e === G.obsidian,
						g = !1;
					for (let [[n, r], [o, s]] of m) {
						let c = t.offset(i, n).offset(a, r),
							l = t.offset(i, o).offset(a, s);
						if (!e.areaPassesCheck(c, l, h)) {
							g = !0;
							break;
						}
					}
					if (g) continue;
					let _ = G.hell_portal.defaultState.withState(
						`axis`,
						{ x: `z`, z: `x`, y: `y` }[r.name],
					);
					for (let t of I.rxapmivfXuh(f, p)) e.setBlockState(t, _, 2);
				}
		}
		onEntityCollidedWithBlock(e, t, n) {
			n.ridingEntity == null && n.riddenByEntity == null && n.DetkumlVkwmv(t);
		}
	},
	Jpe = class extends Xp {
		constructor() {
			super(`hellstone`, R.rock, z.stone), (this.type = `hellstone`);
		}
	},
	Ype = class extends Xp {
		constructor() {
			super(`honey_block`, R.slime, z.slime), (this.type = `honey`);
		}
		isTranslucent() {
			return !0;
		}
		onFallenUpon(e, t, n, r) {
			n.fall(r, 0.2);
		}
		onEntityCollidedWithBlock(e, t, n) {
			n.sneak || ((n.motion.x *= 0.4), (n.motion.z *= 0.4)),
				super.onEntityCollidedWithBlock(e, t, n);
		}
	},
	Xpe = class extends Jm {
		constructor() {
			super(`hopper`, R.iron, z.metal),
				(this.defaultState = this.defaultState
					.withState(`facing`, F.DOWN)
					.withState(`enabled`, !0));
		}
		getModel(e) {
			let t = e.getProp(`facing`);
			if (t == F.DOWN) return new V(`hopper`);
			let n = new V(`hopper_side`);
			return n.rotate((t.horizontalIndex * -Math.PI) / 2, P.Y), n;
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			this.setBlockBounds(0, 0, 0, 1, 0.625, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a);
			let o = 0.125;
			this.setBlockBounds(0, 0, 0, o, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(1 - o, 0, 0, 1, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(0, 0, 0, 1, 1, o),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(0, 0, 1 - o, 1, 1, 1),
				super.addCollisionBoxesToList(e, t, n, r, i, a),
				this.setBlockBounds(0, 0, 0, 1, 1, 1);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			let c = n.getOpposite();
			return (
				c.getAxis() == P.Y && (c = F.DOWN),
				this.defaultState.withState(`facing`, c).withState(`enabled`, !0)
			);
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n), this.updateState(e, t, n);
		}
		onBlockPlacedBy(e, t, n, r, i) {
			if ((super.onBlockPlacedBy(e, t, n, r, i), i.hasDisplayName())) {
				let n = e.getTileEntity(t);
				n instanceof dx && n.setCustomName(i.getDisplayName());
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = e.getTileEntity(t);
				return n instanceof dx && r.displayGUIChest(n), !0;
			}
		}
		onNeighborBlockChange(e, t, n, r) {
			this.updateState(e, t, n);
		}
		updateState(e, t, n) {
			if (!e.isServer) return;
			let r = !e.isBlockPowered(t);
			r !== n.getProp(`enabled`) &&
				e.setBlockState(t, n.withState(`enabled`, r), 2);
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof dx &&
				(vb.dropInventoryItems(e, t, r),
				e.updateComparatorOutputLevel(t, this)),
				super.breakBlock(e, t, n);
		}
		createNewTileEntity(e) {
			return new dx();
		}
		hasComparatorInputOverride() {
			return !0;
		}
		getComparatorInputOverride(e, t) {
			let n = e.getTileEntity(t);
			return n == null ? 0 : _h.calcRedstone(n);
		}
		getRenderType() {
			return Yp.STANDARD;
		}
		isFullCube(e) {
			return !1;
		}
	},
	wx = class extends Xp {
		constructor(e, t, n) {
			super(e, t, n || z.wood);
		}
		getInventoryModel() {
			return new V(this.name).rotate(Math.PI / 2, P.Y);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		getModel(e) {
			return new V(this.name).rotate(
				(e.getProp(`facing`).horizontalIndex * -Math.PI) / 2,
				P.Y,
			);
		}
	},
	Zpe = [
		[`north`, 0, P.Y],
		[`east`, Math.PI / 2, P.Y],
		[`south`, Math.PI, P.Y],
		[`west`, -Math.PI / 2, P.Y],
		[`up`, Math.PI / 2, P.X],
		[`down`, -Math.PI / 2, P.X],
	],
	Tx = class e extends Xp {
		constructor(e) {
			super(
				e == `stem` ? `mushroom_stem` : `${e}_mushroom_block`,
				R.plants,
				z.wood,
			);
		}
		getModel(e) {
			let t = new V(`block`);
			for (let [n, r, i] of Zpe)
				e.getProp(n)
					? t.merge(new V(this.name).rotate(r, i))
					: t.merge(new V(`mushroom_block_inside`).rotate(r, i));
			return t;
		}
		getInventoryModel() {
			return new V(`${this.name}_inventory`);
		}
		updateSporeTexture(t, n, r, i) {
			return r.getProp(t) == 0 ? !1 : !(n.getBlock(i) instanceof e);
		}
		getBlockStateMushroom(e, t, n) {
			return this.defaultState
				.withState(`north`, this.updateSporeTexture(`north`, e, t, n.north()))
				.withState(`east`, this.updateSporeTexture(`east`, e, t, n.east()))
				.withState(`south`, this.updateSporeTexture(`south`, e, t, n.south()))
				.withState(`west`, this.updateSporeTexture(`west`, e, t, n.west()))
				.withState(`up`, this.updateSporeTexture(`up`, e, t, n.up()))
				.withState(`down`, this.updateSporeTexture(`down`, e, t, n.down()));
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.getBlockStateMushroom(e, this.defaultState, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.setBlockState(t, this.getBlockStateMushroom(e, n, t), 0);
		}
	},
	Qpe = class e extends Xp {
		constructor() {
			super(`ice`, R.ice, z.glass),
				(this.type = `ice`),
				(this.needsRandomTick = !0),
				(this.slipperiness = 0.98);
		}
		getQuantityDrop(e, t) {
			return 0;
		}
		isTranslucent() {
			return !0;
		}
		onBlockHarvested(t, n, r, i) {
			if (
				(i.addExhaustion(0.025),
				this.canSilkHarvest() && Ep.getSilkTouchModifier(i))
			) {
				let i = this.createStackedBlock(r);
				i != null && e.spawnAsEntity(t, n, i);
			} else {
				let e = Ep.getFortuneModifier(i);
				this.dropBlockAsItem(t, n, r, e);
				let a = t.getBlockState(n.down()).getBlock().material;
				(a.blocksMovement() || a.isLiquid()) &&
					t.setBlockState(n, G.water.defaultState);
			}
		}
	},
	$pe = class extends Xp {
		constructor() {
			super(`jukebox`, R.wood, z.wood), (this.type = `jukebox`);
		}
	},
	eme = class extends Xp {
		constructor(e = `ladder`) {
			super(e, R.solidTransparent, z.wood), (this.thickness = 0.125);
		}
		getItemTexture() {
			return this.name;
		}
		getStateForPlacement(e, t, n) {
			if (n.axis.isHorizontal() && this.canBlockStay(e, t, n))
				return this.defaultState.withState(`facing`, n);
			for (let n of F.HORIZONTALS)
				if (this.canBlockStay(e, t, n))
					return this.defaultState.withState(`facing`, n);
			return this.defaultState;
		}
		getModel(e) {
			let t = new V(this.name);
			switch (e.getProp(`facing`)) {
				case F.NORTH:
					break;
				case F.SOUTH:
					t.rotate(Math.PI, P.Y);
					break;
				case F.WEST:
					t.rotate(-Math.PI / 2, P.Y);
					break;
				case F.EAST:
					t.rotate(Math.PI / 2, P.Y);
					break;
			}
			return t;
		}
		isFullCube(e) {
			return !1;
		}
		canPlaceBlockAt(e, t) {
			return (
				(e.getBlockState(t.north()).isFullCube() ||
					e.getBlockState(t.south()).isFullCube() ||
					e.getBlockState(t.east()).isFullCube() ||
					e.getBlockState(t.west()).isFullCube()) &&
				super.canPlaceBlockAt(e, t)
			);
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = n.getProp(`facing`);
			this.canBlockStay(e, t, i) || e.setAir(t);
		}
		getBoundingBox(e) {
			switch (e.getProp(`facing`)) {
				case F.NORTH:
					this.setBlockBounds(0, 0, 1 - this.thickness, 1, 1, 1);
					break;
				case F.SOUTH:
					this.setBlockBounds(0, 0, 0, 1, 1, this.thickness);
					break;
				case F.WEST:
					this.setBlockBounds(1 - this.thickness, 0, 0, 1, 1, 1);
					break;
				case F.EAST:
					this.setBlockBounds(0, 0, 0, this.thickness, 1, 1);
					break;
			}
			return this.bbox;
		}
		canBlockStay(e, t, n) {
			return e.getBlockState(t.offset(n.getOpposite())).isFullCube();
		}
		getCollisionBoundingBox(e, t, n) {
			return this.getBoundingBox(n), super.getCollisionBoundingBox(e, t, n);
		}
	},
	tme = class extends Xp {
		constructor(e) {
			super(e, R.iron, z.metal),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				(this.lightOpacity = 0),
				this.setBlockBounds(0.3125, 0, 0.3125, 0.6875, 0.5625, 0.6875);
		}
		getBoundingBox(e) {
			return (
				e.getProp(`hanging`)
					? this.setBlockBounds(0.3125, 0.0625, 0.3125, 0.6875, 0.625, 0.6875)
					: this.setBlockBounds(0.3125, 0, 0.3125, 0.6875, 0.5625, 0.6875),
				this.bbox
			);
		}
		getCollisionBoundingBox(e, t, n) {
			return this.getBoundingBox(n), super.getCollisionBoundingBox(e, t, n);
		}
		canStand(e, t) {
			return qm.doesBlockHaveSolidTopSurface(e, t.down());
		}
		canHang(e, t) {
			return e.getBlockState(t.up()).getBlock().isFullBlock();
		}
		canPlaceBlockAt(e, t) {
			return (
				super.canPlaceBlockAt(e, t) &&
				(this.canStand(e, t) || this.canHang(e, t))
			);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			let c = n === F.DOWN ? this.canHang(e, t) : !this.canStand(e, t);
			return this.defaultState.withState(`hanging`, c);
		}
		onNeighborBlockChange(e, t, n, r) {
			(n.getProp(`hanging`) ? this.canHang(e, t) : this.canStand(e, t)) ||
				(this.dropBlockAsItem(e, t, n, 0), e.setAir(t));
		}
		getModel(e) {
			return new V(e.getProp(`hanging`) ? `${this.name}_hanging` : this.name);
		}
	},
	nme = class e extends Xp {
		static {
			this.FACE = new Gp(`face`, [`floor`, `wall`, `ceiling`]);
		}
		static {
			this.FACING = new Gp(`facing`, Qd.getHorizontal());
		}
		static {
			this.POWERED = new Up(`powered`);
		}
		constructor() {
			super(`lever`, R.circuits, z.stone);
		}
		getModel(e) {
			let t = new V(`lever${e.getProp(`powered`) ? `_on` : ``}`),
				n = e.getProp(`face`),
				r = e.getProp(`facing`);
			switch (n) {
				case `floor`:
					switch (r.getAxis()) {
						case P.X:
							return t.rotate(Math.PI / 2, P.Y);
						case P.Z:
						default:
							return t;
					}
				case `wall`:
					switch (r) {
						case F.EAST:
							return t.rotate(-Math.PI / 2, P.Z).rotate(Math.PI / 2, P.X);
						case F.WEST:
							return t.rotate(Math.PI / 2, P.Z).rotate(Math.PI / 2, P.X);
						case F.SOUTH:
							return t.rotate(Math.PI / 2, P.X);
						case F.NORTH:
						default:
							return t.rotate(-Math.PI / 2, P.X).rotate(Math.PI, P.Z);
					}
				case `ceiling`:
					switch (r.getAxis()) {
						case P.X:
							return t.rotate(Math.PI / 2, P.Y).rotate(Math.PI, P.Z);
						case P.Z:
						default:
							return t.rotate(Math.PI, P.Z);
					}
			}
			return t;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		hasItemForm() {
			return !0;
		}
		getItemTexture() {
			return `lever`;
		}
		canPlaceBlockOnSide(t, n, r) {
			return e.canPlaceOnSurface(t, n, r.getOpposite());
		}
		canPlaceBlockAt(t, n) {
			for (let r of F.VALUES) if (e.canPlaceOnSurface(t, n, r)) return !0;
			return !1;
		}
		static canPlaceOnSurface(e, t, n) {
			return Mb.canPlaceOnSurface(e, t, n);
		}
		getStateForPlacement(t, n, r, i, a, o, s, c) {
			let l = this.defaultState.withState(`powered`, !1),
				u = c.getHorizontalDirection();
			if (
				(l.withState(`facing`, u), e.canPlaceOnSurface(t, n, r.getOpposite()))
			)
				return l
					.withState(`face`, Mb.forFaces(r, u))
					.withState(`facing`, Mb.forFacings(r, u));
			for (let i of Qd.getHorizontal())
				if (i != r && e.canPlaceOnSurface(t, n, i.getOpposite()))
					return l
						.withState(`face`, Mb.forFaces(i, u))
						.withState(`facing`, Mb.forFacings(i, u));
			return qm.doesBlockHaveSolidTopSurface(t, n.down())
				? l
						.withState(`face`, Mb.forFaces(F.UP, u))
						.withState(`facing`, Mb.forFacings(F.UP, u))
				: l;
		}
		onNeighborBlockChange(t, n, r, i) {
			let a;
			r.getProp(`face`) == `floor`
				? (a = F.DOWN)
				: r.getProp(`face`) == `wall`
					? (a = r.getProp(`facing`).getOpposite())
					: r.getProp(`face`) == `ceiling` && (a = F.UP),
				this.canPlace(t, n, r) &&
					!e.canPlaceOnSurface(t, n, a) &&
					(this.dropBlockAsItem(t, n, r, 0), t.setAir(n));
		}
		canPlace(e, t, n) {
			return this.canPlaceBlockAt(e, t)
				? !0
				: (this.dropBlockAsItem(e, t, n, 0), e.setAir(t), !1);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = 0.1875,
				r = e.getBlockState(t).getProp(`facing`);
			switch (e.getBlockState(t).getProp(`face`)) {
				case `floor`:
					switch (r.getAxis()) {
						case P.X:
							return this.setBlockBounds(
								0.5 - n,
								0,
								0.5 - n,
								0.6875,
								0.6,
								0.6875,
							);
						case P.Z:
						default:
							return this.setBlockBounds(
								0.5 - n,
								0,
								0.5 - n,
								0.6875,
								0.6,
								0.6875,
							);
					}
				case `wall`:
					switch (r) {
						case F.EAST:
							return this.setBlockBounds(0, 0.2, 0.5 - n, n * 2, 0.8, 0.6875);
						case F.WEST:
							return this.setBlockBounds(
								1 - n * 2,
								0.2,
								0.5 - n,
								1,
								0.8,
								0.6875,
							);
						case F.SOUTH:
							return this.setBlockBounds(0.5 - n, 0.2, 0, 0.6875, 0.8, n * 2);
						case F.NORTH:
						default:
							return this.setBlockBounds(
								0.5 - n,
								0.2,
								1 - n * 2,
								0.6875,
								0.8,
								1,
							);
					}
				case `ceiling`:
					switch (r.getAxis()) {
						case P.X:
							return this.setBlockBounds(
								0.5 - n,
								0.4,
								0.5 - n,
								0.6875,
								1,
								0.6875,
							);
						case P.Z:
						default:
							return this.setBlockBounds(
								0.5 - n,
								0.4,
								0.5 - n,
								0.6875,
								1,
								0.6875,
							);
					}
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let r = n.getProp(`powered`);
				(n = n.withState(`powered`, !r)),
					e.setBlockState(t, n, 3),
					e.playSoundAtPosition(
						`random.click`,
						0.3,
						n.getProp(`powered`) ? 0.6 : 0.5,
						t.add(0.5, 0.5, 0.5).toVec3(),
					),
					e.notifyNeighborsOfStateChange(t, this);
				let i = n.getProp(`facing`);
				return (
					e.notifyNeighborsOfStateChange(t.offset(i.getOpposite()), this), !0
				);
			}
		}
		breakBlock(e, t, n) {
			if (n.getProp(`powered`)) {
				e.notifyNeighborsOfStateChange(t, this);
				let r = n.getProp(`facing`);
				e.notifyNeighborsOfStateChange(t.offset(r.getOpposite()), this);
			}
			super.breakBlock(e, t, n);
		}
		getWeakPower(e, t, n, r) {
			return n.getProp(`powered`) ? 15 : 0;
		}
		getStrongPower(e, t, n, r) {
			if (!n.getProp(`powered`)) return 0;
			let i = n.getProp(`face`);
			return (i === `floor`
				? F.UP
				: i === `ceiling`
					? F.DOWN
					: n.getProp(`facing`)) == r
				? 15
				: 0;
		}
		canProvidePower() {
			return !0;
		}
	},
	rme = class extends sb {
		constructor(e) {
			super(e);
			let t = 0.0625;
			this.setBlockBounds(t, 0, t, 1 - t, 0.09375, 1 - t);
		}
		getModel(e) {
			return new V(this.name);
		}
		hasItemForm() {
			return !1;
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			{
				let o = 0.0625;
				this.setBlockBounds(o, 0, o, 1 - o, 0.09375, 1 - o),
					super.addCollisionBoxesToList(e, t, n, r, i, a);
			}
		}
		getCollisionBoundingBox(e, t, n) {
			return new rr(
				new E(
					t.x + this.bbox.min.x,
					t.y + this.bbox.min.y,
					t.z + this.bbox.min.z,
				),
				new E(
					t.x + this.bbox.max.x,
					t.y + this.bbox.max.y,
					t.z + this.bbox.max.z,
				),
			);
		}
		colorMultiplier(e, t, n) {
			return { r: 18, g: 73, b: 27 };
		}
		canPlaceBlockOn(e) {
			return e.type == `liquid`;
		}
		canBlockStay(e, t) {
			return t.y >= 0 && t.y < 256
				? e.getBlockState(t.down()).getBlock().type == `liquid`
				: !1;
		}
	},
	Ex = {
		faces: [
			{
				comment: `//up (top)`,
				dir: [0, 1, 0],
				corners: [
					{ pos: [0, 1, 1], uv: [1, 1] },
					{ pos: [1, 1, 1], uv: [0, 1] },
					{ pos: [0, 1, 0], uv: [1, 0] },
					{ pos: [1, 1, 0], uv: [0, 0] },
				],
			},
			{
				comment: `//down (bottom)`,
				dir: [0, -1, 0],
				corners: [
					{ pos: [1, 0, 1], uv: [1, 0] },
					{ pos: [0, 0, 1], uv: [0, 0] },
					{ pos: [1, 0, 0], uv: [1, 1] },
					{ pos: [0, 0, 0], uv: [0, 1] },
				],
			},
			{
				comment: `//north (back)`,
				dir: [0, 0, -1],
				corners: [
					{ pos: [1, 0, 0], uv: [0, 0] },
					{ pos: [0, 0, 0], uv: [1, 0] },
					{ pos: [1, 1, 0], uv: [0, 1] },
					{ pos: [0, 1, 0], uv: [1, 1] },
				],
			},
			{
				comment: `//south (front)`,
				dir: [0, 0, 1],
				corners: [
					{ pos: [0, 0, 1], uv: [0, 0] },
					{ pos: [1, 0, 1], uv: [1, 0] },
					{ pos: [0, 1, 1], uv: [0, 1] },
					{ pos: [1, 1, 1], uv: [1, 1] },
				],
			},
			{
				comment: `//east (right)`,
				dir: [1, 0, 0],
				corners: [
					{ pos: [1, 1, 1], uv: [0, 1] },
					{ pos: [1, 0, 1], uv: [0, 0] },
					{ pos: [1, 1, 0], uv: [1, 1] },
					{ pos: [1, 0, 0], uv: [1, 0] },
				],
			},
			{
				comment: `//west (left)`,
				dir: [-1, 0, 0],
				corners: [
					{ pos: [0, 1, 0], uv: [0, 1] },
					{ pos: [0, 0, 0], uv: [0, 0] },
					{ pos: [0, 1, 1], uv: [1, 1] },
					{ pos: [0, 0, 1], uv: [1, 0] },
				],
			},
		],
	},
	ime = class extends $p {
		constructor() {
			super(`lava`, R.lava), (this.faces = [, , , , , ,].fill(`lava_flow`));
		}
		getModel(e) {
			return Ex;
		}
		isPassable(e, t) {
			return !1;
		}
	},
	ame = class extends $p {
		constructor() {
			super(`water`, R.water), (this.faces = [, , , , , ,].fill(`water_flow`));
		}
		getModel(e) {
			return Ex;
		}
		isPassable(e, t) {
			return !0;
		}
		colorMultiplier(e, t, n) {
			return { r: 0, g: 0, b: 255 };
		}
	},
	ome = class extends Xp {
		constructor() {
			super(`magma_block`, R.rock, z.piston);
		}
		onEntityCollidedWithBlock(e, t, n) {
			!(n instanceof vp) ||
				n.isShieldedFromFire() ||
				n.attackEntityFrom(hg.HOT_FLOOR, 1);
		}
	},
	sme = class extends Xp {
		constructor() {
			super(`marble_block`, R.rock, z.stone);
		}
	},
	cme = class extends Xp {
		constructor() {
			super(`melon`, R.gourd, z.wood);
		}
		getItemDropped() {
			return W.melon_slice;
		}
		getQuantityDrop(e, t) {
			return 3 + (0, N.random)(4);
		}
	},
	lme = class extends Xp {
		constructor() {
			super(`muck`, R.grass, z.grass), (this.type = `muck`);
		}
	},
	ume = class extends sb {
		constructor(e) {
			super(e), this.setBlockBounds(0.3, 0, 0.3, 0.7, 0.5, 0.7);
		}
		canPlaceBlockAt(e, t) {
			return this.canBlockStay(e, t) && super.canPlaceBlockAt(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		canBlockStay(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return super.canBlockStay(e, t) || n.equals(G.muck) || n.equals(G.podzol);
		}
	};
function Dx(e) {
	if (!e) return `harp`;
	let t = e.getBlock();
	switch (t) {
		case G.gold_block:
			return `bell`;
		case G.clay:
			return `flute`;
		case G.packed_ice:
			return `chime`;
		case G.bone_block:
			return `xylophone`;
		case G.iron_block:
			return `iron_xylophone`;
		case G.soul_sand:
			return `cow_bell`;
		case G.pumpkin:
			return `didgeridoo`;
		case G.emerald_block:
			return `bit`;
		case G.hay_block:
			return `banjo`;
		case G.glowstone:
			return `pling`;
	}
	let n = t.material;
	return n === R.cloth || t.name.endsWith(`_wool`)
		? `guitar`
		: n === R.wood
			? `bass`
			: n === R.sand || t instanceof tb
				? `snare`
				: n === R.glass || t.name.includes(`glass`)
					? `hat`
					: n === R.rock
						? `basedrum`
						: `harp`;
}
var dme = class extends Xp {
		constructor() {
			super(`note_block`, R.wood, z.wood);
		}
		getStateForPlacement(e, t) {
			return this.defaultState
				.withState(`instrument`, Dx(e.getBlockState(t.down())))
				.withState(`powered`, e.isBlockPowered(t));
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			let c = (n.getProp(`note`) + 1) % 25,
				l = Dx(e.getBlockState(t.down())),
				u = n.withState(`note`, c).withState(`instrument`, l);
			return e.setBlockState(t, u, 2), this.triggerNote(e, t, u), !0;
		}
		onNeighborBlockChange(e, t, n, r) {
			if (!e.isServer) return;
			let i = Dx(e.getBlockState(t.down())),
				a = e.isBlockPowered(t),
				o = n.getProp(`powered`);
			if (i === n.getProp(`instrument`) && a === o) return;
			let s = n.withState(`instrument`, i).withState(`powered`, a);
			e.setBlockState(t, s, 2), a && !o && this.triggerNote(e, t, s);
		}
		triggerNote(e, t, n) {
			if (!e.isServer || e.getBlockState(t.up()).getBlock() !== G.air) return;
			let r = Ot.indexOf(n.getProp(`instrument`));
			e.addBlockEvent(t, this, Math.max(0, r), n.getProp(`note`));
		}
		onBlockEventReceived(e, t, n, r, i) {
			if (e.isClient) {
				let n = Ot[r] ?? `harp`,
					a = Math.min(24, Math.max(0, i | 0));
				e.playSoundAtPosition(
					ree(n),
					1,
					pee(a),
					new E(t.x + 0.5, t.y + 0.5, t.z + 0.5),
				),
					e.spawnParticle(
						L.NOTE,
						t.x + 0.5,
						t.y + 1.2,
						t.z + 0.5,
						a / 24,
						0,
						0,
					);
			}
			return !0;
		}
	},
	Ox = class extends sb {
		canBlockStay(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return (
				n.equals(G.crimson_nylium) ||
				n.equals(G.warped_nylium) ||
				n.equals(G.soul_soil) ||
				n.equals(G.soul_sand) ||
				n.equals(G.hellstone)
			);
		}
	},
	fme = class extends Xp {
		constructor() {
			super(`observer`, R.rock, z.piston),
				(this.observesNeighbors = !0),
				(this.defaultState = this.defaultState
					.withState(`facing`, F.SOUTH)
					.withState(`powered`, !1));
		}
		getModel(e) {
			let t = new V(e.getProp(`powered`) ? `observer_on` : `observer`);
			switch (e.getProp(`facing`)) {
				case F.DOWN:
					return t.rotate(-Math.PI / 2, P.X);
				case F.UP:
					return t.rotate(Math.PI / 2, P.X);
				case F.SOUTH:
					return t.rotate(Math.PI, P.Y);
				case F.WEST:
					return t.rotate(-Math.PI / 2, P.Y);
				case F.EAST:
					return t.rotate(Math.PI / 2, P.Y);
				case F.NORTH:
				default:
					return t;
			}
		}
		canProvidePower() {
			return !0;
		}
		getWeakPower(e, t, n, r) {
			return e.isRedstoneEnabled() &&
				n.getProp(`powered`) &&
				n.getProp(`facing`) == r
				? 15
				: 0;
		}
		getStrongPower(e, t, n, r) {
			return this.getWeakPower(e, t, n, r);
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState
				.withState(`facing`, wb.getFacingFromEntity(e, t, s).getOpposite())
				.withState(`powered`, !1);
		}
		observedNeighborChanged(e, t, n, r) {
			e.isServer &&
				r == n.getProp(`facing`) &&
				(n.getProp(`powered`) ||
					e.isBlockTickPending(t, this) ||
					e.scheduleUpdate(t, this, this.tickRate(e)));
		}
		onBlockMovedByPiston(e, t, n) {
			e.isServer &&
				(e.isBlockTickPending(t, this) ||
					e.scheduleUpdate(t, this, this.tickRate(e)));
		}
		updateTick(e, t, n) {
			e.isServer &&
				(n.getProp(`powered`)
					? e.setBlockState(t, n.withState(`powered`, !1), 2)
					: (e.setBlockState(t, n.withState(`powered`, !0), 2),
						e.scheduleUpdate(t, this, this.tickRate(e))),
				this.updateNeighborsInFront(e, t, n));
		}
		tickRate(e) {
			return 2;
		}
		updateNeighborsInFront(e, t, n) {
			let r = n.getProp(`facing`),
				i = t.offset(r.getOpposite());
			e.notifyBlockOfStateChange(i, this),
				e.notifyNeighborsOfStateExcept(i, this, r);
		}
		onBlockDestroyedByPlayer(e, t, n) {
			n.getProp(`powered`) && this.updateNeighborsInFront(e, t, n),
				super.onBlockDestroyedByPlayer(e, t, n);
		}
		getLoadTickDelay(e, t, n) {
			if (t.getProp(`powered`) || n == null) return this.tickRate(e);
			let r = t.getProp(`facing`);
			return e.getBlockState(n.offset(r)).getBlock() === this
				? this.tickRate(e)
				: -1;
		}
	},
	kx = class extends Xp {
		constructor(e) {
			super(`${e}_ore`, R.rock, z.stone), (this.type = e);
		}
		getItemDropped(e, t) {
			switch (this.type) {
				case `coal`:
					return W.coal;
				case `lapis`:
					return W.lapis_lazuli;
				case `diamond`:
					return W.diamond;
				case `emerald`:
					return W.emerald;
				case `redstone`:
					return W.redstone;
				case `hell_marble`:
					return W.marble;
				case `lumen`:
					return W.lumen_shard;
				case `azurite`:
					return W.azurite;
				default:
					return super.getItemDropped();
			}
		}
		getQuantityDrop(e, t) {
			return this == G.lapis_ore ? 4 + H(5) : 1;
		}
		quantityDroppedWithBonus(e, t) {
			if (t > 0 && W.getItemByBlock(this) != this.getItemDropped(e, t)) {
				let n = H(t + 2) - 1;
				return n < 0 && (n = 0), this.getQuantityDrop(e, t) * (n + 1);
			} else return this.getQuantityDrop(e, t);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			if (
				(super.dropBlockAsItemWithChance(e, t, n, r, i),
				this.getItemDropped(n, i) != W.getItemByBlock(this))
			) {
				let n = 0;
				this == G.coal_ore
					? (n = H(0, 2))
					: this == G.diamond_ore || this == G.emerald_ore
						? (n = H(3, 7))
						: this == G.lapis_ore || this == G.hell_marble_ore
							? (n = H(2, 5))
							: this == G.lumen_ore
								? (n = H(0, 2))
								: this == G.azurite_ore && (n = H(2, 5)),
					this.dropXpOnBlockBreak(e, t, n);
			}
		}
	},
	pme = class extends Xp {
		constructor(e = `packed_ice`, t = 0.98) {
			super(e, R.packedIce, z.glass), (this.type = e), (this.slipperiness = t);
		}
		getQuantityDrop(e, t) {
			return 0;
		}
	},
	Ax = class e extends Xp {
		constructor(e, t) {
			let n = e === `iron_bars`,
				r;
			(r =
				e === `iron_bars`
					? `iron_bars`
					: e === `clear`
						? `glass_pane`
						: `${e}_stained_glass_pane`),
				super(r, R.solidTransparent, n ? z.metal : z.glass),
				(this.type = `glass_pane`),
				(this.hasActualState = !0),
				(this.sides = {
					north: 0,
					east: Math.PI / 2,
					south: Math.PI,
					west: -Math.PI / 2,
				}),
				(this.color = e);
		}
		isTranslucent() {
			return this.name.includes(`stained`);
		}
		getItemTexture() {
			return this.color === `iron_bars`
				? this.color
				: this.color === `clear`
					? `glass`
					: `${this.color}_stained_glass`;
		}
		getModel(e) {
			let t = `${this.name}_side`,
				n =
					this.name == `iron_bars`
						? `iron_bars_post_ends`
						: `${this.name}_noside`,
				r = new V(`${this.name}_post`),
				i = !(
					e.getProp(`north`) ||
					e.getProp(`south`) ||
					e.getProp(`west`) ||
					e.getProp(`east`)
				);
			for (let a in this.sides)
				if (i || e.getProp(a)) {
					let e = t,
						n = this.sides[a];
					(a == `north` || a == `east`) && ((e += `_alt`), (n += Math.PI));
					let i = new V(e).rotate(n, P.Y);
					r = r.merge(i);
				} else {
					let e = new V(n).rotate(this.sides[a], P.Y);
					r = r.merge(e);
				}
			return r;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.getBlockStateWithConnections(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.setBlockState(t, this.getBlockStateWithConnections(e, t), 0);
		}
		getActualState(e, t, n) {
			return e
				.withState(
					`north`,
					this.canPaneConnectToBlock(t.getBlockState(n.north()).block),
				)
				.withState(
					`south`,
					this.canPaneConnectToBlock(t.getBlockState(n.south()).block),
				)
				.withState(
					`west`,
					this.canPaneConnectToBlock(t.getBlockState(n.west()).block),
				)
				.withState(
					`east`,
					this.canPaneConnectToBlock(t.getBlockState(n.east()).block),
				);
		}
		getBlockStateWithConnections(e, t) {
			return this.getActualState(this.defaultState, e, t);
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			n = this.getActualState(n, e, t);
			let o = n.getProp(`north`),
				s = n.getProp(`south`),
				c = n.getProp(`west`),
				l = n.getProp(`east`);
			(!c || !l) && (c || l || o || s)
				? c
					? (this.setBlockBounds(0, 0, 0.4375, 0.5, 1, 0.5625),
						super.addCollisionBoxesToList(e, t, n, r, i, a))
					: l &&
						(this.setBlockBounds(0.5, 0, 0.4375, 1, 1, 0.5625),
						super.addCollisionBoxesToList(e, t, n, r, i, a))
				: (this.setBlockBounds(0, 0, 0.4375, 1, 1, 0.5625),
					super.addCollisionBoxesToList(e, t, n, r, i, a)),
				(!o || !s) && (c || l || o || s)
					? o
						? (this.setBlockBounds(0.4375, 0, 0, 0.5625, 1, 0.5),
							super.addCollisionBoxesToList(e, t, n, r, i, a))
						: s &&
							(this.setBlockBounds(0.4375, 0, 0.5, 0.5625, 1, 1),
							super.addCollisionBoxesToList(e, t, n, r, i, a))
					: (this.setBlockBounds(0.4375, 0, 0, 0.5625, 1, 1),
						super.addCollisionBoxesToList(e, t, n, r, i, a));
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = this.getActualState(e.getBlockState(t), e, t),
				r = n.getProp(`north`),
				i = n.getProp(`south`),
				a = n.getProp(`west`),
				o = n.getProp(`east`),
				s = 0.4375,
				c = 0.5625,
				l = 0.4375,
				u = 0.5625;
			(!a || !o) && (a || o || r || i)
				? a
					? (s = 0)
					: o && (c = 1)
				: ((s = 0), (c = 1)),
				(!r || !i) && (a || o || r || i)
					? r
						? (l = 0)
						: i && (u = 1)
					: ((l = 0), (u = 1)),
				this.setBlockBounds(s, 0, l, c, 1, u);
		}
		canPaneConnectToBlock(t) {
			return (
				t.isFullBlock() ||
				t == this ||
				t.type === `glass` ||
				t.type === `glass_pane` ||
				t instanceof e
			);
		}
		canSilkHarvest() {
			return !0;
		}
	},
	mme = class extends Jm {
		constructor(e) {
			super(e, R.circuits, z.piston);
		}
		getModel(e) {
			let t = e.getProp(`short`),
				n = e.getProp(`type`),
				r = e.getProp(`facing`),
				i = new V(
					`piston_head${t ? `_short` : ``}${n == `sticky` ? `_sticky` : ``}`,
				);
			switch (r) {
				case F.DOWN:
					return i.rotate(-Math.PI / 2, P.X);
				case F.UP:
					return i.rotate(Math.PI / 2, P.X);
				case F.NORTH:
					return i;
				case F.SOUTH:
					return i.rotate(Math.PI, P.Y);
				case F.WEST:
					return i.rotate(-Math.PI / 2, P.Y);
				case F.EAST:
					return i.rotate(Math.PI / 2, P.Y);
			}
		}
		hasItemForm() {
			return !1;
		}
		createNewTileEntity(e) {
			return null;
		}
		static newTileEntity(e, t, n, r) {
			return new xb(e, t, n, r);
		}
		breakBlock(e, t, n) {
			let r = e.getTileEntity(t);
			r instanceof xb ? r.clearPistonTileEntity() : super.breakBlock(e, t, n);
		}
		canPlaceBlockAt(e, t) {
			return !1;
		}
		canPlaceBlockOnSide(e, t, n) {
			return !1;
		}
		onBlockDestroyedByPlayer(e, t, n) {
			let r = t.offset(n.getProp(`facing`).getOpposite()),
				i = e.getBlockState(r);
			i.getBlock() instanceof wb && i.getProp(`extended`) && e.setAir(r);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return e.isServer && e.getTileEntity(t) == null ? (e.setAir(t), !0) : !1;
		}
		getRenderType() {
			return Yp.TESR;
		}
		getItemDropped(e, t) {
			return null;
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			e.isServer && this.getTileEntity(e, t);
		}
		collisionRayTrace(e, t, n, r) {
			return null;
		}
		onNeighborBlockChange(e, t, n, r) {
			e.isServer && e.getTileEntity(t);
		}
		getCollisionBoundingBox(e, t, n) {
			let r = this.getTileEntity(e, t);
			if (r == null) return null;
			{
				let n = r.getProgress(0);
				return (
					r.isExtending() && (n = 1 - n),
					this.getPistonBounds(e, t, r.getPistonState(), n, r.getFacing())
				);
			}
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = this.getTileEntity(e, t);
			if (n != null) {
				let r = n.getPistonState().getBlock();
				if (r.equals(this) || r.isAir()) return;
				let i = n.getProgress(0);
				n.isExtending() && (i = 1 - i),
					r.setBlockBoundsBasedOnState(e, t),
					(r.equals(G.piston) || r.equals(G.sticky_piston)) && (i = 0);
				let a = n.getFacing();
				(this.bbox.min.x = r.bbox.min.x - a.getFrontOffsetX() * i),
					(this.bbox.min.y = r.bbox.min.y - a.getFrontOffsetY() * i),
					(this.bbox.min.z = r.bbox.min.z - a.getFrontOffsetZ() * i),
					(this.bbox.max.x = r.bbox.max.x - a.getFrontOffsetX() * i),
					(this.bbox.max.y = r.bbox.max.y - a.getFrontOffsetY() * i),
					(this.bbox.max.z = r.bbox.max.z - a.getFrontOffsetZ() * i);
			}
		}
		getPistonBounds(e, t, n, r, i) {
			if (!n.getBlock().equals(this) && !n.getBlock().isAir()) {
				let a = n.getBlock().getCollisionBoundingBox(e, t, n);
				if (a == null) return null;
				{
					let e = a.min.x,
						t = a.min.y,
						n = a.min.z,
						o = a.max.x,
						s = a.max.y,
						c = a.max.z;
					return (
						i.getFrontOffsetX() < 0
							? (e -= i.getFrontOffsetX() * r)
							: (o -= i.getFrontOffsetX() * r),
						i.getFrontOffsetY() < 0
							? (t -= i.getFrontOffsetY() * r)
							: (s -= i.getFrontOffsetY() * r),
						i.getFrontOffsetZ() < 0
							? (n -= i.getFrontOffsetZ() * r)
							: (c -= i.getFrontOffsetZ() * r),
						new rr(new E(e, t, n), new E(o, s, c))
					);
				}
			} else return null;
		}
		getTileEntity(e, t) {
			let n = e.getTileEntity(t);
			return n instanceof xb ? n : null;
		}
		getItem(e, t) {
			return null;
		}
	},
	jx = class extends Xp {
		constructor(e) {
			super(`${e}_planks`, R.wood, z.wood), (this.type = e);
		}
	},
	hme = class extends Xp {
		constructor() {
			super(`podzol`, R.ground, z.gravel);
		}
		getItemDropped() {
			return W.getItemByBlock(G.dirt);
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = e.getBlockState(t.up()).block,
				a = i == G.snow || i == G.snow_block;
			e.setBlockState(t, n.withState(`snowy`, a), 0);
		}
		getModel(e) {
			return e.getProp(`snowy`) ? new V(`grass_block_snow`) : new V(`podzol`);
		}
	},
	gme = class e extends Ab {
		getSeed() {
			return W.potato;
		}
		getCrop() {
			return W.potato;
		}
		dropBlockAsItemWithChance(t, n, r, i, a) {
			super.dropBlockAsItemWithChance(t, n, r, i, a),
				t.isServer &&
					r.getProp(`age`) >= 7 &&
					Math.floor(Math.random() * 50) == 0 &&
					e.spawnAsEntity(t, n, new U(W.poisonous_potato));
		}
	},
	_me = (function (e) {
		return (
			(e[(e.LEFT_CLICK_AIR = 0)] = `LEFT_CLICK_AIR`),
			(e[(e.LEFT_CLICK_BLOCK = 1)] = `LEFT_CLICK_BLOCK`),
			(e[(e.LEFT_CLICK_ANY = 2)] = `LEFT_CLICK_ANY`),
			(e[(e.PHYSICAL = 3)] = `PHYSICAL`),
			(e[(e.RIGHT_CLICK_AIR = 4)] = `RIGHT_CLICK_AIR`),
			(e[(e.RIGHT_CLICK_BLOCK = 5)] = `RIGHT_CLICK_BLOCK`),
			e
		);
	})({}),
	vme = class extends af {
		constructor(e, t, n, r, i, a = !0, o = `right`) {
			super(e),
				(this.action = t),
				(this.item = n),
				(this.liveBlock = r),
				(this.face = i),
				(this.initialPress = a),
				(this.button = o),
				(this.cancelled = !1);
		}
	},
	yme = class extends Xp {
		constructor(e, t, n) {
			super(e, t, n);
		}
		setBlockBoundsBasedOnState(e, t) {
			this.setBlockBoundsBasedOnState0(e.getBlockState(t));
		}
		setBlockBoundsBasedOnState0(e) {
			this.getRedstoneStrength(e) > 0
				? this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 0.03125, 0.9375)
				: this.setBlockBounds(0.0625, 0, 0.0625, 0.9375, 0.0625, 0.9375);
		}
		tickRate(e) {
			return 20;
		}
		getLoadTickDelay(e, t) {
			return this.getRedstoneStrength(t) > 0 ? this.tickRate(e) : -1;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		isPassable(e, t) {
			return !0;
		}
		canPlaceBlockAt(e, t) {
			return this.canBePlacedOn(e, t.down());
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBePlacedOn(e, t.down()) ||
				(this.dropBlockAsItem(e, t, n, 0), e.setAir(t));
		}
		canBePlacedOn(e, t) {
			return (
				qm.doesBlockHaveSolidTopSurface(e, t) ||
				e.getBlockState(t).block instanceof om
			);
		}
		updateTick(e, t, n) {
			if (e.isServer) {
				let r = this.getRedstoneStrength(n);
				r > 0 && this.updateState(e, t, n, r);
			}
		}
		onEntityCollidedWithBlock(e, t, n) {
			let r = e.getBlockState(t);
			if (e.isServer) {
				let i = e.getLiveBlock(t);
				if (n instanceof pg) {
					let t = new vme(n, _me.PHYSICAL, null, i, null);
					if ((e.handleEvent(t), t.cancelled)) return;
				}
				let a = this.getRedstoneStrength(r);
				a == 0 && this.updateState(e, t, r, a);
			}
		}
		updateState(e, t, n, r) {
			let i = this.computeRedstoneStrength(e, t),
				a = r > 0,
				o = i > 0;
			r != i &&
				((n = this.setRedstoneStrength(n, i)),
				e.setBlockState(t, n, 2),
				this.updateNeighbors(e, t)),
				!o && a
					? e.playSoundAtPosition(
							`random.click`,
							0.3,
							0.5,
							t.clone().add(0.5, 0.1, 0.5).toVec3(),
						)
					: o &&
						!a &&
						e.playSoundAtPosition(
							`random.click`,
							0.3,
							0.6,
							t.clone().add(0.5, 0.1, 0.5).toVec3(),
						),
				o && e.scheduleUpdate(t, this, this.tickRate(e));
		}
		getSensitiveAABB(e) {
			return new rr(
				new E(e.x + 0.125, e.y, e.z + 0.125),
				new E(e.x + 1 - 0.125, e.y + 0.25, e.z + 1 - 0.125),
			);
		}
		breakBlock(e, t, n) {
			this.getRedstoneStrength(n) > 0 && this.updateNeighbors(e, t),
				super.breakBlock(e, t, n);
		}
		updateNeighbors(e, t) {
			e.notifyNeighborsOfStateChange(t, this),
				e.notifyNeighborsOfStateChange(t.down(), this);
		}
		getWeakPower(e, t, n, r) {
			return this.getRedstoneStrength(n);
		}
		getStrongPower(e, t, n, r) {
			return r == F.UP ? this.getRedstoneStrength(n) : 0;
		}
		canProvidePower() {
			return !0;
		}
		setBlockBoundsForItemRender() {
			this.setBlockBounds(0, 0.375, 0, 1, 0.625, 1);
		}
		getMobilityFlag() {
			return 1;
		}
	},
	Mx = (function (e) {
		return (
			(e[(e.EVERYTHING = 0)] = `EVERYTHING`), (e[(e.MOBS = 1)] = `MOBS`), e
		);
	})({}),
	Nx = class extends yme {
		constructor(e, t, n, r) {
			super(e + `_pressure_plate`, R.pressure_plate, r), (this.sensitivity = n);
		}
		getModel(e) {
			return new V(`${this.name}${e.getProp(`powered`) ? `_down` : ``}`);
		}
		getRedstoneStrength(e) {
			return e.getProp(`powered`) ? 15 : 0;
		}
		setRedstoneStrength(e, t) {
			return e.withState(`powered`, t > 0);
		}
		computeRedstoneStrength(e, t) {
			let n = this.getSensitiveAABB(t),
				r;
			switch (this.sensitivity) {
				case 0:
					r = e.getEntitiesWithinAABB(null, n);
					break;
				case 1:
					r = e.getEntitiesWithinAABB(null, n);
					break;
				default:
					return 0;
			}
			if (r.length > 0) {
				for (let e of r) if (!e.PXJcWlSiUHfSuksVxctlHdtTXRZLnWDLY()) return 15;
			}
			return 0;
		}
	},
	bme = class extends yme {
		constructor(e, t) {
			super(e, R.pressure_plate, z.stone), (this.weightFactor = t);
		}
		getModel(e) {
			return new V(`${this.name}${e.getProp(`powered`) > 0 ? `_down` : ``}`);
		}
		computeRedstoneStrength(e, t) {
			let n = Math.min(
				e.getEntitiesWithinAABB(null, this.getSensitiveAABB(t)).length,
				this.weightFactor,
			);
			if (n > 0) {
				let e = Math.min(this.weightFactor, n) / this.weightFactor;
				return Math.ceil(e * 15);
			} else return 0;
		}
		getRedstoneStrength(e) {
			return e.getProp(`power`);
		}
		setRedstoneStrength(e, t) {
			return e.withState(`power`, t);
		}
		tickRate(e) {
			return 10;
		}
	},
	xme = class extends Xp {
		constructor() {
			super(`pumpkin`, R.gourd, z.wood), (this.type = `pumpkin`);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return r.getActiveItemStack()?.getItem() !== W.shears ||
				i === F.DOWN ||
				i === F.UP
				? !1
				: (e.isServer &&
						e.setBlockState(
							t,
							G.carved_pumpkin.defaultState.withState(`facing`, i),
						),
					!0);
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n), this.trySpawnGolem(e, t);
		}
		trySpawnGolem(e, t) {
			Lb(e, t);
		}
	},
	Px = new Set(),
	Sme = (e) => `${e.x},${e.y},${e.z}`,
	Cme = [F.NORTH, F.SOUTH, F.EAST, F.WEST],
	Fx = class e extends Xp {
		constructor(e) {
			super(e, R.circuits, z.metal),
				(this.type = `rail`),
				this.setBlockBounds(0, 0, 0, 1, 2 / 16, 1),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				(this.transparent = !0);
		}
		isOn(e) {
			return !1;
		}
		static isRail(t) {
			return t instanceof e;
		}
		static isRailAt(t, n) {
			return e.isRail(t.getBlock(n));
		}
		isFullCube() {
			return !1;
		}
		isPassable() {
			return !0;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		canPlaceBlockAt(e, t) {
			let n = e.getBlockState(t.down());
			return n.getBlock().isFullCube(n);
		}
		getModel(e) {
			let t = e.getProp(`shape`),
				n = this.isOn(e) ? `${this.name}_on` : this.name;
			switch (t) {
				case `east_west`:
					return new V(n).rotate(Math.PI / 2, P.Y);
				case `ascending_east`:
					return new V(`${n}_raised_ne`).rotate(Math.PI / 2, P.Y);
				case `ascending_west`:
					return new V(`${n}_raised_sw`).rotate(Math.PI / 2, P.Y);
				case `ascending_north`:
					return new V(`${n}_raised_ne`);
				case `ascending_south`:
					return new V(`${n}_raised_sw`);
				case `south_west`:
					return new V(`${this.name}_corner`);
				case `north_west`:
					return new V(`${this.name}_corner`).rotate(Math.PI / 2, P.Y);
				case `north_east`:
					return new V(`${this.name}_corner`).rotate(Math.PI, P.Y);
				case `south_east`:
					return new V(`${this.name}_corner`).rotate(-Math.PI / 2, P.Y);
				default:
					return new V(n);
			}
		}
		onBlockAdded(e, t, n) {
			e.isClient || this.updateRail(e, t, e.getBlockState(t));
		}
		onNeighborBlockChange(e, t, n, r) {
			if (!e.isClient) {
				if (!this.canPlaceBlockAt(e, t)) {
					this.dropBlockAsItem(e, t, n, 0), e.setAir(t);
					return;
				}
				this.updateRail(e, t, e.getBlockState(t)),
					this.onRailPowerUpdate(e, t, e.getBlockState(t));
			}
		}
		onRailPowerUpdate(e, t, n) {}
		updateRail(t, n, r) {
			if (!e.isRail(r.getBlock())) return;
			let i = Sme(n);
			if (Px.has(i)) return;
			let a = Px.size === 0;
			Px.add(i);
			let o = this.solveShape(t, n);
			o !== r.getProp(`shape`) &&
				t.setBlockState(n, r.withState(`shape`, o), 2);
			for (let r of Cme) {
				let i = n.offset(r);
				for (let n of [i, i.up(), i.down()]) {
					let r = t.getBlock(n);
					r instanceof e && r.updateRail(t, n, t.getBlockState(n));
				}
			}
			a && Px.clear();
		}
		link(t, n, r) {
			let i = n.offset(r);
			return e.isRailAt(t, i)
				? { connected: !0, ascends: !1 }
				: e.isRailAt(t, i.up())
					? { connected: !0, ascends: !0 }
					: e.isRailAt(t, i.down())
						? { connected: !0, ascends: !1 }
						: { connected: !1, ascends: !1 };
		}
		solveShape(e, t) {
			let n = this.link(e, t, F.NORTH),
				r = this.link(e, t, F.SOUTH),
				i = this.link(e, t, F.EAST),
				a = this.link(e, t, F.WEST),
				o = n.connected,
				s = r.connected,
				c = i.connected,
				l = a.connected,
				u;
			return (
				(u = this.canMakeCurves()
					? c && s && !o && !l
						? `south_east`
						: l && s && !o && !c
							? `south_west`
							: l && o && !s && !c
								? `north_west`
								: c && o && !s && !l
									? `north_east`
									: o || s
										? `north_south`
										: c || l
											? `east_west`
											: `north_south`
					: o || s
						? `north_south`
						: c || l
							? `east_west`
							: `north_south`),
				(u === `north_south` || (!c && !l)) && n.ascends
					? (u = `ascending_north`)
					: (u === `north_south` || (!c && !l)) && r.ascends
						? (u = `ascending_south`)
						: (u === `east_west` || (!o && !s)) && i.ascends
							? (u = `ascending_east`)
							: (u === `east_west` || (!o && !s)) &&
								a.ascends &&
								(u = `ascending_west`),
				u
			);
		}
	},
	wme = class extends Fx {
		constructor() {
			super(`rail`);
		}
		canMakeCurves() {
			return !0;
		}
	},
	Tme = class e extends Fx {
		constructor() {
			super(`detector_rail`);
		}
		canMakeCurves() {
			return !1;
		}
		isOn(e) {
			return e.getProp(`powered`);
		}
		canProvidePower() {
			return !0;
		}
		getWeakPower(e, t, n, r) {
			return n.getProp(`powered`) ? 15 : 0;
		}
		getStrongPower(e, t, n, r) {
			return n.getProp(`powered`) && r === F.UP ? 15 : 0;
		}
		setDetectorPowered(t, n, r) {
			let i = t.getBlockState(n);
			i.getBlock() instanceof e &&
				i.getProp(`powered`) !== r &&
				(t.setBlockState(n, i.withState(`powered`, r), 3),
				t.notifyNeighborsOfStateChange(n, this),
				t.notifyNeighborsOfStateChange(n.down(), this));
		}
	},
	Eme = 8,
	Dme = class e extends Fx {
		constructor(e, t = !1) {
			super(e), (this.isActivator = t);
		}
		canMakeCurves() {
			return !1;
		}
		isOn(e) {
			return e.getProp(`powered`);
		}
		canProvidePower() {
			return !1;
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n),
				this.onRailPowerUpdate(e, t, e.getBlockState(t));
		}
		onRailPowerUpdate(t, n, r) {
			if (!(r.getBlock() instanceof e)) return;
			let i = r.getProp(`powered`),
				a =
					t.isBlockPowered(n) ||
					this.relay(t, n, r, !0, 0) ||
					this.relay(t, n, r, !1, 0);
			a !== i &&
				(t.setBlockState(n, r.withState(`powered`, a), 3),
				t.notifyNeighborsOfStateChange(n.down(), this));
		}
		relay(e, t, n, r, i) {
			if (i >= Eme) return !1;
			let a = n.getProp(`shape`),
				o =
					a === `north_south` ||
					a === `ascending_north` ||
					a === `ascending_south`
						? r
							? F.SOUTH
							: F.NORTH
						: r
							? F.EAST
							: F.WEST,
				s = t.offset(o),
				c = e.getBlockState(s);
			if (!this.sameKind(c))
				if (this.sameKind(e.getBlockState(s.up())))
					(s = s.up()), (c = e.getBlockState(s));
				else if (this.sameKind(e.getBlockState(s.down())))
					(s = s.down()), (c = e.getBlockState(s));
				else return !1;
			return e.isBlockPowered(s) ? !0 : c.getBlock().relay(e, s, c, r, i + 1);
		}
		sameKind(t) {
			let n = t.getBlock();
			return n instanceof e && n.isActivator === this.isActivator;
		}
	},
	Ome = class extends Xp {
		canProvidePower() {
			return !0;
		}
		getWeakPower(e, t, n, r) {
			return 15;
		}
	},
	Ix = class extends hf {
		constructor(...e) {
			super(...e), (this.name = `comparator`), (this.outputSignal = 0);
		}
		writeToNBT(e) {
			super.writeToNBT(e), (e.OutputSignal = M.int(this.outputSignal));
		}
		readFromNBT(e) {
			(this.outputSignal = e.OutputSignal ?? 0), super.readFromNBT(e);
		}
		getOutputSignal() {
			return this.outputSignal;
		}
		setOutputSignal(e) {
			e !== this.outputSignal &&
				this.world?.isServer &&
				this.world.bumpTileStampAt?.(this.pos.x, this.pos.z),
				(this.outputSignal = e);
		}
	},
	kme = class e extends Xp {
		constructor(e) {
			super(e, R.circuits, z.stone), this.setBlockBounds(0, 0, 0, 1, 0.125, 1);
		}
		canPlaceBlockAt(e, t) {
			return this.hasValidSupport(e, t) ? super.canPlaceBlockAt(e, t) : !1;
		}
		canBlockStay(e, t) {
			return this.hasValidSupport(e, t);
		}
		hasValidSupport(e, t) {
			return (
				qm.doesBlockHaveSolidTopSurface(e, t.down()) ||
				e.getBlockState(t.down()).getBlock().type === `glass`
			);
		}
		getLoadTickDelay(e, t) {
			return this.isPowered(t) ? this.getTickDelay(t) : -1;
		}
		updateTick(e, t, n) {
			if (this.isLocked(e, t, n)) return;
			let r = this.shouldBePowered(e, t, n);
			n.getProp(`powered`) && !r
				? e.setBlockState(t, this.getUnpoweredState(n), 2)
				: n.getProp(`powered`) ||
					(e.setBlockState(t, this.getPoweredState(n), 2),
					r ||
						e.updateBlockTick(
							t,
							this.getPoweredState(n).getBlock(),
							this.getTickDelay(n),
							-1,
						)),
				this.notifyNeighborsInFront(e, t, n);
		}
		shouldSideBeRendered(e, t, n) {
			return n.getAxis() != P.Y;
		}
		isPowered(e) {
			return e.getProp(`powered`);
		}
		getStrongPower(e, t, n, r) {
			return this.getWeakPower(e, t, n, r);
		}
		getWeakPower(e, t, n, r) {
			return e.isRedstoneEnabled() &&
				this.isPowered(n) &&
				n.getProp(`facing`) == r
				? this.getActiveSignal(e, t, n)
				: 0;
		}
		onNeighborBlockChange(e, t, n, r) {
			if (this.canBlockStay(e, t)) this.updateState(e, t, n);
			else {
				this.dropBlockAsItem(e, t, n, 0), e.setAir(t);
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
			}
		}
		updateState(e, t, n) {
			if (!this.isLocked(e, t, n)) {
				let r = this.shouldBePowered(e, t, n);
				if (
					((n.getProp(`powered`) && !r) || (!n.getProp(`powered`) && r)) &&
					!e.isBlockTickPending(t, this)
				) {
					let r = -1;
					this.isFacingTowardsRepeater(e, t, n)
						? (r = -3)
						: n.getProp(`powered`) && (r = -2),
						e.updateBlockTick(t, this, this.getDelay(n), r);
				}
			}
		}
		isLocked(e, t, n) {
			return !1;
		}
		shouldBePowered(e, t, n) {
			return this.calculateInputStrength(e, t, n) > 0;
		}
		calculateInputStrength(e, t, n) {
			let r = n.getProp(`facing`),
				i = t.offset(r),
				a = e.getRedstonePower(i, r);
			if (a >= 15) return a;
			{
				let t = e.getBlockState(i);
				return Math.max(
					a,
					t.getBlock() == G.redstone_wire ? t.getProp(`power`) : 0,
				);
			}
		}
		getPowerOnSides(e, t, n) {
			let r = n.getProp(`facing`),
				i = r.rotateY(),
				a = r.rotateYCCW();
			return Math.max(
				this.getPowerOnSide(e, t.offset(i), i),
				this.getPowerOnSide(e, t.offset(a), a),
			);
		}
		getPowerOnSide(e, t, n) {
			let r = e.getBlockState(t),
				i = r.getBlock();
			return this.canPowerSide(i)
				? i.equals(G.redstone_wire)
					? r.getProp(`power`)
					: e.getStrongPower(t, n)
				: 0;
		}
		canProvidePower() {
			return !0;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState.withState(
				`facing`,
				s.getHorizontalDirection().getOpposite(),
			);
		}
		onBlockPlacedBy(e, t, n, r, i) {
			this.shouldBePowered(e, t, n) && e.scheduleUpdate(t, this, 1);
		}
		onBlockAdded(e, t, n) {
			this.notifyNeighborsInFront(e, t, n);
		}
		notifyNeighborsInFront(e, t, n) {
			let r = n.getProp(`facing`),
				i = t.offset(r.getOpposite());
			e.notifyBlockOfStateChange(i, this),
				e.notifyNeighborsOfStateExcept(i, this, r);
		}
		onBlockDestroyedByPlayer(e, t, n) {
			if (n.getProp(`powered`))
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
			super.onBlockDestroyedByPlayer(e, t, n);
		}
		canPowerSide(e) {
			return e.canProvidePower();
		}
		getActiveSignal(e, t, n) {
			return 15;
		}
		static isRedstoneRepeaterBlockID(e) {
			return G.repeater.isAssociated(e) || G.comparator.isAssociated(e);
		}
		isAssociated(e) {
			return (
				e.equals(this.getPoweredState(this.defaultState).getBlock()) ||
				e.equals(this.getUnpoweredState(this.defaultState).getBlock())
			);
		}
		isFacingTowardsRepeater(t, n, r) {
			let i = r.getProp(`facing`).getOpposite(),
				a = n.offset(i);
			return e.isRedstoneRepeaterBlockID(t.getBlockState(a).getBlock())
				? t.getBlockState(a).getProp(`facing`) != i
				: !1;
		}
		getTickDelay(e) {
			return this.getDelay(e);
		}
		isAssociatedBlock(e) {
			return this.isAssociated(e);
		}
	},
	Ame = class extends kme {
		constructor() {
			super(`comparator`),
				(this.isBlockContainer = !0),
				(this.isTileEntity = !0);
		}
		getModel(e) {
			let t = e.getProp(`mode`),
				n = e.getProp(`powered`),
				r = e.getProp(`facing`),
				i = new V(
					`comparator${n ? `_on` : ``}${t === `subtract` ? `_subtract` : ``}`,
				);
			switch (r) {
				case F.NORTH:
					i.rotate(Math.PI, P.Y);
					break;
				case F.SOUTH:
					break;
				case F.WEST:
					i.rotate(Math.PI / 2, P.Y);
					break;
				case F.EAST:
					i.rotate(-Math.PI / 2, P.Y);
					break;
			}
			return i;
		}
		getItemTexture() {
			return `comparator_item`;
		}
		getDelay(e) {
			return 2;
		}
		getPoweredState(e) {
			let t = e.getProp(`powered`),
				n = e.getProp(`mode`),
				r = e.getProp(`facing`);
			return G.comparator.defaultState
				.withState(`facing`, r)
				.withState(`powered`, t)
				.withState(`mode`, n);
		}
		getUnpoweredState(e) {
			let t = e.getProp(`powered`),
				n = e.getProp(`mode`),
				r = e.getProp(`facing`);
			return G.comparator.defaultState
				.withState(`facing`, r)
				.withState(`powered`, t)
				.withState(`mode`, n);
		}
		isPowered(e) {
			return e.getProp(`powered`);
		}
		getActiveSignal(e, t, n) {
			let r = e.getTileEntity(t);
			return r instanceof Ix ? r.getOutputSignal() : 0;
		}
		calculateOutput(e, t, n) {
			return n.getProp(`mode`) == `subtract`
				? Math.max(
						this.calculateInputStrength(e, t, n) -
							this.getPowerOnSides(e, t, n),
						0,
					)
				: this.calculateInputStrength(e, t, n);
		}
		shouldBePowered(e, t, n) {
			let r = this.calculateInputStrength(e, t, n);
			if (r >= 15) return !0;
			if (r == 0) return !1;
			{
				let i = this.getPowerOnSides(e, t, n);
				return i == 0 ? !0 : r >= i;
			}
		}
		calculateInputStrength(e, t, n) {
			let r = super.calculateInputStrength(e, t, n),
				i = n.getProp(`facing`),
				a = t.offset(i),
				o = e.getBlockState(a).getBlock();
			return (
				o.hasComparatorInputOverride()
					? (r = o.getComparatorInputOverride(e, a))
					: r < 15 &&
						o.isNormalCube(e.getBlockState(a)) &&
						((a = a.offset(i)),
						(o = e.getBlockState(a).getBlock()),
						o.hasComparatorInputOverride()
							? (r = o.getComparatorInputOverride(e, a))
							: o.isAir()),
				r
			);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return r.abilities.mayEdit
				? ((n = n.withState(
						`mode`,
						n.getProp(`mode`) == `compare` ? `subtract` : `compare`,
					)),
					e.playSoundAtPositionClientSidePredicted(
						`random.click`,
						0.3,
						n.getProp(`mode`) == `subtract` ? 0.55 : 0.5,
						t.clone().add(0.5, 0.5, 0.5).toVec3(),
						r,
					),
					e.setBlockState(t, n, 2),
					this.onStateChange(e, t, n),
					!0)
				: !1;
		}
		updateState(e, t, n) {
			if (!e.isBlockTickPending(t, this)) {
				let r = this.calculateOutput(e, t, n),
					i = e.getTileEntity(t);
				(r != (i instanceof Ix ? i.getOutputSignal() : 0) ||
					this.isPowered(n) != this.shouldBePowered(e, t, n)) &&
					(this.isFacingTowardsRepeater(e, t, n)
						? e.updateBlockTick(t, this, 2, -1)
						: e.updateBlockTick(t, this, 2, 0));
			}
		}
		onStateChange(e, t, n) {
			let r = this.calculateOutput(e, t, n),
				i = e.getTileEntity(t),
				a = 0;
			if (i instanceof Ix) {
				let e = i;
				(a = e.getOutputSignal()), e.setOutputSignal(r);
			}
			if (a != r || n.getProp(`mode`) == `compare`) {
				let r = this.shouldBePowered(e, t, n),
					i = this.isPowered(n);
				i && !r
					? e.setBlockState(t, n.withState(`powered`, !1), 2)
					: !i && r && e.setBlockState(t, n.withState(`powered`, !0), 2),
					this.notifyNeighborsInFront(e, t, n);
			}
		}
		updateTick(e, t, n) {
			n.getProp(`powered`) &&
				e.setBlockState(
					t,
					this.getUnpoweredState(n).withState(`powered`, !0),
					4,
				),
				this.onStateChange(e, t, n);
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n);
		}
		breakBlock(e, t, n) {
			super.breakBlock(e, t, n),
				e.removeTileEntity(t),
				this.notifyNeighborsInFront(e, t, n);
		}
		onBlockEventReceived(e, t, n, r, i) {
			super.onBlockEventReceived(e, t, n, r, i);
			let a = e.getTileEntity(t);
			return a == null ? !1 : a.receiveClientEvent(r, i);
		}
		createNewTileEntity(e) {
			return new Ix();
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.defaultState
				.withState(`facing`, s.getHorizontalDirection().getOpposite())
				.withState(`powered`, !1)
				.withState(`mode`, `compare`);
		}
		showInCreativeMenu(e = !1) {
			return e;
		}
	},
	jme = class extends Xp {
		constructor() {
			super(`redstone_lamp`, R.redstoneLight, z.glass);
		}
		getModel(e) {
			return new V(e.getProp(`lit`) ? `redstone_lamp_on` : `redstone_lamp`);
		}
		onBlockAdded(e, t, n) {
			e.isServer &&
				!n.getProp(`lit`) &&
				e.isBlockPowered(t) &&
				e.setBlockState(t, n.withState(`lit`, !0), 2);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.isServer &&
				(n.getProp(`lit`) && !e.isBlockPowered(t)
					? e.scheduleUpdate(t, this, 4)
					: !n.getProp(`lit`) &&
						e.isBlockPowered(t) &&
						e.setBlockState(t, n.withState(`lit`, !0), 2));
		}
		updateTick(e, t, n) {
			e.isServer &&
				n.getProp(`lit`) &&
				!e.isBlockPowered(t) &&
				e.setBlockState(t, n.withState(`lit`, !1), 2);
		}
	},
	Mme = class e extends kme {
		constructor() {
			super(`repeater`);
		}
		getModel(e) {
			let t = e.getProp(`delay`),
				n = e.getProp(`locked`),
				r = e.getProp(`powered`),
				i = e.getProp(`facing`),
				a = new V(`repeater_${t}tick${r ? `_on` : ``}${n ? `_locked` : ``}`);
			switch (i) {
				case F.NORTH:
					a.rotate(Math.PI, P.Y);
					break;
				case F.SOUTH:
					break;
				case F.WEST:
					a.rotate(Math.PI / 2, P.Y);
					break;
				case F.EAST:
					a.rotate(-Math.PI / 2, P.Y);
					break;
			}
			return a;
		}
		getItemTexture() {
			return `repeater_item`;
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (r.abilities.mayEdit) {
				let r = parseInt(n.getProp(`delay`));
				return (
					(r += 1),
					r >= 5 && (r = 1),
					e.setBlockState(t, n.withState(`delay`, r), 3),
					!0
				);
			} else return !1;
		}
		getDelay(e) {
			return parseInt(e.getProp(`delay`)) * 2;
		}
		getPoweredState(e) {
			let t = e.getProp(`delay`),
				n = e.getProp(`locked`),
				r = e.getProp(`facing`);
			return G.repeater.defaultState
				.withState(`facing`, r)
				.withState(`delay`, t)
				.withState(`locked`, n)
				.withState(`powered`, !0);
		}
		getUnpoweredState(e) {
			let t = e.getProp(`delay`),
				n = e.getProp(`locked`),
				r = e.getProp(`facing`);
			return G.repeater.defaultState
				.withState(`facing`, r)
				.withState(`delay`, t)
				.withState(`locked`, n)
				.withState(`powered`, !1);
		}
		isLocked(e, t, n) {
			return this.getPowerOnSides(e, t, n) > 0;
		}
		canPowerSide(t) {
			return e.isRedstoneRepeaterBlockID(t);
		}
		randomDisplayTick(e, t, n) {
			if (n.getProp(`powered`)) {
				let r = n.getProp(`facing`),
					i = t.x + 0.5 + (Math.random() - 0.5) * 0.2,
					a = t.y + 0.4 + (Math.random() - 0.5) * 0.2,
					o = t.z + 0.5 + (Math.random() - 0.5) * 0.2,
					s = -5;
				Math.random() > 0.5 && (s = parseInt(n.getProp(`delay`)) * 2 - 1),
					(s /= 16);
				let c = s * r.getFrontOffsetX(),
					l = s * r.getFrontOffsetZ();
				e.spawnParticle(L.REDSTONE, i + c, a, o + l, 0, 0, 0, null);
			}
		}
		breakBlock(e, t, n) {
			super.breakBlock(e, t, n), this.notifyNeighborsInFront(e, t, n);
		}
		showInCreativeMenu(e = !1) {
			return e;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			let c = super.getStateForPlacement(e, t, n, r, i, a, o, s);
			return c.withState(`locked`, this.isLocked(e, t, c));
		}
		onNeighborBlockChange(e, t, n, r) {
			if ((super.onNeighborBlockChange(e, t, n, r), !e.isServer)) return;
			let i = e.getBlockState(t);
			if (i.getBlock() !== this) return;
			let a = this.isLocked(e, t, i);
			i.getProp(`locked`) !== a &&
				e.setBlockState(t, i.withState(`locked`, a), 2);
		}
	},
	Nme = class {
		constructor(e, t) {
			(this.pos = e), (this.time = t);
		}
	},
	Pme = 8,
	Fme = 60,
	Lx = class e extends s_ {
		static {
			this.toggles = new Map();
		}
		constructor() {
			super(`redstone_torch`);
		}
		getModel(e) {
			return new V(`redstone_torch${e.getProp(`lit`) ? `` : `_off`}`);
		}
		static getToggleList(t) {
			let n = e.toggles.get(t);
			return n || ((n = []), e.toggles.set(t, n)), n;
		}
		static isBurnedOut(t, n, r) {
			let i = e.getToggleList(t);
			r && i.push(new Nme(n, t.totalTime));
			let a = 0;
			for (let e of i) if (e.pos.equals(n) && (++a, a >= Pme)) return !0;
			return !1;
		}
		static notifyToggledTorchNeighbors(e, t, n) {
			for (let r of F.VALUES) e.notifyNeighborsOfStateChange(t.offset(r), n);
		}
		static pruneToggles(t) {
			let n = e.toggles.get(t);
			for (; n != null && n.length > 0 && t.totalTime - n[0].time > Fme; )
				n.splice(0, 1);
		}
		tickRate(e) {
			return 2;
		}
		onBlockAdded(e, t, n) {
			if (n.getProp(`lit`))
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
		}
		breakBlock(e, t, n) {
			if (n.getProp(`lit`))
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
		}
		getWeakPower(e, t, n, r) {
			return e.isRedstoneEnabled() && n.getProp(`lit`) ? 15 : 0;
		}
		shouldBeOff(e, t, n) {
			let r = F.DOWN;
			return e.isSidePowered(t.offset(r), r);
		}
		updateTick(t, n, r) {
			let i = this.shouldBeOff(t, n, r);
			if ((e.pruneToggles(t), r.getProp(`lit`))) {
				if (
					i &&
					(t.setBlockState(
						n,
						G.redstone_torch.defaultState.withState(`lit`, !1),
						3,
					),
					e.notifyToggledTorchNeighbors(t, n, this),
					e.isBurnedOut(t, n, !0))
				) {
					t.playSoundAtPosition(
						`random.fizz`,
						0.5,
						2.6 + (Math.random() - Math.random()) * 0.8,
						n.clone().add(0.5, 0.5, 0.5).toVec3(),
					);
					for (let e = 0; e < 5; ++e) {
						let e = n.x + Math.random() * 0.6 + 0.2,
							r = n.y + Math.random() * 0.6 + 0.2,
							i = n.z + Math.random() * 0.6 + 0.2;
						t.spawnParticle(L.SMOKE_NORMAL, e, r, i, 0, 0, 0, null);
					}
					t.scheduleUpdate(n, t.getBlockState(n).getBlock(), 160);
				}
			} else
				!i &&
					!e.isBurnedOut(t, n, !1) &&
					(t.setBlockState(n, G.redstone_torch.defaultState, 3),
					e.notifyToggledTorchNeighbors(t, n, this));
		}
		onNeighborBlockChange(e, t, n, r) {
			this.name === `redstone_torch` &&
				!this.onNeighborChangeInternal(e, t, n) &&
				e.isRedstoneEnabled() &&
				n.getProp(`lit`) == this.shouldBeOff(e, t, n) &&
				e.scheduleUpdate(t, this, this.tickRate(e));
		}
		onNeighborChangeInternal(e, t, n) {
			if (this.checkForDrop(e, t, n)) return !0;
			{
				let r = F.UP,
					i = r.getAxis(),
					a = r.getOpposite(),
					o = !1;
				return (
					((i.isHorizontal() && !e.isBlockNormalCube(t.offset(a), !0)) ||
						(i.isVertical() && !this.canPlaceOn(e, t.offset(a)))) &&
						(o = !0),
					o ? (this.dropBlockAsItem(e, t, n, 0), e.setAir(t), !0) : !1
				);
			}
		}
		getStrongPower(e, t, n, r) {
			return r == F.DOWN ? this.getWeakPower(e, t, n, r) : 0;
		}
		canProvidePower() {
			return !0;
		}
		randomDisplayTick(e, t, n) {
			if (n.getProp(`lit`)) {
				let n = t.x + 0.5 + (Math.random() - 0.5) * 0.2,
					r = t.y + 0.7 + (Math.random() - 0.5) * 0.2,
					i = t.z + 0.5 + (Math.random() - 0.5) * 0.2;
				e.spawnParticle(L.REDSTONE, n, r, i, 0, 0, 0, null);
			}
		}
		showInCreativeMenu() {
			return !1;
		}
	},
	Rx = class extends s_ {
		constructor(e) {
			super(e);
		}
		getModel(e) {
			let t = new V(this.name);
			switch (e.getProp(`facing`)) {
				case F.NORTH:
					return t.rotate(-Math.PI / 2, P.Y);
				case F.SOUTH:
					return t.rotate(Math.PI / 2, P.Y);
				case F.WEST:
					return t.rotate(Math.PI, P.Y);
				case F.EAST:
					return t;
			}
		}
		hasItemForm() {
			return !1;
		}
		getItemDropped(e, t) {
			return this.name === `soul_wall_torch` ? W.soul_torch : W.torch;
		}
		canStay(e, t) {
			let n = e.getBlockState(t).getProp(`facing`);
			if (n == null) {
				for (let n of Qd.getHorizontal())
					if (s_.canAttachToWall(e.getBlock(t.offset(n.getOpposite()))))
						return !0;
				return !1;
			}
			return s_.canAttachToWall(e.getBlock(t.offset(n.getOpposite())));
		}
		canPlaceAt(e, t, n) {}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			if (this.canPlaceAt(e, t, n))
				return this.defaultState.withState(`facing`, n);
			for (let n of Qd.getHorizontal())
				if (e.isBlockNormalCube(t.offset(n.getOpposite()), !0))
					return this.defaultState.withState(`facing`, n);
			return this.defaultState;
		}
		collisionRayTrace(e, t, n, r) {
			let i = e.getBlockState(t).getProp(`facing`),
				a = 0.15;
			return (
				i == F.EAST
					? this.setBlockBounds(0, 0.2, 0.5 - a, a * 2, 0.8, 0.65)
					: i == F.WEST
						? this.setBlockBounds(1 - a * 2, 0.2, 0.5 - a, 1, 0.8, 0.65)
						: i == F.SOUTH
							? this.setBlockBounds(0.5 - a, 0.2, 0, 0.65, 0.8, a * 2)
							: i == F.NORTH &&
								this.setBlockBounds(0.5 - a, 0.2, 1 - a * 2, 0.65, 0.8, 1),
				super.collisionRayTrace(e, t, n, r)
			);
		}
		randomDisplayTick(e, t, n) {
			let r = n.getProp(`facing`),
				i = t.x + 0.5,
				a = t.y + 0.7,
				o = t.z + 0.5,
				s = 0.22,
				c = 0.27,
				l = r.getOpposite();
			e.spawnParticle(
				L.SMOKE_NORMAL,
				i + c * l.getFrontOffsetX(),
				a + s,
				o + c * l.getFrontOffsetZ(),
				0,
				0,
				0,
				null,
			),
				e.spawnParticle(
					this.getFlameParticle(),
					i + c * l.getFrontOffsetX(),
					a + s,
					o + c * l.getFrontOffsetZ(),
					0,
					0,
					0,
					null,
				);
		}
	},
	Ime = class extends Rx {
		constructor() {
			super(`redstone_wall_torch`);
		}
		getModel(e) {
			let t = e.getProp(`facing`),
				n = new V(`redstone_wall_torch${e.getProp(`lit`) ? `` : `_off`}`);
			switch (t) {
				case F.NORTH:
					return n.rotate(-Math.PI / 2, P.Y);
				case F.SOUTH:
					return n.rotate(Math.PI / 2, P.Y);
				case F.WEST:
					return n.rotate(Math.PI, P.Y);
				case F.EAST:
					return n;
			}
		}
		hasItemForm() {
			return !1;
		}
		getItemDropped() {
			return W.redstone_torch;
		}
		tickRate(e) {
			return 2;
		}
		onBlockAdded(e, t, n) {
			if (n.getProp(`lit`))
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
		}
		breakBlock(e, t, n) {
			if (n.getProp(`lit`))
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
		}
		getWeakPower(e, t, n, r) {
			return e.isRedstoneEnabled() &&
				n.getProp(`lit`) &&
				n.getProp(`facing`) != r
				? 15
				: 0;
		}
		shouldBeOff(e, t, n) {
			let r = n.getProp(`facing`).getOpposite();
			return e.isSidePowered(t.offset(r), r);
		}
		updateTick(e, t, n) {
			let r = this.shouldBeOff(e, t, n);
			if ((Lx.pruneToggles(e), n.getProp(`lit`))) {
				if (
					r &&
					(e.setBlockState(
						t,
						G.redstone_wall_torch.defaultState
							.withState(`facing`, n.getProp(`facing`))
							.withState(`lit`, !1),
						3,
					),
					Lx.notifyToggledTorchNeighbors(e, t, this),
					Lx.isBurnedOut(e, t, !0))
				) {
					e.playSoundAtPosition(
						`random.fizz`,
						0.5,
						2.6 + (Math.random() - Math.random()) * 0.8,
						t.clone().add(0.5, 0.5, 0.5).toVec3(),
					);
					for (let e = 0; e < 5; ++e)
						t.x + Math.random() * 0.6 + 0.2,
							t.y + Math.random() * 0.6 + 0.2,
							t.z + Math.random() * 0.6 + 0.2;
					e.scheduleUpdate(t, e.getBlockState(t).getBlock(), 160);
				}
			} else
				!r &&
					!Lx.isBurnedOut(e, t, !1) &&
					(e.setBlockState(
						t,
						G.redstone_wall_torch.defaultState
							.withState(`facing`, n.getProp(`facing`))
							.withState(`lit`, !0),
						3,
					),
					Lx.notifyToggledTorchNeighbors(e, t, this));
		}
		onNeighborChangeInternal(e, t, n) {
			if (this.canStay(e, t)) {
				let r = n.getProp(`facing`),
					i = r.getAxis(),
					a = r.getOpposite(),
					o = t.offset(a),
					s = !1;
				return (
					((i.isHorizontal() &&
						!e.isBlockNormalCube(o, !0) &&
						!s_.canAttachToWall(e.getBlock(o))) ||
						(i.isVertical() && !this.canPlaceOn(e, t.offset(a)))) &&
						(s = !0),
					s ? (this.dropBlockAsItem(e, t, n, 0), e.setAir(t), !0) : !1
				);
			} else
				return (
					this.dropBlockAsItem(e, t, e.getBlockState(t), 0), e.setAir(t), !0
				);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.name === `redstone_wall_torch` &&
				!this.onNeighborChangeInternal(e, t, n) &&
				e.isRedstoneEnabled() &&
				n.getProp(`lit`) == this.shouldBeOff(e, t, n) &&
				e.scheduleUpdate(t, this, this.tickRate(e));
		}
		getStrongPower(e, t, n, r) {
			return r == F.DOWN ? this.getWeakPower(e, t, n, r) : 0;
		}
		canProvidePower() {
			return !0;
		}
		randomDisplayTick(e, t, n) {
			if (n.getProp(`lit`)) {
				let e = t.x + 0.5 + (Math.random() - 0.5) * 0.2,
					r = t.y + 0.7 + (Math.random() - 0.5) * 0.2,
					i = t.z + 0.5 + (Math.random() - 0.5) * 0.2,
					a = n.getProp(`facing`);
				if (a.getAxis().isHorizontal()) {
					let t = a.getOpposite();
					(e += 0.27 * t.getFrontOffsetX()),
						(r += 0.22),
						(i += 0.27 * t.getFrontOffsetZ());
				}
			}
		}
	},
	zx = { settles: 0, wireWrites: 0, ms: 0 },
	Lme = class e extends Xp {
		static {
			this.NORTH = new Gp(`north`, [`none`, `up`, `side`]);
		}
		static {
			this.EAST = new Gp(`east`, [`none`, `up`, `side`]);
		}
		static {
			this.SOUTH = new Gp(`south`, [`none`, `up`, `side`]);
		}
		static {
			this.WEST = new Gp(`west`, [`none`, `up`, `side`]);
		}
		static {
			this.POWER = new Kp(`power`, 15);
		}
		static {
			this.singlePassUpdates = !0;
		}
		static {
			this.REACH = 15;
		}
		static {
			this.MAX_SETTLE_ROUNDS = 1e4;
		}
		constructor() {
			super(`redstone_wire`, R.circuits, z.stone),
				(this.ignoreUpdateHack = !1),
				(this.hasActualState = !0),
				(this.canProvidePowerFlag = !0),
				(this.blocksNeedingUpdate = new Set()),
				(this.settling = !1),
				(this.batchDepth = 0),
				(this.pending = new Map()),
				this.setBlockBounds(0, 0, 0, 1, 0.0625, 1);
		}
		hasItemForm() {
			return !1;
		}
		getModel(e) {
			let t = e.getProp(`north`),
				n = e.getProp(`east`),
				r = e.getProp(`south`),
				i = e.getProp(`west`),
				a = [];
			return (
				((t === `none` && n === `none` && r === `none` && i === `none`) ||
					(t === `side` && n === `side`) ||
					(n == `side` && r === `side`) ||
					(r === `side` && i === `side`) ||
					(i === `side` && t === `side`)) &&
					a.push(new V(`redstone_dust_dot`)),
				(t === `side` ||
					t === `up` ||
					(r === `side` && n === `none` && i === `none`)) &&
					a.push(new V(`redstone_dust_side0`)),
				(n === `side` ||
					n === `up` ||
					(i === `side` && t === `none` && r === `none`)) &&
					a.push(
						new V(`redstone_dust_side_alt1`).rotate((3 * Math.PI) / 2, P.Y),
					),
				(r === `side` ||
					r === `up` ||
					(t === `side` && n === `none` && i === `none`)) &&
					a.push(new V(`redstone_dust_side_alt0`)),
				(i === `side` ||
					i === `up` ||
					(n === `side` && t === `none` && r === `none`)) &&
					a.push(new V(`redstone_dust_side1`).rotate((3 * Math.PI) / 2, P.Y)),
				t === `up` && a.push(new V(`redstone_dust_up`)),
				n === `up` &&
					a.push(new V(`redstone_dust_up`).rotate(Math.PI / 2, P.Y)),
				r === `up` && a.push(new V(`redstone_dust_up`).rotate(Math.PI, P.Y)),
				i === `up` &&
					a.push(new V(`redstone_dust_up`).rotate(Math.PI + Math.PI / 2, P.Y)),
				a.reduce((e, t) => e.merge(t))
			);
		}
		getConnectionsState(e, t, n = this.defaultState) {
			let r = this.getAttachPosition(e, t, F.WEST),
				i = this.getAttachPosition(e, t, F.EAST),
				a = this.getAttachPosition(e, t, F.NORTH),
				o = this.getAttachPosition(e, t, F.SOUTH);
			return (
				this.blockStateManager.getBlockState({
					...n.properties,
					west: r,
					east: i,
					north: a,
					south: o,
				}) ?? n
			);
		}
		getActualState(e, t, n) {
			return this.getConnectionsState(t, n, e);
		}
		getAttachPosition(t, n, r) {
			let i = n.offset(r),
				a = t.getBlockState(n.offset(r)),
				o = a.getBlock();
			return !e.canConnectTo(t.getBlockState(i), r) &&
				(o.isBlockNormalCube(a) ||
					!e.canConnectUpwardsTo(t.getBlockState(i.down())))
				? !t.getBlockState(n.up()).getBlock().isBlockNormalCube(a) &&
					o.isBlockNormalCube(a) &&
					e.canConnectUpwardsTo(t.getBlockState(i.up()))
					? `up`
					: `none`
				: `side`;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		colorMultiplier(e, t) {
			if (!e.getBlock().equals(this)) return super.colorMultiplier(e, t);
			let n = e.getProp(`power`),
				r = n / 15,
				i = r * 0.6 + 0.4;
			n == 0 && (i = 0.3);
			let a = r * r * 0.7 - 0.5,
				o = r * r * 0.6 - 0.7;
			return (
				a < 0 && (a = 0),
				o < 0 && (o = 0),
				{
					r: (0, N.clamp)(i * 255, 0, 255),
					g: (0, N.clamp)(a * 255, 0, 255),
					b: (0, N.clamp)(o * 255, 0, 255),
				}
			);
		}
		canPlaceBlockAt(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return (
				qm.doesBlockHaveSolidTopSurface(e, t.down()) ||
				n.equals(G.glowstone) ||
				n.type === `glass`
			);
		}
		updateSurroundingRedstone(e, t, n) {
			n = this.calculateCurrentChanges(e, t, t, n);
			let r = Array.from(this.blocksNeedingUpdate);
			this.blocksNeedingUpdate.clear();
			for (let t of r) e.notifyNeighborsOfStateChange(t, this);
			return n;
		}
		calculateCurrentChanges(e, t, n, r) {
			let i = r,
				a = r.getProp(`power`),
				o = 0;
			(o = this.getMaxCurrentStrength(e, n, o)),
				(this.canProvidePowerFlag = !1);
			let s = e.isBlockIndirectlyGettingPowered(t);
			(this.canProvidePowerFlag = !0), s > 0 && s > o - 1 && (o = s);
			let c = 0;
			for (let r of Qd.getHorizontal()) {
				let i = t.offset(r),
					a = i.x != n.x || i.z != n.z;
				a && (c = this.getMaxCurrentStrength(e, i, c));
				let o = e.getBlockState(i);
				e.getBlockState(i).getBlock().isNormalCube(o) &&
				!e.getBlockState(t.up()).getBlock().isNormalCube(o)
					? a && t.y >= n.y && (c = this.getMaxCurrentStrength(e, i.up(), c))
					: !e.getBlockState(i).getBlock().isNormalCube(o) &&
						a &&
						t.y <= n.y &&
						(c = this.getMaxCurrentStrength(e, i.down(), c));
			}
			if (
				(c > o ? (o = c - 1) : o > 0 ? --o : (o = 0),
				s > o - 1 && (o = s),
				a != o)
			) {
				(r = r.withState(`power`, o)),
					e.getBlockState(t).equals(i) && e.setBlockState(t, r, 2),
					this.blocksNeedingUpdate.add(t);
				for (let e of F.VALUES) this.blocksNeedingUpdate.add(t.offset(e));
			}
			return r;
		}
		notifyWireNeighborsOfStateChange(e, t) {
			if (e.getBlockState(t).getBlock().equals(this)) {
				e.notifyNeighborsOfStateChange(t, this);
				for (let n of F.VALUES)
					e.notifyNeighborsOfStateChange(t.offset(n), this);
			}
		}
		onBlockAdded(t, n, r) {
			if (!this.ignoreUpdateHack && t.isServer) {
				if (e.singlePassUpdates) {
					this.beginBatch();
					try {
						this.queueWire(t, n),
							this.notifyAfterPlaceOrBreak(t, n, Qd.getVertical());
					} finally {
						this.endBatch();
					}
					return;
				}
				this.updateSurroundingRedstone(t, n, r);
				for (let e of Qd.getVertical())
					t.notifyNeighborsOfStateChange(n.offset(e), this);
				for (let e of Qd.getHorizontal())
					this.notifyWireNeighborsOfStateChange(t, n.offset(e));
				for (let e of Qd.getHorizontal()) {
					let r = n.offset(e),
						i = t.getBlockState(r);
					t.getBlockState(r).getBlock().isNormalCube(i)
						? this.notifyWireNeighborsOfStateChange(t, r.up())
						: this.notifyWireNeighborsOfStateChange(t, r.down());
				}
			}
		}
		breakBlock(t, n, r) {
			if ((super.breakBlock(t, n, r), t.isServer)) {
				if (e.singlePassUpdates) {
					this.beginBatch();
					try {
						this.calculatePower(t, n) !== r.getProp(`power`) &&
							this.notifyShell(t, [n], null),
							this.notifyAfterPlaceOrBreak(t, n, F.VALUES);
					} finally {
						this.endBatch();
					}
					return;
				}
				for (let e of F.VALUES)
					t.notifyNeighborsOfStateChange(n.offset(e), this);
				this.updateSurroundingRedstone(t, n, r);
				for (let e of Qd.getHorizontal())
					this.notifyWireNeighborsOfStateChange(t, n.offset(e));
				for (let e of Qd.getHorizontal()) {
					let r = n.offset(e),
						i = t.getBlockState(r);
					t.getBlockState(r).getBlock().isNormalCube(i)
						? this.notifyWireNeighborsOfStateChange(t, r.up())
						: this.notifyWireNeighborsOfStateChange(t, r.down());
				}
			}
		}
		getMaxCurrentStrength(e, t, n) {
			if (e.getBlockState(t).getBlock().equals(this)) {
				let r = e.getBlockState(t).getProp(`power`);
				return r > n ? r : n;
			} else return n;
		}
		calculatePower(e, t) {
			let n = this.getMaxCurrentStrength(e, t, 0);
			this.canProvidePowerFlag = !1;
			let r = e.isBlockIndirectlyGettingPowered(t);
			(this.canProvidePowerFlag = !0), r > 0 && r > n - 1 && (n = r);
			let i = 0;
			for (let n of Qd.getHorizontal()) {
				let r = t.offset(n);
				i = this.getMaxCurrentStrength(e, r, i);
				let a = e.getBlockState(r);
				e.getBlockState(r).getBlock().isNormalCube(a) &&
				!e.getBlockState(t.up()).getBlock().isNormalCube(a)
					? (i = this.getMaxCurrentStrength(e, r.up(), i))
					: e.getBlockState(r).getBlock().isNormalCube(a) ||
						(i = this.getMaxCurrentStrength(e, r.down(), i));
			}
			return (
				i > n ? (n = i - 1) : n > 0 ? --n : (n = 0), r > n - 1 && (n = r), n
			);
		}
		onNeighborBlockChange(t, n, r, i) {
			if (!t.isServer) return;
			if (!this.canPlaceBlockAt(t, n)) {
				this.dropBlockAsItem(t, n, r, 0), t.setAir(n);
				return;
			}
			let a = t.getBlockState(n),
				o = this.getConnectionsState(t, n, a);
			if ((o !== a && t.setBlockState(n, o, 2), e.singlePassUpdates)) {
				this.queueWire(t, n);
				return;
			}
			this.updateSurroundingRedstone(t, n, t.getBlockState(n));
		}
		notifyAfterPlaceOrBreak(e, t, n) {
			for (let r of n) e.notifyNeighborsOfStateChange(t.offset(r), this);
			for (let n of Qd.getHorizontal())
				this.notifyWireNeighborsOfStateChange(e, t.offset(n));
			for (let n of Qd.getHorizontal()) {
				let r = t.offset(n),
					i = e.getBlockState(r);
				i.getBlock().isNormalCube(i)
					? this.notifyWireNeighborsOfStateChange(e, r.up())
					: this.notifyWireNeighborsOfStateChange(e, r.down());
			}
		}
		static key(e) {
			return `${e.x},${e.y},${e.z}`;
		}
		beginBatch() {
			this.batchDepth++;
		}
		endBatch() {
			this.batchDepth--,
				this.batchDepth === 0 && !this.settling && this.settle();
		}
		queueWire(t, n) {
			let r = this.pending.get(t);
			r || ((r = new Map()), this.pending.set(t, r));
			let i = e.key(n);
			r.has(i) || r.set(i, n.clone()),
				!this.settling && this.batchDepth === 0 && this.settle();
		}
		settle() {
			this.settling = !0;
			let t = performance.now();
			try {
				let t = 0;
				for (; this.pending.size > 0; ) {
					if (++t > e.MAX_SETTLE_ROUNDS) {
						console.warn(
							`[redstone] wire settle did not converge; dropping the rest of this cascade`,
						);
						break;
					}
					let [n, r] = this.pending.entries().next().value;
					this.pending.delete(n),
						zx.settles++,
						this.settleNetwork(n, Array.from(r.values()));
				}
			} finally {
				(this.settling = !1),
					this.pending.clear(),
					(zx.ms += performance.now() - t);
			}
		}
		scanWires(e, t, n, r) {
			(n.length = 0), (r.length = 0);
			let i = e.getBlockState(t.up()).getBlock();
			for (let a of Qd.getHorizontal()) {
				let o = t.offset(a),
					s = e.getBlockState(o),
					c = s.getBlock();
				c === this && (n.push(o), r.push(o));
				let l = o.up(),
					u = o.down(),
					d = e.getBlockState(l).getBlock() === this,
					f = e.getBlockState(u).getBlock() === this;
				d && n.push(l),
					f && n.push(u),
					c.isNormalCube(s)
						? d && !i.isNormalCube(s) && r.push(l)
						: f && r.push(u);
			}
		}
		settleNetwork(t, n) {
			let r = new Map(),
				i = [],
				a = [];
			for (let o of n) {
				let n = t.getBlockState(o);
				if (n.getBlock() !== this) continue;
				let s = e.key(o);
				if (r.has(s)) continue;
				let c = { pos: o, state: n, inner: !0, power: 0, readers: [] };
				r.set(s, c), i.push(c), a.push(c);
			}
			if (i.length === 0) return;
			let o = [],
				s = [],
				c = (n, a, o) => {
					let s = e.key(n),
						c = r.get(s);
					return (
						c ||
							((c = {
								pos: n,
								state: t.getBlockState(n),
								inner: a,
								power: 0,
								readers: [],
							}),
							r.set(s, c),
							i.push(c),
							a && o.push(c)),
						c
					);
				};
			for (let n = 0; n <= e.REACH && a.length > 0; n++) {
				let r = [],
					i = n < e.REACH;
				for (let e of a) {
					this.scanWires(t, e.pos, o, s);
					for (let e of o) c(e, i, r);
					for (let t of s) c(t, i, r).readers.push(e);
				}
				a = r;
			}
			let l = [];
			for (let e = 0; e <= 15; e++) l.push([]);
			this.canProvidePowerFlag = !1;
			try {
				for (let e of i)
					(e.power = e.inner
						? t.isBlockIndirectlyGettingPowered(e.pos)
						: e.state.getProp(`power`)),
						e.power > 15 && (e.power = 15),
						e.power > 1 && l[e.power].push(e);
			} finally {
				this.canProvidePowerFlag = !0;
			}
			for (let e = 15; e > 1; e--) {
				let t = l[e];
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					if (r.power === e)
						for (let t of r.readers)
							t.inner &&
								t.power < e - 1 &&
								((t.power = e - 1), l[e - 1].push(t));
				}
			}
			let u = [];
			for (let e of i)
				!e.inner ||
					e.power === e.state.getProp(`power`) ||
					(t.getBlockState(e.pos).equals(e.state) &&
						(t.setBlockState(e.pos, e.state.withState(`power`, e.power), 2),
						u.push(e.pos),
						zx.wireWrites++));
			u.length > 0 && this.notifyShell(t, u, r);
		}
		notifyShell(t, n, r) {
			let i = new Set(),
				a = [],
				o = (t) => {
					let n = e.key(t);
					i.has(n) || (i.add(n), !(r !== null && r.has(n)) && a.push(t));
				};
			for (let e of n)
				for (let t of F.VALUES) {
					let n = e.offset(t);
					o(n);
					for (let e of F.VALUES) o(n.offset(e));
				}
			for (let e of a) t.notifyBlockOfStateChange(e, this);
		}
		getItemDropped(e, t) {
			return W.redstone;
		}
		getStrongPower(e, t, n, r) {
			return this.canProvidePower() ? this.getWeakPower(e, t, n, r) : 0;
		}
		getWeakPower(e, t, n, r) {
			if (this.canProvidePower()) {
				let i = n.getProp(`power`);
				if (i == 0) return 0;
				if (r == F.UP) return i;
				{
					let n = new Set();
					for (let r of Qd.getHorizontal())
						this.func_176339_d(e, t, r) && n.add(r);
					return (r.getAxis().isHorizontal() && n.size === 0) ||
						(n.has(r) && !n.has(r.rotateYCCW()) && !n.has(r.rotateY()))
						? i
						: 0;
				}
			} else return 0;
		}
		func_176339_d(t, n, r) {
			let i = n.offset(r),
				a = t.getBlockState(i),
				o = a.getBlock(),
				s = o.isNormalCube(a);
			return (!t
				.getBlockState(n.up())
				.getBlock()
				.isNormalCube(t.getBlockState(n.up())) &&
				s &&
				e.canConnectUpwardsTo(t, i.up())) ||
				e.canConnectTo(a, r) ||
				(o.equals(G.repeater) && a.getProp(`facing`) == r)
				? !0
				: !s && e.canConnectUpwardsTo(t, i.down());
		}
		static canConnectUpwardsTo(t, n) {
			return t instanceof qm
				? e.canConnectUpwardsTo(t.getBlockState(n))
				: e.canConnectTo(t, null);
		}
		static canConnectTo(e, t) {
			let n = e.getBlock();
			if (n.equals(G.redstone_wire)) return !0;
			if (G.repeater.isAssociated(n)) {
				let n = e.getProp(`facing`);
				return n == t || n.getOpposite() == t;
			} else return n.canProvidePower() && t != null;
		}
		canProvidePower() {
			return this.canProvidePowerFlag;
		}
		randomDisplayTick(e, t, n) {
			let r = n.getProp(`power`);
			if (r != 0) {
				let n = t.x + 0.5 + (Math.random() - 0.5) * 0.2,
					i = t.y + 0.0625,
					a = t.z + 0.5 + (Math.random() - 0.5) * 0.2,
					o = r / 15,
					s = o * 0.6 + 0.4,
					c = Math.max(0, o * o * 0.7 - 0.5),
					l = Math.max(0, o * o * 0.6 - 0.7);
				e.spawnParticle(L.REDSTONE, n, i, a, s, c, l, null);
			}
		}
		getItem(e, t) {
			return W.redstone;
		}
		showInCreativeMenu(e = !1) {
			return e;
		}
		getItemTexture() {
			return `redstone`;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			return this.getConnectionsState(e, t).withState(
				`power`,
				this.calculatePower(e, t),
			);
		}
	},
	Rme = class extends Xp {
		constructor() {
			super(`sugar_cane`, R.plants, z.grass), (this.needsRandomTick = !0);
			let e = 0.375;
			this.setBlockBounds(0.5 - e, 0, 0.5 - e, 0.875, 1, 0.875);
		}
		getModel(e) {
			return new V(`sugar_cane`);
		}
		updateTick(e, t, n) {
			if (
				(e.getBlockState(t.down()).getBlock() == G.reeds ||
					this.checkForDrop(e, t, n)) &&
				e.isAir(t.up())
			) {
				let r;
				for (r = 1; e.getBlockState(t.down(r)).getBlock() == this; ++r);
				if (r < 3) {
					let r = n.getProp(`age`);
					r == 15
						? (e.setBlockState(t.up(), this.defaultState),
							e.setBlockState(t, n.withState(`age`, 0), 4))
						: e.setBlockState(t, n.withState(`age`, r + 1), 4);
				}
			}
		}
		canPlaceBlockAt(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			if (n == this) return !0;
			if (n != G.grass_block && n != G.dirt && n != G.sand) return !1;
			for (let n of Qd.getHorizontal())
				if (
					e.getBlockState(t.offset(n).down()).getBlock().getMaterial() ==
					R.water
				)
					return !0;
			return !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.checkForDrop(e, t, n);
		}
		checkForDrop(e, t, n) {
			return this.canBlockStay(e, t)
				? !0
				: (this.dropBlockAsItem(e, t, n, 0), e.setAir(t), !1);
		}
		canBlockStay(e, t) {
			return this.canPlaceBlockAt(e, t);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		getItemDropped(e, t) {
			return W.reeds;
		}
		isFullCube() {
			return !1;
		}
		getItem(e, t) {
			return W.reeds;
		}
	},
	Bx = class extends Xp {
		constructor(e) {
			super(e, R.rock, z.stone), (this.type = e);
		}
	},
	zme = class {
		constructor(e) {
			(this.doBlockNotify = !0), (this.doBlockNotify = e);
		}
		generate(e, t) {
			return !0;
		}
		setBlockAndNotifyAdequately(e, t, n) {
			this.doBlockNotify ? e.setBlockState(t, n, 3) : e.setBlockState(t, n, 2);
		}
	},
	Vx = class extends zme {
		constructor(...e) {
			super(...e),
				(this.blocks = new Set([
					G.oak_log,
					G.birch_log,
					G.spruce_log,
					G.jungle_log,
					G.acacia_log,
					G.dark_oak_log,
					G.oak_sapling,
					G.birch_sapling,
					G.spruce_sapling,
					G.jungle_sapling,
					G.acacia_sapling,
					G.dark_oak_sapling,
					G.cloudwood_log,
					G.cloudwood_sapling,
					G.grass,
					G.dirt,
					G.vine,
				]));
		}
		isNotBlocking(e) {
			let t = e.material;
			return t == R.air || t == R.leaves || this.blocks.has(e);
		}
		turnIntoDirt(e, t) {
			let n = e.getBlockState(t).block;
			if (n == G.aether_grass_block || n == G.aether_dirt) {
				n != G.aether_dirt &&
					this.setBlockAndNotifyAdequately(e, t, G.aether_dirt.defaultState);
				return;
			}
			n != G.dirt &&
				this.setBlockAndNotifyAdequately(e, t, G.dirt.defaultState);
		}
		hasRoom(e, t, n) {
			if (t.y < 1 || t.y + n >= 256) return !1;
			let r = e.getBlockState(t.down()).block;
			return (
				r == G.grass_block ||
				r == G.dirt ||
				r == G.farmland ||
				r == G.aether_grass_block ||
				r == G.aether_dirt
			);
		}
	},
	Bme = class extends I {
		constructor(e, t) {
			super(e.x, e.y, e.z), (this.y = t);
		}
	},
	Vme = class extends Vx {
		constructor(...e) {
			super(...e),
				(this.basePos = I.ORIGIN),
				(this.heightLimit = 0),
				(this.heightAttenuation = 0.75),
				(this.branchSlope = 0.321),
				(this.scaleWidth = 1),
				(this.leafDensity = 1),
				(this.trunkSize = 1),
				(this.heightLimitLimit = 12),
				(this.leafDistanceLimit = 4),
				(this.leafNodes = []);
		}
		generateLeafNodeList() {
			(this.height = this.heightLimit * this.heightAttenuation),
				this.height >= this.heightLimit && (this.height = this.heightLimit - 1);
			let e = 1.382 + ((this.leafDensity * this.heightLimit) / 13) ** 2;
			e < 1 && (e = 1);
			let t = this.basePos.y + this.height,
				n = this.heightLimit - this.leafDistanceLimit;
			for (this.leafNodes.push(new Bme(this.basePos.up(n), t)); n >= 0; --n) {
				let r = this.layerSize(n);
				if (!(r < 0))
					for (let i = 0; i < e; ++i) {
						let e = this.scaleWidth * r * (Math.random() + 0.328),
							i = Math.random() * 2 * Math.PI,
							a = e * Math.sin(i) + 0.5,
							o = e * Math.cos(i) + 0.5,
							s = this.basePos.add(a, n - 1, o),
							c = s.up(this.leafDistanceLimit);
						if (this.checkBlockLine(s, c) == -1) {
							let e = this.basePos.x - s.x,
								n = this.basePos.z - s.z,
								r = s.y - Math.sqrt(e * e + n * n) * this.branchSlope,
								i = r > t ? t : r,
								a = new I(this.basePos.x, i, this.basePos.z);
							this.checkBlockLine(a, s) == -1 &&
								this.leafNodes.push(new Bme(s, a.y));
						}
					}
			}
		}
		addLeaves(e, t, n) {
			let r = t + 0.618;
			for (let i = -r; i <= r; ++i)
				for (let a = -r; a <= r; ++a)
					if ((Math.abs(i) + 0.5) ** 2 + (Math.abs(a) + 0.5) ** 2 <= t * t) {
						let t = e.add(i, 0, a),
							r = this.world.getBlockState(t).block.material;
						(r == R.air || r == R.leaves) &&
							this.setBlockAndNotifyAdequately(this.world, t, n);
					}
		}
		layerSize(e) {
			if (e < this.heightLimit * 0.3) return -1;
			let t = this.heightLimit / 2,
				n = t - e,
				r = Math.sqrt(t * t - n * n);
			if (n == 0) r = t;
			else if (Math.abs(n) >= t) return 0;
			return r * 0.5;
		}
		leafSize(e) {
			return e >= 0 && e < this.leafDistanceLimit
				? e != 0 && e != this.leafDistanceLimit - 1
					? 3
					: 2
				: -1;
		}
		generateLeafNode(e) {
			for (let t = 0; t < this.leafDistanceLimit; ++t)
				this.addLeaves(
					e.up(t),
					this.leafSize(t),
					G.oak_leaves.defaultState.withState(`persistent`, !1),
				);
		}
		generateTrunkHelper(e, t, n) {
			let r = t.add(-e.x, -e.y, -e.z),
				i = this.getGreatestDistance(r);
			i == 0 && (i = 1);
			let a = r.x / i,
				o = r.y / i,
				s = r.z / i;
			for (let t = 0; t <= i; ++t) {
				let r = e.add(0.5 + t * a, 0.5 + t * o, 0.5 + t * s),
					i = this.determineLogAxis(e, r);
				this.setBlockAndNotifyAdequately(
					this.world,
					r,
					n.defaultState.withState(`axis`, i),
				);
			}
		}
		getGreatestDistance(e) {
			return Math.max(Math.abs(e.x), Math.abs(e.y), Math.abs(e.z));
		}
		determineLogAxis(e, t) {
			let n = `y`,
				r = Math.abs(t.x - e.x),
				i = Math.abs(t.z - e.z),
				a = Math.max(r, i);
			return a > 0 && (r == a ? (n = `x`) : i == a && (n = `z`)), n;
		}
		generateLeaves() {
			for (let e of this.leafNodes) this.generateLeafNode(e);
		}
		leafNodeNeedsBase(e) {
			return e >= this.heightLimit * 0.2;
		}
		generateTrunk() {
			let e = this.basePos,
				t = this.basePos.up(this.height),
				n = G.oak_log;
			this.generateTrunkHelper(e, t, n),
				this.trunkSize == 2 &&
					(this.generateTrunkHelper(e.east(), t.east(), n),
					this.generateTrunkHelper(e.east().south(), t.east().south(), n),
					this.generateTrunkHelper(e.south(), t.south(), n));
		}
		generateLeafNodeBases() {
			for (let e of this.leafNodes) {
				let t = e.y,
					n = new I(this.basePos.x, t, this.basePos.z);
				!n.equals(e) &&
					this.leafNodeNeedsBase(t - this.basePos.y) &&
					this.generateTrunkHelper(n, e, G.oak_log);
			}
		}
		checkBlockLine(e, t) {
			let n = t.add(-e.x, -e.y, -e.z),
				r = this.getGreatestDistance(n),
				i = n.x / r,
				a = n.y / r,
				o = n.z / r;
			if (r == 0) return -1;
			for (let t = 0; t <= r; ++t) {
				let n = e.add(0.5 + t * i, 0.5 + t * a, 0.5 + t * o);
				if (!this.isNotBlocking(this.world.getBlockState(n).block)) return t;
			}
			return -1;
		}
		generate(e, t) {
			return (
				(this.world = e),
				(this.basePos = t),
				this.heightLimit == 0 &&
					(this.heightLimit = 7 + (0, N.random)(0, this.heightLimitLimit)),
				this.validTreeLocation()
					? (this.generateLeafNodeList(),
						this.generateLeaves(),
						this.generateTrunk(),
						this.generateLeafNodeBases(),
						!0)
					: !1
			);
		}
		validTreeLocation() {
			let e = this.world.getBlockState(this.basePos.down()).block;
			if (e != G.dirt && e != G.grass_block && e != G.farmland) return !1;
			let t = this.checkBlockLine(
				this.basePos,
				this.basePos.up(this.heightLimit - 1),
			);
			return t == -1 ? !0 : t < 6 ? !1 : ((this.heightLimit = t), !0);
		}
	},
	Hme = class extends Vx {
		constructor(...e) {
			super(...e),
				(this.leaf = G.acacia_leaves.defaultState.withState(`persistent`, !1)),
				(this.log = G.acacia_log.defaultState);
		}
		generate(e, t) {
			let n = (0, N.random)(0, 2) + (0, N.random)(0, 2) + 5;
			if (!this.hasRoom(e, t, n)) return !1;
			for (let r = t.y; r <= t.y + 1 + n; ++r) {
				let i = 1;
				r == t.y && (i = 0), r >= t.y + 1 + n - 2 && (i = 2);
				for (let n = t.x - i; n <= t.x + i; ++n)
					for (let a = t.z - i; a <= t.z + i; ++a)
						if (r >= 0 && r < 256) {
							if (!this.isNotBlocking(e.getBlockState(new I(n, r, a)).block))
								return !1;
						} else return !1;
			}
			this.turnIntoDirt(e, t.down());
			let r = Qd.HORIZONTAL.random(),
				i = n - (0, N.random)(0, 3) - 1,
				a = 3 - (0, N.random)(0, 2),
				o = t.x,
				s = t.z,
				c = 0;
			for (let l = 0; l < n; ++l) {
				let n = t.y + l;
				l >= i &&
					a > 0 &&
					((o += r.getFrontOffsetX()), (s += r.getFrontOffsetZ()), --a);
				let u = new I(o, n, s),
					d = e.getBlockState(u).block.material;
				(d == R.air || d == R.leaves) && (this.placeLeaf(e, u), (c = n));
			}
			let l = new I(o, c, s);
			for (let t = -3; t <= 3; ++t)
				for (let n = -3; n <= 3; ++n)
					(Math.abs(t) != 3 || Math.abs(n) != 3) &&
						this.placeLog(e, l.add(t, 0, n));
			l = l.up();
			for (let t = -1; t <= 1; ++t)
				for (let n = -1; n <= 1; ++n) this.placeLog(e, l.add(t, 0, n));
			this.placeLog(e, l.east(2)),
				this.placeLog(e, l.west(2)),
				this.placeLog(e, l.south(2)),
				this.placeLog(e, l.north(2));
			let u = Qd.HORIZONTAL.random();
			if (u != r) {
				let r = i - (0, N.random)(0, 1) - 1,
					a = 1 + (0, N.random)(0, 2);
				(c = 0), (o = t.x), (s = t.z);
				for (let i = r; i < n && a > 0; --a) {
					if (i >= 1) {
						let n = t.y + i;
						(o += u.getFrontOffsetX()), (s += u.getFrontOffsetZ());
						let r = new I(o, n, s),
							a = e.getBlockState(r).block.material;
						(a == R.air || a == R.leaves) && (this.placeLeaf(e, r), (c = n));
					}
					++i;
				}
				if (c > 0) {
					let t = new I(o, c, s);
					for (let n = -2; n <= 2; ++n)
						for (let r = -2; r <= 2; ++r)
							(Math.abs(n) != 2 || Math.abs(r) != 2) &&
								this.placeLog(e, t.add(n, 0, r));
					t = t.up();
					for (let n = -1; n <= 1; ++n)
						for (let r = -1; r <= 1; ++r) this.placeLog(e, t.add(n, 0, r));
				}
			}
			return !0;
		}
		placeLeaf(e, t) {
			this.setBlockAndNotifyAdequately(e, t, this.log);
		}
		placeLog(e, t) {
			let n = e.getBlockState(t).block.material;
			(n == R.air || n == R.leaves) &&
				this.setBlockAndNotifyAdequately(e, t, this.leaf);
		}
	},
	Ume = class extends Vx {
		constructor(e, t) {
			super(e),
				(this.useExtraRandomHeight = t),
				(this.leaf = G.birch_leaves.defaultState.withState(`persistent`, !1)),
				(this.log = G.birch_log.defaultState);
		}
		generate(e, t) {
			let n = (0, N.random)(0, 2) + 5;
			if (
				(this.useExtraRandomHeight && (n += (0, N.random)(0, 6)),
				!this.hasRoom(e, t, n))
			)
				return !1;
			for (let r = t.y; r <= t.y + 1 + n; ++r) {
				let i = 1;
				r == t.y && (i = 0), r >= t.y + 1 + n - 2 && (i = 2);
				for (let n = t.x - i; n <= t.x + i; ++n)
					for (let a = t.z - i; a <= t.z + i; ++a)
						if (r >= 0 && r < 256) {
							if (!this.isNotBlocking(e.getBlockState(new I(n, r, a)).block))
								return !1;
						} else return !1;
			}
			this.turnIntoDirt(e, t.down());
			for (let r = t.y - 3 + n; r <= t.y + n; ++r) {
				let i = r - (t.y + n),
					a = Math.floor(1 - i / 2);
				for (let n = t.x - a; n <= t.x + a; ++n) {
					let o = n - t.x;
					for (let s = t.z - a; s <= t.z + a; ++s) {
						let c = s - t.z;
						if (
							Math.abs(o) != a ||
							Math.abs(c) != a ||
							(Math.random() > 0.5 && i != 0)
						) {
							let t = new I(n, r, s),
								i = e.getBlockState(t).block;
							(i.material == R.air || i.material == R.leaves) &&
								this.setBlockAndNotifyAdequately(e, t, this.leaf);
						}
					}
				}
			}
			for (let r = 0; r < n; ++r)
				this.isNotBlocking(e.getBlock(t.up(r))) &&
					this.setBlockAndNotifyAdequately(e, t.up(r), this.log);
			return !0;
		}
	},
	Wme = class extends Vx {
		constructor(...e) {
			super(...e),
				(this.leaf = G.dark_oak_leaves.defaultState.withState(
					`persistent`,
					!1,
				)),
				(this.log = G.dark_oak_log.defaultState);
		}
		generate(e, t) {
			let n = (0, N.random)(0, 2) + (0, N.random)(0, 1) + 6,
				r = t.x,
				i = t.y,
				a = t.z;
			if (!this.hasRoom(e, t, n) || !this.hasSpace(e, t, n)) return !1;
			let o = t.down();
			this.turnIntoDirt(e, o),
				this.turnIntoDirt(e, o.east()),
				this.turnIntoDirt(e, o.south()),
				this.turnIntoDirt(e, o.south().east());
			let s = Qd.HORIZONTAL.random(),
				c = n - (0, N.random)(0, 3),
				l = 2 - (0, N.random)(0, 2),
				u = r,
				d = a,
				f = i + n - 1;
			for (let t = 0; t < n; ++t) {
				t >= c &&
					l > 0 &&
					((u += s.getFrontOffsetX()), (d += s.getFrontOffsetZ()), --l);
				let n = new I(u, i + t, d);
				this.generateLog(e, n),
					this.generateLog(e, n.east()),
					this.generateLog(e, n.south()),
					this.generateLog(e, n.east().south());
			}
			for (let t = -2; t <= 0; ++t)
				for (let n = -2; n <= 0; ++n) {
					let r = (t > -2 || n > -1) && (t != -1 || n != -2) ? 1 : -1;
					this.generateLeaf(e, u + t, f + r, d + n),
						this.generateLeaf(e, 1 + u - t, f + r, d + n),
						this.generateLeaf(e, u + t, f + r, 1 + d - n),
						this.generateLeaf(e, 1 + u - t, f + r, 1 + d - n);
				}
			Math.random() > 0.5 &&
				(this.generateLeaf(e, u, f + 2, d),
				this.generateLeaf(e, u + 1, f + 2, d),
				this.generateLeaf(e, u + 1, f + 2, d + 1),
				this.generateLeaf(e, u, f + 2, d + 1));
			for (let t = -3; t <= 4; ++t)
				for (let n = -3; n <= 4; ++n)
					(t != -3 || n != -3) &&
						(t != -3 || n != 4) &&
						(t != 4 || n != -3) &&
						(t != 4 || n != 4) &&
						(Math.abs(t) < 3 || Math.abs(n) < 3) &&
						this.generateLeaf(e, u + t, f, d + n);
			for (let t = -1; t <= 2; ++t)
				for (let n = -1; n <= 2; ++n)
					if ((t < 0 || t > 1 || n < 0 || n > 1) && (0, N.random)(0, 2) <= 0) {
						let i = (0, N.random)(0, 2) + 2;
						for (let o = 0; o < i; ++o)
							this.generateLog(e, new I(r + t, f - o - 1, a + n));
						for (let r = -1; r <= 1; ++r)
							for (let i = -1; i <= 1; ++i)
								this.generateLeaf(e, u + t + r, f, d + n + i);
						for (let r = -2; r <= 2; ++r)
							for (let i = -2; i <= 2; ++i)
								(Math.abs(r) != 2 || Math.abs(i) != 2) &&
									this.generateLeaf(e, u + t + r, f - 1, d + n + i);
					}
			return !0;
		}
		hasSpace(e, t, n) {
			for (let r = 0; r <= n + 1; ++r) {
				let i = 1;
				r == 0 && (i = 0), r >= n - 1 && (i = 2);
				for (let n = -i; n <= i; ++n)
					for (let a = -i; a <= i; ++a)
						if (
							!this.isNotBlocking(
								e.getBlockState(new I(t.x + n, t.y + r, t.z + a)).block,
							)
						)
							return !1;
			}
			return !0;
		}
		generateLog(e, t) {
			this.isNotBlocking(e.getBlockState(t).block) &&
				this.setBlockAndNotifyAdequately(e, t, this.log);
		}
		generateLeaf(e, t, n, r) {
			let i = new I(t, n, r);
			e.getBlockState(i).block.material == R.air &&
				this.setBlockAndNotifyAdequately(e, i, this.leaf);
		}
	},
	Gme = class extends Vx {
		constructor(e, t, n, r, i) {
			super(e),
				(this.baseHeight = t),
				(this.extraRandomHeight = n),
				(this.log = r),
				(this.leaf = i);
		}
		getHeight() {
			let e = (0, N.random)(0, 2) + this.baseHeight;
			return (
				this.extraRandomHeight > 1 &&
					(e += (0, N.random)(0, this.extraRandomHeight - 1)),
				e
			);
		}
		hasRoom(e, t, n) {
			if (t.y < 1 || t.y + n >= 256) return !1;
			for (let r = 0; r <= 1 + n; ++r) {
				let i = 2;
				r == 0 ? (i = 1) : r >= 1 + n - 2 && (i = 2);
				for (let n = -i; n <= i; ++n)
					for (let a = -i; a <= i; ++a)
						if (
							t.y + r < 0 ||
							t.y + r >= 256 ||
							!this.isNotBlocking(e.getBlockState(t.add(n, r, a)).block)
						)
							return !1;
			}
			return !0;
		}
		onDirt(e, t) {
			let n = e.down(),
				r = t.getBlockState(n).block;
			return (r == G.grass_block || r == G.dirt) && e.y >= 2
				? (this.turnIntoDirt(t, n),
					this.turnIntoDirt(t, n.east()),
					this.turnIntoDirt(t, n.south()),
					this.turnIntoDirt(t, n.south().east()),
					!0)
				: !1;
		}
		canGrow(e, t, n) {
			return this.hasRoom(e, t, n) && this.onDirt(t, e);
		}
		addLeaves(e, t, n) {
			let r = n * n;
			for (let i = -n; i <= n + 1; ++i)
				for (let a = -n; a <= n + 1; ++a) {
					let n = i - 1,
						o = a - 1;
					if (
						i * i + a * a <= r ||
						n * n + o * o <= r ||
						i * i + o * o <= r ||
						n * n + a * a <= r
					) {
						let n = t.add(i, 0, a),
							r = e.getBlockState(n).block.material;
						(r == R.air || r == R.leaves) &&
							this.setBlockAndNotifyAdequately(e, n, this.leaf);
					}
				}
		}
		addLeaves2(e, t, n) {
			let r = n * n;
			for (let i = -n; i <= n; ++i)
				for (let a = -n; a <= n; ++a)
					if (i * i + a * a <= r) {
						let n = t.add(i, 0, a),
							r = e.getBlockState(n).block.material;
						(r == R.air || r == R.leaves) &&
							this.setBlockAndNotifyAdequately(e, n, this.leaf);
					}
		}
	},
	Kme = class extends Gme {
		constructor(e, t, n) {
			super(
				e,
				t,
				n,
				G.jungle_log.defaultState,
				G.jungle_leaves.defaultState.withState(`persistent`, !1),
			),
				(this.vine = G.vine.defaultState
					.withState(`up`, !1)
					.withState(`north`, !1)
					.withState(`south`, !1)
					.withState(`west`, !1)
					.withState(`east`, !1));
		}
		generate(e, t) {
			let n = this.getHeight();
			if (!this.canGrow(e, t, n)) return !1;
			this.addLeavesHelper(e, t.up(n), 2);
			for (
				let r = t.y + n - 2 - (0, N.random)(0, 3);
				r > t.y + n / 2;
				r -= 2 + (0, N.random)(0, 3)
			) {
				let n = Math.random() * Math.PI * 2,
					i = t.x + (0.5 + Math.cos(n) * 4),
					a = t.z + (0.5 + Math.sin(n) * 4);
				for (let o = 0; o < 5; ++o)
					(i = t.x + (1.5 + Math.cos(n) * o)),
						(a = t.z + (1.5 + Math.sin(n) * o)),
						this.setBlockAndNotifyAdequately(
							e,
							new I(i, r - 3 + o / 2, a),
							this.log,
						);
				for (let t = r - (0, N.random)(1, 2); t <= r; ++t)
					this.addLeaves2(e, new I(i, t, a), r + 1 - t);
			}
			for (let r = 0; r < n; ++r) {
				let i = t.up(r);
				if (
					(this.isNotBlocking(e.getBlockState(i).block) &&
						(this.setBlockAndNotifyAdequately(e, i, this.log),
						r > 0 &&
							(this.addVines(e, i.west(), `east`),
							this.addVines(e, i.north(), `south`))),
					r < n - 1)
				) {
					let t = i.east();
					this.isNotBlocking(e.getBlockState(t).block) &&
						(this.setBlockAndNotifyAdequately(e, t, this.log),
						r > 0 &&
							(this.addVines(e, t.east(), `west`),
							this.addVines(e, t.north(), `south`)));
					let n = i.south().east();
					this.isNotBlocking(e.getBlockState(n).block) &&
						(this.setBlockAndNotifyAdequately(e, n, this.log),
						r > 0 &&
							(this.addVines(e, n.east(), `west`),
							this.addVines(e, n.south(), `north`)));
					let a = i.south();
					this.isNotBlocking(e.getBlockState(a).block) &&
						(this.setBlockAndNotifyAdequately(e, a, this.log),
						r > 0 &&
							(this.addVines(e, a.west(), `east`),
							this.addVines(e, a.south(), `north`)));
				}
			}
			return !0;
		}
		addVines(e, t, n) {
			(0, N.random)(0, 2) > 0 &&
				e.isAir(t) &&
				this.setBlockAndNotifyAdequately(e, t, this.vine.withState(n, !0));
		}
		addLeavesHelper(e, t, n) {
			for (let r = -2; r <= 0; ++r) super.addLeaves(e, t.up(r), n + 1 - r);
		}
	},
	qme = class extends Gme {
		constructor(e, t) {
			super(
				e,
				13,
				15,
				G.spruce_log.defaultState,
				G.spruce_leaves.defaultState.withState(`persistent`, !1),
			),
				(this.useBaseHeight = t);
		}
		generate(e, t) {
			let n = this.getHeight();
			if (!this.canGrow(e, t, n)) return !1;
			this.addLeavesSpruce(e, t.x, t.z, t.y + n, 0);
			for (let r = 0; r < n; ++r)
				this.isNotBlocking(e.getBlock(t.up(r))) &&
					this.setBlockAndNotifyAdequately(e, t.up(r), this.log),
					r < n - 1 &&
						(this.isNotBlocking(e.getBlock(t.add(1, r, 0))) &&
							this.setBlockAndNotifyAdequately(e, t.add(1, r, 0), this.log),
						this.isNotBlocking(e.getBlock(t.add(1, r, 1))) &&
							this.setBlockAndNotifyAdequately(e, t.add(1, r, 1), this.log),
						this.isNotBlocking(e.getBlock(t.add(0, r, 1))) &&
							this.setBlockAndNotifyAdequately(e, t.add(0, r, 1), this.log));
			return !0;
		}
		addLeavesSpruce(e, t, n, r, i) {
			let a = (0, N.random)(0, 4) + (this.useBaseHeight ? this.baseHeight : 3),
				o = 0;
			for (let s = r - a; s <= r; ++s) {
				let c = r - s,
					l = i + Math.floor((c / a) * 3.5);
				this.addLeaves(e, new I(t, s, n), l + +(c > 0 && l == o && !(s & 1))),
					(o = l);
			}
		}
		createPodzol(e, t) {
			this.createPodzol2(e, t.west().north()),
				this.createPodzol2(e, t.east(2).north()),
				this.createPodzol2(e, t.west().south(2)),
				this.createPodzol2(e, t.east(2).south(2));
			for (let n = 0; n < 5; ++n) {
				let n = (0, N.random)(0, 63),
					r = n % 8,
					i = n / 8;
				(r == 0 || r == 7 || i == 0 || i == 7) &&
					this.createPodzol2(e, t.add(-3 + r, 0, -3 + i));
			}
		}
		createPodzol2(e, t) {
			for (let n = -2; n <= 2; ++n)
				for (let r = -2; r <= 2; ++r)
					(Math.abs(n) != 2 || Math.abs(r) != 2) &&
						this.createPodzol3(e, t.add(n, 0, r));
		}
		createPodzol3(e, t) {
			for (let n = 2; n >= -3; --n) {
				let r = t.up(n),
					i = e.getBlockState(r).block;
				if (i == G.grass_block || i == G.dirt) {
					this.setBlockAndNotifyAdequately(e, r, G.podzol.defaultState);
					break;
				}
				if (i.material != R.air && n < 0) break;
			}
		}
	},
	Hx = class extends Vx {
		constructor(
			e,
			t = 4,
			n = G.oak_log.defaultState,
			r = G.oak_leaves.defaultState.withState(`persistent`, !1),
			i = !1,
		) {
			super(e),
				(this.minTreeHeight = t),
				(this.log = n),
				(this.leaf = r),
				(this.vinesGrow = i);
		}
		generate(e, t) {
			let n = (0, N.random)(0, 3) + this.minTreeHeight;
			if (!this.hasRoom(e, t, n)) return !1;
			for (let r = t.y; r <= t.y + 1 + n; ++r) {
				let i = 1;
				r == t.y && (i = 0), r >= t.y + 1 + n - 2 && (i = 2);
				for (let n = t.x - i; n <= t.x + i; ++n)
					for (let a = t.z - i; a <= t.z + i; ++a)
						if (
							(r < 0 && r >= 256) ||
							!this.isNotBlocking(e.getBlockState(new I(n, r, a)).block)
						)
							return !1;
			}
			this.turnIntoDirt(e, t.down());
			for (let r = t.y + n - 3; r <= t.y + n; ++r) {
				let i = r - (t.y + n),
					a = Math.floor(1 - i / 2);
				for (let n = t.x - a; n <= t.x + a; ++n) {
					let o = n - t.x;
					for (let s = t.z - a; s <= t.z + a; ++s) {
						let c = s - t.z;
						if (
							Math.abs(o) != a ||
							Math.abs(c) != a ||
							(Math.random() > 0.5 && i != 0)
						) {
							let t = new I(n, r, s),
								i = e.getBlockState(t).block;
							(i.material == R.air ||
								i.material == R.leaves ||
								i.material == R.vine) &&
								this.setBlockAndNotifyAdequately(e, t, this.leaf);
						}
					}
				}
			}
			for (let r = 0; r < n; ++r)
				this.isNotBlocking(e.getBlock(t.up(r))) &&
					(this.setBlockAndNotifyAdequately(e, t.up(r), this.log),
					this.vinesGrow &&
						r > 0 &&
						((0, N.random)(0, 2) > 0 &&
							e.isAir(t.add(-1, r, 0)) &&
							this.placeVine(e, t.add(-1, r, 0), `east`),
						(0, N.random)(0, 2) > 0 &&
							e.isAir(t.add(1, r, 0)) &&
							this.placeVine(e, t.add(1, r, 0), `west`),
						(0, N.random)(0, 2) > 0 &&
							e.isAir(t.add(0, r, -1)) &&
							this.placeVine(e, t.add(0, r, -1), `south`),
						(0, N.random)(0, 2) > 0 &&
							e.isAir(t.add(0, r, 1)) &&
							this.placeVine(e, t.add(0, r, 1), `north`)));
			if (this.vinesGrow)
				for (let r = t.y - 3 + n; r <= t.y + n; ++r) {
					let i = 2 - (r - (t.y + n)) / 2;
					for (let n = t.x - i; n <= t.x + i; ++n)
						for (let a = t.z - i; a <= t.z + i; ++a) {
							let t = new I(n, r, a);
							if (e.getBlockState(t).block.material == R.leaves) {
								let n = t.west(),
									r = t.east(),
									i = t.north(),
									a = t.south();
								(0, N.random)(0, 3) == 0 &&
									e.getBlockState(n).block.material == R.air &&
									this.dropVinesDown(e, n, `east`),
									(0, N.random)(0, 3) == 0 &&
										e.getBlockState(r).block.material == R.air &&
										this.dropVinesDown(e, r, `west`),
									(0, N.random)(0, 3) == 0 &&
										e.getBlockState(i).block.material == R.air &&
										this.dropVinesDown(e, i, `south`),
									(0, N.random)(0, 3) == 0 &&
										e.getBlockState(a).block.material == R.air &&
										this.dropVinesDown(e, a, `north`);
							}
						}
				}
			return !0;
		}
		placeVine(e, t, n) {
			this.setBlockAndNotifyAdequately(
				e,
				t,
				G.vine.defaultState.withState(n, !0),
			);
		}
		dropVinesDown(e, t, n) {
			this.placeVine(e, t, n);
			let r = 4;
			for (
				t = t.down();
				e.getBlockState(t).block.material == R.air && r > 0;
				--r
			)
				this.placeVine(e, t, n), (t = t.down());
		}
	},
	Jme = class extends Vx {
		constructor(...e) {
			super(...e),
				(this.leaf = G.spruce_leaves.defaultState.withState(`persistent`, !1)),
				(this.log = G.spruce_log.defaultState);
		}
		generate(e, t) {
			let n = (0, N.random)(0, 3) + 6,
				r = 1 + (0, N.random)(0, 1),
				i = n - r,
				a = 2 + (0, N.random)(0, 1);
			if (!this.hasRoom(e, t, n)) return !1;
			for (let i = t.y; i <= t.y + 1 + n; ++i) {
				let n = 1;
				n = i - t.y < r ? 0 : a;
				for (let r = t.x - n; r <= t.x + n; ++r)
					for (let a = t.z - n; a <= t.z + n; ++a)
						if (i >= 0 && i < 256) {
							if (!this.isNotBlocking(e.getBlock(new I(r, i, a)))) return !1;
						} else return !1;
			}
			this.turnIntoDirt(e, t.down());
			let o = (0, N.random)(0, 1),
				s = 1,
				c = 0;
			for (let r = 0; r <= i; ++r) {
				let i = t.y + n - r;
				for (let n = t.x - o; n <= t.x + o; ++n) {
					let r = n - t.x;
					for (let a = t.z - o; a <= t.z + o; ++a) {
						let s = a - t.z;
						if (Math.abs(r) != o || Math.abs(s) != o || o <= 0) {
							let t = new I(n, i, a);
							e.getBlockState(t).block.isFullBlock() ||
								this.setBlockAndNotifyAdequately(e, t, this.leaf);
						}
					}
				}
				o >= s ? ((o = c), (c = 1), ++s, s > a && (s = a)) : ++o;
			}
			let l = (0, N.random)(0, 2);
			for (let r = 0; r < n - l; ++r)
				this.isNotBlocking(e.getBlock(t.up(r))) &&
					this.setBlockAndNotifyAdequately(e, t.up(r), this.log);
			return !0;
		}
	},
	Ux = class extends Xp {
		constructor(e) {
			super(`${e}_sapling`, R.plants, z.grass),
				(this.needsRandomTick = !0),
				(this.type = e),
				this.setBlockBounds(0.1, 0, 0.1, 0.9, 0.8, 0.9);
		}
		canGrow(e, t, n, r) {
			return !0;
		}
		canUseBonemeal(e, t, n) {
			return !0;
		}
		getItemTexture() {
			return this.name;
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) ? this.canBlockStay(e, t) : !1;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		canBlockStay(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return n.equals(G.grass_block) || n.equals(G.dirt) || ib(n);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		updateTick(e, t, n) {
			Math.random() > 0.8 && this.grow(e, t, n);
		}
		grow(e, t, n) {
			n.getProp(`stage`) == 0
				? e.setBlockState(t, n.withState(`stage`, 1), 4)
				: this.generateTree(e, t, n);
		}
		generateTree(e, t, n) {
			let r,
				i = 0,
				a = 0,
				o = !1;
			switch (this.type) {
				case `spruce`: {
					let n = this.findNorthWestCorner(e, t);
					n == null
						? (r = new Jme(!0))
						: (([i, a] = n), (o = !0), (r = new qme(!1, Math.random() > 0.5)));
					break;
				}
				case `birch`:
					r = new Ume(!0, !1);
					break;
				case `jungle`: {
					let n = this.findNorthWestCorner(e, t);
					n == null
						? (r = new Hx(
								!0,
								4 + (0, N.random)(0, 6),
								G.jungle_log.defaultState,
								G.jungle_leaves.defaultState.withState(`persistent`, !1),
								!1,
							))
						: (([i, a] = n), (o = !0), (r = new Kme(!0, 10, 20)));
					break;
				}
				case `acacia`:
					r = new Hme(!0);
					break;
				case `dark_oak`: {
					let n = this.findNorthWestCorner(e, t);
					if (n == null) return;
					([i, a] = n), (o = !0), (r = new Wme(!0));
					break;
				}
				case `cloudwood`:
					r = new Hx(
						!0,
						4 + (0, N.random)(0, 2),
						G.cloudwood_log.defaultState,
						G.cloudwood_leaves.defaultState.withState(`persistent`, !1),
						!1,
					);
					break;
				case `oak`:
					r = Math.random() > 0.9 ? new Vme(!0) : new Hx(!0);
					break;
				default:
					console.warn(`Unable to generate tree for sapling type ${this.type}`);
					return;
			}
			o
				? (e.setAir(t.add(i, 0, a), 4),
					e.setAir(t.add(i + 1, 0, a), 4),
					e.setAir(t.add(i, 0, a + 1), 4),
					e.setAir(t.add(i + 1, 0, a + 1), 4))
				: e.setAir(t, 4),
				!r.generate(e, t.add(i, 0, a)) &&
					(o
						? (e.setBlockState(t.add(i, 0, a), n, 4),
							e.setBlockState(t.add(i + 1, 0, a), n, 4),
							e.setBlockState(t.add(i, 0, a + 1), n, 4),
							e.setBlockState(t.add(i + 1, 0, a + 1), n, 4))
						: e.setBlockState(t, n, 4));
		}
		findNorthWestCorner(e, t) {
			for (let n = 0; n >= -1; --n)
				for (let r = 0; r >= -1; --r)
					if (this.checkForTwoByTwoSaplings(e, t, n, r)) return [n, r];
			return null;
		}
		checkForTwoByTwoSaplings(e, t, n, r) {
			return (
				e.getBlock(t.add(n, 0, r)) == this &&
				e.getBlock(t.add(n + 1, 0, r)) == this &&
				e.getBlock(t.add(n, 0, r + 1)) == this &&
				e.getBlock(t.add(n + 1, 0, r + 1)) == this
			);
		}
		isTypeAt(e, t) {}
	},
	Wx = class extends Jm {
		constructor(e) {
			super(e, R.circuits, z.stone),
				(this.isTileEntity = !0),
				this.setBlockBounds(0.25, 0, 0.25, 0.75, 0.5, 0.75),
				(this.opaqueCube = !1),
				(this.fullBlock = !1),
				(this.lightOpacity = 0);
		}
		getRenderType() {
			return Yp.TESR;
		}
		hasItemForm() {
			return !1;
		}
		createNewTileEntity(e) {
			return new Yg();
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		getSelectedBoundingBox(e, t) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getSelectedBoundingBox(e, t)
			);
		}
		isPassable(e, t) {
			return !0;
		}
		getItemDropped(e, t) {
			return W.getItemByName(`player_head`);
		}
	},
	Yme = class extends Wx {
		constructor() {
			super(`player_head`);
		}
		getStateFromMeta(e) {
			return this.defaultState.withState(`rotation`, e);
		}
		getMetaFromState(e) {
			return e.getProp(`rotation`);
		}
	},
	Xme = class extends Wx {
		constructor() {
			super(`player_wall_head`);
		}
		setBlockBoundsBasedOnState(e, t) {
			switch (e.getBlockState(t).getProp(`facing`)) {
				case F.NORTH:
					this.setBlockBounds(0.25, 0.25, 0.5, 0.75, 0.75, 1);
					break;
				case F.SOUTH:
					this.setBlockBounds(0.25, 0.25, 0, 0.75, 0.75, 0.5);
					break;
				case F.WEST:
					this.setBlockBounds(0.5, 0.25, 0.25, 1, 0.75, 0.75);
					break;
				case F.EAST:
				default:
					this.setBlockBounds(0, 0.25, 0.25, 0.5, 0.75, 0.75);
			}
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = n.getProp(`facing`);
			e
				.getBlockState(t.offset(i.getOpposite()))
				.getBlock()
				.material.isSolid() || e.setAir(t),
				super.onNeighborBlockChange(e, t, n, r);
		}
		getStateFromMeta(e) {
			let t = F.getFront(e);
			return (
				t.getAxis() == P.Y && (t = F.NORTH),
				this.defaultState.withState(`facing`, t)
			);
		}
		getMetaFromState(e) {
			return e.getProp(`facing`).getIndex();
		}
	},
	Zme = class extends Xp {
		constructor() {
			super(`slime_block`, R.slime, z.slime),
				(this.type = `slime`),
				(this.slipperiness = 0.8);
		}
		isTranslucent() {
			return !0;
		}
		onFallenUpon(e, t, n, r) {
			n.sneak ? super.onFallenUpon(e, t, n, r) : n.fall(r, 0);
		}
		onLanded(e, t) {
			t.sneak
				? super.onLanded(e, t)
				: t.motion.y < 0 && (t.motion.y = -t.motion.y * 1.2);
		}
		onEntityCollidedWithBlock(e, t, n) {
			if (Math.abs(n.motion.y) < 0.1 && !n.sneak) {
				let e = 0.4 + Math.abs(n.motion.y) * 0.2;
				(n.motion.x *= e), (n.motion.z *= e);
			}
			super.onEntityCollidedWithBlock(e, t, n);
		}
	},
	Gx = 2 / 16,
	Qme = class extends Xp {
		constructor() {
			super(`snow`, R.snow, z.snow),
				(this.type = `snow`),
				(this.isReplaceable = !0),
				this.setBlockBounds(0, 0, 0, 1, Gx, 1);
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) ? this.canBlockStay(e, t) : !1;
		}
		canBlockStay(e, t) {
			let n = e.getBlockState(t.down()).block;
			return n.material.isSolid() && !n.isReplaceable;
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		getModel(e) {
			let t = e.getProp(`layers`);
			return t == 8 ? new V(`snow_block`) : new V(`snow_height${t * 2}`);
		}
		getItemDropped() {
			return W.snowball;
		}
		getQuantityDrop(e, t) {
			return e.getProp(`layers`);
		}
		getBoundingBox(e) {
			return (
				this.setBlockBounds(0, 0, 0, 1, e.getProp(`layers`) * Gx, 1), this.bbox
			);
		}
		getCollisionBoundingBox(e, t, n) {
			return new rr(
				new E(
					t.x + this.bbox.min.x,
					t.y + this.bbox.min.y,
					t.z + this.bbox.min.z,
				),
				new E(
					t.x + this.bbox.max.x,
					t.y + n.getProp(`layers`) * Gx,
					t.z + this.bbox.max.z,
				),
			);
		}
		getInventoryModel() {
			return new V(`snow_height2`);
		}
	},
	$me = class extends Xp {
		constructor() {
			super(`snow_block`, R.ice, z.snow), (this.type = `snow_block`);
		}
	},
	ehe = class extends Xp {
		constructor() {
			super(`soul_sand`, R.sand, z.sand), (this.type = `soul_sand`);
		}
		onEntityCollidedWithBlock(e, t, n) {
			(n.getInventory && Ice(n) > 0) ||
				((n.motion.x *= 0.4), (n.motion.z *= 0.4));
		}
		getCollisionBoundingBox(e, t, n) {
			return new rr(
				new E(t.x, t.y, t.z),
				new E(t.x + 1, t.y + 1 - 0.125, t.z + 1),
			);
		}
		getBoundingBox(e) {
			return new rr(new E(0, 0, 0), new E(1, 0.875, 1));
		}
	},
	Kx = class extends Jm {
		constructor(e, t) {
			super(e, R.wood, z.wood), (this.isTileEntity = !0), (this.type = t);
			let n = 0.25;
			this.setBlockBounds(0.5 - n, 0, 0.5 - n, 0.75, 1, 0.75),
				(this.lightOpacity = 0);
		}
		getRenderType() {
			return Yp.TESR;
		}
		hasItemForm() {
			return !1;
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		getSelectedBoundingBox(e, t) {
			return (
				this.setBlockBoundsBasedOnState(e, t),
				super.getSelectedBoundingBox(e, t)
			);
		}
		isPassable(e, t) {
			return !0;
		}
		createNewTileEntity(e) {
			return new t_();
		}
		getItemDropped(e, t) {
			return W.getItemByName(e.block.type + `_sign`);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (e.isClient) return !0;
			{
				let n = e.getTileEntity(t);
				return (
					n instanceof t_ && r.abilities.mayEdit && r.openEditSign(n),
					n instanceof t_ ? n.executeCommand(r) : !1
				);
			}
		}
		canPlaceBlockAt(e, t) {
			return !this.isCactusAround(e, t) && super.canPlaceBlockAt(e, t);
		}
	},
	qx = class extends Kx {
		constructor(e) {
			super(e + `_sign`, e);
		}
		onNeighborBlockChange(e, t, n, r) {
			e.getBlockState(t.down()).block.material.isSolid() || e.setAir(t),
				super.onNeighborBlockChange(e, t, n, r);
		}
		getStateFromMeta(e) {
			return this.defaultState.withState(`rotation`, e);
		}
		getMetaFromState(e) {
			return e.getProp(`rotation`);
		}
	},
	the = class e extends sb {
		constructor(e, t) {
			super(e), (this.needsRandomTick = !0), (this.crop = t);
			let n = 0.125;
			this.setBlockBounds(0.5 - n, 0, 0.5 - n, 0.625, 0.25, 0.625);
		}
		hasItemForm() {
			return !1;
		}
		getModel(e) {
			let t = e.getProp(`age`);
			return new V(`${this.name}_stage${t}`);
		}
		canPlaceBlockOn(e) {
			return e.equals(G.farmland);
		}
		updateTick(e, t, n) {
			super.updateTick(e, t, n);
			let r = Ab.getGrowthChance(this, e, t);
			if (Math.floor(Math.random() * (25 / r + 1)) == 0) {
				let r = n.getProp(`age`);
				if (r < 7) (n = n.withState(`age`, r + 1)), e.setBlockState(t, n, 2);
				else {
					for (let n of Qd.getHorizontal())
						if (e.getBlockState(t.offset(n)).getBlock().equals(this.crop))
							return;
					let n = Qd.randomHorizontal(),
						r = t.offset(n),
						i = e.getBlockState(r.down()).getBlock();
					e.getBlockState(r).getBlock().isAir() &&
						(i.equals(G.farmland) ||
							i.equals(G.dirt) ||
							i.equals(G.grass_block)) &&
						(e.setBlockState(r, this.crop.defaultState),
						e.setBlockState(
							t,
							this.getAttachedStem().defaultState.withState(`facing`, n),
						));
				}
			}
		}
		growStem(e, t, n) {
			let r = n.getProp(`age`) + Math.floor(Math.random() * 3) + 2;
			e.setBlockState(t, n.withState(`age`, Math.min(7, r)), 2);
		}
		colorMultiplier(e, t) {
			if (e.getBlock() != this) return { r: 0, g: 0, b: 0 };
			{
				let t = e.getProp(`age`);
				return { r: t * 32, g: 255 - t * 8, b: t * 4 };
			}
		}
		setBlockBoundsForItemRender() {
			let e = 0.125;
			this.setBlockBounds(0.5 - e, 0, 0.5 - e, 0.625, 0.25, 0.625);
		}
		setBlockBoundsBasedOnState(e, t) {
			this.bbox.max.y = (e.getBlockState(t).getProp(`age`) * 2 + 2) / 16;
			let n = 0.125;
			this.setBlockBounds(0.5 - n, 0, 0.5 - n, 0.625, this.bbox.max.y, 0.625);
		}
		dropBlockAsItemWithChance(t, n, r, i, a) {
			if ((super.dropBlockAsItemWithChance(t, n, r, i, a), t.isServer)) {
				let i = this.getSeedItem();
				if (i != null) {
					let a = r.getProp(`age`);
					for (let r = 0; r < 3; ++r)
						Math.floor(Math.random() * 15) <= a &&
							e.spawnAsEntity(t, n, new U(i));
				}
			}
		}
		getSeedItem() {
			return this.crop.equals(G.pumpkin)
				? W.pumpkin_seeds
				: this.crop.equals(G.melon)
					? W.melon_seeds
					: null;
		}
		getAttachedStem() {
			return this.crop.equals(G.melon)
				? G.attached_melon_stem
				: G.attached_pumpkin_stem;
		}
		getItemDropped(e, t) {
			return null;
		}
		getItem(e, t) {
			return this.getSeedItem() ?? null;
		}
		canGrow(e, t, n, r) {
			return n.getProp(`age`) != 7;
		}
		canUseBonemeal(e, t, n) {
			return !0;
		}
		grow(e, t, n) {
			this.growStem(e, t, n);
		}
		canBlockStay(e, t) {
			return e.getBlockState(t.down()).getBlock().equals(G.farmland);
		}
	},
	nhe = class extends Xp {
		constructor() {
			super(`stone`, R.rock, z.stone);
		}
		getItemDropped() {
			return W.getItemByBlock(G.cobblestone);
		}
	},
	Jx = class extends Tg {
		constructor(e) {
			super(`stripped_${e}_log`, R.wood, z.wood);
		}
	},
	Yx = class extends Xp {
		constructor(e) {
			super(`stripped_${e}_wood`, R.wood, z.wood);
		}
	},
	rhe = 20,
	ihe = 8,
	ahe = class e extends Xp {
		constructor() {
			super(`target`, R.grass, z.grass),
				(this.defaultState = this.defaultState.withState(`power`, 0));
		}
		canProvidePower() {
			return !0;
		}
		getWeakPower(e, t, n, r) {
			return e.isRedstoneEnabled() ? n.getProp(`power`) : 0;
		}
		onProjectileHit(t, n, r, i) {
			if (!t.isServer) return;
			let a = t.getBlockState(n);
			if (a.getBlock() !== this) return;
			let o = e.getRedstoneStrength(n, r);
			if (o <= 0) return;
			let s = a.getProp(`power`);
			if (
				(o !== s && t.setBlockState(n, a.withState(`power`, o), 3),
				!s && !t.isBlockTickPending(n, this))
			) {
				let e = i != null && i.type === `arrow` ? rhe : ihe;
				t.scheduleUpdate(n, this, e);
			}
		}
		updateTick(e, t, n) {
			e.isServer &&
				n.getProp(`power`) !== 0 &&
				e.setBlockState(t, n.withState(`power`, 0), 3);
		}
		getLoadTickDelay(e, t) {
			return t.getProp(`power`) > 0 ? ihe : -1;
		}
		static getRedstoneStrength(e, t) {
			let n = Math.abs(Ft(t.x - e.x, 0, 1) - 0.5),
				r = Math.abs(Ft(t.y - e.y, 0, 1) - 0.5),
				i = Math.abs(Ft(t.z - e.z, 0, 1) - 0.5),
				a;
			return (
				(a =
					n >= r && n >= i
						? Math.max(r, i)
						: r >= n && r >= i
							? Math.max(n, i)
							: Math.max(n, r)),
				Math.ceil(15 * Ft((0.5 - a) / 0.5, 0, 1))
			);
		}
	},
	ohe = class extends Xp {
		constructor() {
			super(`tnt`, R.tnt, z.grass);
		}
		onBlockAdded(e, t, n) {
			super.onBlockAdded(e, t, n),
				e.isBlockPowered(t) &&
					(this.onBlockDestroyedByPlayer(e, t, n.withState(`unstable`, !0)),
					e.setAir(t));
		}
		onNeighborBlockChange(e, t, n, r) {
			e.isBlockPowered(t) &&
				(this.onBlockDestroyedByPlayer(e, t, n.withState(`unstable`, !0)),
				e.setAir(t));
		}
		onBlockDestroyedByExplosion(e, t, n) {
			if (e.isServer) {
				let r = new vm(e, t.x + 0.5, t.y, t.z + 0.5, n.getExplosivePlacedBy());
				(r.fuse = Math.floor((Math.random() * r.fuse) / 4) + r.fuse / 8),
					e.spawnEntityInWorld(r);
			}
		}
		onBlockDestroyedByPlayer(e, t, n) {
			this.explode(e, t, n, null);
		}
		explode(e, t, n, r) {
			if (e.isServer && n.getProp(`unstable`)) {
				let n = new vm(e, t.x + 0.5, t.y, t.z + 0.5, r);
				e.spawnEntityInWorld(n),
					e.playSoundAtEntity(n, `game.tnt.primed`, 1, 1);
			}
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			if (r.getActiveItemStack() != null) {
				let i = r.getActiveItemStack().getItem();
				if (i.equals(W.flint_and_steel) || i.equals(W.fire_charge))
					return (
						this.explode(e, t, n.withState(`unstable`, !0), r),
						e.setAir(t),
						i.equals(W.flint_and_steel)
							? r.getActiveItemStack().damageItem(1, r)
							: r.abilities.creative || --r.getActiveItemStack().stackSize,
						!0
					);
			}
			return super.onBlockActivated(e, t, n, r, i, a, o, s);
		}
		onEntityCollidedWithBlock(e, t, n) {
			e.isServer && n instanceof yg;
		}
		canDropFromExplosion(e) {
			return !1;
		}
	},
	she = [
		[`north`, 0, P.Y, F.NORTH],
		[`east`, Math.PI / 2, P.Y, F.EAST],
		[`south`, Math.PI, P.Y, F.SOUTH],
		[`west`, -Math.PI / 2, P.Y, F.WEST],
		[`up`, Math.PI / 2, P.X, F.UP],
	],
	che = class extends Xp {
		constructor() {
			super(`vine`, R.solidTransparent, z.grass), (this.isReplaceable = !0);
		}
		getItemTexture() {
			return `vine`;
		}
		getStateForPlacement(e, t, n) {
			return !n.isHorizontal() ||
				((n = n.getOpposite()), !she.map((e) => e[0]).includes(n.name)) ||
				!this.canFaceStay(e, t, n)
				? G.air.defaultState
				: this.defaultState.withState(n.name, !0);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = e.getBlockState(t),
				r = n.getProp(`north`),
				i = n.getProp(`south`),
				a = n.getProp(`west`),
				o = n.getProp(`east`),
				s = n.getProp(`up`),
				c = 1,
				l = 1,
				u = 1,
				d = 0,
				f = 0,
				p = 0,
				m = !1;
			a &&
				((d = Math.max(d, 0.0625)),
				(c = 0),
				(l = 0),
				(f = 1),
				(u = 0),
				(p = 1),
				(m = !0)),
				o &&
					((c = Math.min(c, 0.9375)),
					(d = 1),
					(l = 0),
					(f = 1),
					(u = 0),
					(p = 1),
					(m = !0)),
				r &&
					((p = Math.max(p, 0.0625)),
					(u = 0),
					(c = 0),
					(d = 1),
					(l = 0),
					(f = 1),
					(m = !0)),
				i &&
					((u = Math.min(u, 0.9375)),
					(p = 1),
					(c = 0),
					(d = 1),
					(l = 0),
					(f = 1),
					(m = !0)),
				!m &&
					s &&
					((l = Math.min(l, 0.9375)),
					(f = 1),
					(c = 0),
					(d = 1),
					(u = 0),
					(p = 1)),
				this.setBlockBounds(c, l, u, d, f, p);
		}
		canPlaceOn(e) {
			return e.block.isFullCube(e) && e.block.material.blocksMovement();
		}
		getCollisionBoundingBox(e, t, n) {
			return this.getBoundingBox(n);
		}
		colorMultiplier(e, t, n) {
			return { r: 18, g: 73, b: 27 };
		}
		getModel(e) {
			let t = new V(`block`);
			for (let [n, r, i] of she)
				e.getProp(n) && t.merge(new V(`vine`).rotate(r, i));
			return t;
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = n.getProp(`north`),
				a = n.getProp(`south`),
				o = n.getProp(`west`),
				s = n.getProp(`east`),
				c = n.getProp(`up`),
				l = this.canFaceStay(e, t, F.NORTH),
				u = this.canFaceStay(e, t, F.SOUTH),
				d = this.canFaceStay(e, t, F.WEST),
				f = this.canFaceStay(e, t, F.EAST),
				p = this.canFaceStay(e, t, F.UP);
			l || u || d || f || p
				? (i !== l || a !== u || o !== d || s !== f || c !== p) &&
					e.setBlockState(
						t,
						n
							.withState(`north`, l)
							.withState(`south`, u)
							.withState(`west`, d)
							.withState(`east`, f)
							.withState(`up`, p),
						2,
					)
				: e.setAir(t, 3);
		}
		canFaceStay(e, t, n) {
			if (e.getBlockState(t.offset(n)).isFullCube()) return !0;
			if (n === F.UP) return !1;
			let r = e.getBlockState(t.up());
			return !!(r.block === this && r.getProp(n.name));
		}
	},
	Xx = class extends Kx {
		static {
			this.FACING = new Wp(`facing`, Qd.getHorizontal());
		}
		constructor(e) {
			super(e + `_wall_sign`, e);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = e.getBlockState(t).getProp(`facing`),
				r = 0.28125,
				i = 0.78125,
				a = 0.125;
			switch ((this.setBlockBounds(0, 0, 0, 1, 1, 1), n)) {
				case F.NORTH:
					this.setBlockBounds(0, r, 1 - a, 1, i, 1);
					break;
				case F.SOUTH:
					this.setBlockBounds(0, r, 0, 1, i, a);
					break;
				case F.WEST:
					this.setBlockBounds(1 - a, r, 0, 1, i, 1);
					break;
				case F.EAST:
					this.setBlockBounds(0, r, 0, a, i, 1);
			}
		}
		onNeighborBlockChange(e, t, n, r) {
			let i = n.getProp(`facing`);
			e
				.getBlockState(t.offset(i.getOpposite()))
				.getBlock()
				.material.isSolid() || e.setAir(t),
				super.onNeighborBlockChange(e, t, n, r);
		}
		getStateFromMeta(e) {
			let t = F.getFront(e);
			return (
				t.getAxis() == P.Y && (t = F.NORTH),
				this.defaultState.withState(`facing`, t)
			);
		}
		getMetaFromState(e) {
			return e.getProp(`facing`).getIndex();
		}
	},
	lhe = class extends Xp {
		constructor() {
			super(`cobweb`, R.web, z.piston);
		}
		getItemDropped(e, t) {
			return W.string;
		}
		getItemTexture() {
			return `cobweb`;
		}
		canSilkHarvest() {
			return !0;
		}
		harvestBlock(e, t, n, r, i) {
			t.addExhaustion(0.025);
			let a = t.getHeldItem(),
				o = a != null && a.getItem() == W.shears;
			if (this.canSilkHarvest() && (o || Ep.getSilkTouchModifier(t))) {
				let t = this.createStackedBlock(r);
				t != null && Xp.spawnAsEntity(e, n, t);
			} else {
				let i = Ep.getFortuneModifier(t);
				this.dropBlockAsItem(e, n, r, i);
			}
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		onEntityCollidedWithBlock(e, t, n) {
			(n.abilities && n.abilities.flying) ||
				((n.inWeb = !0), (n.fallDistance = 0));
		}
	},
	uhe = class extends sb {
		canBlockStay(e, t) {
			let n = e.getBlockState(t.down()).getBlock();
			return (
				n.equals(G.grass_block) ||
				n.equals(G.dirt) ||
				n.equals(G.coarse_dirt) ||
				n.equals(G.podzol) ||
				n.equals(G.farmland) ||
				n.equals(G.crimson_nylium) ||
				n.equals(G.warped_nylium) ||
				n.equals(G.soul_soil) ||
				n.equals(G.hellstone)
			);
		}
		onEntityCollidedWithBlock(e, t, n) {
			e.isServer &&
				n instanceof vp &&
				n.addPotionEffect(new Jd(gp.wither.getId(), 40));
		}
	},
	Zx = class extends Xp {
		constructor(e) {
			super(`${e}_wood`, R.wood, z.wood), (this.type = `wood`);
		}
		getModel(e) {
			return e.properties.axis === `x`
				? new V(this.name).rotate(Math.PI / 2, P.Y)
				: new V(this.name);
		}
		getStateForPlacement(e, t, n) {
			return this.defaultState.withState(`axis`, n.axis.name);
		}
	},
	Qx = class extends Xp {
		constructor(e) {
			super(`${e}_wool`, R.cloth, z.cloth), (this.type = e);
		}
	},
	$x = 0,
	eS = 36,
	dhe = 36,
	fhe = 45,
	phe = 45,
	tS = class extends _h {
		constructor(e, t, n) {
			super(),
				(this.worldObj = t),
				(this.pos = n),
				(this.craftMatrix = new bh(this, 3, 3)),
				(this.craftResult = new xh()),
				this.addPlayerInventorySlots(e, 84);
			for (let e = 0; e < 3; ++e)
				for (let t = 0; t < 3; ++t)
					this.addSlotToContainer(
						new gh(this.craftMatrix, t + e * 3, 30 + t * 18, 17 + e * 18),
					);
			this.addSlotToContainer(
				new Sh(e.player, this.craftMatrix, this.craftResult, 0, 124, 35),
			),
				this.onCraftMatrixChanged(this.craftMatrix);
		}
		onCraftMatrixChanged(e) {
			this.craftResult.setInventorySlotContents(0, ch(this.craftMatrix)),
				this.detectAndSendChanges();
		}
		onContainerClosed(e) {
			super.onContainerClosed(e);
			for (let t = 0; t < this.craftMatrix.getSizeInventory(); ++t) {
				let n = this.craftMatrix.removeStackFromSlot(t);
				n != null &&
					!e.inventory.addItemStackToInventory(n) &&
					this.worldObj.isServer &&
					e.dropPlayerItemWithRandomChoice(n, !1);
			}
			this.craftResult.setInventorySlotContents(0, null);
		}
		canInteractWith(e) {
			return this.worldObj.getBlockState(this.pos).getBlock().name ==
				`workbench`
				? e.pos.distanceToSquared(
						new E(this.pos.x + 0.5, this.pos.y + 0.5, this.pos.z + 0.5),
					) <= 64
				: !1;
		}
		transferStackInSlot(e, t) {
			return this.handleShiftTransfer(t, e, (e, n, r) => {
				if (t === phe) {
					if (!this.mergeItemStack(e, $x, eS, !0)) return !1;
					n.onSlotChange(e, r);
				} else if (t >= dhe && t < fhe) {
					if (!this.mergeItemStack(e, $x, eS, !1)) return !1;
				} else if (t >= $x && t < 27) {
					if (!this.mergeItemStack(e, 27, 36, !1)) return !1;
				} else if (t >= 27 && t < 36) {
					if (!this.mergeItemStack(e, 0, 27, !1)) return !1;
				} else if (!this.mergeItemStack(e, $x, eS, !1)) return !1;
				return !0;
			});
		}
	},
	mhe = class extends Xp {
		constructor() {
			super(`workbench`, R.wood, z.wood), (this.type = `workbench`);
		}
		onBlockActivated(e, t, n, r, i, a, o, s) {
			return e.isClient || r.displayGui(new hhe(e, t)), !0;
		}
	},
	hhe = class {
		constructor(e, t) {
			(this.world = e), (this.position = t);
		}
		getName() {
			return null;
		}
		hasCustomName() {
			return !1;
		}
		createContainer(e, t) {
			return new tS(e, this.world, this.position);
		}
		getGuiID() {
			return `workbench`;
		}
	},
	ghe = {
		infested_stone: `stone`,
		infested_cobblestone: `cobblestone`,
		infested_stone_bricks: `stone_bricks`,
		infested_cracked_stone_bricks: `cracked_stone_bricks`,
		infested_mossy_stone_bricks: `mossy_stone_bricks`,
		infested_chiseled_stone_bricks: `chiseled_stone_bricks`,
		petrified_oak_slab: `oak_slab`,
		grass_path: `dirt_path`,
		aqua_wool: `cyan_wool`,
		cave_air: `air`,
		void_air: `air`,
		sweet_berry_bush: `air`,
		trapped_chest: `chest`,
		kelp_plant: `water`,
		kelp: `water`,
		sea_pickle: `water`,
		seagrass: `water`,
		tall_seagrass: `water`,
		brain_coral_fan: `water`,
		brain_coral_wall_fan: `water`,
		brain_coral: `water`,
		bubble_coral_fan: `water`,
		bubble_coral_wall_fan: `water`,
		bubble_coral: `water`,
		fire_coral_fan: `water`,
		fire_coral_wall_fan: `water`,
		fire_coral: `water`,
		horn_coral_fan: `water`,
		horn_coral_wall_fan: `water`,
		horn_coral: `water`,
		tube_coral_fan: `water`,
		tube_coral_wall_fan: `water`,
		tube_coral: `water`,
		deepslate: `stone`,
		cobbled_deepslate: `cobblestone`,
		cobbled_deepslate_wall: `cobblestone_wall`,
		polished_deepslate: `stone`,
		deepslate_bricks: `stone_bricks`,
		deepslate_brick_slab: `stone_brick_slab`,
		deepslate_brick_stairs: `stone_brick_stairs`,
		deepslate_brick_wall: `stone_brick_wall`,
		deepslate_tiles: `stone_bricks`,
		deepslate_tile_slab: `stone_brick_slab`,
		deepslate_tile_stairs: `stone_brick_stairs`,
		deepslate_tile_wall: `stone_brick_wall`,
		netherrack: `hellstone`,
		nether_quartz_ore: `hell_marble_ore`,
		nether_gold_ore: `hell_gold_ore`,
		nether_bricks: `hell_bricks`,
		nether_brick_slab: `hell_brick_slab`,
		nether_brick_stairs: `hell_brick_stairs`,
		nether_brick_wall: `hell_brick_wall`,
		nether_brick_fence: `hell_brick_fence`,
		chiseled_nether_bricks: `hell_bricks`,
		cracked_nether_bricks: `hell_bricks`,
		red_nether_bricks: `bricks`,
		red_nether_brick_slab: `brick_slab`,
		red_nether_brick_stairs: `brick_stairs`,
		red_nether_brick_wall: `red_sandstone_wall`,
		quartz_block: `marble_block`,
		quartz_pillar: `marble_pillar`,
		chiseled_quartz_block: `chiseled_marble_block`,
		smooth_quartz: `smooth_marble`,
		quartz_bricks: `marble_bricks`,
		quartz_slab: `marble_slab`,
		quartz_stairs: `marble_stairs`,
		smooth_quartz_slab: `smooth_marble_slab`,
		smooth_quartz_stairs: `smooth_marble_stairs`,
		netherite_block: `coal_block`,
		beacon: `sea_lantern`,
		ochre_froglight: `glowstone`,
		verdant_froglight: `glowstone`,
		pearlescent_froglight: `glowstone`,
		daylight_detector: `stone_slab`,
		acacia_shelf: `acacia_slab`,
		dark_oak_shelf: `dark_oak_slab`,
		jungle_shelf: `jungle_slab`,
		oak_shelf: `oak_slab`,
		spruce_shelf: `spruce_slab`,
		iron_chain: `iron_bars`,
		chain: `iron_bars`,
		mangrove_trapdoor: `dark_oak_trapdoor`,
		pale_oak_trapdoor: `oak_trapdoor`,
	};
try {
	performance.mark(`mb:blocks-registry-start`);
} catch {}
var G = class e {
	static {
		this.idToBlock = new Map();
	}
	static {
		this.idToBlockState = new Map();
	}
	static {
		this.blockStateArray = [];
	}
	static {
		this.blockStateToId = new Map();
	}
	static {
		this.nameToBlock = new Map();
	}
	static {
		this.stateEpoch = 0;
	}
	static add(t) {
		e.stateEpoch++, e.idToBlock.set(t.id, t), e.nameToBlock.set(t.name, t);
		let n = t.minStateId;
		for (let r of t.blockStateManager.getBlockStates())
			e.idToBlockState.set(n, r),
				(e.blockStateArray[n] = r),
				e.blockStateToId.set(r, n),
				(r.id = n),
				n++;
		return t;
	}
	static {
		this.DYNAMIC_BLOCK_ID_BASE = 4096;
	}
	static {
		this.DYNAMIC_BLOCK_STATE_BASE = 32768;
	}
	static {
		this.UNRESOLVED_BLOCK_STATE_ID = 32767;
	}
	static addDynamic(t) {
		if (t.id < e.DYNAMIC_BLOCK_ID_BASE)
			throw Error(`Dynamic block ${t.name} has non-dynamic id ${t.id}`);
		return e.add(t);
	}
	static removeDynamic(t) {
		if (t.id < e.DYNAMIC_BLOCK_ID_BASE)
			throw Error(`Refusing to remove static block ${t.name}`);
		e.stateEpoch++, e.idToBlock.delete(t.id), e.nameToBlock.delete(t.name);
		for (let n = t.minStateId; n <= t.maxStateId; n++) {
			let t = e.blockStateArray[n];
			t && e.blockStateToId.delete(t),
				e.idToBlockState.delete(n),
				delete e.blockStateArray[n];
		}
	}
	static fromName(t) {
		let n = ghe[t];
		n && (t = n);
		let r = e.nameToBlock.get(t);
		if (r == null) throw Error(`Block with name ${t} not found`);
		return r;
	}
	static tryFromName(t) {
		let n = ghe[t];
		return n && (t = n), e.nameToBlock.get(t) ?? null;
	}
	static fromId(t) {
		let n = e.idToBlock.get(t);
		if (n == null) throw Error(`Block with id ${t} not found`);
		return n;
	}
	static fromBlockStateId(t) {
		return e.blockStateArray[t] ?? e.air.defaultState;
	}
	static blocksIterator() {
		return e.idToBlock.values();
	}
	static *blockStateIterator() {
		for (let t of e.blocksIterator())
			for (let e of t.blockStateManager.getBlockStates()) yield e;
	}
	static getKeys() {
		return Array.from(this.nameToBlock.keys());
	}
	static {
		this.air = e.add(new wg());
	}
	static {
		this.stone = e.add(new nhe());
	}
	static {
		this.granite = e.add(new Zb(`granite`, R.rock));
	}
	static {
		this.polished_granite = e.add(new Zb(`polished_granite`, R.rock));
	}
	static {
		this.diorite = e.add(new Zb(`diorite`, R.rock));
	}
	static {
		this.polished_diorite = e.add(new Zb(`polished_diorite`, R.rock));
	}
	static {
		this.andesite = e.add(new Zb(`andesite`, R.rock));
	}
	static {
		this.polished_andesite = e.add(new Zb(`polished_andesite`, R.rock));
	}
	static {
		this.grass_block = e.add(new Wpe());
	}
	static {
		this.dirt = e.add(new $b(`dirt`));
	}
	static {
		this.coarse_dirt = e.add(new $b(`coarse_dirt`));
	}
	static {
		this.podzol = e.add(new hme());
	}
	static {
		this.dirt_path = e.add(new Dpe());
	}
	static {
		this.cobblestone = e.add(new Zb(`cobblestone`, R.rock, z.piston));
	}
	static {
		this.oak_planks = e.add(new jx(`oak`));
	}
	static {
		this.spruce_planks = e.add(new jx(`spruce`));
	}
	static {
		this.birch_planks = e.add(new jx(`birch`));
	}
	static {
		this.jungle_planks = e.add(new jx(`jungle`));
	}
	static {
		this.acacia_planks = e.add(new jx(`acacia`));
	}
	static {
		this.dark_oak_planks = e.add(new jx(`dark_oak`));
	}
	static {
		this.oak_sapling = e.add(new Ux(`oak`));
	}
	static {
		this.spruce_sapling = e.add(new Ux(`spruce`));
	}
	static {
		this.birch_sapling = e.add(new Ux(`birch`));
	}
	static {
		this.jungle_sapling = e.add(new Ux(`jungle`));
	}
	static {
		this.acacia_sapling = e.add(new Ux(`acacia`));
	}
	static {
		this.dark_oak_sapling = e.add(new Ux(`dark_oak`));
	}
	static {
		this.bedrock = e.add(new Zb(`bedrock`, R.rock, z.stone));
	}
	static {
		this.water = e.add(new ame());
	}
	static {
		this.lava = e.add(new ime());
	}
	static {
		this.sand = e.add(new tb(`sand`));
	}
	static {
		this.red_sand = e.add(new tb(`red_sand`));
	}
	static {
		this.gravel = e.add(new Gpe());
	}
	static {
		this.gold_ore = e.add(new kx(`gold`));
	}
	static {
		this.iron_ore = e.add(new kx(`iron`));
	}
	static {
		this.coal_ore = e.add(new kx(`coal`));
	}
	static {
		this.diamond_ore = e.add(new kx(`diamond`));
	}
	static {
		this.emerald_ore = e.add(new kx(`emerald`));
	}
	static {
		this.lapis_ore = e.add(new kx(`lapis`));
	}
	static {
		this.redstone_ore = e.add(new kx(`redstone`));
	}
	static {
		this.hell_marble_ore = e.add(new kx(`hell_marble`));
	}
	static {
		this.infernium_ore = e.add(new kx(`infernium`));
	}
	static {
		this.oak_log = e.add(new Eg(`oak`));
	}
	static {
		this.spruce_log = e.add(new Eg(`spruce`));
	}
	static {
		this.birch_log = e.add(new Eg(`birch`));
	}
	static {
		this.jungle_log = e.add(new Eg(`jungle`));
	}
	static {
		this.acacia_log = e.add(new Eg(`acacia`));
	}
	static {
		this.dark_oak_log = e.add(new Eg(`dark_oak`));
	}
	static {
		this.stripped_oak_log = e.add(new Jx(`oak`));
	}
	static {
		this.stripped_spruce_log = e.add(new Jx(`spruce`));
	}
	static {
		this.stripped_birch_log = e.add(new Jx(`birch`));
	}
	static {
		this.stripped_jungle_log = e.add(new Jx(`jungle`));
	}
	static {
		this.stripped_acacia_log = e.add(new Jx(`acacia`));
	}
	static {
		this.stripped_dark_oak_log = e.add(new Jx(`dark_oak`));
	}
	static {
		this.stripped_oak_wood = e.add(new Yx(`oak`));
	}
	static {
		this.stripped_spruce_wood = e.add(new Yx(`spruce`));
	}
	static {
		this.stripped_birch_wood = e.add(new Yx(`birch`));
	}
	static {
		this.stripped_jungle_wood = e.add(new Yx(`jungle`));
	}
	static {
		this.stripped_acacia_wood = e.add(new Yx(`acacia`));
	}
	static {
		this.stripped_dark_oak_wood = e.add(new Yx(`dark_oak`));
	}
	static {
		this.oak_wood = e.add(new Zx(`oak`));
	}
	static {
		this.spruce_wood = e.add(new Zx(`spruce`));
	}
	static {
		this.birch_wood = e.add(new Zx(`birch`));
	}
	static {
		this.jungle_wood = e.add(new Zx(`jungle`));
	}
	static {
		this.acacia_wood = e.add(new Zx(`acacia`));
	}
	static {
		this.dark_oak_wood = e.add(new Zx(`dark_oak`));
	}
	static {
		this.oak_leaves = e.add(new Dg(`oak`));
	}
	static {
		this.spruce_leaves = e.add(new Dg(`spruce`));
	}
	static {
		this.birch_leaves = e.add(new Dg(`birch`));
	}
	static {
		this.jungle_leaves = e.add(new Dg(`jungle`));
	}
	static {
		this.acacia_leaves = e.add(new Dg(`acacia`));
	}
	static {
		this.dark_oak_leaves = e.add(new Dg(`dark_oak`));
	}
	static {
		this.sponge = e.add(new Epe(`sponge`, R.sponge, z.grass));
	}
	static {
		this.glass = e.add(new xx());
	}
	static {
		this.white_stained_glass = e.add(new xx(`white`));
	}
	static {
		this.orange_stained_glass = e.add(new xx(`orange`));
	}
	static {
		this.magenta_stained_glass = e.add(new xx(`magenta`));
	}
	static {
		this.light_blue_stained_glass = e.add(new xx(`light_blue`));
	}
	static {
		this.yellow_stained_glass = e.add(new xx(`yellow`));
	}
	static {
		this.lime_stained_glass = e.add(new xx(`lime`));
	}
	static {
		this.pink_stained_glass = e.add(new xx(`pink`));
	}
	static {
		this.gray_stained_glass = e.add(new xx(`gray`));
	}
	static {
		this.light_gray_stained_glass = e.add(new xx(`light_gray`));
	}
	static {
		this.cyan_stained_glass = e.add(new xx(`cyan`));
	}
	static {
		this.purple_stained_glass = e.add(new xx(`purple`));
	}
	static {
		this.blue_stained_glass = e.add(new xx(`blue`));
	}
	static {
		this.brown_stained_glass = e.add(new xx(`brown`));
	}
	static {
		this.green_stained_glass = e.add(new xx(`green`));
	}
	static {
		this.red_stained_glass = e.add(new xx(`red`));
	}
	static {
		this.black_stained_glass = e.add(new xx(`black`));
	}
	static {
		this.coal_block = e.add(new Zb(`coal_block`, R.iron, z.piston));
	}
	static {
		this.iron_block = e.add(new Zb(`iron_block`, R.iron, z.metal));
	}
	static {
		this.gold_block = e.add(new Zb(`gold_block`, R.iron, z.metal));
	}
	static {
		this.diamond_block = e.add(new Zb(`diamond_block`, R.iron, z.metal));
	}
	static {
		this.emerald_block = e.add(new Zb(`emerald_block`, R.iron, z.piston));
	}
	static {
		this.infernium_block = e.add(new Zb(`infernium_block`, R.iron, z.piston));
	}
	static {
		this.lapis_block = e.add(new Zb(`lapis_block`, R.iron, z.piston));
	}
	static {
		this.redstone_block = e.add(new Ome(`redstone_block`, R.iron, z.piston));
	}
	static {
		this.marble_block = e.add(new sme());
	}
	static {
		this.marble_pillar = e.add(new Zb(`marble_pillar`, R.rock, z.stone));
	}
	static {
		this.chiseled_marble_block = e.add(new ype());
	}
	static {
		this.smooth_marble = e.add(new Zb(`smooth_marble`, R.rock, z.stone));
	}
	static {
		this.sandstone = e.add(new Bx(`sandstone`));
	}
	static {
		this.chiseled_sandstone = e.add(new Bx(`chiseled_sandstone`));
	}
	static {
		this.smooth_sandstone = e.add(new Bx(`smooth_sandstone`));
	}
	static {
		this.cut_sandstone = e.add(new Bx(`cut_sandstone`));
	}
	static {
		this.red_sandstone = e.add(new Bx(`red_sandstone`));
	}
	static {
		this.chiseled_red_sandstone = e.add(new Bx(`chiseled_red_sandstone`));
	}
	static {
		this.smooth_red_sandstone = e.add(new Bx(`smooth_red_sandstone`));
	}
	static {
		this.cut_red_sandstone = e.add(new Bx(`cut_red_sandstone`));
	}
	static {
		this.note_block = e.add(new dme());
	}
	static {
		this.bookshelf = e.add(new fpe());
	}
	static {
		this.workbench = e.add(new mhe());
	}
	static {
		this.bricks = e.add(new Zb(`bricks`, R.rock, z.piston));
	}
	static {
		this.tnt = e.add(new ohe());
	}
	static {
		this.mossy_cobblestone = e.add(
			new Zb(`mossy_cobblestone`, R.rock, z.piston),
		);
	}
	static {
		this.obsidian = e.add(new Zb(`obsidian`, R.rock, z.piston));
	}
	static {
		this.cake = e.add(new mpe());
	}
	static {
		this.cobweb = e.add(new lhe());
	}
	static {
		this.furnace = e.add(new bx());
	}
	static {
		this.grass = e.add(new sb(`grass`));
	}
	static {
		this.dead_bush = e.add(new sb(`dead_bush`));
	}
	static {
		this.fern = e.add(new sb(`fern`));
	}
	static {
		this.white_wool = e.add(new Qx(`white`));
	}
	static {
		this.orange_wool = e.add(new Qx(`orange`));
	}
	static {
		this.magenta_wool = e.add(new Qx(`magenta`));
	}
	static {
		this.light_blue_wool = e.add(new Qx(`light_blue`));
	}
	static {
		this.yellow_wool = e.add(new Qx(`yellow`));
	}
	static {
		this.lime_wool = e.add(new Qx(`lime`));
	}
	static {
		this.pink_wool = e.add(new Qx(`pink`));
	}
	static {
		this.gray_wool = e.add(new Qx(`gray`));
	}
	static {
		this.light_gray_wool = e.add(new Qx(`light_gray`));
	}
	static {
		this.cyan_wool = e.add(new Qx(`cyan`));
	}
	static {
		this.purple_wool = e.add(new Qx(`purple`));
	}
	static {
		this.blue_wool = e.add(new Qx(`blue`));
	}
	static {
		this.brown_wool = e.add(new Qx(`brown`));
	}
	static {
		this.green_wool = e.add(new Qx(`green`));
	}
	static {
		this.red_wool = e.add(new Qx(`red`));
	}
	static {
		this.black_wool = e.add(new Qx(`black`));
	}
	static {
		this.poppy = e.add(new sb(`poppy`));
	}
	static {
		this.dandelion = e.add(new sb(`dandelion`));
	}
	static {
		this.blue_orchid = e.add(new sb(`blue_orchid`));
	}
	static {
		this.allium = e.add(new sb(`allium`));
	}
	static {
		this.azure_bluet = e.add(new sb(`azure_bluet`));
	}
	static {
		this.red_tulip = e.add(new sb(`red_tulip`));
	}
	static {
		this.orange_tulip = e.add(new sb(`orange_tulip`));
	}
	static {
		this.white_tulip = e.add(new sb(`white_tulip`));
	}
	static {
		this.pink_tulip = e.add(new sb(`pink_tulip`));
	}
	static {
		this.oxeye_daisy = e.add(new sb(`oxeye_daisy`));
	}
	static {
		this.red_mushroom = e.add(new ume(`red_mushroom`));
	}
	static {
		this.brown_mushroom = e.add(new ume(`brown_mushroom`));
	}
	static {
		this.ice = e.add(new Qpe());
	}
	static {
		this.packed_ice = e.add(new pme());
	}
	static {
		this.snow_block = e.add(new $me());
	}
	static {
		this.clay = e.add(new wpe());
	}
	static {
		this.jukebox = e.add(new $pe());
	}
	static {
		this.pumpkin = e.add(new xme());
	}
	static {
		this.carved_pumpkin = e.add(new _pe());
	}
	static {
		this.jack_o_lantern = e.add(new Zb(`jack_o_lantern`, R.gourd, z.wood));
	}
	static {
		this.hellstone = e.add(new Jpe());
	}
	static {
		this.soul_sand = e.add(new ehe());
	}
	static {
		this.glowstone = e.add(new Upe());
	}
	static {
		this.melon = e.add(new cme());
	}
	static {
		this.fire = e.add(new hx());
	}
	static {
		this.soul_fire = e.add(new hx(`soul_fire`));
	}
	static {
		this.slime_block = e.add(new Zme());
	}
	static {
		this.hay_block = e.add(new Tg(`hay_block`, R.grass, z.grass));
	}
	static {
		this.terracotta = e.add(new Cx());
	}
	static {
		this.white_terracotta = e.add(new Cx(`white`));
	}
	static {
		this.orange_terracotta = e.add(new Cx(`orange`));
	}
	static {
		this.magenta_terracotta = e.add(new Cx(`magenta`));
	}
	static {
		this.light_blue_terracotta = e.add(new Cx(`light_blue`));
	}
	static {
		this.yellow_terracotta = e.add(new Cx(`yellow`));
	}
	static {
		this.lime_terracotta = e.add(new Cx(`lime`));
	}
	static {
		this.pink_terracotta = e.add(new Cx(`pink`));
	}
	static {
		this.gray_terracotta = e.add(new Cx(`gray`));
	}
	static {
		this.light_gray_terracotta = e.add(new Cx(`light_gray`));
	}
	static {
		this.cyan_terracotta = e.add(new Cx(`cyan`));
	}
	static {
		this.purple_terracotta = e.add(new Cx(`purple`));
	}
	static {
		this.blue_terracotta = e.add(new Cx(`blue`));
	}
	static {
		this.brown_terracotta = e.add(new Cx(`brown`));
	}
	static {
		this.green_terracotta = e.add(new Cx(`green`));
	}
	static {
		this.red_terracotta = e.add(new Cx(`red`));
	}
	static {
		this.black_terracotta = e.add(new Cx(`black`));
	}
	static {
		this.white_concrete = e.add(new Yb(`white`));
	}
	static {
		this.orange_concrete = e.add(new Yb(`orange`));
	}
	static {
		this.magenta_concrete = e.add(new Yb(`magenta`));
	}
	static {
		this.light_blue_concrete = e.add(new Yb(`light_blue`));
	}
	static {
		this.yellow_concrete = e.add(new Yb(`yellow`));
	}
	static {
		this.lime_concrete = e.add(new Yb(`lime`));
	}
	static {
		this.pink_concrete = e.add(new Yb(`pink`));
	}
	static {
		this.gray_concrete = e.add(new Yb(`gray`));
	}
	static {
		this.light_gray_concrete = e.add(new Yb(`light_gray`));
	}
	static {
		this.cyan_concrete = e.add(new Yb(`cyan`));
	}
	static {
		this.purple_concrete = e.add(new Yb(`purple`));
	}
	static {
		this.blue_concrete = e.add(new Yb(`blue`));
	}
	static {
		this.brown_concrete = e.add(new Yb(`brown`));
	}
	static {
		this.green_concrete = e.add(new Yb(`green`));
	}
	static {
		this.red_concrete = e.add(new Yb(`red`));
	}
	static {
		this.black_concrete = e.add(new Yb(`black`));
	}
	static {
		this.stone_bricks = e.add(new Zb(`stone_bricks`, R.rock, z.piston));
	}
	static {
		this.smooth_stone = e.add(new Zb(`smooth_stone`, R.rock, z.piston));
	}
	static {
		this.mossy_stone_bricks = e.add(
			new Zb(`mossy_stone_bricks`, R.rock, z.piston),
		);
	}
	static {
		this.cracked_stone_bricks = e.add(
			new Zb(`cracked_stone_bricks`, R.rock, z.piston),
		);
	}
	static {
		this.chiseled_stone_bricks = e.add(
			new Zb(`chiseled_stone_bricks`, R.rock, z.piston),
		);
	}
	static {
		this.brown_mushroom_block = e.add(new Tx(`brown`));
	}
	static {
		this.red_mushroom_block = e.add(new Tx(`red`));
	}
	static {
		this.stem_mushroom_block = e.add(new Tx(`stem`));
	}
	static {
		this.hell_bricks = e.add(new Zb(`hell_bricks`, R.rock, z.stone));
	}
	static {
		this.hell_fungus_block = e.add(
			new Zb(`hell_fungus_block`, R.rock, z.stone),
		);
	}
	static {
		this.red_hell_bricks = e.add(new Zb(`red_hell_bricks`, R.rock, z.stone));
	}
	static {
		this.chiseled_hell_bricks = e.add(
			new Zb(`chiseled_hell_bricks`, R.rock, z.stone),
		);
	}
	static {
		this.cracked_hell_bricks = e.add(
			new Zb(`cracked_hell_bricks`, R.rock, z.stone),
		);
	}
	static {
		this.marble_bricks = e.add(new Zb(`marble_bricks`, R.rock, z.stone));
	}
	static {
		this.aquastone = e.add(new Zb(`aquastone`, R.rock, z.stone));
	}
	static {
		this.aquastone_bricks = e.add(new Zb(`aquastone_bricks`, R.rock, z.stone));
	}
	static {
		this.dark_aquastone = e.add(new Zb(`dark_aquastone`, R.rock, z.stone));
	}
	static {
		this.end_stone = e.add(new Zb(`end_stone`, R.rock, z.stone));
	}
	static {
		this.end_stone_bricks = e.add(new Zb(`end_stone_bricks`, R.rock, z.stone));
	}
	static {
		this.stone_slab = e.add(new em(`stone`, R.slab, z.stone));
	}
	static {
		this.stone_brick_slab = e.add(
			new em(`stone_brick`, R.slab, z.stone, `stone_bricks`),
		);
	}
	static {
		this.smooth_stone_slab = e.add(new em(`smooth_stone`, R.slab, z.stone));
	}
	static {
		this.marble_slab = e.add(new em(`marble`, R.slab, z.stone, `marble_block`));
	}
	static {
		this.oak_slab = e.add(new em(`oak`, R.slab, z.wood, `oak_planks`));
	}
	static {
		this.spruce_slab = e.add(new em(`spruce`, R.slab, z.wood, `spruce_planks`));
	}
	static {
		this.birch_slab = e.add(new em(`birch`, R.slab, z.wood, `birch_planks`));
	}
	static {
		this.jungle_slab = e.add(new em(`jungle`, R.slab, z.wood, `jungle_planks`));
	}
	static {
		this.acacia_slab = e.add(new em(`acacia`, R.slab, z.wood, `acacia_planks`));
	}
	static {
		this.dark_oak_slab = e.add(
			new em(`dark_oak`, R.slab, z.wood, `dark_oak_planks`),
		);
	}
	static {
		this.cobblestone_slab = e.add(new em(`cobblestone`, R.slab, z.stone));
	}
	static {
		this.brick_slab = e.add(new em(`brick`, R.slab, z.stone, `bricks`));
	}
	static {
		this.sandstone_slab = e.add(new em(`sandstone`, R.slab, z.stone));
	}
	static {
		this.red_sandstone_slab = e.add(new em(`red_sandstone`, R.slab, z.stone));
	}
	static {
		this.granite_slab = e.add(new em(`granite`, R.slab, z.stone));
	}
	static {
		this.diorite_slab = e.add(new em(`diorite`, R.slab, z.stone));
	}
	static {
		this.andesite_slab = e.add(new em(`andesite`, R.slab, z.stone));
	}
	static {
		this.polished_granite_slab = e.add(
			new em(`polished_granite`, R.slab, z.stone),
		);
	}
	static {
		this.polished_diorite_slab = e.add(
			new em(`polished_diorite`, R.slab, z.stone),
		);
	}
	static {
		this.polished_andesite_slab = e.add(
			new em(`polished_andesite`, R.slab, z.stone),
		);
	}
	static {
		this.mossy_stone_brick_slab = e.add(
			new em(`mossy_stone_brick`, R.slab, z.stone, `mossy_stone_bricks`),
		);
	}
	static {
		this.mossy_cobblestone_slab = e.add(
			new em(`mossy_cobblestone`, R.slab, z.stone),
		);
	}
	static {
		this.end_stone_brick_slab = e.add(
			new em(`end_stone_brick`, R.slab, z.stone, `end_stone_bricks`),
		);
	}
	static {
		this.smooth_sandstone_slab = e.add(
			new em(`smooth_sandstone`, R.slab, z.stone),
		);
	}
	static {
		this.smooth_red_sandstone_slab = e.add(
			new em(`smooth_red_sandstone`, R.slab, z.stone),
		);
	}
	static {
		this.cut_sandstone_slab = e.add(new em(`cut_sandstone`, R.slab, z.stone));
	}
	static {
		this.cut_red_sandstone_slab = e.add(
			new em(`cut_red_sandstone`, R.slab, z.stone),
		);
	}
	static {
		this.smooth_marble_slab = e.add(new em(`smooth_marble`, R.slab, z.stone));
	}
	static {
		this.hell_brick_slab = e.add(
			new em(`hell_brick`, R.slab, z.stone, `hell_bricks`),
		);
	}
	static {
		this.red_hell_brick_slab = e.add(
			new em(`red_hell_brick`, R.slab, z.stone, `red_hell_bricks`),
		);
	}
	static {
		this.purpur_slab = e.add(new em(`purpur`, R.slab, z.stone, `purpur_block`));
	}
	static {
		this.aquastone_slab = e.add(new em(`aquastone`, R.slab, z.stone));
	}
	static {
		this.aquastone_brick_slab = e.add(
			new em(`aquastone_brick`, R.slab, z.stone, `aquastone_bricks`),
		);
	}
	static {
		this.dark_aquastone_slab = e.add(new em(`dark_aquastone`, R.slab, z.stone));
	}
	static {
		this.blackstone_slab = e.add(new em(`blackstone`, R.slab, z.stone));
	}
	static {
		this.polished_blackstone_slab = e.add(
			new em(`polished_blackstone`, R.slab, z.stone),
		);
	}
	static {
		this.polished_blackstone_brick_slab = e.add(
			new em(
				`polished_blackstone_brick`,
				R.slab,
				z.stone,
				`polished_blackstone_bricks`,
			),
		);
	}
	static {
		this.crimson_slab = e.add(
			new em(`crimson`, R.slab, z.wood, `crimson_planks`),
		);
	}
	static {
		this.warped_slab = e.add(new em(`warped`, R.slab, z.wood, `warped_planks`));
	}
	static {
		this.oak_stairs = e.add(new nm(`oak`, R.slab, z.wood));
	}
	static {
		this.spruce_stairs = e.add(new nm(`spruce`, R.slab, z.wood));
	}
	static {
		this.birch_stairs = e.add(new nm(`birch`, R.slab, z.wood));
	}
	static {
		this.jungle_stairs = e.add(new nm(`jungle`, R.slab, z.wood));
	}
	static {
		this.acacia_stairs = e.add(new nm(`acacia`, R.slab, z.wood));
	}
	static {
		this.dark_oak_stairs = e.add(new nm(`dark_oak`, R.slab, z.wood));
	}
	static {
		this.stone_stairs = e.add(new nm(`stone`, R.slab, z.stone));
	}
	static {
		this.cobblestone_stairs = e.add(new nm(`cobblestone`, R.slab, z.stone));
	}
	static {
		this.brick_stairs = e.add(new nm(`brick`, R.slab, z.stone));
	}
	static {
		this.stone_brick_stairs = e.add(new nm(`stone_brick`, R.slab, z.stone));
	}
	static {
		this.hell_brick_stairs = e.add(new nm(`hell_brick`, R.slab, z.stone));
	}
	static {
		this.sandstone_stairs = e.add(new nm(`sandstone`, R.slab, z.stone));
	}
	static {
		this.smooth_sandstone_stairs = e.add(
			new nm(`smooth_sandstone`, R.slab, z.stone),
		);
	}
	static {
		this.red_sandstone_stairs = e.add(new nm(`red_sandstone`, R.slab, z.stone));
	}
	static {
		this.smooth_red_sandstone_stairs = e.add(
			new nm(`smooth_red_sandstone`, R.slab, z.stone),
		);
	}
	static {
		this.marble_stairs = e.add(new nm(`marble`, R.slab, z.stone));
	}
	static {
		this.smooth_marble_stairs = e.add(new nm(`smooth_marble`, R.slab, z.stone));
	}
	static {
		this.andesite_stairs = e.add(new nm(`andesite`, R.slab, z.stone));
	}
	static {
		this.diorite_stairs = e.add(new nm(`diorite`, R.slab, z.stone));
	}
	static {
		this.granite_stairs = e.add(new nm(`granite`, R.slab, z.stone));
	}
	static {
		this.polished_andesite_stairs = e.add(
			new nm(`polished_andesite`, R.slab, z.stone),
		);
	}
	static {
		this.polished_diorite_stairs = e.add(
			new nm(`polished_diorite`, R.slab, z.stone),
		);
	}
	static {
		this.polished_granite_stairs = e.add(
			new nm(`polished_granite`, R.slab, z.stone),
		);
	}
	static {
		this.end_stone_brick_stairs = e.add(
			new nm(`end_stone_brick`, R.slab, z.stone),
		);
	}
	static {
		this.aquastone_stairs = e.add(new nm(`aquastone`, R.slab, z.stone));
	}
	static {
		this.aquastone_brick_stairs = e.add(
			new nm(`aquastone_brick`, R.slab, z.stone),
		);
	}
	static {
		this.dark_aquastone_stairs = e.add(
			new nm(`dark_aquastone`, R.slab, z.stone),
		);
	}
	static {
		this.mossy_cobblestone_stairs = e.add(
			new nm(`mossy_cobblestone`, R.slab, z.stone),
		);
	}
	static {
		this.mossy_stone_brick_stairs = e.add(
			new nm(`mossy_stone_brick`, R.slab, z.stone),
		);
	}
	static {
		this.purpur_stairs = e.add(new nm(`purpur`, R.slab, z.stone));
	}
	static {
		this.red_hell_brick_stairs = e.add(
			new nm(`red_hell_brick`, R.slab, z.stone),
		);
	}
	static {
		this.blackstone_stairs = e.add(new nm(`blackstone`, R.slab, z.stone));
	}
	static {
		this.polished_blackstone_stairs = e.add(
			new nm(`polished_blackstone`, R.slab, z.stone),
		);
	}
	static {
		this.polished_blackstone_brick_stairs = e.add(
			new nm(`polished_blackstone_brick`, R.slab, z.stone),
		);
	}
	static {
		this.crimson_stairs = e.add(new nm(`crimson`, R.slab, z.wood));
	}
	static {
		this.warped_stairs = e.add(new nm(`warped`, R.slab, z.wood));
	}
	static {
		this.cactus = e.add(new ppe());
	}
	static {
		this.ladder = e.add(new eme());
	}
	static {
		this.iron_ladder = e.add(new eme(`iron_ladder`));
	}
	static {
		this.vine = e.add(new che());
	}
	static {
		this.sea_lantern = e.add(new Zb(`sea_lantern`, R.rock, z.glass));
	}
	static {
		this.command_block = e.add(new Jb());
	}
	static {
		this.oak_door = e.add(new Qp(`oak_door`, z.wood));
	}
	static {
		this.spruce_door = e.add(new Qp(`spruce_door`, z.wood));
	}
	static {
		this.birch_door = e.add(new Qp(`birch_door`, z.wood));
	}
	static {
		this.jungle_door = e.add(new Qp(`jungle_door`, z.wood));
	}
	static {
		this.acacia_door = e.add(new Qp(`acacia_door`, z.wood));
	}
	static {
		this.dark_oak_door = e.add(new Qp(`dark_oak_door`, z.wood));
	}
	static {
		this.iron_door = e.add(new Qp(`iron_door`, z.metal));
	}
	static {
		this.white_carpet = e.add(new Ib(`white`));
	}
	static {
		this.orange_carpet = e.add(new Ib(`orange`));
	}
	static {
		this.magenta_carpet = e.add(new Ib(`magenta`));
	}
	static {
		this.light_blue_carpet = e.add(new Ib(`light_blue`));
	}
	static {
		this.yellow_carpet = e.add(new Ib(`yellow`));
	}
	static {
		this.lime_carpet = e.add(new Ib(`lime`));
	}
	static {
		this.pink_carpet = e.add(new Ib(`pink`));
	}
	static {
		this.gray_carpet = e.add(new Ib(`gray`));
	}
	static {
		this.light_gray_carpet = e.add(new Ib(`light_gray`));
	}
	static {
		this.cyan_carpet = e.add(new Ib(`cyan`));
	}
	static {
		this.purple_carpet = e.add(new Ib(`purple`));
	}
	static {
		this.blue_carpet = e.add(new Ib(`blue`));
	}
	static {
		this.brown_carpet = e.add(new Ib(`brown`));
	}
	static {
		this.green_carpet = e.add(new Ib(`green`));
	}
	static {
		this.red_carpet = e.add(new Ib(`red`));
	}
	static {
		this.black_carpet = e.add(new Ib(`black`));
	}
	static {
		this.muck = e.add(new lme());
	}
	static {
		this.snow = e.add(new Qme());
	}
	static {
		this.enchanting_table = e.add(new Rpe());
	}
	static {
		this.chest = e.add(new Gb());
	}
	static {
		this.ender_chest = e.add(new zpe());
	}
	static {
		this.barrel = e.add(new cpe());
	}
	static {
		this.backpack = e.add(new _b(`backpack`));
	}
	static {
		this.iron_backpack = e.add(new _b(`iron_backpack`));
	}
	static {
		this.gold_backpack = e.add(new _b(`gold_backpack`));
	}
	static {
		this.diamond_backpack = e.add(new _b(`diamond_backpack`));
	}
	static {
		this.infernium_backpack = e.add(new _b(`infernium_backpack`));
	}
	static {
		this.skystone = e.add(new Zb(`skystone`, R.rock, z.stone));
	}
	static {
		this.mossy_skystone = e.add(new Zb(`mossy_skystone`, R.rock, z.stone));
	}
	static {
		this.skystone_bricks = e.add(new Zb(`skystone_bricks`, R.rock, z.stone));
	}
	static {
		this.aether_dirt = e.add(new Zb(`aether_dirt`, R.ground, z.gravel));
	}
	static {
		this.aether_grass_block = e.add(new tpe());
	}
	static {
		this.cloudwood_log = e.add(new Eg(`cloudwood`));
	}
	static {
		this.cloudwood_planks = e.add(new jx(`cloudwood`));
	}
	static {
		this.cloudwood_leaves = e.add(new ab(!1));
	}
	static {
		this.gilded_cloudwood_leaves = e.add(new ab(!0));
	}
	static {
		this.cloudwood_sapling = e.add(new Ux(`cloudwood`));
	}
	static {
		this.lumen_ore = e.add(new kx(`lumen`));
	}
	static {
		this.azurite_ore = e.add(new kx(`azurite`));
	}
	static {
		this.levium_ore = e.add(new npe());
	}
	static {
		this.frostrock = e.add(new rpe());
	}
	static {
		this.slipsand = e.add(new ipe());
	}
	static {
		this.bounce_cloud = e.add(new ob(`bounce_cloud`, !0));
	}
	static {
		this.sunset_cloud = e.add(new ob(`sunset_cloud`, !1));
	}
	static {
		this.skybloom = e.add(new sb(`skybloom`));
	}
	static {
		this.duskbell = e.add(new sb(`duskbell`));
	}
	static {
		this.sky_altar = e.add(new ape());
	}
	static {
		this.carved_skystone = e.add(new Zb(`carved_skystone`, R.rock, z.stone));
	}
	static {
		this.locked_carved_skystone = e.add(new Fv(`sentinel`));
	}
	static {
		this.storm_brick = e.add(new Zb(`storm_brick`, R.rock, z.stone));
	}
	static {
		this.locked_storm_brick = e.add(new Fv(`storm`));
	}
	static {
		this.sunstone_brick = e.add(new Zb(`sunstone_brick`, R.rock, z.stone));
	}
	static {
		this.locked_sunstone_brick = e.add(new Fv(`sun`));
	}
	static {
		this.sentinel_vault = e.add(new Pv(`sentinel`));
	}
	static {
		this.storm_vault = e.add(new Pv(`storm`));
	}
	static {
		this.sun_vault = e.add(new Pv(`sun`));
	}
	static {
		this.sentinel_altar = e.add(new Nv(`sentinel`));
	}
	static {
		this.storm_altar = e.add(new Nv(`storm`));
	}
	static {
		this.sun_altar = e.add(new Nv(`sun`));
	}
	static {
		this.acacia_sign = e.add(new qx(`acacia`));
	}
	static {
		this.birch_sign = e.add(new qx(`birch`));
	}
	static {
		this.dark_oak_sign = e.add(new qx(`dark_oak`));
	}
	static {
		this.jungle_sign = e.add(new qx(`jungle`));
	}
	static {
		this.oak_sign = e.add(new qx(`oak`));
	}
	static {
		this.spruce_sign = e.add(new qx(`spruce`));
	}
	static {
		this.acacia_wall_sign = e.add(new Xx(`acacia`));
	}
	static {
		this.birch_wall_sign = e.add(new Xx(`birch`));
	}
	static {
		this.dark_oak_wall_sign = e.add(new Xx(`dark_oak`));
	}
	static {
		this.jungle_wall_sign = e.add(new Xx(`jungle`));
	}
	static {
		this.oak_wall_sign = e.add(new Xx(`oak`));
	}
	static {
		this.spruce_wall_sign = e.add(new Xx(`spruce`));
	}
	static {
		this.player_head = e.add(new Yme());
	}
	static {
		this.player_wall_head = e.add(new Xme());
	}
	static {
		this.sticky_piston = e.add(new wb(`sticky_piston`, !0));
	}
	static {
		this.piston = e.add(new wb(`piston`, !1));
	}
	static {
		this.piston_head = e.add(new spe(`piston_head`));
	}
	static {
		this.moving_piston = e.add(new mme(`moving_piston`));
	}
	static {
		this.barrier = e.add(new upe());
	}
	static {
		this.farmland = e.add(new Vpe());
	}
	static {
		this.wheat = e.add(new Ab(`wheat`));
	}
	static {
		this.carrots = e.add(new hpe(`carrots`));
	}
	static {
		this.potatoes = e.add(new gme(`potatoes`));
	}
	static {
		this.hell_fungus = e.add(new Kpe(`hell_fungus`));
	}
	static {
		this.redstone_wire = e.add(new Lme());
	}
	static {
		this.lever = e.add(new nme());
	}
	static {
		this.stone_button = e.add(new Nb());
	}
	static {
		this.oak_button = e.add(new Pb(`oak`));
	}
	static {
		this.spruce_button = e.add(new Pb(`spruce`));
	}
	static {
		this.birch_button = e.add(new Pb(`birch`));
	}
	static {
		this.jungle_button = e.add(new Pb(`jungle`));
	}
	static {
		this.acacia_button = e.add(new Pb(`acacia`));
	}
	static {
		this.dark_oak_button = e.add(new Pb(`dark_oak`));
	}
	static {
		this.crimson_button = e.add(new Pb(`crimson`));
	}
	static {
		this.warped_button = e.add(new Pb(`warped`));
	}
	static {
		this.polished_blackstone_button = e.add(
			new Nb(`polished_blackstone_button`),
		);
	}
	static {
		this.torch = e.add(new s_(`torch`));
	}
	static {
		this.wall_torch = e.add(new Rx(`wall_torch`));
	}
	static {
		this.soul_torch = e.add(new s_(`soul_torch`));
	}
	static {
		this.soul_wall_torch = e.add(new Rx(`soul_wall_torch`));
	}
	static {
		this.redstone_torch = e.add(new Lx());
	}
	static {
		this.redstone_wall_torch = e.add(new Ime());
	}
	static {
		this.repeater = e.add(new Mme());
	}
	static {
		this.comparator = e.add(new Ame());
	}
	static {
		this.redstone_lamp = e.add(new jme());
	}
	static {
		this.observer = e.add(new fme());
	}
	static {
		this.target = e.add(new ahe());
	}
	static {
		this.stone_pressure_plate = e.add(
			new Nx(`stone`, R.rock, Mx.MOBS, z.stone),
		);
	}
	static {
		this.oak_pressure_plate = e.add(
			new Nx(`oak`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.spruce_pressure_plate = e.add(
			new Nx(`spruce`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.birch_pressure_plate = e.add(
			new Nx(`birch`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.jungle_pressure_plate = e.add(
			new Nx(`jungle`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.acacia_pressure_plate = e.add(
			new Nx(`acacia`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.dark_oak_pressure_plate = e.add(
			new Nx(`dark_oak`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.crimson_pressure_plate = e.add(
			new Nx(`crimson`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.warped_pressure_plate = e.add(
			new Nx(`warped`, R.wood, Mx.EVERYTHING, z.wood),
		);
	}
	static {
		this.polished_blackstone_pressure_plate = e.add(
			new Nx(`polished_blackstone`, R.rock, Mx.MOBS, z.stone),
		);
	}
	static {
		this.light_weighted_pressure_plate = e.add(
			new bme(`light_weighted_pressure_plate`, 15),
		);
	}
	static {
		this.heavy_weighted_pressure_plate = e.add(
			new bme(`heavy_weighted_pressure_plate`, 150),
		);
	}
	static {
		this.oak_fence = e.add(new om(`oak`));
	}
	static {
		this.spruce_fence = e.add(new om(`spruce`));
	}
	static {
		this.birch_fence = e.add(new om(`birch`));
	}
	static {
		this.jungle_fence = e.add(new om(`jungle`));
	}
	static {
		this.acacia_fence = e.add(new om(`acacia`));
	}
	static {
		this.dark_oak_fence = e.add(new om(`dark_oak`));
	}
	static {
		this.hell_brick_fence = e.add(new om(`hell_brick`));
	}
	static {
		this.crimson_fence = e.add(new om(`crimson`));
	}
	static {
		this.warped_fence = e.add(new om(`warped`));
	}
	static {
		this.oak_fence_gate = e.add(new am(`oak`));
	}
	static {
		this.spruce_fence_gate = e.add(new am(`spruce`));
	}
	static {
		this.birch_fence_gate = e.add(new am(`birch`));
	}
	static {
		this.jungle_fence_gate = e.add(new am(`jungle`));
	}
	static {
		this.acacia_fence_gate = e.add(new am(`acacia`));
	}
	static {
		this.dark_oak_fence_gate = e.add(new am(`dark_oak`));
	}
	static {
		this.crimson_fence_gate = e.add(new am(`crimson`));
	}
	static {
		this.warped_fence_gate = e.add(new am(`warped`));
	}
	static {
		this.andesite_wall = e.add(new cm(`andesite`));
	}
	static {
		this.blackstone_wall = e.add(new cm(`blackstone`));
	}
	static {
		this.polished_blackstone_wall = e.add(new cm(`polished_blackstone`));
	}
	static {
		this.polished_blackstone_brick_wall = e.add(
			new cm(`polished_blackstone_brick`),
		);
	}
	static {
		this.brick_wall = e.add(new cm(`brick`));
	}
	static {
		this.cobblestone_wall = e.add(new cm(`cobblestone`));
	}
	static {
		this.diorite_wall = e.add(new cm(`diorite`));
	}
	static {
		this.end_stone_brick_wall = e.add(new cm(`end_stone_brick`));
	}
	static {
		this.granite_wall = e.add(new cm(`granite`));
	}
	static {
		this.mossy_cobblestone_wall = e.add(new cm(`mossy_cobblestone`));
	}
	static {
		this.mossy_stone_brick_wall = e.add(new cm(`mossy_stone_brick`));
	}
	static {
		this.hell_brick_wall = e.add(new cm(`hell_brick`));
	}
	static {
		this.red_hell_brick_wall = e.add(new cm(`red_hell_brick`));
	}
	static {
		this.sandstone_wall = e.add(new cm(`sandstone`));
	}
	static {
		this.stone_brick_wall = e.add(new cm(`stone_brick`));
	}
	static {
		this.red_sandstone_wall = e.add(new cm(`red_sandstone`));
	}
	static {
		this.aquastone_wall = e.add(new cm(`aquastone`));
	}
	static {
		this.iron_bars = e.add(new Ax(`iron_bars`, !0));
	}
	static {
		this.glass_pane = e.add(new Ax(`clear`, !1));
	}
	static {
		this.white_stained_glass_pane = e.add(new Ax(`white`, !1));
	}
	static {
		this.orange_stained_glass_pane = e.add(new Ax(`orange`, !1));
	}
	static {
		this.magenta_stained_glass_pane = e.add(new Ax(`magenta`, !1));
	}
	static {
		this.light_blue_stained_glass_pane = e.add(new Ax(`light_blue`, !1));
	}
	static {
		this.yellow_stained_glass_pane = e.add(new Ax(`yellow`, !1));
	}
	static {
		this.lime_stained_glass_pane = e.add(new Ax(`lime`, !1));
	}
	static {
		this.pink_stained_glass_pane = e.add(new Ax(`pink`, !1));
	}
	static {
		this.gray_stained_glass_pane = e.add(new Ax(`gray`, !1));
	}
	static {
		this.light_gray_stained_glass_pane = e.add(new Ax(`light_gray`, !1));
	}
	static {
		this.cyan_stained_glass_pane = e.add(new Ax(`cyan`, !1));
	}
	static {
		this.purple_stained_glass_pane = e.add(new Ax(`purple`, !1));
	}
	static {
		this.blue_stained_glass_pane = e.add(new Ax(`blue`, !1));
	}
	static {
		this.brown_stained_glass_pane = e.add(new Ax(`brown`, !1));
	}
	static {
		this.green_stained_glass_pane = e.add(new Ax(`green`, !1));
	}
	static {
		this.red_stained_glass_pane = e.add(new Ax(`red`, !1));
	}
	static {
		this.black_stained_glass_pane = e.add(new Ax(`black`, !1));
	}
	static {
		this.pumpkin_stem = e.add(new the(`pumpkin_stem`, e.pumpkin));
	}
	static {
		this.melon_stem = e.add(new the(`melon_stem`, e.melon));
	}
	static {
		this.attached_pumpkin_stem = e.add(
			new cb(`attached_pumpkin_stem`, e.pumpkin),
		);
	}
	static {
		this.attached_melon_stem = e.add(new cb(`attached_melon_stem`, e.melon));
	}
	static {
		this.brewing_stand = e.add(new Vb());
	}
	static {
		this.cauldron = e.add(new Hb(`cauldron`));
	}
	static {
		this.water_cauldron = e.add(new Hb(`water_cauldron`));
	}
	static {
		this.oak_trapdoor = e.add(
			new sm(`oak_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.spruce_trapdoor = e.add(
			new sm(`spruce_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.birch_trapdoor = e.add(
			new sm(`birch_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.jungle_trapdoor = e.add(
			new sm(`jungle_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.acacia_trapdoor = e.add(
			new sm(`acacia_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.dark_oak_trapdoor = e.add(
			new sm(`dark_oak_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.iron_trapdoor = e.add(
			new sm(`iron_trapdoor`, R.solidTransparent, z.metal),
		);
	}
	static {
		this.lily_pad = e.add(new rme(`lily_pad`));
	}
	static {
		this.dragon_egg = e.add(new Npe(`dragon_egg`));
	}
	static {
		this.anvil = e.add(new eb());
	}
	static {
		this.dispenser = e.add(new sx());
	}
	static {
		this.dropper = e.add(new Fpe());
	}
	static {
		this.hopper = e.add(new Xpe());
	}
	static {
		this.white_bed = e.add(new Xm(`white_bed`));
	}
	static {
		this.orange_bed = e.add(new Xm(`orange_bed`));
	}
	static {
		this.magenta_bed = e.add(new Xm(`magenta_bed`));
	}
	static {
		this.light_blue_bed = e.add(new Xm(`light_blue_bed`));
	}
	static {
		this.yellow_bed = e.add(new Xm(`yellow_bed`));
	}
	static {
		this.lime_bed = e.add(new Xm(`lime_bed`));
	}
	static {
		this.pink_bed = e.add(new Xm(`pink_bed`));
	}
	static {
		this.gray_bed = e.add(new Xm(`gray_bed`));
	}
	static {
		this.light_gray_bed = e.add(new Xm(`light_gray_bed`));
	}
	static {
		this.cyan_bed = e.add(new Xm(`cyan_bed`));
	}
	static {
		this.purple_bed = e.add(new Xm(`purple_bed`));
	}
	static {
		this.blue_bed = e.add(new Xm(`blue_bed`));
	}
	static {
		this.brown_bed = e.add(new Xm(`brown_bed`));
	}
	static {
		this.green_bed = e.add(new Xm(`green_bed`));
	}
	static {
		this.red_bed = e.add(new Xm(`red_bed`));
	}
	static {
		this.black_bed = e.add(new Xm(`black_bed`));
	}
	static {
		this.reeds = e.add(new Rme());
	}
	static {
		this.bone_block = e.add(new Tg(`bone_block`, R.rock, z.stone));
	}
	static {
		this.hell_portal = e.add(new qpe());
	}
	static {
		this.aether_portal = e.add(new Gy());
	}
	static {
		this.cloud_block = e.add(new bpe());
	}
	static {
		this.blackstone = e.add(new Zb(`blackstone`, R.rock, z.stone));
	}
	static {
		this.polished_blackstone = e.add(
			new Zb(`polished_blackstone`, R.rock, z.stone),
		);
	}
	static {
		this.polished_blackstone_bricks = e.add(
			new Zb(`polished_blackstone_bricks`, R.rock, z.stone),
		);
	}
	static {
		this.cracked_polished_blackstone_bricks = e.add(
			new Zb(`cracked_polished_blackstone_bricks`, R.rock, z.stone),
		);
	}
	static {
		this.chiseled_polished_blackstone = e.add(
			new Zb(`chiseled_polished_blackstone`, R.rock, z.stone),
		);
	}
	static {
		this.gilded_blackstone = e.add(
			new Zb(`gilded_blackstone`, R.rock, z.stone),
		);
	}
	static {
		this.basalt = e.add(new Tg(`basalt`, R.rock, z.stone));
	}
	static {
		this.polished_basalt = e.add(new Tg(`polished_basalt`, R.rock, z.stone));
	}
	static {
		this.soul_soil = e.add(new Zb(`soul_soil`, R.ground, z.sand));
	}
	static {
		this.crying_obsidian = e.add(new Zb(`crying_obsidian`, R.rock, z.stone));
	}
	static {
		this.magma_block = e.add(new ome());
	}
	static {
		this.campfire = e.add(new Fb(`campfire`, 1));
	}
	static {
		this.soul_campfire = e.add(new Fb(`soul_campfire`, 2));
	}
	static {
		this.lantern = e.add(new tme(`lantern`));
	}
	static {
		this.soul_lantern = e.add(new tme(`soul_lantern`));
	}
	static {
		this.shroomlight = e.add(new Zb(`shroomlight`, R.grass, z.grass));
	}
	static {
		this.lodestone = e.add(new Zb(`lodestone`, R.iron, z.stone));
	}
	static {
		this.hell_gold_ore = e.add(new kx(`hell_gold`));
	}
	static {
		this.crimson_stem = e.add(new Tg(`crimson_stem`, R.wood, z.wood));
	}
	static {
		this.warped_stem = e.add(new Tg(`warped_stem`, R.wood, z.wood));
	}
	static {
		this.stripped_crimson_stem = e.add(
			new Tg(`stripped_crimson_stem`, R.wood, z.wood),
		);
	}
	static {
		this.stripped_warped_stem = e.add(
			new Tg(`stripped_warped_stem`, R.wood, z.wood),
		);
	}
	static {
		this.crimson_hyphae = e.add(new Tg(`crimson_hyphae`, R.wood, z.wood));
	}
	static {
		this.warped_hyphae = e.add(new Tg(`warped_hyphae`, R.wood, z.wood));
	}
	static {
		this.stripped_crimson_hyphae = e.add(
			new Tg(`stripped_crimson_hyphae`, R.wood, z.wood),
		);
	}
	static {
		this.stripped_warped_hyphae = e.add(
			new Tg(`stripped_warped_hyphae`, R.wood, z.wood),
		);
	}
	static {
		this.crimson_planks = e.add(new jx(`crimson`));
	}
	static {
		this.warped_planks = e.add(new jx(`warped`));
	}
	static {
		this.crimson_nylium = e.add(new Zb(`crimson_nylium`, R.rock, z.stone));
	}
	static {
		this.warped_nylium = e.add(new Zb(`warped_nylium`, R.rock, z.stone));
	}
	static {
		this.warped_wart_block = e.add(
			new Zb(`warped_wart_block`, R.grass, z.grass),
		);
	}
	static {
		this.crimson_fungus = e.add(new Ox(`crimson_fungus`));
	}
	static {
		this.warped_fungus = e.add(new Ox(`warped_fungus`));
	}
	static {
		this.crimson_roots = e.add(new Ox(`crimson_roots`));
	}
	static {
		this.warped_roots = e.add(new Ox(`warped_roots`));
	}
	static {
		this.hell_sprouts = e.add(new Ox(`hell_sprouts`));
	}
	static {
		this.crimson_door = e.add(new Qp(`crimson_door`, z.wood));
	}
	static {
		this.warped_door = e.add(new Qp(`warped_door`, z.wood));
	}
	static {
		this.crimson_trapdoor = e.add(
			new sm(`crimson_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.warped_trapdoor = e.add(
			new sm(`warped_trapdoor`, R.solidTransparent, z.wood),
		);
	}
	static {
		this.purpur_block = e.add(new Zb(`purpur_block`, R.rock, z.stone));
	}
	static {
		this.purpur_pillar = e.add(new Tg(`purpur_pillar`, R.rock, z.stone));
	}
	static {
		this.meteorite_block = e.add(new Zb(`meteorite_block`, R.rock, z.stone));
	}
	static {
		this.wet_sponge = e.add(new Zb(`wet_sponge`, R.sponge, z.grass));
	}
	static {
		this.honeycomb_block = e.add(new Zb(`honeycomb_block`, R.clay, z.grass));
	}
	static {
		this.honey_block = e.add(new Ype());
	}
	static {
		this.blue_ice = e.add(new pme(`blue_ice`, 0.989));
	}
	static {
		this.tube_coral_block = e.add(new Zb(`tube_coral_block`, R.rock, z.stone));
	}
	static {
		this.brain_coral_block = e.add(
			new Zb(`brain_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.bubble_coral_block = e.add(
			new Zb(`bubble_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.fire_coral_block = e.add(new Zb(`fire_coral_block`, R.rock, z.stone));
	}
	static {
		this.horn_coral_block = e.add(new Zb(`horn_coral_block`, R.rock, z.stone));
	}
	static {
		this.dead_tube_coral_block = e.add(
			new Zb(`dead_tube_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.dead_brain_coral_block = e.add(
			new Zb(`dead_brain_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.dead_bubble_coral_block = e.add(
			new Zb(`dead_bubble_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.dead_fire_coral_block = e.add(
			new Zb(`dead_fire_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.dead_horn_coral_block = e.add(
			new Zb(`dead_horn_coral_block`, R.rock, z.stone),
		);
	}
	static {
		this.loom = e.add(new wx(`loom`, R.wood, z.wood));
	}
	static {
		this.cartography_table = e.add(new Zb(`cartography_table`, R.wood, z.wood));
	}
	static {
		this.fletching_table = e.add(new Zb(`fletching_table`, R.wood, z.wood));
	}
	static {
		this.smithing_table = e.add(new Zb(`smithing_table`, R.wood, z.wood));
	}
	static {
		this.beehive = e.add(new wx(`beehive`, R.wood, z.wood));
	}
	static {
		this.bee_nest = e.add(new wx(`bee_nest`, R.wood, z.wood));
	}
	static {
		this.shulker_box = e.add(new kb(`shulker_box`));
	}
	static {
		this.white_shulker_box = e.add(new kb(`white_shulker_box`));
	}
	static {
		this.orange_shulker_box = e.add(new kb(`orange_shulker_box`));
	}
	static {
		this.magenta_shulker_box = e.add(new kb(`magenta_shulker_box`));
	}
	static {
		this.light_blue_shulker_box = e.add(new kb(`light_blue_shulker_box`));
	}
	static {
		this.yellow_shulker_box = e.add(new kb(`yellow_shulker_box`));
	}
	static {
		this.lime_shulker_box = e.add(new kb(`lime_shulker_box`));
	}
	static {
		this.pink_shulker_box = e.add(new kb(`pink_shulker_box`));
	}
	static {
		this.gray_shulker_box = e.add(new kb(`gray_shulker_box`));
	}
	static {
		this.light_gray_shulker_box = e.add(new kb(`light_gray_shulker_box`));
	}
	static {
		this.cyan_shulker_box = e.add(new kb(`cyan_shulker_box`));
	}
	static {
		this.purple_shulker_box = e.add(new kb(`purple_shulker_box`));
	}
	static {
		this.blue_shulker_box = e.add(new kb(`blue_shulker_box`));
	}
	static {
		this.brown_shulker_box = e.add(new kb(`brown_shulker_box`));
	}
	static {
		this.green_shulker_box = e.add(new kb(`green_shulker_box`));
	}
	static {
		this.red_shulker_box = e.add(new kb(`red_shulker_box`));
	}
	static {
		this.black_shulker_box = e.add(new kb(`black_shulker_box`));
	}
	static {
		this.white_glazed_terracotta = e.add(new Sx(`white`));
	}
	static {
		this.orange_glazed_terracotta = e.add(new Sx(`orange`));
	}
	static {
		this.magenta_glazed_terracotta = e.add(new Sx(`magenta`));
	}
	static {
		this.light_blue_glazed_terracotta = e.add(new Sx(`light_blue`));
	}
	static {
		this.yellow_glazed_terracotta = e.add(new Sx(`yellow`));
	}
	static {
		this.lime_glazed_terracotta = e.add(new Sx(`lime`));
	}
	static {
		this.pink_glazed_terracotta = e.add(new Sx(`pink`));
	}
	static {
		this.gray_glazed_terracotta = e.add(new Sx(`gray`));
	}
	static {
		this.light_gray_glazed_terracotta = e.add(new Sx(`light_gray`));
	}
	static {
		this.cyan_glazed_terracotta = e.add(new Sx(`cyan`));
	}
	static {
		this.purple_glazed_terracotta = e.add(new Sx(`purple`));
	}
	static {
		this.blue_glazed_terracotta = e.add(new Sx(`blue`));
	}
	static {
		this.brown_glazed_terracotta = e.add(new Sx(`brown`));
	}
	static {
		this.green_glazed_terracotta = e.add(new Sx(`green`));
	}
	static {
		this.red_glazed_terracotta = e.add(new Sx(`red`));
	}
	static {
		this.black_glazed_terracotta = e.add(new Sx(`black`));
	}
	static {
		this.white_concrete_powder = e.add(new Xb(`white`));
	}
	static {
		this.orange_concrete_powder = e.add(new Xb(`orange`));
	}
	static {
		this.magenta_concrete_powder = e.add(new Xb(`magenta`));
	}
	static {
		this.light_blue_concrete_powder = e.add(new Xb(`light_blue`));
	}
	static {
		this.yellow_concrete_powder = e.add(new Xb(`yellow`));
	}
	static {
		this.lime_concrete_powder = e.add(new Xb(`lime`));
	}
	static {
		this.pink_concrete_powder = e.add(new Xb(`pink`));
	}
	static {
		this.gray_concrete_powder = e.add(new Xb(`gray`));
	}
	static {
		this.light_gray_concrete_powder = e.add(new Xb(`light_gray`));
	}
	static {
		this.cyan_concrete_powder = e.add(new Xb(`cyan`));
	}
	static {
		this.purple_concrete_powder = e.add(new Xb(`purple`));
	}
	static {
		this.blue_concrete_powder = e.add(new Xb(`blue`));
	}
	static {
		this.brown_concrete_powder = e.add(new Xb(`brown`));
	}
	static {
		this.green_concrete_powder = e.add(new Xb(`green`));
	}
	static {
		this.red_concrete_powder = e.add(new Xb(`red`));
	}
	static {
		this.black_concrete_powder = e.add(new Xb(`black`));
	}
	static {
		this.cornflower = e.add(new sb(`cornflower`));
	}
	static {
		this.lily_of_the_valley = e.add(new sb(`lily_of_the_valley`));
	}
	static {
		this.wither_rose = e.add(new uhe(`wither_rose`));
	}
	static {
		this.sunflower = e.add(new tx(`sunflower`));
	}
	static {
		this.lilac = e.add(new tx(`lilac`));
	}
	static {
		this.rose_bush = e.add(new tx(`rose_bush`));
	}
	static {
		this.peony = e.add(new tx(`peony`));
	}
	static {
		this.tall_grass = e.add(new tx(`tall_grass`));
	}
	static {
		this.large_fern = e.add(new tx(`large_fern`));
	}
	static {
		this.beetroots = e.add(new dpe());
	}
	static {
		this.cocoa = e.add(new xpe());
	}
	static {
		this.repeating_command_block = e.add(new Jb(`repeating_command_block`));
	}
	static {
		this.chain_command_block = e.add(new Jb(`chain_command_block`));
	}
	static {
		this.chipped_anvil = e.add(new eb(`chipped_anvil`));
	}
	static {
		this.damaged_anvil = e.add(new eb(`damaged_anvil`));
	}
	static {
		this.rail = e.add(new wme());
	}
	static {
		this.powered_rail = e.add(new Dme(`powered_rail`, !1));
	}
	static {
		this.detector_rail = e.add(new Tme());
	}
	static {
		this.activator_rail = e.add(new Dme(`activator_rail`, !0));
	}
	static {
		this.spawner = e.add(new Vy());
	}
	static {
		this.flower_pot = e.add(new gx(`flower_pot`));
	}
	static {
		this.potted_oak_sapling = e.add(
			new gx(`potted_oak_sapling`, `oak_sapling`),
		);
	}
	static {
		this.potted_spruce_sapling = e.add(
			new gx(`potted_spruce_sapling`, `spruce_sapling`),
		);
	}
	static {
		this.potted_birch_sapling = e.add(
			new gx(`potted_birch_sapling`, `birch_sapling`),
		);
	}
	static {
		this.potted_jungle_sapling = e.add(
			new gx(`potted_jungle_sapling`, `jungle_sapling`),
		);
	}
	static {
		this.potted_acacia_sapling = e.add(
			new gx(`potted_acacia_sapling`, `acacia_sapling`),
		);
	}
	static {
		this.potted_dark_oak_sapling = e.add(
			new gx(`potted_dark_oak_sapling`, `dark_oak_sapling`),
		);
	}
	static {
		this.potted_fern = e.add(new gx(`potted_fern`, `fern`));
	}
	static {
		this.potted_dandelion = e.add(new gx(`potted_dandelion`, `dandelion`));
	}
	static {
		this.potted_poppy = e.add(new gx(`potted_poppy`, `poppy`));
	}
	static {
		this.potted_blue_orchid = e.add(
			new gx(`potted_blue_orchid`, `blue_orchid`),
		);
	}
	static {
		this.potted_allium = e.add(new gx(`potted_allium`, `allium`));
	}
	static {
		this.potted_azure_bluet = e.add(
			new gx(`potted_azure_bluet`, `azure_bluet`),
		);
	}
	static {
		this.potted_red_tulip = e.add(new gx(`potted_red_tulip`, `red_tulip`));
	}
	static {
		this.potted_orange_tulip = e.add(
			new gx(`potted_orange_tulip`, `orange_tulip`),
		);
	}
	static {
		this.potted_white_tulip = e.add(
			new gx(`potted_white_tulip`, `white_tulip`),
		);
	}
	static {
		this.potted_pink_tulip = e.add(new gx(`potted_pink_tulip`, `pink_tulip`));
	}
	static {
		this.potted_oxeye_daisy = e.add(
			new gx(`potted_oxeye_daisy`, `oxeye_daisy`),
		);
	}
	static {
		this.potted_cornflower = e.add(new gx(`potted_cornflower`, `cornflower`));
	}
	static {
		this.potted_lily_of_the_valley = e.add(
			new gx(`potted_lily_of_the_valley`, `lily_of_the_valley`),
		);
	}
	static {
		this.potted_wither_rose = e.add(
			new gx(`potted_wither_rose`, `wither_rose`),
		);
	}
	static {
		this.potted_red_mushroom = e.add(
			new gx(`potted_red_mushroom`, `red_mushroom`),
		);
	}
	static {
		this.potted_brown_mushroom = e.add(
			new gx(`potted_brown_mushroom`, `brown_mushroom`),
		);
	}
	static {
		this.potted_dead_bush = e.add(new gx(`potted_dead_bush`, `dead_bush`));
	}
	static {
		this.potted_cactus = e.add(new gx(`potted_cactus`, `cactus`));
	}
	static {
		this.potted_crimson_fungus = e.add(
			new gx(`potted_crimson_fungus`, `crimson_fungus`),
		);
	}
	static {
		this.potted_warped_fungus = e.add(
			new gx(`potted_warped_fungus`, `warped_fungus`),
		);
	}
	static {
		this.potted_crimson_roots = e.add(
			new gx(`potted_crimson_roots`, `crimson_roots`),
		);
	}
	static {
		this.potted_warped_roots = e.add(
			new gx(`potted_warped_roots`, `warped_roots`),
		);
	}
};
W.init(), Oh.registerRecipes();
try {
	performance.mark(`mb:blocks-registry-end`),
		performance.measure(
			`mb:blocks-registry`,
			`mb:blocks-registry-start`,
			`mb:blocks-registry-end`,
		);
} catch {}
globalThis.Blocks = G;
var K = at(),
	nS = (0, k.forwardRef)(function (e, t) {
		let {
			templateAreas: n,
			column: r,
			row: i,
			autoFlow: a,
			autoRows: o,
			templateRows: s,
			autoColumns: c,
			templateColumns: l,
			inline: u,
			...d
		} = e;
		return (0, K.jsx)(Ze.div, {
			...d,
			ref: t,
			css: [
				{
					display: u ? `inline-grid` : `grid`,
					gridTemplateAreas: n,
					gridAutoColumns: c,
					gridColumn: r,
					gridRow: i,
					gridAutoFlow: a,
					gridAutoRows: o,
					gridTemplateRows: s,
					gridTemplateColumns: l,
				},
				e.css,
			],
		});
	});
nS.displayName = `Grid`;
var _he = (e) => e?.constructor.name === `Array`,
	vhe = (e, t) => {
		if (e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!rS(e[n], t[n])) return !1;
		return !0;
	},
	rS = (e, t) => {
		if (Object.is(e, t)) return !0;
		if ((e == null && t != null) || (e != null && t == null)) return !1;
		if (typeof e?.isEqual == `function` && typeof t?.isEqual == `function`)
			return e.isEqual(t);
		if (typeof e == `function` && typeof t == `function`)
			return e.toString() === t.toString();
		if (_he(e) && _he(t)) return vhe(Array.from(e), Array.from(t));
		if (typeof e != `object` || typeof t != `object`) return !1;
		let n = Object.keys(t ?? Object.create(null)),
			r = n.length;
		for (let t = 0; t < r; t++) if (!Reflect.has(e, n[t])) return !1;
		for (let i = 0; i < r; i++) {
			let r = n[i];
			if (!rS(e[r], t[r])) return !1;
		}
		return !0;
	},
	{
		floor: yhe,
		abs: bhe,
		round: xhe,
		min: She,
		max: Che,
		pow: whe,
		sign: The,
	} = Math,
	iS = (e) => Number.isNaN(e),
	aS = (e) => (iS(e) ? 0 : e),
	Ehe = (e, t, n) => (e === 0 ? n : t[e - 1]),
	Dhe = (e, t, n) => (e === t.length - 1 ? n : t[e + 1]),
	Ohe = (e, t, n) => {
		let r = aS(e);
		return (t == null || r >= t) && (n == null || r <= n);
	},
	khe = (e, t, n) => xhe((aS(e) - t) / n) * n + t,
	oS = (e, t, n) => She(Che(aS(e), t), n),
	Ahe = (e) => oS(e, 0, 1),
	jhe = (e, t, n) => (aS(e) - t) / (n - t),
	Mhe = (e, t, n, r) => oS(khe(e * (n - t) + t, t, r), t, n),
	Nhe = (e, t) => {
		let n = e,
			r = t.toString(),
			i = r.indexOf(`.`),
			a = i >= 0 ? r.length - i : 0;
		if (a > 0) {
			let e = whe(10, a);
			n = xhe(n * e) / e;
		}
		return n;
	},
	Phe = (e, t, n, r) => {
		let i = t == null ? 0 : Number(t),
			a = Number(n),
			o = (e - i) % r,
			s = bhe(o) * 2 >= r ? e + The(o) * (r - bhe(o)) : e - o;
		if (((s = Nhe(s, r)), !iS(i) && s < i)) s = i;
		else if (!iS(a) && s > a) {
			let e = yhe((a - i) / r),
				t = i + e * r;
			s = e <= 0 || t < i ? a : t;
		}
		return Nhe(s, r);
	},
	Fhe = (e, t, n) =>
		e[t] === n ? e : [...e.slice(0, t), n, ...e.slice(t + 1)];
function Ihe(e, t) {
	let n = Ehe(e, t.values, t.min),
		r = Dhe(e, t.values, t.max),
		i = t.values.slice();
	return function (a) {
		let o = Phe(a, n, r, t.step);
		return (i = Fhe(i, e, a)), (i[e] = o), i;
	};
}
function Lhe(e, t) {
	let n = t.values[e] + t.step;
	return Ihe(e, t)(n);
}
function Rhe(e, t) {
	let n = t.values[e] - t.step;
	return Ihe(e, t)(n);
}
var zhe = (e, t, n, r) =>
		e.map((i, a) => ({
			min: a === 0 ? t : e[a - 1] + r,
			max: a === e.length - 1 ? n : e[a + 1] - r,
			value: i,
		})),
	Bhe = (e, t) => {
		let [n, r] = e,
			[i, a] = t;
		return (e) => (n === r || i === a ? i : i + ((a - i) / (r - n)) * (e - n));
	},
	sS = (e) => (typeof e == `number` ? `${e}px` : e);
function Vhe(e, t, n) {
	let r = [],
		i;
	return (a) => {
		let o = e(a);
		return o.length !== r.length || o.some((e, t) => !rS(r[t], e))
			? ((r = o), (i = t(o, a)), n?.onChange?.(i), i)
			: i;
	};
}
function Hhe(e, t) {
	let { type: n = `HTMLInputElement`, property: r = `value` } = t,
		i = Nt(e)[n].prototype;
	return Object.getOwnPropertyDescriptor(i, r) ?? {};
}
function Uhe(e) {
	if (e.localName === `input`) return `HTMLInputElement`;
	if (e.localName === `textarea`) return `HTMLTextAreaElement`;
	if (e.localName === `select`) return `HTMLSelectElement`;
}
function Whe(e, t, n = `value`) {
	if (!e) return;
	let r = Uhe(e);
	r && Hhe(e, { type: r, property: n }).set?.call(e, t), e.setAttribute(n, t);
}
function Ghe(e, t) {
	e &&
		(Hhe(e, { type: `HTMLInputElement`, property: `checked` }).set?.call(e, t),
		t ? e.setAttribute(`checked`, ``) : e.removeAttribute(`checked`));
}
function Khe(e, t) {
	let { value: n, bubbles: r = !0 } = t;
	if (!e) return;
	let i = Nt(e);
	if (!(e instanceof i.HTMLInputElement)) return;
	Whe(e, `${n}`);
	let a = new i.Event(`input`, { bubbles: r });
	e.dispatchEvent($he(a));
}
function qhe(e, t) {
	let { checked: n, bubbles: r = !0 } = t;
	if (!e) return;
	let i = Nt(e);
	if (!(e instanceof i.HTMLInputElement)) return;
	Ghe(e, n);
	let a = new i.Event(`click`, { bubbles: r });
	e.dispatchEvent($he(a));
}
function Jhe(e) {
	return e.matches(`textarea, input, select, button`);
}
function Yhe(e, t) {
	if (!e) return;
	let n = Jhe(e) ? e.form : e.closest(`form`),
		r = (e) => {
			e.defaultPrevented || t();
		};
	return (
		n?.addEventListener(`reset`, r, { passive: !0 }),
		() => n?.removeEventListener(`reset`, r)
	);
}
function Xhe(e, t) {
	let n = e?.closest(`fieldset`);
	if (!n) return;
	t(n.disabled);
	let r = new (Nt(n).MutationObserver)(() => t(n.disabled));
	return (
		r.observe(n, { attributes: !0, attributeFilter: [`disabled`] }),
		() => r.disconnect()
	);
}
function cS(e, t) {
	if (!e) return;
	let { onFieldsetDisabledChange: n, onFormReset: r } = t,
		i = [Yhe(e, r), Xhe(e, n)];
	return () => i.forEach((e) => e?.());
}
var Zhe = Symbol.for(`zag.changeEvent`);
function Qhe(e) {
	return Object.prototype.hasOwnProperty.call(e, Zhe);
}
function $he(e) {
	return Qhe(e) || Object.defineProperty(e, Zhe, { value: !0 }), e;
}
function ege(e) {
	let { root: t, getInitialEl: n, filter: r, enabled: i = !0 } = e;
	if (!i) return;
	let a = null;
	if (
		((a ||= typeof n == `function` ? n() : n),
		(a ||= t?.querySelector(`[data-autofocus],[autofocus]`)),
		!a)
	) {
		let e = ae(t);
		a = r ? e.filter(r)[0] : e[0];
	}
	return a || t || void 0;
}
function tge(e) {
	let {
		pointerNode: t,
		keyboardNode: n = t,
		onPress: r,
		onPressStart: i,
		onPressEnd: a,
		isValidKey: o = (e) => e.key === `Enter`,
	} = e;
	if (!t) return dn;
	let s = Nt(t),
		c = dn,
		l = dn,
		u = dn,
		d = (e) => ({ point: tt(e), event: e });
	function f(e) {
		i?.(d(e));
	}
	function p(e) {
		a?.(d(e));
	}
	c = Ve(
		me(
			t,
			`pointerdown`,
			(e) => {
				l(),
					(l = Ve(
						me(
							s,
							`pointerup`,
							(e) => {
								At(t, Ie(e)) ? r?.(d(e)) : a?.(d(e));
							},
							{ passive: !r, once: !0 },
						),
						me(s, `pointercancel`, p, { passive: !a, once: !0 }),
					)),
					eee(n) && e.pointerType === `mouse` && e.preventDefault(),
					f(e);
			},
			{ passive: !i },
		),
		me(n, `focus`, m),
	);
	function m() {
		u = Ve(
			me(n, `keydown`, (e) => {
				o(e) &&
					(l(),
					(l = me(n, `keyup`, (e) => {
						if (!o(e)) return;
						let t = d(new s.PointerEvent(`pointerup`));
						r?.(t), a?.(t);
					})),
					f(new s.PointerEvent(`pointerdown`)));
			}),
			me(n, `blur`, () => {
				p(new s.PointerEvent(`pointercancel`));
			}),
		);
	}
	return () => {
		c(), l(), u();
	};
}
function nge(e) {
	let t = new WeakMap(),
		n,
		r = new WeakMap(),
		i = (e) =>
			n ||
			((n = new e.ResizeObserver((e) => {
				for (let n of e) {
					r.set(n.target, n);
					let e = t.get(n.target);
					if (e) for (let t of e) t(n);
				}
			})),
			n);
	return {
		observe: (n, r) => {
			let a = t.get(n) || new Set();
			a.add(r), t.set(n, a);
			let o = Nt(n);
			return (
				i(o).observe(n, e),
				() => {
					let e = t.get(n);
					e && (e.delete(r), e.size === 0 && (t.delete(n), i(o).unobserve(n)));
				}
			);
		},
		unobserve: (e) => {
			t.delete(e), n?.unobserve(e);
		},
	};
}
var rge = nge({ box: `border-box` }),
	ige = {
		border: `0`,
		clip: `rect(0 0 0 0)`,
		height: `1px`,
		margin: `-1px`,
		overflow: `hidden`,
		padding: `0`,
		position: `absolute`,
		width: `1px`,
		whiteSpace: `nowrap`,
		wordWrap: `normal`,
	},
	{ withContext: age, PropsProvider: oge } = hn({ key: `heading` }),
	lS = age(`h2`),
	sge = (0, k.forwardRef)(function (e, t) {
		let n = d({ key: `radiomark`, recipe: e.recipe }),
			[r, i] = n.splitVariantProps(e),
			{ checked: a, disabled: o, unstyled: s, children: c, ...l } = i,
			u = s ? oe : n(r),
			f = {
				ref: t,
				"data-checked": Ce(a),
				"data-disabled": Ce(o),
				...l,
				css: [u, e.css],
			};
		return (0, K.jsx)(Ze.span, {
			...f,
			children: a && (0, K.jsx)(`span`, { className: `dot` }),
		});
	});
sge.displayName = `Radiomark`;
function cge(e, t) {
	try {
		return (
			e.addEventListener(`change`, t), () => e.removeEventListener(`change`, t)
		);
	} catch {
		return e.addListener(t), () => e.removeListener(t);
	}
}
function lge(e, t = {}) {
	let { fallback: n = [], ssr: r = !0, getWindow: i } = t,
		a = Xee(i),
		o = Array.isArray(e) ? e : [e],
		s = n?.filter((e) => e != null),
		[c, l] = (0, k.useState)(() =>
			o.map((e, t) => {
				if (!r) {
					let { media: t, matches: n } = (i?.() ?? window).matchMedia(e);
					return { media: t, matches: n };
				}
				return { media: e, matches: !!s[t] };
			}),
		);
	return (
		(0, k.useEffect)(() => {
			let e = a() ?? window;
			l((t) => {
				let n = o.map((t) => {
					let { media: n, matches: r } = e.matchMedia(t);
					return { media: n, matches: r };
				});
				return t.every(
					(e, t) => e.matches === n[t].matches && e.media === n[t].media,
				)
					? t
					: n;
			});
			let t = o.map((t) => e.matchMedia(t)),
				n = (e) => {
					l((t) =>
						t
							.slice()
							.map((t) =>
								t.media === e.media ? { ...t, matches: e.matches } : t,
							),
					);
				},
				r = t.map((e) => cge(e, n));
			return () => r.forEach((e) => e());
		}, [a]),
		c.map((e) => e.matches)
	);
}
function uge(e = {}) {
	e.fallback ||= `base`;
	let t = ge(),
		n = !1,
		r = [
			{ name: `base`, min: `0px` },
			...t.breakpoints.values.map((e) => ({ name: e.name, min: e.min })),
		]
			.map(({ min: t, name: r }) => {
				let i = { breakpoint: r, query: `(min-width: ${t})`, fallback: !n };
				return r === e.fallback && (n = !0), i;
			})
			.filter(({ breakpoint: t }) => !!e.breakpoints?.includes(t)),
		i = r.map(({ fallback: e }) => e);
	return (
		r[
			lge(
				r.map((e) => e.query),
				{ fallback: i, ssr: e.ssr },
			).lastIndexOf(!0)
		]?.breakpoint ?? e.fallback
	);
}
function uS(e, t) {
	let n = ge().normalizeValue(e);
	return n[uge({ breakpoints: Object.keys(n), ...t })];
}
var dS = new WeakMap(),
	fS = new WeakMap(),
	pS = {},
	mS = 0,
	dge = (e) => e && (e.host || dge(e.parentNode)),
	fge = (e, t) =>
		t
			.map((t) => {
				if (e.contains(t)) return t;
				let n = dge(t);
				return n && e.contains(n)
					? n
					: (console.error(
							`[zag-js > ariaHidden] target`,
							t,
							`in not contained inside`,
							e,
							`. Doing nothing`,
						),
						null);
			})
			.filter((e) => !!e),
	pge = new Set([`script`, `output`, `status`, `next-route-announcer`]),
	mge = (e) =>
		pge.has(e.localName) || e.role === `status` || e.hasAttribute(`aria-live`)
			? !0
			: e.matches(`[data-live-announcer]`),
	hge = (e, t) => {
		let {
				parentNode: n,
				markerName: r,
				controlAttribute: i,
				explicitBooleanValue: a,
				followControlledElements: o = !0,
			} = t,
			s = fge(n, Array.isArray(e) ? e : [e]);
		pS[r] || (pS[r] = new WeakMap());
		let c = pS[r],
			l = [],
			u = new Set(),
			d = new Set(s),
			f = (e) => {
				!e || u.has(e) || (u.add(e), f(e.parentNode));
			};
		s.forEach((e) => {
			f(e),
				o &&
					_ee(e) &&
					oee(e, (e) => {
						f(e);
					});
		});
		let p = (e) => {
			!e ||
				d.has(e) ||
				Array.prototype.forEach.call(e.children, (e) => {
					if (u.has(e)) p(e);
					else
						try {
							if (mge(e)) return;
							let t = e.getAttribute(i),
								n = a ? t === `true` : t !== null && t !== `false`,
								o = (dS.get(e) || 0) + 1,
								s = (c.get(e) || 0) + 1;
							dS.set(e, o),
								c.set(e, s),
								l.push(e),
								o === 1 && n && fS.set(e, !0),
								s === 1 && e.setAttribute(r, ``),
								n || e.setAttribute(i, a ? `true` : ``);
						} catch (t) {
							console.error(`[zag-js > ariaHidden] cannot operate on `, e, t);
						}
				});
		};
		return (
			p(n),
			u.clear(),
			mS++,
			() => {
				l.forEach((e) => {
					let t = dS.get(e) - 1,
						n = c.get(e) - 1;
					dS.set(e, t),
						c.set(e, n),
						t || (fS.has(e) || e.removeAttribute(i), fS.delete(e)),
						n || e.removeAttribute(r);
				}),
					mS--,
					mS ||
						((dS = new WeakMap()),
						(dS = new WeakMap()),
						(fS = new WeakMap()),
						(pS = {}));
			}
		);
	},
	gge = (e) => (Array.isArray(e) ? e[0] : e).ownerDocument.body,
	_ge = (e, t = gge(e), n = `data-aria-hidden`, r = !0) => {
		if (t)
			return hge(e, {
				parentNode: t,
				markerName: n,
				controlAttribute: `aria-hidden`,
				explicitBooleanValue: !0,
				followControlledElements: r,
			});
	},
	vge = (e) => {
		let t = requestAnimationFrame(() => e());
		return () => cancelAnimationFrame(t);
	};
function yge(e, t = {}) {
	let { defer: n = !0 } = t,
		r = n ? vge : (e) => e(),
		i = [];
	return (
		i.push(
			r(() => {
				let t = (typeof e == `function` ? e() : e).filter(Boolean);
				t.length !== 0 && i.push(_ge(t));
			}),
		),
		() => {
			i.forEach((e) => e?.());
		}
	);
}
var bge = Object.defineProperty,
	xge = (e, t, n) =>
		t in e
			? bge(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
			: (e[t] = n),
	hS = (e, t, n) => xge(e, typeof t == `symbol` ? t : t + ``, n),
	Sge = {
		activateTrap(e, t) {
			if (e.length > 0) {
				let n = e[e.length - 1];
				n !== t && n.pause();
			}
			let n = e.indexOf(t);
			n === -1 || e.splice(n, 1), e.push(t);
		},
		deactivateTrap(e, t) {
			let n = e.indexOf(t);
			n !== -1 && e.splice(n, 1), e.length > 0 && e[e.length - 1].unpause();
		},
	},
	Cge = [],
	wge = class {
		constructor(e, t) {
			hS(this, `trapStack`),
				hS(this, `config`),
				hS(this, `doc`),
				hS(this, `state`, {
					containers: [],
					containerGroups: [],
					tabbableGroups: [],
					nodeFocusedBeforeActivation: null,
					mostRecentlyFocusedNode: null,
					active: !1,
					paused: !1,
					delayInitialFocusTimer: void 0,
					recentNavEvent: void 0,
				}),
				hS(this, `portalContainers`, new Set()),
				hS(this, `listenerCleanups`, []),
				hS(this, `handleFocus`, (e) => {
					let t = Ie(e),
						n = this.findContainerIndex(t, e) >= 0;
					if (n || ct(t)) n && (this.state.mostRecentlyFocusedNode = t);
					else {
						e.stopImmediatePropagation();
						let t,
							n = !0;
						if (this.state.mostRecentlyFocusedNode)
							if ($e(this.state.mostRecentlyFocusedNode) > 0) {
								let e = this.findContainerIndex(
										this.state.mostRecentlyFocusedNode,
									),
									{ tabbableNodes: r } = this.state.containerGroups[e];
								if (r.length > 0) {
									let e = r.findIndex(
										(e) => e === this.state.mostRecentlyFocusedNode,
									);
									e >= 0 &&
										(this.config.isKeyForward(this.state.recentNavEvent)
											? e + 1 < r.length && ((t = r[e + 1]), (n = !1))
											: e - 1 >= 0 && ((t = r[e - 1]), (n = !1)));
								}
							} else
								this.state.containerGroups.some((e) =>
									e.tabbableNodes.some((e) => $e(e) > 0),
								) || (n = !1);
						else n = !1;
						n &&
							(t = this.findNextNavNode({
								target: this.state.mostRecentlyFocusedNode,
								isBackward: this.config.isKeyBackward(
									this.state.recentNavEvent,
								),
							})),
							t
								? this.tryFocus(t)
								: this.tryFocus(
										this.state.mostRecentlyFocusedNode ||
											this.getInitialFocusNode(),
									);
					}
					this.state.recentNavEvent = void 0;
				}),
				hS(this, `handlePointerDown`, (e) => {
					let t = Ie(e);
					if (!(this.findContainerIndex(t, e) >= 0)) {
						if (vS(this.config.clickOutsideDeactivates, e)) {
							this.deactivate({
								returnFocus: this.config.returnFocusOnDeactivate,
							});
							return;
						}
						vS(this.config.allowOutsideClick, e) || e.preventDefault();
					}
				}),
				hS(this, `handleClick`, (e) => {
					let t = Ie(e);
					this.findContainerIndex(t, e) >= 0 ||
						vS(this.config.clickOutsideDeactivates, e) ||
						vS(this.config.allowOutsideClick, e) ||
						(e.preventDefault(), e.stopImmediatePropagation());
				}),
				hS(this, `handleTabKey`, (e) => {
					if (this.config.isKeyForward(e) || this.config.isKeyBackward(e)) {
						this.state.recentNavEvent = e;
						let t = this.config.isKeyBackward(e),
							n = this.findNextNavNode({ event: e, isBackward: t });
						if (!n) return;
						_S(e) && e.preventDefault(), this.tryFocus(n);
					}
				}),
				hS(this, `handleEscapeKey`, (e) => {
					Dge(e) &&
						vS(this.config.escapeDeactivates, e) !== !1 &&
						(e.preventDefault(), this.deactivate());
				}),
				hS(this, `_mutationObserver`),
				hS(this, `setupMutationObserver`, () => {
					let e = this.doc.defaultView || window;
					this._mutationObserver = new e.MutationObserver((e) => {
						e.some((e) =>
							Array.from(e.removedNodes).some(
								(e) => e === this.state.mostRecentlyFocusedNode,
							),
						) && this.tryFocus(this.getInitialFocusNode()),
							e.some((e) =>
								e.type === `attributes` &&
								(e.attributeName === `aria-controls` ||
									e.attributeName === `aria-expanded`)
									? !0
									: e.type === `childList` && e.addedNodes.length > 0
										? Array.from(e.addedNodes).some((e) => {
												if (e.nodeType !== Node.ELEMENT_NODE) return !1;
												let t = e;
												return yt(t)
													? !0
													: t.id &&
															!this.state.containers.some((e) => e.contains(t))
														? tee(t)
														: !1;
											})
										: !1,
							) &&
								this.state.active &&
								!this.state.paused &&
								(this.updateTabbableNodes(), this.updatePortalContainers());
					});
				}),
				hS(this, `updateObservedNodes`, () => {
					this._mutationObserver?.disconnect(),
						this.state.active &&
							!this.state.paused &&
							(this.state.containers.map((e) => {
								this._mutationObserver?.observe(e, {
									subtree: !0,
									childList: !0,
									attributes: !0,
									attributeFilter: [`aria-controls`, `aria-expanded`],
								});
							}),
							this.portalContainers.forEach((e) => {
								this.observePortalContainer(e);
							}));
				}),
				hS(this, `getInitialFocusNode`, () => {
					let e = this.getNodeForOption(`initialFocus`, { hasFallback: !0 });
					if (e === !1) return !1;
					if (e === void 0 || (e && !ve(e))) {
						let t = Jt(this.doc);
						if (t && this.findContainerIndex(t) >= 0) e = t;
						else {
							let t = this.state.tabbableGroups[0];
							e =
								(t && t.firstTabbableNode) ||
								this.getNodeForOption(`fallbackFocus`);
						}
					} else e === null && (e = this.getNodeForOption(`fallbackFocus`));
					if (
						!e ||
						(e.isConnected || (e = this.getNodeForOption(`fallbackFocus`)),
						!e || !e.isConnected)
					)
						throw Error(
							`Your focus-trap needs to have at least one focusable element`,
						);
					return e;
				}),
				hS(this, `tryFocus`, (e) => {
					if (e !== !1 && e !== Jt(this.doc)) {
						if (!e || !e.focus) {
							this.tryFocus(this.getInitialFocusNode());
							return;
						}
						e.focus({ preventScroll: !!this.config.preventScroll }),
							(this.state.mostRecentlyFocusedNode = e),
							kge(e) && e.select();
					}
				}),
				hS(this, `deactivate`, (e) => {
					if (!this.state.active) return this;
					let t = {
						onDeactivate: this.config.onDeactivate,
						onPostDeactivate: this.config.onPostDeactivate,
						checkCanReturnFocus: this.config.checkCanReturnFocus,
						...e,
					};
					clearTimeout(this.state.delayInitialFocusTimer),
						(this.state.delayInitialFocusTimer = void 0),
						this.removeListeners(),
						(this.state.active = !1),
						(this.state.paused = !1),
						this.updateObservedNodes(),
						Sge.deactivateTrap(this.trapStack, this),
						this.portalContainers.clear();
					let n = this.getOption(t, `onDeactivate`),
						r = this.getOption(t, `onPostDeactivate`),
						i = this.getOption(t, `checkCanReturnFocus`),
						a = this.getOption(t, `returnFocus`, `returnFocusOnDeactivate`);
					n?.();
					let o = () => {
						Oge(() => {
							if (a) {
								let e = this.getReturnFocusNode(
									this.state.nodeFocusedBeforeActivation,
								);
								this.tryFocus(e);
							}
							r?.();
						});
					};
					return a && i
						? (i(
								this.getReturnFocusNode(this.state.nodeFocusedBeforeActivation),
							).then(o, o),
							this)
						: (o(), this);
				}),
				hS(this, `pause`, (e) => {
					if (this.state.paused || !this.state.active) return this;
					let t = this.getOption(e, `onPause`),
						n = this.getOption(e, `onPostPause`);
					return (
						(this.state.paused = !0),
						t?.(),
						this.removeListeners(),
						this.updateObservedNodes(),
						n?.(),
						this
					);
				}),
				hS(this, `unpause`, (e) => {
					if (!this.state.paused || !this.state.active) return this;
					let t = this.getOption(e, `onUnpause`),
						n = this.getOption(e, `onPostUnpause`);
					return (
						(this.state.paused = !1),
						t?.(),
						this.updateTabbableNodes(),
						this.addListeners(),
						this.updateObservedNodes(),
						n?.(),
						this
					);
				}),
				hS(
					this,
					`updateContainerElements`,
					(e) => (
						(this.state.containers = Array.isArray(e)
							? e.filter(Boolean)
							: [e].filter(Boolean)),
						this.state.active && this.updateTabbableNodes(),
						this.updateObservedNodes(),
						this
					),
				),
				hS(this, `getReturnFocusNode`, (e) => {
					let t = this.getNodeForOption(`setReturnFocus`, { params: [e] });
					return t || (t === !1 ? !1 : e);
				}),
				hS(this, `getOption`, (e, t, n) =>
					e && e[t] !== void 0 ? e[t] : this.config[n || t],
				),
				hS(
					this,
					`getNodeForOption`,
					(e, { hasFallback: t = !1, params: n = [] } = {}) => {
						let r = this.config[e];
						if (
							(typeof r == `function` && (r = r(...n)),
							r === !0 && (r = void 0),
							!r)
						) {
							if (r === void 0 || r === !1) return r;
							throw Error(
								`\`${e}\` was specified but was not a node, or did not return a node`,
							);
						}
						let i = r;
						if (typeof r == `string`) {
							try {
								i = this.doc.querySelector(r);
							} catch (t) {
								throw Error(
									`\`${e}\` appears to be an invalid selector; error="${t.message}"`,
								);
							}
							if (!i && !t)
								throw Error(`\`${e}\` as selector refers to no known node`);
						}
						return i;
					},
				),
				hS(this, `findNextNavNode`, (e) => {
					let { event: t, isBackward: n = !1 } = e,
						r = e.target || Ie(t);
					this.updateTabbableNodes();
					let i = null;
					if (this.state.tabbableGroups.length > 0) {
						let e = this.findContainerIndex(r, t),
							a = e >= 0 ? this.state.containerGroups[e] : void 0;
						if (e < 0)
							i = n
								? this.state.tabbableGroups[
										this.state.tabbableGroups.length - 1
									].lastTabbableNode
								: this.state.tabbableGroups[0].firstTabbableNode;
						else if (n) {
							let n = this.state.tabbableGroups.findIndex(
								({ firstTabbableNode: e }) => r === e,
							);
							if (
								(n < 0 &&
									(a?.container === r ||
										(ve(r) && !Qt(r) && !a?.nextTabbableNode(r, !1))) &&
									(n = e),
								n >= 0)
							) {
								let e = n === 0 ? this.state.tabbableGroups.length - 1 : n - 1,
									t = this.state.tabbableGroups[e];
								i = $e(r) >= 0 ? t.lastTabbableNode : t.lastDomTabbableNode;
							} else _S(t) || (i = a?.nextTabbableNode(r, !1));
						} else {
							let n = this.state.tabbableGroups.findIndex(
								({ lastTabbableNode: e }) => r === e,
							);
							if (
								(n < 0 &&
									(a?.container === r ||
										(ve(r) && !Qt(r) && !a?.nextTabbableNode(r))) &&
									(n = e),
								n >= 0)
							) {
								let e = n === this.state.tabbableGroups.length - 1 ? 0 : n + 1,
									t = this.state.tabbableGroups[e];
								i = $e(r) >= 0 ? t.firstTabbableNode : t.firstDomTabbableNode;
							} else _S(t) || (i = a?.nextTabbableNode(r));
						}
					} else i = this.getNodeForOption(`fallbackFocus`);
					return i;
				}),
				(this.trapStack = t.trapStack || Cge);
			let n = {
				returnFocusOnDeactivate: !0,
				escapeDeactivates: !0,
				delayInitialFocus: !0,
				followControlledElements: !0,
				isKeyForward: Tge,
				isKeyBackward: Ege,
				...t,
			};
			(this.doc = n.document || Wt(Array.isArray(e) ? e[0] : e)),
				(this.config = n),
				this.updateContainerElements(e),
				this.setupMutationObserver();
		}
		addPortalContainer(e) {
			let t = e.parentElement;
			t &&
				!this.portalContainers.has(t) &&
				(this.portalContainers.add(t),
				this.state.active &&
					!this.state.paused &&
					this.observePortalContainer(t));
		}
		observePortalContainer(e) {
			this._mutationObserver?.observe(e, {
				subtree: !0,
				childList: !0,
				attributes: !0,
				attributeFilter: [`aria-controls`, `aria-expanded`],
			});
		}
		updatePortalContainers() {
			this.config.followControlledElements &&
				this.state.containers.forEach((e) => {
					dee(e).forEach((e) => {
						this.addPortalContainer(e);
					});
				});
		}
		get active() {
			return this.state.active;
		}
		get paused() {
			return this.state.paused;
		}
		findContainerIndex(e, t) {
			let n = typeof t?.composedPath == `function` ? t.composedPath() : void 0;
			return this.state.containerGroups.findIndex(
				({ container: t, tabbableNodes: r }) =>
					t.contains(e) ||
					n?.includes(t) ||
					r.find((t) => t === e) ||
					this.isControlledElement(t, e),
			);
		}
		isControlledElement(e, t) {
			return this.config.followControlledElements ? hee(e, t) : !1;
		}
		updateTabbableNodes() {
			if (
				((this.state.containerGroups = this.state.containers.map((e) => {
					let t = ae(e, { getShadowRoot: this.config.getShadowRoot }),
						n = qe(e, { getShadowRoot: this.config.getShadowRoot }),
						r = t[0],
						i = t[t.length - 1],
						a = r,
						o = i,
						s = !1;
					for (let e = 0; e < t.length; e++)
						if ($e(t[e]) > 0) {
							s = !0;
							break;
						}
					function c(e, r = !0) {
						let i = t.indexOf(e);
						if (i >= 0) return t[i + (r ? 1 : -1)];
						let a = n.indexOf(e);
						if (!(a < 0)) {
							if (r) {
								for (let e = a + 1; e < n.length; e++)
									if (Qt(n[e])) return n[e];
							} else for (let e = a - 1; e >= 0; e--) if (Qt(n[e])) return n[e];
						}
					}
					return {
						container: e,
						tabbableNodes: t,
						focusableNodes: n,
						posTabIndexesFound: s,
						firstTabbableNode: r,
						lastTabbableNode: i,
						firstDomTabbableNode: a,
						lastDomTabbableNode: o,
						nextTabbableNode: c,
					};
				})),
				(this.state.tabbableGroups = this.state.containerGroups.filter(
					(e) => e.tabbableNodes.length > 0,
				)),
				this.state.tabbableGroups.length <= 0 &&
					!this.getNodeForOption(`fallbackFocus`))
			)
				throw Error(
					`Your focus-trap must have at least one container with at least one tabbable node in it at all times`,
				);
			if (
				this.state.containerGroups.find((e) => e.posTabIndexesFound) &&
				this.state.containerGroups.length > 1
			)
				throw Error(
					`At least one node with a positive tabindex was found in one of your focus-trap's multiple containers. Positive tabindexes are only supported in single-container focus-traps.`,
				);
		}
		addListeners() {
			if (this.state.active)
				return (
					Sge.activateTrap(this.trapStack, this),
					(this.state.delayInitialFocusTimer = this.config.delayInitialFocus
						? Oge(() => {
								this.tryFocus(this.getInitialFocusNode());
							})
						: this.tryFocus(this.getInitialFocusNode())),
					this.listenerCleanups.push(
						me(this.doc, `focusin`, this.handleFocus, !0),
						me(this.doc, `mousedown`, this.handlePointerDown, {
							capture: !0,
							passive: !1,
						}),
						me(this.doc, `touchstart`, this.handlePointerDown, {
							capture: !0,
							passive: !1,
						}),
						me(this.doc, `click`, this.handleClick, {
							capture: !0,
							passive: !1,
						}),
						me(this.doc, `keydown`, this.handleTabKey, {
							capture: !0,
							passive: !1,
						}),
						me(this.doc, `keydown`, this.handleEscapeKey),
					),
					this
				);
		}
		removeListeners() {
			if (this.state.active)
				return (
					this.listenerCleanups.forEach((e) => e()),
					(this.listenerCleanups = []),
					this
				);
		}
		activate(e) {
			if (this.state.active) return this;
			let t = this.getOption(e, `onActivate`),
				n = this.getOption(e, `onPostActivate`),
				r = this.getOption(e, `checkCanFocusTrap`);
			r || this.updateTabbableNodes(),
				(this.state.active = !0),
				(this.state.paused = !1),
				(this.state.nodeFocusedBeforeActivation = Jt(this.doc)),
				t?.();
			let i = () => {
				r && this.updateTabbableNodes(),
					this.addListeners(),
					this.updateObservedNodes(),
					n?.();
			};
			return r
				? (r(this.state.containers.concat()).then(i, i), this)
				: (i(), this);
		}
	},
	gS = (e) => e?.type === `keydown`,
	_S = (e) => gS(e) && e?.key === `Tab`,
	Tge = (e) => gS(e) && e.key === `Tab` && !e?.shiftKey,
	Ege = (e) => gS(e) && e.key === `Tab` && e?.shiftKey,
	vS = (e, ...t) => (typeof e == `function` ? e(...t) : e),
	Dge = (e) => !e.isComposing && e.key === `Escape`,
	Oge = (e) => setTimeout(e, 0),
	kge = (e) =>
		e.localName === `input` && `select` in e && typeof e.select == `function`;
function Age(e, t = {}) {
	let n,
		r = se(() => {
			let r = (Array.isArray(e) ? e : [e])
				.map((e) => (typeof e == `function` ? e() : e))
				.filter((e) => e != null);
			if (r.length === 0) return;
			let i = r[0];
			n = new wge(r, {
				escapeDeactivates: !1,
				allowOutsideClick: !0,
				preventScroll: !0,
				returnFocusOnDeactivate: !0,
				delayInitialFocus: !1,
				fallbackFocus: i,
				...t,
				document: Wt(i),
			});
			try {
				n.activate();
			} catch {}
		});
	return function () {
		n?.deactivate(), r();
	};
}
var jge = `data-scroll-lock`,
	yS = new WeakMap();
function Mge(e) {
	let t = e.getBoundingClientRect().left;
	return Math.round(t) + e.scrollLeft ? `paddingLeft` : `paddingRight`;
}
function Nge(e) {
	let t = Ct(e)?.scrollbarGutter;
	return t === `stable` || t?.startsWith(`stable `) === !0;
}
function Pge(e) {
	let t = e.defaultView ?? window,
		{ documentElement: n, body: r } = e,
		i = Nge(n) || Nge(r),
		a = t.innerWidth - n.clientWidth;
	r.setAttribute(jge, ``);
	let o = () => wee(n, `--scrollbar-width`, `${a}px`),
		s = Mge(n),
		c = [
			o(),
			cee()
				? (() => {
						let { scrollX: e, scrollY: n, visualViewport: o } = t,
							c = o?.offsetLeft ?? 0,
							l = o?.offsetTop ?? 0,
							u = {
								position: `fixed`,
								overflow: `hidden`,
								top: `${-(n - Math.floor(l))}px`,
								left: `${-(e - Math.floor(c))}px`,
								right: `0`,
							};
						!i && a > 0 && (u[s] = `${a}px`);
						let d = ze(r, u);
						return () => {
							d?.(), t.scrollTo({ left: e, top: n, behavior: `instant` });
						};
					})()
				: (() => {
						let e = { overflow: `hidden` };
						return !i && a > 0 && (e[s] = `${a}px`), ze(r, e);
					})(),
		];
	return () => {
		c.forEach((e) => e?.()), r.removeAttribute(jge);
	};
}
function Fge(e) {
	let t = e ?? document,
		n = yS.get(t);
	n || ((n = { count: 0, cleanup: Pge(t) }), yS.set(t, n)), n.count++;
	let r = n,
		i = !1;
	return () => {
		i || ((i = !0), r.count--, r.count === 0 && (r.cleanup(), yS.delete(t)));
	};
}
var Ige = (e) => e.ids?.root ?? `checkbox:${e.id}`,
	Lge = (e) => e.ids?.label ?? `checkbox:${e.id}:label`,
	Rge = (e) => e.ids?.control ?? `checkbox:${e.id}:control`,
	bS = (e) => e.ids?.hiddenInput ?? `checkbox:${e.id}:input`,
	zge = (e) => e.getById(Ige(e)),
	xS = (e) => e.getById(bS(e));
function Bge(e, t) {
	let { send: n, context: r, prop: i, computed: a, scope: o } = e,
		s = !!i(`disabled`),
		c = !!i(`readOnly`),
		l = !!i(`required`),
		u = !!i(`invalid`),
		d = !s && r.get(`focused`),
		f = !s && r.get(`focusVisible`),
		p = a(`checked`),
		m = a(`indeterminate`),
		h = r.get(`checked`),
		g = {
			"data-active": ht(r.get(`active`)),
			"data-focus": ht(d),
			"data-focus-visible": ht(f),
			"data-readonly": ht(c),
			"data-hover": ht(r.get(`hovered`)),
			"data-disabled": ht(s),
			"data-state": m ? `indeterminate` : p ? `checked` : `unchecked`,
			"data-invalid": ht(u),
			"data-required": ht(l),
		};
	return {
		checked: p,
		disabled: s,
		indeterminate: m,
		focused: d,
		checkedState: h,
		setChecked(e) {
			n({ type: `CHECKED.SET`, checked: e, isTrusted: !1 });
		},
		toggleChecked() {
			n({ type: `CHECKED.TOGGLE`, checked: p, isTrusted: !1 });
		},
		getRootProps() {
			return t.label({
				...Bt.root.attrs,
				...g,
				dir: i(`dir`),
				id: Ige(o),
				htmlFor: bS(o),
				onPointerMove() {
					s || n({ type: `CONTEXT.SET`, context: { hovered: !0 } });
				},
				onPointerLeave() {
					s || n({ type: `CONTEXT.SET`, context: { hovered: !1 } });
				},
				onClick(e) {
					Ie(e) === xS(o) && e.stopPropagation();
				},
			});
		},
		getLabelProps() {
			return t.element({ ...Bt.label.attrs, ...g, dir: i(`dir`), id: Lge(o) });
		},
		getControlProps() {
			return t.element({
				...Bt.control.attrs,
				...g,
				dir: i(`dir`),
				id: Rge(o),
				"aria-hidden": !0,
			});
		},
		getIndicatorProps() {
			return t.element({
				...Bt.indicator.attrs,
				...g,
				dir: i(`dir`),
				hidden: !m && !p,
			});
		},
		getHiddenInputProps() {
			return t.input({
				id: bS(o),
				type: `checkbox`,
				required: i(`required`),
				defaultChecked: p,
				disabled: s,
				"aria-labelledby": Lge(o),
				"aria-invalid": u,
				name: i(`name`),
				form: i(`form`),
				value: i(`value`),
				style: ige,
				onFocus() {
					n({
						type: `CONTEXT.SET`,
						context: { focused: !0, focusVisible: Er() },
					});
				},
				onBlur() {
					n({
						type: `CONTEXT.SET`,
						context: { focused: !1, focusVisible: !1 },
					});
				},
				onClick(e) {
					if (c) {
						e.preventDefault();
						return;
					}
					let t = e.currentTarget.checked;
					n({ type: `CHECKED.SET`, checked: t, isTrusted: !0 });
				},
			});
		},
	};
}
var { not: Vge } = p(),
	Hge = cn({
		props({ props: e }) {
			return { value: `on`, ...e, defaultChecked: e.defaultChecked ?? !1 };
		},
		initialState() {
			return `ready`;
		},
		context({ prop: e, bindable: t }) {
			return {
				checked: t(() => ({
					defaultValue: e(`defaultChecked`),
					value: e(`checked`),
					onChange(t) {
						e(`onCheckedChange`)?.({ checked: t });
					},
				})),
				fieldsetDisabled: t(() => ({ defaultValue: !1 })),
				focusVisible: t(() => ({ defaultValue: !1 })),
				active: t(() => ({ defaultValue: !1 })),
				focused: t(() => ({ defaultValue: !1 })),
				hovered: t(() => ({ defaultValue: !1 })),
			};
		},
		watch({ track: e, context: t, prop: n, action: r }) {
			e([() => n(`disabled`)], () => {
				r([`removeFocusIfNeeded`]);
			}),
				e([() => t.get(`checked`)], () => {
					r([`syncInputElement`]);
				});
		},
		effects: [`trackFormControlState`, `trackPressEvent`, `trackFocusVisible`],
		on: {
			"CHECKED.TOGGLE": [
				{
					guard: Vge(`isTrusted`),
					actions: [`toggleChecked`, `dispatchChangeEvent`],
				},
				{ actions: [`toggleChecked`] },
			],
			"CHECKED.SET": [
				{
					guard: Vge(`isTrusted`),
					actions: [`setChecked`, `dispatchChangeEvent`],
				},
				{ actions: [`setChecked`] },
			],
			"CONTEXT.SET": { actions: [`setContext`] },
		},
		computed: {
			indeterminate: ({ context: e }) => SS(e.get(`checked`)),
			checked: ({ context: e }) => Uge(e.get(`checked`)),
			disabled: ({ context: e, prop: t }) =>
				!!t(`disabled`) || e.get(`fieldsetDisabled`),
		},
		states: { ready: {} },
		implementations: {
			guards: { isTrusted: ({ event: e }) => !!e.isTrusted },
			effects: {
				trackPressEvent({ context: e, computed: t, scope: n }) {
					if (!t(`disabled`))
						return tge({
							pointerNode: zge(n),
							keyboardNode: xS(n),
							isValidKey: (e) => e.key === ` `,
							onPress: () => e.set(`active`, !1),
							onPressStart: () => e.set(`active`, !0),
							onPressEnd: () => e.set(`active`, !1),
						});
				},
				trackFocusVisible({ computed: e, scope: t }) {
					if (!e(`disabled`)) return Tr({ root: t.getRootNode?.() });
				},
				trackFormControlState({ context: e, scope: t }) {
					return cS(xS(t), {
						onFieldsetDisabledChange(t) {
							e.set(`fieldsetDisabled`, t);
						},
						onFormReset() {
							e.set(`checked`, e.initial(`checked`));
						},
					});
				},
			},
			actions: {
				setContext({ context: e, event: t }) {
					for (let n in t.context) e.set(n, t.context[n]);
				},
				syncInputElement({ context: e, computed: t, scope: n }) {
					let r = xS(n);
					r && (Ghe(r, t(`checked`)), (r.indeterminate = SS(e.get(`checked`))));
				},
				removeFocusIfNeeded({ context: e, prop: t }) {
					t(`disabled`) &&
						e.get(`focused`) &&
						(e.set(`focused`, !1), e.set(`focusVisible`, !1));
				},
				setChecked({ context: e, event: t }) {
					e.set(`checked`, t.checked);
				},
				toggleChecked({ context: e, computed: t }) {
					let n = SS(t(`checked`)) ? !0 : !t(`checked`);
					e.set(`checked`, n);
				},
				dispatchChangeEvent({ computed: e, scope: t }) {
					queueMicrotask(() => {
						qhe(xS(t), { checked: e(`checked`) });
					});
				},
			},
		},
	});
function SS(e) {
	return e === `indeterminate`;
}
function Uge(e) {
	return SS(e) ? !1 : !!e;
}
var Wge = (e) => e.ids?.positioner ?? `dialog:${e.id}:positioner`,
	Gge = (e) => e.ids?.backdrop ?? `dialog:${e.id}:backdrop`,
	CS = (e) => e.ids?.content ?? `dialog:${e.id}:content`,
	wS = (e, t) => {
		let n = e.ids?.trigger;
		return n == null
			? t
				? `dialog:${e.id}:trigger:${t}`
				: `dialog:${e.id}:trigger`
			: je(n)
				? n(t)
				: n;
	},
	TS = (e) => e.ids?.title ?? `dialog:${e.id}:title`,
	ES = (e) => e.ids?.description ?? `dialog:${e.id}:description`,
	Kge = (e) => e.ids?.closeTrigger ?? `dialog:${e.id}:close`,
	DS = (e) => e.getById(CS(e)),
	qge = (e) => e.getById(Wge(e)),
	Jge = (e) => e.getById(Gge(e)),
	Yge = (e) => e.getById(wS(e)),
	Xge = (e) => e.getById(TS(e)),
	Zge = (e) => e.getById(ES(e)),
	Qge = (e) => e.getById(Kge(e)),
	OS = (e) =>
		Or(
			e.getRootNode(),
			`[data-scope="dialog"][data-part="trigger"][data-ownedby="${e.id}"]`,
		),
	$ge = (e, t) => (t == null ? (Yge(e) ?? OS(e)[0]) : e.getById(wS(e, t)));
function e_e(e, t) {
	let { state: n, send: r, context: i, prop: a, scope: o } = e,
		s = a(`aria-label`),
		l = n.matches(`open`),
		u = i.get(`triggerValue`);
	return {
		open: l,
		setOpen(e) {
			n.matches(`open`) !== e && r({ type: e ? `OPEN` : `CLOSE` });
		},
		triggerValue: u,
		setTriggerValue(e) {
			r({ type: `TRIGGER_VALUE.SET`, value: e });
		},
		getTriggerProps(e = {}) {
			let { value: n } = e,
				i = n == null ? !1 : u === n;
			return t.button({
				...v.trigger.attrs,
				dir: a(`dir`),
				id: wS(o, n),
				"data-ownedby": o.id,
				"data-value": n,
				"aria-haspopup": `dialog`,
				type: `button`,
				"aria-expanded": n == null ? l : l && i,
				"data-state": l ? `open` : `closed`,
				"aria-controls": CS(o),
				"data-current": ht(i),
				onClick(e) {
					e.defaultPrevented ||
						r({
							type: l && n != null && !i ? `TRIGGER_VALUE.SET` : `TOGGLE`,
							value: n,
						});
				},
			});
		},
		getBackdropProps() {
			return t.element({
				...v.backdrop.attrs,
				dir: a(`dir`),
				hidden: !l,
				id: Gge(o),
				"data-state": l ? `open` : `closed`,
			});
		},
		getPositionerProps() {
			return t.element({
				...v.positioner.attrs,
				dir: a(`dir`),
				id: Wge(o),
				style: c({ pointerEvents: !l || !a(`modal`) ? `none` : void 0 }),
			});
		},
		getContentProps() {
			let e = i.get(`rendered`);
			return t.element({
				...v.content.attrs,
				dir: a(`dir`),
				role: a(`role`),
				hidden: !l,
				id: CS(o),
				tabIndex: -1,
				"data-state": l ? `open` : `closed`,
				"aria-modal": a(`modal`),
				"aria-label": s || void 0,
				"aria-labelledby": s || !e.title ? void 0 : TS(o),
				"aria-describedby": e.description ? ES(o) : void 0,
				style: c({ pointerEvents: a(`modal`) ? void 0 : `auto` }),
			});
		},
		getTitleProps() {
			return t.element({ ...v.title.attrs, dir: a(`dir`), id: TS(o) });
		},
		getDescriptionProps() {
			return t.element({ ...v.description.attrs, dir: a(`dir`), id: ES(o) });
		},
		getCloseTriggerProps() {
			return t.button({
				...v.closeTrigger.attrs,
				dir: a(`dir`),
				id: Kge(o),
				type: `button`,
				onClick(e) {
					e.defaultPrevented || (e.stopPropagation(), r({ type: `CLOSE` }));
				},
			});
		},
	};
}
var t_e = cn({
		props({ props: e, scope: t }) {
			let n = e.role === `alertdialog`,
				r = n ? () => Qge(t) : void 0,
				i = typeof e.modal == `boolean` ? e.modal : !0;
			return {
				role: `dialog`,
				modal: i,
				trapFocus: i,
				preventScroll: i,
				closeOnInteractOutside: i && !n,
				closeOnEscape: !0,
				restoreFocus: !0,
				initialFocusEl: r,
				...e,
			};
		},
		initialState({ prop: e }) {
			return e(`open`) || e(`defaultOpen`) ? `open` : `closed`;
		},
		context({ bindable: e, prop: t, scope: n }) {
			return {
				rendered: e(() => ({ defaultValue: { title: !0, description: !0 } })),
				triggerValue: e(() => ({
					defaultValue: t(`defaultTriggerValue`) ?? null,
					value: t(`triggerValue`),
					onChange(e) {
						let r = t(`onTriggerValueChange`);
						r && r({ value: e, triggerElement: $ge(n, e) });
					},
				})),
			};
		},
		watch({ track: e, action: t, prop: n }) {
			e([() => n(`open`)], () => {
				t([`toggleVisibility`]);
			});
		},
		states: {
			open: {
				entry: [`checkRenderedElements`, `setInitialFocus`],
				effects: [
					`trackDismissableElement`,
					`trapFocus`,
					`preventScroll`,
					`hideContentBelow`,
				],
				on: {
					"CONTROLLED.CLOSE": { target: `closed` },
					CLOSE: [
						{ guard: `isOpenControlled`, actions: [`invokeOnClose`] },
						{ target: `closed`, actions: [`invokeOnClose`] },
					],
					TOGGLE: [
						{ guard: `isOpenControlled`, actions: [`invokeOnClose`] },
						{ target: `closed`, actions: [`invokeOnClose`] },
					],
					"TRIGGER_VALUE.SET": { actions: [`setTriggerValue`] },
				},
			},
			closed: {
				on: {
					"CONTROLLED.OPEN": { target: `open` },
					OPEN: [
						{
							guard: `isOpenControlled`,
							actions: [`invokeOnOpen`, `setTriggerValue`],
						},
						{ target: `open`, actions: [`invokeOnOpen`, `setTriggerValue`] },
					],
					TOGGLE: [
						{
							guard: `isOpenControlled`,
							actions: [`invokeOnOpen`, `setTriggerValue`],
						},
						{ target: `open`, actions: [`invokeOnOpen`, `setTriggerValue`] },
					],
					"TRIGGER_VALUE.SET": { actions: [`setTriggerValue`] },
				},
			},
		},
		implementations: {
			guards: { isOpenControlled: ({ prop: e }) => e(`open`) != null },
			effects: {
				trackDismissableElement({ scope: e, send: t, prop: n }) {
					return u(() => DS(e), {
						type: `dialog`,
						defer: !0,
						pointerBlocking: n(`modal`),
						layerStyleTargets: [() => Jge(e), () => qge(e)],
						exclude: [Yge(e), ...OS(e)].filter(Boolean),
						onInteractOutside(e) {
							n(`onInteractOutside`)?.(e),
								n(`closeOnInteractOutside`) || e.preventDefault();
						},
						persistentElements: n(`persistentElements`),
						onFocusOutside: n(`onFocusOutside`),
						onPointerDownOutside: n(`onPointerDownOutside`),
						onRequestDismiss: n(`onRequestDismiss`),
						onEscapeKeyDown(e) {
							n(`onEscapeKeyDown`)?.(e),
								n(`closeOnEscape`) || e.preventDefault();
						},
						onDismiss() {
							t({ type: `CLOSE`, src: `interact-outside` });
						},
					});
				},
				preventScroll({ scope: e, prop: t }) {
					if (t(`preventScroll`)) return Fge(e.getDoc());
				},
				trapFocus({ scope: e, prop: t, context: n }) {
					return t(`trapFocus`)
						? Age(() => DS(e), {
								preventScroll: !0,
								returnFocusOnDeactivate: !!t(`restoreFocus`),
								initialFocus: t(`initialFocusEl`),
								setReturnFocus: (r) => {
									let i = t(`finalFocusEl`)?.();
									if (i) return i;
									let a = n.get(`triggerValue`);
									if (a) {
										let t = $ge(e, a);
										if (t) return t;
									}
									return OS(e)[0] || r;
								},
								getShadowRoot: !0,
							})
						: void 0;
				},
				hideContentBelow({ scope: e, prop: t }) {
					return t(`modal`) ? yge(() => [DS(e)], { defer: !0 }) : void 0;
				},
			},
			actions: {
				setInitialFocus({ prop: e, scope: t }) {
					e(`trapFocus`) ||
						se(() => {
							ege({ root: DS(t), getInitialEl: e(`initialFocusEl`) })?.focus({
								preventScroll: !0,
							});
						});
				},
				checkRenderedElements({ context: e, scope: t }) {
					se(() => {
						e.set(`rendered`, { title: !!Xge(t), description: !!Zge(t) });
					});
				},
				invokeOnClose({ prop: e }) {
					e(`onOpenChange`)?.({ open: !1 });
				},
				invokeOnOpen({ prop: e }) {
					e(`onOpenChange`)?.({ open: !0 });
				},
				setTriggerValue({ context: e, event: t }) {
					t.value !== void 0 && e.set(`triggerValue`, t.value);
				},
				toggleVisibility({ prop: e, send: t, event: n }) {
					t({
						type: e(`open`) ? `CONTROLLED.OPEN` : `CONTROLLED.CLOSE`,
						previousEvent: n,
					});
				},
			},
		},
	}),
	n_e = (e) => e.ids?.root ?? `progress-${e.id}`,
	r_e = (e) => e.ids?.track ?? `progress-${e.id}-track`,
	i_e = (e) => e.ids?.label ?? `progress-${e.id}-label`,
	a_e = (e) => e.ids?.circle ?? `progress-${e.id}-circle`;
function o_e(e, t) {
	let { context: n, computed: r, prop: i, send: a, scope: o } = e,
		s = r(`percent`),
		c = r(`isIndeterminate`) ? `` : r(`formatter`).format(s / 100),
		l = i(`max`),
		u = i(`min`),
		d = i(`orientation`),
		f = i(`translations`),
		p = r(`isIndeterminate`),
		m = n.get(`value`),
		h =
			f?.value({
				value: m,
				max: l,
				percent: s,
				min: u,
				formatter: r(`formatter`),
			}) ?? ``,
		g = s_e(m, l),
		_ = {
			role: `progressbar`,
			"aria-label": h,
			"data-max": l,
			"aria-valuemin": u,
			"aria-valuemax": l,
			"aria-valuenow": m ?? void 0,
			"data-orientation": d,
			"data-state": g,
		},
		v = u_e(e);
	return {
		value: m,
		valueAsString: h,
		min: u,
		max: l,
		percent: s,
		percentAsString: c,
		indeterminate: p,
		setValue(e) {
			a({ type: `VALUE.SET`, value: e });
		},
		setToMax() {
			a({ type: `VALUE.SET`, value: l });
		},
		setToMin() {
			a({ type: `VALUE.SET`, value: u });
		},
		getRootProps() {
			return t.element({
				dir: i(`dir`),
				...Ge.root.attrs,
				id: n_e(o),
				"data-max": l,
				"data-value": m ?? void 0,
				"data-state": g,
				"data-orientation": d,
				style: { "--percent": p ? void 0 : s },
			});
		},
		getLabelProps() {
			return t.element({
				dir: i(`dir`),
				id: i_e(o),
				...Ge.label.attrs,
				"data-orientation": d,
			});
		},
		getValueTextProps() {
			return t.element({
				dir: i(`dir`),
				"aria-live": `polite`,
				...Ge.valueText.attrs,
			});
		},
		getTrackProps() {
			return t.element({ dir: i(`dir`), id: r_e(o), ...Ge.track.attrs, ..._ });
		},
		getRangeProps() {
			return t.element({
				dir: i(`dir`),
				...Ge.range.attrs,
				"data-orientation": d,
				"data-state": g,
				style: {
					[r(`isHorizontal`) ? `width` : `height`]: p ? void 0 : `${s}%`,
				},
			});
		},
		getCircleProps() {
			return t.element({
				dir: i(`dir`),
				id: a_e(o),
				...Ge.circle.attrs,
				..._,
				...v.root,
			});
		},
		getCircleTrackProps() {
			return t.element({
				dir: i(`dir`),
				"data-orientation": d,
				...Ge.circleTrack.attrs,
				...v.track,
			});
		},
		getCircleRangeProps() {
			return t.element({
				dir: i(`dir`),
				...Ge.circleRange.attrs,
				...v.range,
				"data-state": g,
			});
		},
		getViewProps(e) {
			return t.element({
				dir: i(`dir`),
				...Ge.view.attrs,
				"data-state": e.state,
				hidden: e.state !== g,
			});
		},
	};
}
function s_e(e, t) {
	return e == null ? `indeterminate` : e === t ? `complete` : `loading`;
}
var c_e = {
		style: {
			"--radius": `calc(var(--size) / 2 - var(--thickness) / 2)`,
			cx: `calc(var(--size) / 2)`,
			cy: `calc(var(--size) / 2)`,
			r: `var(--radius)`,
			fill: `transparent`,
			strokeWidth: `var(--thickness)`,
		},
	},
	l_e = { style: { width: `var(--size)`, height: `var(--size)` } };
function u_e(e) {
	let { context: t, computed: n } = e;
	return {
		root: l_e,
		track: c_e,
		range: {
			opacity: t.get(`value`) === 0 ? 0 : void 0,
			style: {
				...c_e.style,
				"--percent": n(`percent`),
				"--circumference": `calc(2 * 3.14159 * var(--radius))`,
				"--offset": `calc(var(--circumference) * (100 - var(--percent)) / 100)`,
				strokeDashoffset: `calc(var(--circumference) * ((100 - var(--percent)) / 100))`,
				strokeDasharray: n(`isIndeterminate`) ? void 0 : `var(--circumference)`,
				transformOrigin: `center`,
				transform: `rotate(-90deg)`,
			},
		},
	};
}
var d_e = cn({
		props({ props: e }) {
			let t = e.min ?? 0,
				n = e.max ?? 100;
			return {
				orientation: `horizontal`,
				...e,
				max: n,
				min: t,
				defaultValue: e.defaultValue === void 0 ? m_e(t, n) : e.defaultValue,
				formatOptions: { style: `percent`, ...e.formatOptions },
				translations: {
					value: ({ value: e, percent: t, formatter: n }) => {
						if (e === null) return `loading...`;
						if (n) {
							let r = n.resolvedOptions().style === `percent` ? t / 100 : e;
							return n.format(r);
						}
						return e.toString();
					},
					...e.translations,
				},
			};
		},
		initialState() {
			return `idle`;
		},
		entry: [`validateContext`],
		context({ bindable: e, prop: t }) {
			return {
				value: e(() => ({
					defaultValue: t(`defaultValue`),
					value: t(`value`),
					onChange(e) {
						t(`onValueChange`)?.({ value: e });
					},
				})),
			};
		},
		computed: {
			isIndeterminate: ({ context: e }) => e.get(`value`) === null,
			percent({ context: e, prop: t }) {
				let n = e.get(`value`);
				return ce(n) ? jhe(n, t(`min`), t(`max`)) * 100 : -1;
			},
			formatter: Vhe(
				({ prop: e }) => [e(`locale`), e(`formatOptions`)],
				([e, t]) => new Intl.NumberFormat(e, t),
			),
			isHorizontal: ({ prop: e }) => e(`orientation`) === `horizontal`,
		},
		states: { idle: { on: { "VALUE.SET": { actions: [`setValue`] } } } },
		implementations: {
			actions: {
				setValue: ({ context: e, event: t, prop: n }) => {
					let r =
						t.value === null ? null : Math.max(0, Math.min(t.value, n(`max`)));
					e.set(`value`, r);
				},
				validateContext: ({ context: e, prop: t }) => {
					let n = t(`max`),
						r = t(`min`),
						i = e.get(`value`);
					if (i != null) {
						if (!kS(n))
							throw Error(
								`[progress] The max value passed \`${n}\` is not a valid number`,
							);
						if (!f_e(i, n))
							throw Error(
								`[progress] The value passed \`${i}\` exceeds the max value \`${n}\``,
							);
						if (!p_e(i, r))
							throw Error(
								`[progress] The value passed \`${i}\` exceeds the min value \`${r}\``,
							);
					}
				},
			},
		},
	}),
	kS = (e) => ce(e) && !isNaN(e),
	f_e = (e, t) => kS(e) && e <= t,
	p_e = (e, t) => kS(e) && e >= t,
	m_e = (e, t) => e + (t - e) / 2,
	AS = (e) => e.ids?.root ?? `radio-group:${e.id}`,
	h_e = (e) => e.ids?.label ?? `radio-group:${e.id}:label`,
	g_e = (e, t) => e.ids?.item?.(t) ?? `radio-group:${e.id}:radio:${t}`,
	jS = (e, t) =>
		e.ids?.itemHiddenInput?.(t) ?? `radio-group:${e.id}:radio:input:${t}`,
	__e = (e, t) =>
		e.ids?.itemControl?.(t) ?? `radio-group:${e.id}:radio:control:${t}`,
	v_e = (e, t) =>
		e.ids?.itemLabel?.(t) ?? `radio-group:${e.id}:radio:label:${t}`,
	y_e = (e) => e.ids?.indicator ?? `radio-group:${e.id}:indicator`,
	MS = (e) => e.getById(AS(e)),
	b_e = (e, t) => e.getById(jS(e, t)),
	x_e = (e) => e.getById(y_e(e)),
	S_e = (e) => MS(e)?.querySelector(`input:not(:disabled)`),
	C_e = (e) => MS(e)?.querySelector(`input:not(:disabled):checked`),
	w_e = (e) => {
		let t = `input[type=radio][data-ownedby='${CSS.escape(AS(e))}']:not([disabled])`;
		return Or(MS(e), t);
	},
	T_e = (e, t) => {
		if (t) return e.getById(g_e(e, t));
	},
	E_e = (e) => ({
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.offsetWidth ?? 0,
		height: e?.offsetHeight ?? 0,
	});
function D_e(e, t) {
	let { context: n, send: r, computed: i, prop: a, scope: o } = e,
		s = i(`isDisabled`),
		c = a(`invalid`),
		l = a(`readOnly`);
	function u(e) {
		return {
			value: e.value,
			invalid: !!e.invalid || !!c,
			disabled: !!e.disabled || s,
			checked: n.get(`value`) === e.value,
			focused: n.get(`focusedValue`) === e.value,
			focusVisible: n.get(`focusVisibleValue`) === e.value,
			hovered: n.get(`hoveredValue`) === e.value,
			active: n.get(`activeValue`) === e.value,
		};
	}
	function d(e) {
		let t = u(e);
		return {
			"data-focus": ht(t.focused),
			"data-focus-visible": ht(t.focusVisible),
			"data-disabled": ht(t.disabled),
			"data-readonly": ht(l),
			"data-state": t.checked ? `checked` : `unchecked`,
			"data-hover": ht(t.hovered),
			"data-invalid": ht(t.invalid),
			"data-orientation": a(`orientation`),
			"data-ssr": ht(n.get(`ssr`)),
		};
	}
	let f = () => {
		(C_e(o) ?? S_e(o))?.focus();
	};
	return {
		focus: f,
		value: n.get(`value`),
		setValue(e) {
			r({ type: `SET_VALUE`, value: e, isTrusted: !1 });
		},
		clearValue() {
			r({ type: `SET_VALUE`, value: null, isTrusted: !1 });
		},
		getRootProps() {
			return t.element({
				...ln.root.attrs,
				role: `radiogroup`,
				id: AS(o),
				"aria-labelledby": h_e(o),
				"aria-required": a(`required`) || void 0,
				"aria-disabled": s || void 0,
				"aria-readonly": l || void 0,
				"data-orientation": a(`orientation`),
				"data-disabled": ht(s),
				"data-invalid": ht(c),
				"data-required": ht(a(`required`)),
				"aria-orientation": a(`orientation`),
				dir: a(`dir`),
				style: { position: `relative` },
			});
		},
		getLabelProps() {
			return t.element({
				...ln.label.attrs,
				dir: a(`dir`),
				"data-orientation": a(`orientation`),
				"data-disabled": ht(s),
				"data-invalid": ht(c),
				"data-required": ht(a(`required`)),
				id: h_e(o),
				onClick: f,
			});
		},
		getItemState: u,
		getItemProps(e) {
			let n = u(e);
			return t.label({
				...ln.item.attrs,
				dir: a(`dir`),
				id: g_e(o, e.value),
				htmlFor: jS(o, e.value),
				...d(e),
				onPointerMove() {
					n.disabled ||
						n.hovered ||
						r({ type: `SET_HOVERED`, value: e.value, hovered: !0 });
				},
				onPointerLeave() {
					n.disabled || r({ type: `SET_HOVERED`, value: null });
				},
				onPointerDown(t) {
					n.disabled ||
						(Dt(t) &&
							(n.focused && t.pointerType === `mouse` && t.preventDefault(),
							r({ type: `SET_ACTIVE`, value: e.value, active: !0 })));
				},
				onPointerUp() {
					n.disabled || r({ type: `SET_ACTIVE`, value: null });
				},
				onClick() {
					!n.disabled && ft() && b_e(o, e.value)?.focus();
				},
			});
		},
		getItemTextProps(e) {
			return t.element({
				...ln.itemText.attrs,
				dir: a(`dir`),
				id: v_e(o, e.value),
				...d(e),
			});
		},
		getItemControlProps(e) {
			let n = u(e);
			return t.element({
				...ln.itemControl.attrs,
				dir: a(`dir`),
				id: __e(o, e.value),
				"data-active": ht(n.active),
				"aria-hidden": !0,
				...d(e),
			});
		},
		getItemHiddenInputProps(e) {
			let n = u(e);
			return t.input({
				"data-ownedby": AS(o),
				id: jS(o, e.value),
				type: `radio`,
				name: a(`name`) || a(`id`),
				form: a(`form`),
				value: e.value,
				required: a(`required`),
				"aria-labelledby": v_e(o, e.value),
				"aria-invalid": n.invalid || void 0,
				onClick(t) {
					if (l) {
						t.preventDefault();
						return;
					}
					t.currentTarget.checked &&
						r({ type: `SET_VALUE`, value: e.value, isTrusted: !0 });
				},
				onBlur() {
					r({
						type: `SET_FOCUSED`,
						value: null,
						focused: !1,
						focusVisible: !1,
					});
				},
				onFocus() {
					let t = Er();
					r({
						type: `SET_FOCUSED`,
						value: e.value,
						focused: !0,
						focusVisible: t,
					});
				},
				onKeyDown(t) {
					t.defaultPrevented ||
						(t.key === ` ` &&
							r({ type: `SET_ACTIVE`, value: e.value, active: !0 }));
				},
				onKeyUp(e) {
					e.defaultPrevented ||
						(e.key === ` ` && r({ type: `SET_ACTIVE`, value: null }));
				},
				disabled: n.disabled || l,
				defaultChecked: n.checked,
				style: ige,
			});
		},
		getIndicatorProps() {
			let e = n.get(`indicatorRect`),
				i = n.get(`animateIndicator`);
			return t.element({
				id: y_e(o),
				...ln.indicator.attrs,
				dir: a(`dir`),
				hidden: n.get(`value`) == null || O_e(e),
				"data-disabled": ht(s),
				"data-orientation": a(`orientation`),
				onTransitionEnd(e) {
					Ie(e) === e.currentTarget && r({ type: `INDICATOR_TRANSITION_END` });
				},
				style: {
					"--transition-property": `left, top, width, height`,
					"--left": sS(e?.x),
					"--top": sS(e?.y),
					"--width": sS(e?.width),
					"--height": sS(e?.height),
					position: `absolute`,
					willChange: i ? `var(--transition-property)` : `auto`,
					transitionProperty: i ? `var(--transition-property)` : `none`,
					transitionDuration: i ? `var(--transition-duration, 150ms)` : `0ms`,
					transitionTimingFunction: `var(--transition-timing-function)`,
					[a(`orientation`) === `horizontal` ? `left` : `top`]:
						a(`orientation`) === `horizontal` ? `var(--left)` : `var(--top)`,
				},
			});
		},
	};
}
var O_e = (e) =>
		e == null || (e.width === 0 && e.height === 0 && e.x === 0 && e.y === 0),
	{ not: k_e } = p(),
	A_e = cn({
		props({ props: e }) {
			return { orientation: `vertical`, ...e };
		},
		initialState() {
			return `idle`;
		},
		context({ prop: e, bindable: t }) {
			return {
				value: t(() => ({
					defaultValue: e(`defaultValue`),
					value: e(`value`),
					onChange(t) {
						e(`onValueChange`)?.({ value: t });
					},
				})),
				activeValue: t(() => ({ defaultValue: null })),
				focusedValue: t(() => ({ defaultValue: null })),
				focusVisibleValue: t(() => ({ defaultValue: null })),
				hoveredValue: t(() => ({ defaultValue: null })),
				indicatorRect: t(() => ({ defaultValue: null })),
				animateIndicator: t(() => ({ defaultValue: !1 })),
				fieldsetDisabled: t(() => ({ defaultValue: !1 })),
				ssr: t(() => ({ defaultValue: !0 })),
			};
		},
		refs() {
			return {
				indicatorCleanup: null,
				focusVisibleValue: null,
				prevValue: null,
			};
		},
		computed: {
			isDisabled: ({ prop: e, context: t }) =>
				!!e(`disabled`) || t.get(`fieldsetDisabled`),
		},
		entry: [`syncPrevValue`, `syncIndicatorRect`, `syncSsr`],
		exit: [`cleanupObserver`],
		effects: [`trackFormControlState`, `trackFocusVisible`],
		watch({ track: e, action: t, context: n }) {
			e([() => n.get(`value`)], () => {
				t([`syncIndicatorAnimation`, `syncIndicatorRect`, `syncInputElements`]);
			});
		},
		on: {
			SET_VALUE: [
				{
					guard: k_e(`isTrusted`),
					actions: [`setValue`, `dispatchChangeEvent`],
				},
				{ actions: [`setValue`] },
			],
			SET_HOVERED: { actions: [`setHovered`] },
			SET_ACTIVE: { actions: [`setActive`] },
			SET_FOCUSED: { actions: [`setFocused`] },
			INDICATOR_TRANSITION_END: { actions: [`clearIndicatorAnimation`] },
		},
		states: { idle: {} },
		implementations: {
			guards: { isTrusted: ({ event: e }) => !!e.isTrusted },
			effects: {
				trackFormControlState({ context: e, scope: t }) {
					return cS(MS(t), {
						onFieldsetDisabledChange(t) {
							e.set(`fieldsetDisabled`, t);
						},
						onFormReset() {
							e.set(`value`, e.initial(`value`));
						},
					});
				},
				trackFocusVisible({ scope: e }) {
					return Tr({ root: e.getRootNode?.() });
				},
			},
			actions: {
				setValue({ context: e, event: t }) {
					e.set(`value`, t.value);
				},
				setHovered({ context: e, event: t }) {
					e.set(`hoveredValue`, t.value);
				},
				setActive({ context: e, event: t }) {
					e.set(`activeValue`, t.value);
				},
				setFocused({ context: e, event: t }) {
					e.set(`focusedValue`, t.value);
					let n = t.value != null && t.focusVisible ? t.value : null;
					e.set(`focusVisibleValue`, n);
				},
				syncPrevValue({ context: e, refs: t }) {
					t.set(`prevValue`, e.get(`value`));
				},
				syncIndicatorAnimation({ context: e, refs: t }) {
					let n = t.get(`prevValue`),
						r = e.get(`value`),
						i = n != null && r != null && n !== r;
					e.set(`animateIndicator`, i), t.set(`prevValue`, r);
				},
				clearIndicatorAnimation({ context: e }) {
					e.set(`animateIndicator`, !1);
				},
				syncInputElements({ context: e, scope: t }) {
					w_e(t).forEach((t) => {
						t.checked = t.value === e.get(`value`);
					});
				},
				cleanupObserver({ refs: e }) {
					e.get(`indicatorCleanup`)?.();
				},
				syncSsr({ context: e }) {
					e.set(`ssr`, !1);
				},
				syncIndicatorRect({ context: e, scope: t, refs: n }) {
					if ((n.get(`indicatorCleanup`)?.(), !x_e(t))) return;
					let r = e.get(`value`),
						i = T_e(t, r);
					if (r == null || !i) {
						e.set(`indicatorRect`, null);
						return;
					}
					let a = () => {
						e.set(`indicatorRect`, E_e(i));
					};
					a();
					let o = rge.observe(i, a);
					n.set(`indicatorCleanup`, o);
				},
				dispatchChangeEvent({ context: e, scope: t }) {
					w_e(t).forEach((t) => {
						let n = t.value === e.get(`value`);
						n !== t.checked && qhe(t, { checked: n });
					});
				},
			},
		},
	}),
	j_e = (e) => {
		if (!e) return;
		let t = Ct(e),
			n = Nt(e),
			r = Wt(e),
			i = () => {
				requestAnimationFrame(() => {
					e.style.height = `auto`;
					let n;
					(n =
						t.boxSizing === `content-box`
							? e.scrollHeight -
								(parseFloat(t.paddingTop) + parseFloat(t.paddingBottom))
							: e.scrollHeight +
								parseFloat(t.borderTopWidth) +
								parseFloat(t.borderBottomWidth)),
						t.maxHeight !== `none` && n > parseFloat(t.maxHeight)
							? (t.overflowY === `hidden` && (e.style.overflowY = `scroll`),
								(n = parseFloat(t.maxHeight)))
							: t.overflowY !== `hidden` && (e.style.overflowY = `hidden`),
						(e.style.height = `${n}px`);
				});
			};
		e.addEventListener(`input`, i), e.form?.addEventListener(`reset`, i);
		let a = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), `value`);
		a &&
			Object.defineProperty(e, "value", {
				...a,
				set(t) {
					let r = a.get?.call(this);
					a.set?.call(this, t),
						i(),
						r !== t &&
							queueMicrotask(() => {
								e.dispatchEvent(new n.InputEvent(`input`, { bubbles: !0 }));
							});
				},
			});
		let o = new n.ResizeObserver(() => {
			requestAnimationFrame(() => i());
		});
		o.observe(e);
		let s = new n.MutationObserver(() => i());
		return (
			s.observe(e, {
				attributes: !0,
				attributeFilter: [`rows`, `placeholder`],
			}),
			r.fonts?.addEventListener(`loadingdone`, i),
			() => {
				e.removeEventListener(`input`, i),
					e.form?.removeEventListener(`reset`, i),
					r.fonts?.removeEventListener(`loadingdone`, i),
					o.disconnect(),
					s.disconnect();
			}
		);
	},
	[NS, M_e] = De({
		name: `RenderStrategyContext`,
		hookName: `useRenderStrategyContext`,
		providerName: `<RenderStrategyPropsProvider />`,
	}),
	PS = (e) => Dr()(e, [`lazyMount`, `unmountOnExit`]),
	[FS, IS] = De({
		name: `CheckboxContext`,
		hookName: `useCheckboxContext`,
		providerName: `<CheckboxProvider />`,
	}),
	N_e = (e) => e.children(IS()),
	LS = (0, k.forwardRef)((e, t) => {
		let n = Ue(IS().getControlProps(), e);
		return (0, K.jsx)(be.div, { ...n, ref: t });
	});
LS.displayName = `CheckboxControl`;
var [P_e, RS] = De({
		name: `FieldsetContext`,
		hookName: `useFieldsetContext`,
		providerName: `<FieldsetProvider />`,
		strict: !1,
	}),
	F_e = typeof window < `u` ? k.useLayoutEffect : k.useEffect;
function I_e(e) {
	let { value: t, onChange: n, defaultValue: r } = e,
		[i, a] = (0, k.useState)(r),
		o = t !== void 0;
	return [o ? t : i, (0, k.useCallback)((e) => (o || a(e), n?.(e)), [o, n])];
}
function L_e(e = {}) {
	let t = RS(),
		{
			defaultValue: n,
			value: r,
			onValueChange: i,
			disabled: a = t?.disabled,
			readOnly: o,
			name: s,
			invalid: c = t?.invalid,
			maxSelectedValues: l,
		} = e,
		u = !(a || o),
		d = qee(i, { sync: !0 }),
		[f, p] = I_e({ value: r, defaultValue: n || [], onChange: d }),
		m = (e) => f.some((t) => String(t) === String(e)),
		h = (e) => {
			m(e) ? v(e) : _(e);
		},
		g = l != null && f.length >= l,
		_ = (e) => {
			u && (m(e) || g || p(f.concat(e)));
		},
		v = (e) => {
			u && p(f.filter((t) => String(t) !== String(e)));
		};
	return {
		isChecked: m,
		value: f,
		name: s,
		disabled: !!a,
		readOnly: !!o,
		invalid: !!c,
		setValue: p,
		addValue: _,
		toggleValue: h,
		getItemProps: (e) => {
			let t = e.value == null ? void 0 : m(e.value);
			return {
				checked: t,
				onCheckedChange() {
					e.value != null && h(e.value);
				},
				name: s,
				disabled: a || (g && !t),
				readOnly: o,
				invalid: c,
			};
		},
	};
}
var [zS, R_e] = De({
		name: `CheckboxGroupContext`,
		hookName: `useCheckboxGroupContext`,
		providerName: `<CheckboxGroupProvider />`,
		strict: !1,
	}),
	z_e = Dr(),
	BS = (0, k.forwardRef)((e, t) => {
		let [n, r] = z_e(e, [
			`defaultValue`,
			`value`,
			`onValueChange`,
			`disabled`,
			`invalid`,
			`readOnly`,
			`name`,
			`maxSelectedValues`,
		]);
		return (0, K.jsx)(zS, {
			value: L_e(n),
			children: (0, K.jsx)(be.div, {
				ref: t,
				role: `group`,
				...r,
				...ke.build().group.attrs,
			}),
		});
	});
BS.displayName = `CheckboxGroup`;
var B_e = Dr(),
	VS = (0, k.forwardRef)((e, t) => {
		let [n, r] = B_e(e, [`value`]);
		return (0, K.jsx)(zS, {
			value: n.value,
			children: (0, K.jsx)(be.div, {
				ref: t,
				role: `group`,
				...r,
				...ke.build().group.attrs,
			}),
		});
	});
VS.displayName = `CheckboxGroupProvider`;
var [HS, US] = De({
		name: `FieldContext`,
		hookName: `useFieldContext`,
		providerName: `<FieldProvider />`,
		strict: !1,
	}),
	V_e = (e) => e.children(US()),
	WS = (0, k.forwardRef)((e, t) => {
		let n = US(),
			r = Ue(n.getErrorTextProps(), e);
		return n?.invalid ? (0, K.jsx)(be.span, { ...r, ref: t }) : null;
	});
WS.displayName = `FieldErrorText`;
var GS = (0, k.forwardRef)((e, t) => {
	let n = Ue(US()?.getHelperTextProps(), e);
	return (0, K.jsx)(be.span, { ...n, ref: t });
});
GS.displayName = `FieldHelperText`;
var KS = (0, k.forwardRef)((e, t) => {
	let n = Ue(US()?.getInputProps(), e);
	return (0, K.jsx)(be.input, { ...n, ref: t });
});
KS.displayName = `FieldInput`;
var qS = (e) => {
	let { value: t, children: n } = e,
		r = US();
	return (0, K.jsx)(HS, {
		value: (0, k.useMemo)(() => {
			if (!r) throw Error(`Field.Item must be used within Field.Root`);
			let e = `field::${r.ids.control}::item::${t}`,
				n = `${e}::label`,
				i = () => ({ ...r.getInputProps(), id: e });
			return {
				...r,
				ids: { ...r.ids, control: e, label: n },
				getLabelProps: () => ({ ...r.getLabelProps(), id: n, htmlFor: e }),
				getInputProps: () => ({ ...i(), ...te.input.attrs }),
				getSelectProps: () => ({ ...i(), ...te.select.attrs }),
				getTextareaProps: () => ({ ...i(), ...te.textarea.attrs }),
			};
		}, [r, t]),
		children: n,
	});
};
qS.displayName = `FieldItem`;
var JS = (0, k.forwardRef)((e, t) => {
	let n = Ue(US()?.getLabelProps(), e);
	return (0, K.jsx)(be.label, { ...n, ref: t });
});
JS.displayName = `FieldLabel`;
var YS = (0, k.forwardRef)(({ fallback: e, ...t }, n) => {
	let r = US();
	if (!r.required) return e;
	let i = Ue(r.getRequiredIndicatorProps(), t);
	return (0, K.jsx)(be.span, { ...i, ref: n, children: t.children ?? `*` });
});
YS.displayName = `FieldRequiredIndicator`;
var H_e = (e = {}) => {
		let t = RS(),
			n = g(),
			{
				ids: r,
				target: i,
				disabled: a = !!t?.disabled,
				invalid: o = !1,
				readOnly: s = !1,
				required: c = !1,
			} = e,
			[l, u] = (0, k.useState)(!1),
			[d, f] = (0, k.useState)(!1),
			p = (0, k.useId)(),
			m = e.id ?? p,
			h = (0, k.useRef)(null),
			_ = r?.control ?? `field::${m}`,
			v = r?.errorText ?? `field::${m}::error-text`,
			y = r?.helperText ?? `field::${m}::helper-text`,
			b = r?.label ?? `field::${m}::label`;
		F_e(() => {
			let e = h.current;
			if (!e) return;
			let t = () => {
				let e = n.getRootNode();
				u(!!e.getElementById(v)), f(!!e.getElementById(y));
			};
			t();
			let r = new (n.getWindow().MutationObserver)(t);
			return r.observe(e, { childList: !0, subtree: !0 }), () => r.disconnect();
		}, [n, v, y]);
		let ee = (0, k.useMemo)(() => {
				let e = [];
				return l && o && e.push(v), d && e.push(y), e.join(` `) || void 0;
			}, [o, v, y, l, d]),
			ne = (0, k.useMemo)(
				() => () => ({
					...te.root.attrs,
					id: _,
					ref: h,
					role: `group`,
					"data-disabled": ht(a),
					"data-invalid": ht(o),
					"data-readonly": ht(s),
				}),
				[a, o, s, _],
			),
			re = i ? `field::${m}::item::${i}` : void 0,
			x = (0, k.useMemo)(
				() => () => ({
					...te.label.attrs,
					id: b,
					"data-disabled": ht(a),
					"data-invalid": ht(o),
					"data-readonly": ht(s),
					"data-required": ht(c),
					htmlFor: re ?? m,
				}),
				[a, o, s, c, m, b, re],
			),
			ie = (0, k.useMemo)(
				() => () => ({
					"aria-describedby": ee,
					"aria-invalid": xee(o),
					"data-invalid": ht(o),
					"data-required": ht(c),
					"data-readonly": ht(s),
					id: m,
					required: c,
					disabled: a,
					readOnly: s,
				}),
				[ee, o, c, s, m, a],
			),
			ae = (0, k.useMemo)(() => () => ({ ...ie(), ...te.input.attrs }), [ie]),
			oe = (0, k.useMemo)(
				() => () => ({ ...ie(), ...te.textarea.attrs }),
				[ie],
			),
			se = (0, k.useMemo)(() => () => ({ ...ie(), ...te.select.attrs }), [ie]),
			ce = (0, k.useMemo)(
				() => () => ({ id: y, ...te.helperText.attrs, "data-disabled": ht(a) }),
				[a, y],
			),
			le = (0, k.useMemo)(
				() => () => ({ id: v, ...te.errorText.attrs, "aria-live": `polite` }),
				[v],
			),
			ue = (0, k.useMemo)(
				() => () => ({ "aria-hidden": !0, ...te.requiredIndicator.attrs }),
				[],
			);
		return {
			ariaDescribedby: ee,
			ids: { root: _, control: m, label: b, errorText: v, helperText: y },
			refs: { rootRef: h },
			disabled: a,
			invalid: o,
			readOnly: s,
			required: c,
			getLabelProps: x,
			getRootProps: ne,
			getInputProps: ae,
			getTextareaProps: oe,
			getSelectProps: se,
			getHelperTextProps: ce,
			getErrorTextProps: le,
			getRequiredIndicatorProps: ue,
		};
	},
	U_e = Dr(),
	XS = (0, k.forwardRef)((e, t) => {
		let [n, r] = U_e(e, [
				`id`,
				`ids`,
				`disabled`,
				`invalid`,
				`readOnly`,
				`required`,
				`target`,
			]),
			i = H_e(n),
			a = Ue(i.getRootProps(), r);
		return (0, K.jsx)(HS, {
			value: i,
			children: (0, K.jsx)(be.div, { ...a, ref: b(t, i.refs.rootRef) }),
		});
	});
XS.displayName = `FieldRoot`;
var W_e = Dr(),
	ZS = (0, k.forwardRef)((e, t) => {
		let [{ value: n }, r] = W_e(e, [`value`]),
			i = Ue(n.getRootProps(), r);
		return (0, K.jsx)(HS, {
			value: n,
			children: (0, K.jsx)(be.div, { ...i, ref: t }),
		});
	});
ZS.displayName = `FieldRootProvider`;
var QS = (0, k.forwardRef)((e, t) => {
	let n = Ue(US()?.getSelectProps(), e);
	return (0, K.jsx)(be.select, { ...n, ref: t });
});
QS.displayName = `FieldSelect`;
var $S = (0, k.forwardRef)((e, t) => {
	let { autoresize: n, ...r } = e,
		i = (0, k.useRef)(null),
		a = Ue(
			US()?.getTextareaProps(),
			{ style: { resize: n ? `none` : void 0 } },
			r,
		);
	return (
		(0, k.useEffect)(() => {
			if (n) return j_e(i.current);
		}, [n]),
		(0, K.jsx)(be.textarea, { ...a, ref: b(t, i) })
	);
});
$S.displayName = `FieldTextarea`;
var eC = re({
		Context: () => V_e,
		ErrorText: () => WS,
		HelperText: () => GS,
		Input: () => KS,
		Item: () => qS,
		Label: () => JS,
		RequiredIndicator: () => YS,
		Root: () => XS,
		RootProvider: () => ZS,
		Select: () => QS,
		Textarea: () => $S,
	}),
	tC = (0, k.forwardRef)((e, t) => {
		let n = Ue(IS().getHiddenInputProps(), e),
			r = US();
		return (0, K.jsx)(be.input, {
			"aria-describedby": r?.ariaDescribedby,
			...n,
			ref: t,
		});
	});
tC.displayName = `CheckboxHiddenInput`;
var nC = (0, k.forwardRef)((e, t) => {
	let { indeterminate: n, ...r } = e,
		i = IS(),
		a = Ue(i.getIndicatorProps(), r),
		o = n ? i.indeterminate : i.checked;
	return (0, K.jsx)(be.div, { ...a, hidden: !o, ref: t });
});
nC.displayName = `CheckboxIndicator`;
var rC = (0, k.forwardRef)((e, t) => {
	let n = Ue(IS().getLabelProps(), e);
	return (0, K.jsx)(be.span, { ...n, ref: t });
});
rC.displayName = `CheckboxLabel`;
var G_e = (e = {}) => {
		let t = R_e(),
			n = US(),
			r = (0, k.useMemo)(
				() => Ue(t?.getItemProps({ value: e.value }) ?? {}, e),
				[e, t],
			),
			i = (0, k.useId)(),
			{ getRootNode: a } = g(),
			{ dir: o } = ue();
		return Bge(
			Ne(Hge, {
				id: i,
				ids: { label: n?.ids.label, hiddenInput: n?.ids.control },
				dir: o,
				disabled: n?.disabled,
				readOnly: n?.readOnly,
				invalid: n?.invalid,
				required: n?.required,
				getRootNode: a,
				...r,
			}),
			Te,
		);
	},
	K_e = Dr(),
	iC = (0, k.forwardRef)((e, t) => {
		let [n, r] = K_e(e, [
				`checked`,
				`defaultChecked`,
				`disabled`,
				`form`,
				`id`,
				`ids`,
				`invalid`,
				`name`,
				`onCheckedChange`,
				`readOnly`,
				`required`,
				`value`,
			]),
			i = G_e(n),
			a = Ue(i.getRootProps(), r);
		return (0, K.jsx)(FS, {
			value: i,
			children: (0, K.jsx)(be.label, { ...a, ref: t }),
		});
	});
iC.displayName = `CheckboxRoot`;
var q_e = Dr(),
	aC = (0, k.forwardRef)((e, t) => {
		let [{ value: n }, r] = q_e(e, [`value`]),
			i = Ue(n.getRootProps(), r);
		return (0, K.jsx)(FS, {
			value: n,
			children: (0, K.jsx)(be.label, { ...i, ref: t }),
		});
	});
aC.displayName = `CheckboxRootProvider`;
var oC = re({
		Context: () => N_e,
		Control: () => LS,
		Group: () => BS,
		GroupProvider: () => VS,
		HiddenInput: () => tC,
		Indicator: () => nC,
		Label: () => rC,
		Root: () => iC,
		RootProvider: () => aC,
	}),
	[sC, cC] = De({
		name: `DialogContext`,
		hookName: `useDialogContext`,
		providerName: `<DialogProvider />`,
	}),
	lC = (0, k.forwardRef)((e, t) => {
		let n = cC(),
			r = kr({ ...M_e(), present: n.open }),
			i = Ue(n.getBackdropProps(), r.getPresenceProps(), e);
		return r.unmounted ? null : (0, K.jsx)(be.div, { ...i, ref: b(r.ref, t) });
	});
lC.displayName = `DialogBackdrop`;
var uC = (0, k.forwardRef)((e, t) => {
	let n = Ue(cC().getCloseTriggerProps(), e);
	return (0, K.jsx)(be.button, { ...n, ref: t });
});
uC.displayName = `DialogCloseTrigger`;
var dC = (0, k.forwardRef)((e, t) => {
	let n = cC(),
		r = zr(),
		i = Ue(n.getContentProps(), r.getPresenceProps(), e);
	return r.unmounted ? null : (0, K.jsx)(be.div, { ...i, ref: b(r.ref, t) });
});
dC.displayName = `DialogContent`;
var J_e = (e) => e.children(cC()),
	fC = (0, k.forwardRef)((e, t) => {
		let n = Ue(cC().getDescriptionProps(), e);
		return (0, K.jsx)(be.div, { ...n, ref: t });
	});
fC.displayName = `DialogDescription`;
var pC = (0, k.forwardRef)((e, t) => {
	let n = Ue(cC().getPositionerProps(), e);
	return zr().unmounted ? null : (0, K.jsx)(be.div, { ...n, ref: t });
});
pC.displayName = `DialogPositioner`;
var Y_e = (e) => {
		let t = (0, k.useId)(),
			{ getRootNode: n } = g(),
			{ dir: r } = ue();
		return e_e(Ne(t_e, { id: t, getRootNode: n, dir: r, ...e }), Te);
	},
	X_e = (e) => {
		let [t, { children: n, ...r }] = jr(e),
			[i] = PS(t),
			a = Y_e(r);
		return (0, K.jsx)(sC, {
			value: a,
			children: (0, K.jsx)(NS, {
				value: i,
				children: (0, K.jsx)(wr, {
					value: kr(Ue({ present: a.open }, t)),
					children: n,
				}),
			}),
		});
	},
	Z_e = (e) => {
		let [t, { value: n, children: r }] = jr(e),
			[i] = PS(t);
		return (0, K.jsx)(sC, {
			value: n,
			children: (0, K.jsx)(NS, {
				value: i,
				children: (0, K.jsx)(wr, {
					value: kr(Ue({ present: n.open }, t)),
					children: r,
				}),
			}),
		});
	},
	mC = (0, k.forwardRef)((e, t) => {
		let n = Ue(cC().getTitleProps(), e);
		return (0, K.jsx)(be.h2, { ...n, ref: t });
	});
mC.displayName = `DialogTitle`;
var Q_e = Dr(),
	hC = (0, k.forwardRef)((e, t) => {
		let [n, r] = Q_e(e, [`value`]),
			i = cC(),
			a = zr(),
			o = i.getTriggerProps(n),
			s = Ue(
				{ ...o, "aria-controls": a.unmounted ? void 0 : o[`aria-controls`] },
				r,
			);
		return (0, K.jsx)(be.button, { ...s, ref: t });
	});
hC.displayName = `DialogTrigger`;
var gC = re({
		Backdrop: () => lC,
		CloseTrigger: () => uC,
		Content: () => dC,
		Context: () => J_e,
		Description: () => fC,
		Positioner: () => pC,
		Root: () => X_e,
		RootProvider: () => Z_e,
		Title: () => mC,
		Trigger: () => hC,
	}),
	[_C, vC] = De({
		name: `ProgressContext`,
		hookName: `useProgressContext`,
		providerName: `<ProgressProvider />`,
	}),
	yC = (0, k.forwardRef)((e, t) => {
		let n = Ue(vC().getCircleProps(), e);
		return (0, K.jsx)(be.svg, { ref: t, ...n });
	});
yC.displayName = `ProgressCircle`;
var bC = (0, k.forwardRef)((e, t) => {
	let n = Ue(vC().getCircleRangeProps(), e);
	return (0, K.jsx)(be.circle, { ref: t, ...n });
});
bC.displayName = `ProgressCircleRange`;
var xC = (0, k.forwardRef)((e, t) => {
	let n = Ue(vC().getCircleTrackProps(), e);
	return (0, K.jsx)(be.circle, { ref: t, ...n });
});
xC.displayName = `ProgressCircleTrack`;
var $_e = (e) => e.children(vC()),
	SC = (0, k.forwardRef)((e, t) => {
		let n = Ue(vC().getLabelProps(), e);
		return (0, K.jsx)(be.span, { ...n, ref: t });
	});
SC.displayName = `ProgressLabel`;
var CC = (0, k.forwardRef)((e, t) => {
	let n = Ue(vC().getRangeProps(), e);
	return (0, K.jsx)(be.div, { ...n, ref: t });
});
CC.displayName = `ProgressRange`;
var eve = (e) => {
		let t = (0, k.useId)(),
			{ getRootNode: n } = g(),
			{ dir: r, locale: i } = ue();
		return o_e(Ne(d_e, { id: t, dir: r, locale: i, getRootNode: n, ...e }), Te);
	},
	tve = Dr(),
	wC = (0, k.forwardRef)((e, t) => {
		let [n, r] = tve(e, [
				`defaultValue`,
				`formatOptions`,
				`id`,
				`ids`,
				`locale`,
				`max`,
				`min`,
				`onValueChange`,
				`orientation`,
				`translations`,
				`value`,
			]),
			i = eve(n),
			a = Ue(i.getRootProps(), r);
		return (0, K.jsx)(_C, {
			value: i,
			children: (0, K.jsx)(be.div, { ...a, ref: t }),
		});
	});
wC.displayName = `ProgressRoot`;
var nve = Dr(),
	TC = (0, k.forwardRef)((e, t) => {
		let [{ value: n }, r] = nve(e, [`value`]),
			i = Ue(n.getRootProps(), r);
		return (0, K.jsx)(_C, {
			value: n,
			children: (0, K.jsx)(be.div, { ...i, ref: t }),
		});
	});
TC.displayName = `ProgressRootProvider`;
var EC = (0, k.forwardRef)((e, t) => {
	let n = Ue(vC().getTrackProps(), e);
	return (0, K.jsx)(be.div, { ...n, ref: t });
});
EC.displayName = `ProgressTrack`;
var DC = (0, k.forwardRef)((e, t) => {
	let { children: n, ...r } = e,
		i = vC(),
		a = Ue(i.getValueTextProps(), r);
	return (0, K.jsx)(be.span, {
		...a,
		ref: t,
		children: n || i.percentAsString,
	});
});
DC.displayName = `ProgressValueText`;
var rve = Dr(),
	OC = (0, k.forwardRef)((e, t) => {
		let [n, r] = rve(e, [`state`]),
			i = Ue(vC().getViewProps(n), r);
		return (0, K.jsx)(be.span, { ...i, ref: t });
	});
OC.displayName = `ProgressView`;
var kC = re({
		Circle: () => yC,
		CircleRange: () => bC,
		CircleTrack: () => xC,
		Context: () => $_e,
		Label: () => SC,
		Range: () => CC,
		Root: () => wC,
		RootProvider: () => TC,
		Track: () => EC,
		ValueText: () => DC,
		View: () => OC,
	}),
	[AC, jC] = De({
		name: `RadioGroupContext`,
		hookName: `useRadioGroupContext`,
		providerName: `<RadioGroupProvider />`,
	}),
	ive = (e) => e.children(jC()),
	MC = (0, k.forwardRef)((e, t) => {
		let n = Ue(jC().getIndicatorProps(), e);
		return (0, K.jsx)(be.div, { ...n, ref: t });
	});
MC.displayName = `RadioGroupIndicator`;
var [ave, ove] = De({
		name: `RadioGroupItemContext`,
		hookName: `useRadioGroupItemContext`,
		providerName: `<RadioGroupItemProvider />`,
	}),
	[sve, NC] = De({
		name: `RadioGroupItemPropsContext`,
		hookName: `useRadioGroupItemPropsContext`,
		providerName: `<RadioGroupItemPropsProvider />`,
	}),
	cve = Dr(),
	PC = (0, k.forwardRef)((e, t) => {
		let [n, r] = cve(e, [`value`, `disabled`, `invalid`]),
			i = jC(),
			a = Ue(i.getItemProps(n), r);
		return (0, K.jsx)(ave, {
			value: i.getItemState(n),
			children: (0, K.jsx)(sve, {
				value: n,
				children: (0, K.jsx)(be.label, { ...a, ref: t }),
			}),
		});
	});
PC.displayName = `RadioGroupItem`;
var lve = (e) => e.children(ove()),
	FC = (0, k.forwardRef)((e, t) => {
		let n = jC(),
			r = NC(),
			i = Ue(n.getItemControlProps(r), e);
		return (0, K.jsx)(be.div, { ...i, ref: t });
	});
FC.displayName = `RadioGroupItemControl`;
var IC = (0, k.forwardRef)((e, t) => {
	let n = jC(),
		r = NC(),
		i = Ue(n.getItemHiddenInputProps(r), e);
	return (0, K.jsx)(be.input, { ...i, ref: t });
});
IC.displayName = `RadioGroupItemHiddenInput`;
var LC = (0, k.forwardRef)((e, t) => {
	let n = jC(),
		r = NC(),
		i = Ue(n.getItemTextProps(r), e);
	return (0, K.jsx)(be.span, { ...i, ref: t });
});
LC.displayName = `RadioGroupItemText`;
var RC = (0, k.forwardRef)((e, t) => {
	let n = Ue(jC().getLabelProps(), e);
	return (0, K.jsx)(be.span, { ...n, ref: t });
});
RC.displayName = `RadioGroupLabel`;
var uve = (e) => {
		let t = RS(),
			n = (0, k.useId)(),
			{ getRootNode: r } = g(),
			{ dir: i } = ue();
		return D_e(
			Ne(A_e, {
				id: n,
				ids: { label: t?.ids?.legend },
				dir: i,
				disabled: t?.disabled,
				invalid: t?.invalid,
				getRootNode: r,
				...e,
			}),
			Te,
		);
	},
	dve = Dr(),
	zC = (0, k.forwardRef)((e, t) => {
		let [n, r] = dve(e, [
				`defaultValue`,
				`disabled`,
				`form`,
				`id`,
				`ids`,
				`invalid`,
				`name`,
				`onValueChange`,
				`orientation`,
				`readOnly`,
				`required`,
				`value`,
			]),
			i = uve(n),
			a = Ue(i.getRootProps(), r);
		return (0, K.jsx)(AC, {
			value: i,
			children: (0, K.jsx)(be.div, { ...a, ref: t }),
		});
	});
zC.displayName = `RadioGroupRoot`;
var fve = Dr(),
	BC = (0, k.forwardRef)((e, t) => {
		let [{ value: n }, r] = fve(e, [`value`]),
			i = Ue(n.getRootProps(), r);
		return (0, K.jsx)(AC, {
			value: n,
			children: (0, K.jsx)(be.div, { ...i, ref: t }),
		});
	});
BC.displayName = `RadioGroupRootProvider`;
var VC = re({
		Context: () => ive,
		Indicator: () => MC,
		Item: () => PC,
		ItemContext: () => lve,
		ItemControl: () => FC,
		ItemHiddenInput: () => IC,
		ItemText: () => LC,
		Label: () => RC,
		Root: () => zC,
		RootProvider: () => BC,
	}),
	pve = sn({
		"& > *:not(style)": {
			overflow: `hidden`,
			position: `absolute`,
			top: `0`,
			right: `0`,
			bottom: `0`,
			left: `0`,
			display: `flex`,
			justifyContent: `center`,
			alignItems: `center`,
			width: `100%`,
			height: `100%`,
		},
		"& > img, & > video": { objectFit: `cover` },
	}),
	HC = (0, k.forwardRef)(function (e, t) {
		let { ratio: n = 4 / 3, children: r, className: i, ...a } = e,
			o = k.Children.only(r);
		return (0, K.jsx)(Ze.div, {
			ref: t,
			position: `relative`,
			className: fe(`chakra-aspect-ratio`, i),
			_before: {
				height: 0,
				content: `""`,
				display: `block`,
				paddingBottom: mn(n, (e) => `${(1 / e) * 100}%`),
			},
			...a,
			css: [pve, e.css],
			children: o,
		});
	});
HC.displayName = `AspectRatio`;
var mve = Ze(`div`, {
		base: {
			display: `inline-flex`,
			gap: `var(--group-gap, 0.5rem)`,
			isolation: `isolate`,
			position: `relative`,
			"& [data-group-item]": { _focusVisible: { zIndex: 1 } },
		},
		variants: {
			orientation: {
				horizontal: { flexDirection: `row` },
				vertical: { flexDirection: `column` },
			},
			attached: { true: { gap: `0!` } },
			grow: { true: { display: `flex`, "& > *": { flex: 1 } } },
			stacking: {
				"first-on-top": {
					"& > [data-group-item]": {
						zIndex: `calc(var(--group-count) - var(--group-index))`,
					},
				},
				"last-on-top": {
					"& > [data-group-item]": { zIndex: `var(--group-index)` },
				},
			},
		},
		compoundVariants: [
			{
				orientation: `horizontal`,
				attached: !0,
				css: {
					"& > *[data-first]": { borderEndRadius: `0!`, marginEnd: `-1px` },
					"& > *[data-between]": { borderRadius: `0!`, marginEnd: `-1px` },
					"& > *[data-last]": { borderStartRadius: `0!` },
				},
			},
			{
				orientation: `vertical`,
				attached: !0,
				css: {
					"& > *[data-first]": {
						borderBottomRadius: `0!`,
						marginBottom: `-1px`,
					},
					"& > *[data-between]": { borderRadius: `0!`, marginBottom: `-1px` },
					"& > *[data-last]": { borderTopRadius: `0!` },
				},
			},
		],
		defaultVariants: { orientation: `horizontal` },
	}),
	UC = (0, k.memo)(
		(0, k.forwardRef)(function (e, t) {
			let {
					align: n = `center`,
					justify: r = `flex-start`,
					children: i,
					wrap: a,
					skip: o,
					...s
				} = e,
				c = (0, k.useMemo)(() => {
					let e = k.Children.toArray(i).filter(k.isValidElement);
					if (e.length === 1) return e;
					let t = e.filter((e) => !o?.(e)),
						n = t.length;
					return t.length === 1
						? e
						: e.map((e) => {
								let r = e.props;
								if (o?.(e)) return e;
								let i = t.indexOf(e);
								return (0, k.cloneElement)(e, {
									...r,
									"data-group-item": ``,
									"data-first": Ce(i === 0),
									"data-last": Ce(i === n - 1),
									"data-between": Ce(i > 0 && i < n - 1),
									style: {
										"--group-count": n,
										"--group-index": i,
										...(r?.style ?? {}),
									},
								});
							});
				}, [i, o]);
			return (0, K.jsx)(mve, {
				ref: t,
				alignItems: n,
				justifyContent: r,
				flexWrap: a,
				...s,
				className: fe(`chakra-group`, e.className),
				children: c,
			});
		}),
	);
UC.displayName = `Group`;
var { PropsProvider: hve, withContext: gve } = hn({ key: `badge` }),
	WC = gve(`span`),
	GC = Ze(`div`, {
		base: { display: `flex`, alignItems: `center`, justifyContent: `center` },
		variants: { inline: { true: { display: `inline-flex` } } },
	});
GC.displayName = `Center`;
var KC = (0, k.forwardRef)(function (e, t) {
	let n = d({ key: `checkmark`, recipe: e.recipe }),
		[r, i] = n.splitVariantProps(e),
		{
			checked: a,
			indeterminate: o,
			disabled: s,
			unstyled: c,
			children: l,
			...u
		} = i,
		f = c ? oe : n(r);
	return (0, K.jsx)(Ze.svg, {
		ref: t,
		viewBox: `0 0 24 24`,
		fill: `none`,
		stroke: `currentColor`,
		strokeWidth: `3px`,
		strokeLinecap: `round`,
		strokeLinejoin: `round`,
		"data-state": o ? `indeterminate` : a ? `checked` : `unchecked`,
		"data-disabled": Ce(s),
		css: [f, e.css],
		...u,
		children: o
			? (0, K.jsx)(`path`, { d: `M5 12h14` })
			: a
				? (0, K.jsx)(`polyline`, { points: `20 6 9 17 4 12` })
				: null,
	});
});
KC.displayName = `Checkmark`;
var {
	withProvider: qC,
	withContext: JC,
	useStyles: _ve,
	PropsProvider: vve,
} = ut({ key: `checkbox` });
qC(oC.RootProvider, `root`, { forwardAsChild: !0 });
var yve = qC(oC.Root, `root`, { forwardAsChild: !0 }),
	bve = JC(oC.Label, `label`, { forwardAsChild: !0 }),
	xve = (0, k.forwardRef)(function (e, t) {
		let { checked: n, indeterminate: r, ...i } = e,
			a = IS(),
			o = _ve();
		return n && a.checked
			? (0, K.jsx)(Ze.svg, {
					ref: t,
					asChild: !0,
					...i,
					css: [o.indicator, e.css],
					children: n,
				})
			: r && a.indeterminate
				? (0, K.jsx)(Ze.svg, {
						ref: t,
						asChild: !0,
						...i,
						css: [o.indicator, e.css],
						children: r,
					})
				: (0, K.jsx)(KC, {
						ref: t,
						checked: a.checked,
						indeterminate: a.indeterminate,
						disabled: a.disabled,
						unstyled: !0,
						...i,
						css: [o.indicator, e.css],
					});
	}),
	Sve = JC(oC.Control, `control`, {
		forwardAsChild: !0,
		defaultProps: { children: (0, K.jsx)(xve, {}) },
	});
Ze(
	oC.Group,
	{ base: { display: `flex`, flexDirection: `column`, gap: `1.5` } },
	{ forwardAsChild: !0 },
),
	oC.Context;
var Cve = oC.HiddenInput,
	{ withContext: wve, PropsProvider: Tve } = hn({ key: `container` }),
	YC = wve(`div`),
	{
		withRootProvider: XC,
		withContext: ZC,
		useStyles: Eve,
		PropsProvider: Dve,
	} = ut({ key: `dialog` });
XC(gC.RootProvider, { defaultProps: { unmountOnExit: !0, lazyMount: !0 } });
var Ove = XC(gC.Root, { defaultProps: { unmountOnExit: !0, lazyMount: !0 } });
ZC(gC.Trigger, `trigger`, { forwardAsChild: !0 });
var kve = ZC(gC.Positioner, `positioner`, { forwardAsChild: !0 }),
	Ave = ZC(gC.Content, `content`, { forwardAsChild: !0 });
ZC(gC.Description, `description`, { forwardAsChild: !0 }),
	ZC(gC.Title, `title`, { forwardAsChild: !0 });
var jve = ZC(gC.CloseTrigger, `closeTrigger`, { forwardAsChild: !0 });
(0, k.forwardRef)(function (e, t) {
	let n = cC();
	return (0, K.jsx)(Ze.button, { ...e, ref: t, onClick: () => n.setOpen(!1) });
});
var Mve = ZC(gC.Backdrop, `backdrop`, { forwardAsChild: !0 }),
	Nve = ZC(`div`, `body`),
	Pve = ZC(`div`, `footer`),
	Fve = ZC(`div`, `header`);
gC.Context;
var { useRecipeResult: Ive, PropsProvider: Lve } = hn({ key: `icon` }),
	QC = k.forwardRef(function (e, t) {
		let { styles: n, className: r, props: i } = Ive({ asChild: !e.as, ...e });
		return (0, K.jsx)(Ze.svg, {
			ref: t,
			focusable: !1,
			"aria-hidden": `true`,
			...i,
			css: [n, e.css],
			className: fe(r, e.className),
		});
	});
function Rve(e) {
	let {
			viewBox: t = `0 0 24 24`,
			d: n,
			displayName: r,
			defaultProps: i = {},
		} = e,
		a = k.Children.toArray(e.path),
		o = (0, k.forwardRef)((e, r) =>
			(0, K.jsx)(QC, {
				ref: r,
				asChild: !1,
				viewBox: t,
				...i,
				...e,
				children: a.length
					? a
					: (0, K.jsx)(`path`, { fill: `currentColor`, d: n }),
			}),
		);
	return (o.displayName = r), o;
}
var {
		withProvider: zve,
		withContext: $C,
		useStyles: Bve,
		useClassNames: Vve,
		PropsProvider: Hve,
	} = ut({ key: `field` }),
	Uve = zve(eC.Root, `root`, { forwardAsChild: !0 });
$C(eC.Label, `label`, { forwardAsChild: !0 }),
	$C(eC.HelperText, `helperText`, { forwardAsChild: !0 });
var Wve = $C(eC.ErrorText, `errorText`, { forwardAsChild: !0 });
Rve({
	d: `M11.983,0a12.206,12.206,0,0,0-8.51,3.653A11.8,11.8,0,0,0,0,12.207,11.779,11.779,0,0,0,11.8,24h.214A12.111,12.111,0,0,0,24,11.791h0A11.766,11.766,0,0,0,11.983,0ZM10.5,16.542a1.476,1.476,0,0,1,1.449-1.53h.027a1.527,1.527,0,0,1,1.523,1.47,1.475,1.475,0,0,1-1.449,1.53h-.027A1.529,1.529,0,0,1,10.5,16.542ZM11,12.5v-6a1,1,0,0,1,2,0v6a1,1,0,1,1-2,0Z`,
	defaultProps: { boxSize: `1em` },
}),
	(0, k.forwardRef)(function (e, t) {
		let { fallback: n, children: r = `*`, ...i } = e,
			a = US(),
			o = Vve(),
			s = Bve();
		return a?.required
			? (0, K.jsx)(Ze.span, {
					ref: t,
					"aria-hidden": `true`,
					...i,
					className: fe(o.requiredIndicator, e.className),
					css: [s.requiredIndicator, e.css],
					children: r,
				})
			: n;
	});
function ew(e) {
	return mn(e, (e) => (e === `auto` ? `auto` : `span ${e}/span ${e}`));
}
var tw = (0, k.forwardRef)(function (e, t) {
	let {
			area: n,
			colSpan: r,
			colStart: i,
			colEnd: a,
			rowEnd: o,
			rowSpan: s,
			rowStart: c,
			css: l,
			...u
		} = e,
		d = (0, k.useMemo)(
			() =>
				et({
					gridArea: n,
					gridColumn: ew(r),
					gridRow: ew(s),
					gridColumnStart: i,
					gridColumnEnd: a,
					gridRowStart: c,
					gridRowEnd: o,
				}),
			[n, r, i, a, o, s, c],
		);
	return (0, K.jsx)(Ze.div, { ref: t, css: [d, l], ...u });
});
tw.displayName = `GridItem`;
var q = (0, k.forwardRef)(function (e, t) {
	return (0, K.jsx)(Nr, { align: `center`, ...e, direction: `row`, ref: t });
});
q.displayName = `HStack`;
var nw = (0, k.forwardRef)(function (e, t) {
	let { align: n, fit: r = `cover`, ...i } = e;
	return (0, K.jsx)(Ze.img, {
		ref: t,
		objectFit: r,
		objectPosition: n,
		className: fe(`chakra-image`, e.className),
		...i,
	});
});
nw.displayName = `Image`;
var { withContext: Gve, PropsProvider: Kve } = hn({ key: `input` }),
	rw = Gve(eC.Input),
	iw = (0, k.forwardRef)(function ({ unstyled: e, ...t }, n) {
		let r = d({ key: `inputAddon`, recipe: t.recipe }),
			[i, a] = r.splitVariantProps(t),
			o = e ? Je : r(i);
		return (0, K.jsx)(Ze.div, { ref: n, ...a, css: [o, t.css] });
	}),
	aw = Ze(`div`, {
		base: {
			display: `flex`,
			alignItems: `center`,
			justifyContent: `center`,
			position: `absolute`,
			zIndex: 2,
			color: `fg.muted`,
			height: `full`,
			fontSize: `sm`,
			px: `3`,
		},
		variants: {
			placement: {
				start: { insetInlineStart: `0` },
				end: { insetInlineEnd: `0` },
			},
		},
	}),
	ow = (0, k.forwardRef)(function (e, t) {
		let {
				startElement: n,
				startElementProps: r,
				endElement: i,
				endElementProps: a,
				startAddon: o,
				startAddonProps: s,
				endAddon: c,
				endAddonProps: l,
				children: u,
				startOffset: d = `0px`,
				endOffset: f = `0px`,
				...p
			} = e,
			m = k.Children.only(u);
		return (0, K.jsxs)(UC, {
			width: `full`,
			ref: t,
			attached: !!(o || c),
			skip: (e) => e.type === aw,
			...p,
			children: [
				o && (0, K.jsx)(iw, { ...s, children: o }),
				n && (0, K.jsx)(aw, { pointerEvents: `none`, ...r, children: n }),
				(0, k.cloneElement)(m, {
					...(n && { ps: `calc(var(--input-height) - ${d})` }),
					...(i && { pe: `calc(var(--input-height) - ${f})` }),
					...u.props,
				}),
				i && (0, K.jsx)(aw, { placement: `end`, ...a, children: i }),
				c && (0, K.jsx)(iw, { ...l, children: c }),
			],
		});
	}),
	{
		withProvider: qve,
		withContext: sw,
		useStyles: Jve,
		PropsProvider: Yve,
	} = ut({ key: `list` }),
	cw = qve(`ul`, `root`, { defaultProps: { role: `list` } }),
	lw = sw(`li`, `item`);
sw(`span`, `indicator`);
var {
	withProvider: uw,
	withContext: dw,
	useStyles: Xve,
	PropsProvider: Zve,
} = ut({ key: `progress` });
uw(kC.RootProvider, `root`, { forwardAsChild: !0 });
var fw = uw(kC.Root, `root`);
dw(kC.Label, `label`, { forwardAsChild: !0 });
var pw = dw(kC.Track, `track`, { forwardAsChild: !0 }),
	mw = dw(kC.Range, `range`, { forwardAsChild: !0 });
dw(kC.ValueText, `valueText`, { forwardAsChild: !0 }), kC.Context;
var {
	withProvider: hw,
	withContext: gw,
	useStyles: Qve,
	PropsProvider: $ve,
} = ut({ key: `radioGroup` });
hw(VC.RootProvider, `root`, { forwardAsChild: !0 });
var _w = hw(VC.Root, `root`, { forwardAsChild: !0 });
gw(VC.Label, `label`, { forwardAsChild: !0 });
var eye = gw(VC.Item, `item`, { forwardAsChild: !0 }),
	tye = gw(VC.ItemText, `itemText`, { forwardAsChild: !0 });
gw(VC.ItemControl, `itemControl`, { forwardAsChild: !0 });
var nye = (0, k.forwardRef)(function (e, t) {
	let n = Qve();
	return (0, K.jsx)(VC.ItemContext, {
		children: (r) =>
			(0, K.jsx)(VC.ItemControl, {
				asChild: !0,
				children: (0, K.jsx)(sge, {
					ref: t,
					unstyled: !0,
					...e,
					checked: r.checked,
					disabled: r.disabled,
					css: [n.itemControl, e.css],
				}),
			}),
	});
});
VC.Context, VC.ItemContext;
var rye = VC.ItemHiddenInput,
	{ useRecipeResult: iye, PropsProvider: aye } = hn({ key: `separator` }),
	vw = (0, k.forwardRef)(function (e, t) {
		let { styles: n, className: r, props: i } = iye(e),
			a = e.orientation || `horizontal`;
		return (0, K.jsx)(Ze.span, {
			ref: t,
			role: rt(a) ? `separator` : `presentation`,
			"aria-orientation": rt(a) ? a : void 0,
			..._t(i, [`orientation`]),
			className: fe(r, e.className),
			css: [n, e.css],
		});
	});
vw.displayName = `Separator`;
var yw = (0, k.forwardRef)(function (e, t) {
	let { columns: n, minChildWidth: r, ...i } = e,
		a = ge();
	return (0, K.jsx)(nS, {
		ref: t,
		templateColumns: r ? sye(r, a) : cye(n),
		...i,
	});
});
yw.displayName = `SimpleGrid`;
function oye(e) {
	return typeof e == `number` ? `${e}px` : e;
}
function sye(e, t) {
	return mn(e, (e) => {
		let n = t.tokens.getVar(`sizes.${e}`, oye(e));
		return e === null ? null : `repeat(auto-fit, minmax(${n}, 1fr))`;
	});
}
function cye(e) {
	return mn(e, (e) => (e === null ? null : `repeat(${e}, minmax(0, 1fr))`));
}
var bw = Ze(`div`, {
	base: { flex: 1, justifySelf: `stretch`, alignSelf: `stretch` },
});
bw.displayName = `Spacer`;
var { withContext: lye, PropsProvider: uye } = hn({ key: `textarea` }),
	xw = lye(eC.Textarea),
	Sw = (0, k.forwardRef)(function (e, t) {
		let { gap: n = `0.5rem`, justify: r, direction: i, align: a, ...o } = e;
		return (0, K.jsx)(Ze.div, {
			ref: t,
			display: `flex`,
			flexWrap: `wrap`,
			justifyContent: r,
			alignItems: a,
			flexDirection: i,
			gap: n,
			...o,
			className: fe(`chakra-wrap`, e.className),
		});
	});
Sw.displayName = `Wrap`;
var dye = sn({ display: `flex`, alignItems: `flex-start` }),
	Cw = (0, k.forwardRef)(function (e, t) {
		return (0, K.jsx)(Ze.div, {
			ref: t,
			css: [dye, e.css],
			...e,
			className: fe(`chakra-wrap__listitem`, e.className),
		});
	}),
	fye = e(
		i((e, t) => {
			t.exports = {
				area: !0,
				base: !0,
				br: !0,
				col: !0,
				embed: !0,
				hr: !0,
				img: !0,
				input: !0,
				link: !0,
				meta: !0,
				param: !0,
				source: !0,
				track: !0,
				wbr: !0,
			};
		})(),
	),
	pye = /\s([^'"/\s><]+?)[\s/>]|([^\s=]+)=\s?(".*?"|'.*?')/g;
function ww(e) {
	var t = { type: `tag`, name: ``, voidElement: !1, attrs: {}, children: [] },
		n = e.match(/<\/?([^\s]+?)[/\s>]/);
	if (
		n &&
		((t.name = n[1]),
		(fye.default[n[1]] || e.charAt(e.length - 2) === `/`) &&
			(t.voidElement = !0),
		t.name.startsWith(`!--`))
	) {
		var r = e.indexOf(`-->`);
		return { type: `comment`, comment: r === -1 ? `` : e.slice(4, r) };
	}
	for (var i = new RegExp(pye), a = null; (a = i.exec(e)) !== null; )
		if (a[0].trim())
			if (a[1]) {
				var o = a[1].trim(),
					s = [o, ``];
				o.indexOf(`=`) > -1 && (s = o.split(`=`)),
					(t.attrs[s[0]] = s[1]),
					i.lastIndex--;
			} else
				a[2] && (t.attrs[a[2]] = a[3].trim().substring(1, a[3].length - 1));
	return t;
}
var mye = /<[a-zA-Z0-9\-\!\/](?:"[^"]*"|'[^']*'|[^'">])*>/g,
	hye = /^\s*$/,
	gye = Object.create(null);
function Tw(e, t) {
	switch (t.type) {
		case `text`:
			return e + t.content;
		case `tag`:
			return (
				(e +=
					`<` +
					t.name +
					(t.attrs
						? (function (e) {
								var t = [];
								for (var n in e) t.push(n + `="` + e[n] + `"`);
								return t.length ? ` ` + t.join(` `) : ``;
							})(t.attrs)
						: ``) +
					(t.voidElement ? `/>` : `>`)),
				t.voidElement ? e : e + t.children.reduce(Tw, ``) + `</` + t.name + `>`
			);
		case `comment`:
			return e + `<!--` + t.comment + `-->`;
	}
}
var _ye = {
	parse: function (e, t) {
		(t ||= {}), (t.components ||= gye);
		var n,
			r = [],
			i = [],
			a = -1,
			o = !1;
		if (e.indexOf(`<`) !== 0) {
			var s = e.indexOf(`<`);
			r.push({ type: `text`, content: s === -1 ? e : e.substring(0, s) });
		}
		return (
			e.replace(mye, function (s, c) {
				if (o) {
					if (s !== `</` + n.name + `>`) return;
					o = !1;
				}
				var l,
					u = s.charAt(1) !== `/`,
					d = s.startsWith(`<!--`),
					f = c + s.length,
					p = e.charAt(f);
				if (d) {
					var m = ww(s);
					return a < 0 ? (r.push(m), r) : ((l = i[a]).children.push(m), r);
				}
				if (
					(u &&
						(a++,
						(n = ww(s)).type === `tag` &&
							t.components[n.name] &&
							((n.type = `component`), (o = !0)),
						n.voidElement ||
							o ||
							!p ||
							p === `<` ||
							n.children.push({
								type: `text`,
								content: e.slice(f, e.indexOf(`<`, f)),
							}),
						a === 0 && r.push(n),
						(l = i[a - 1]) && l.children.push(n),
						(i[a] = n)),
					(!u || n.voidElement) &&
						(a > -1 &&
							(n.voidElement || n.name === s.slice(2, -1)) &&
							(a--, (n = a === -1 ? r : i[a])),
						!o && p !== `<` && p))
				) {
					l = a === -1 ? r : i[a].children;
					var h = e.indexOf(`<`, f),
						g = e.slice(f, h === -1 ? void 0 : h);
					hye.test(g) && (g = ` `),
						((h > -1 && a + l.length >= 0) || g !== ` `) &&
							l.push({ type: `text`, content: g });
				}
			}),
			r
		);
	},
	stringify: function (e) {
		return e.reduce(function (e, t) {
			return e + Tw(``, t);
		}, ``);
	},
};
function Ew() {
	if (console && console.warn) {
		var e = [...arguments];
		typeof e[0] == `string` && (e[0] = `react-i18next:: ${e[0]}`),
			console.warn(...e);
	}
}
var Dw = {};
function Ow() {
	var e = [...arguments];
	(typeof e[0] == `string` && Dw[e[0]]) ||
		(typeof e[0] == `string` && (Dw[e[0]] = new Date()), Ew(...e));
}
var kw = (e, t) => () => {
	if (e.isInitialized) t();
	else {
		let n = () => {
			setTimeout(() => {
				e.off(`initialized`, n);
			}, 0),
				t();
		};
		e.on(`initialized`, n);
	}
};
function Aw(e, t, n) {
	e.loadNamespaces(t, kw(e, n));
}
function jw(e, t, n, r) {
	typeof n == `string` && (n = [n]),
		n.forEach((t) => {
			e.options.ns.indexOf(t) < 0 && e.options.ns.push(t);
		}),
		e.loadLanguages(t, kw(e, r));
}
function vye(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
		r = t.languages[0],
		i = t.options ? t.options.fallbackLng : !1,
		a = t.languages[t.languages.length - 1];
	if (r.toLowerCase() === `cimode`) return !0;
	let o = (e, n) => {
		let r = t.services.backendConnector.state[`${e}|${n}`];
		return r === -1 || r === 2;
	};
	return n.bindI18n &&
		n.bindI18n.indexOf(`languageChanging`) > -1 &&
		t.services.backendConnector.backend &&
		t.isLanguageChangingTo &&
		!o(t.isLanguageChangingTo, e)
		? !1
		: !!(
				t.hasResourceBundle(r, e) ||
				!t.services.backendConnector.backend ||
				(t.options.resources && !t.options.partialBundledLanguages) ||
				(o(r, e) && (!i || o(a, e)))
			);
}
function yye(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
	return !t.languages || !t.languages.length
		? (Ow(`i18n.languages were undefined or empty`, t.languages), !0)
		: t.options.ignoreJSONStructure === void 0
			? vye(e, t, n)
			: t.hasLoadedNamespace(e, {
					lng: n.lng,
					precheck: (t, r) => {
						if (
							n.bindI18n &&
							n.bindI18n.indexOf(`languageChanging`) > -1 &&
							t.services.backendConnector.backend &&
							t.isLanguageChangingTo &&
							!r(t.isLanguageChangingTo, e)
						)
							return !1;
					},
				});
}
function Mw(e, t) {
	if (!e) return !1;
	let n = e.props ? e.props.children : e.children;
	return t ? n.length > 0 : !!n;
}
function Nw(e) {
	if (!e) return [];
	let t = e.props ? e.props.children : e.children;
	return e.props && e.props.i18nIsDynamicList ? Pw(t) : t;
}
function bye(e) {
	return Object.prototype.toString.call(e) === `[object Array]`
		? e.every((e) => (0, k.isValidElement)(e))
		: !1;
}
function Pw(e) {
	return Array.isArray(e) ? e : [e];
}
function xye(e, t) {
	let n = { ...t };
	return (n.props = Object.assign(e.props, t.props)), n;
}
function Fw(e, t) {
	if (!e) return ``;
	let n = ``,
		r = Pw(e),
		i =
			t.transSupportBasicHtmlNodes && t.transKeepBasicHtmlNodesFor
				? t.transKeepBasicHtmlNodesFor
				: [];
	return (
		r.forEach((e, r) => {
			if (typeof e == `string`) n += `${e}`;
			else if ((0, k.isValidElement)(e)) {
				let a = Object.keys(e.props).length,
					o = i.indexOf(e.type) > -1,
					s = e.props.children;
				if (!s && o && a === 0) n += `<${e.type}/>`;
				else if (!s && (!o || a !== 0)) n += `<${r}></${r}>`;
				else if (e.props.i18nIsDynamicList) n += `<${r}></${r}>`;
				else if (o && a === 1 && typeof s == `string`)
					n += `<${e.type}>${s}</${e.type}>`;
				else {
					let e = Fw(s, t);
					n += `<${r}>${e}</${r}>`;
				}
			} else if (e === null)
				Ew(
					`Trans: the passed in value is invalid - seems you passed in a null child.`,
				);
			else if (typeof e == `object`) {
				let { format: t, ...r } = e,
					i = Object.keys(r);
				if (i.length === 1) {
					let e = t ? `${i[0]}, ${t}` : i[0];
					n += `{{${e}}}`;
				} else
					Ew(
						`react-i18next: the passed in object contained more than one variable - the object should look like {{ value, format }} where format is optional.`,
						e,
					);
			} else
				Ew(
					`Trans: the passed in value is invalid - seems you passed in a variable like {number} - please pass in variables for interpolation as full objects like {{number}}.`,
					e,
				);
		}),
		n
	);
}
function Sye(e, t, n, r, i, o) {
	if (t === ``) return [];
	let s = r.transKeepBasicHtmlNodesFor || [],
		c = t && new RegExp(s.map((e) => `<${e}`).join(`|`)).test(t);
	if (!e && !c && !o) return [t];
	let l = {};
	function u(e) {
		Pw(e).forEach((e) => {
			typeof e != `string` &&
				(Mw(e)
					? u(Nw(e))
					: typeof e == `object` &&
						!(0, k.isValidElement)(e) &&
						Object.assign(l, e));
		});
	}
	u(e);
	let d = _ye.parse(`<0>${t}</0>`),
		f = { ...l, ...i };
	function p(e, t, n) {
		let r = Nw(e),
			i = h(r, t.children, n);
		return (bye(r) && i.length === 0) || (e.props && e.props.i18nIsDynamicList)
			? r
			: i;
	}
	function m(e, t, n, r, i) {
		e.dummy
			? ((e.children = t),
				n.push((0, k.cloneElement)(e, { key: r }, i ? void 0 : t)))
			: n.push(
					...k.Children.map([e], (e) => {
						let n = { ...e.props };
						return (
							delete n.i18nIsDynamicList,
							k.createElement(
								e.type,
								a({}, n, { key: r, ref: e.ref }, i ? {} : { children: t }),
							)
						);
					}),
				);
	}
	function h(t, i, a) {
		let l = Pw(t);
		return Pw(i).reduce((t, i, u) => {
			let d =
				i.children &&
				i.children[0] &&
				i.children[0].content &&
				n.services.interpolator.GIVpwEZySxM(
					i.children[0].content,
					f,
					n.language,
				);
			if (i.type === `tag`) {
				let o = l[parseInt(i.name, 10)];
				a.length === 1 && !o && (o = a[0][i.name]), (o ||= {});
				let g =
						Object.keys(i.attrs).length === 0 ? o : xye({ props: i.attrs }, o),
					_ = (0, k.isValidElement)(g),
					v = _ && Mw(i, !0) && !i.voidElement,
					y = c && typeof g == `object` && g.dummy && !_,
					b =
						typeof e == `object` &&
						!!e &&
						Object.hasOwnProperty.call(e, i.name);
				if (typeof g == `string`) {
					let e = n.services.interpolator.GIVpwEZySxM(g, f, n.language);
					t.push(e);
				} else if (Mw(g) || v) m(g, p(g, i, a), t, u);
				else if (y) m(g, h(l, i.children, a), t, u);
				else if (Number.isNaN(parseFloat(i.name)))
					if (b) m(g, p(g, i, a), t, u, i.voidElement);
					else if (r.transSupportBasicHtmlNodes && s.indexOf(i.name) > -1)
						if (i.voidElement)
							t.push((0, k.createElement)(i.name, { key: `${i.name}-${u}` }));
						else {
							let e = h(l, i.children, a);
							t.push(
								(0, k.createElement)(i.name, { key: `${i.name}-${u}` }, e),
							);
						}
					else if (i.voidElement) t.push(`<${i.name} />`);
					else {
						let e = h(l, i.children, a);
						t.push(`<${i.name}>${e}</${i.name}>`);
					}
				else if (typeof g == `object` && !_) {
					let e = i.children[0] ? d : null;
					e && t.push(e);
				} else m(g, d, t, u, i.children.length !== 1 || !d);
			} else if (i.type === `text`) {
				let e = r.transWrapTextNodes,
					a = o
						? r.unescape(
								n.services.interpolator.GIVpwEZySxM(i.content, f, n.language),
							)
						: n.services.interpolator.GIVpwEZySxM(i.content, f, n.language);
				e
					? t.push((0, k.createElement)(e, { key: `${i.name}-${u}` }, a))
					: t.push(a);
			}
			return t;
		}, []);
	}
	return Nw(h([{ dummy: !0, children: e || [] }], d, Pw(e || []))[0]);
}
function Cye(e) {
	let {
			children: t,
			count: n,
			parent: r,
			i18nKey: i,
			context: a,
			tOptions: o = {},
			values: s,
			defaults: c,
			components: l,
			ns: u,
			i18n: d,
			t: f,
			shouldUnescape: p,
			...m
		} = e,
		h = d || mt();
	if (!h)
		return (
			Ow(
				`You will need to pass in an i18next instance by using i18nextReactModule`,
			),
			t
		);
	let g = f || h.t.bind(h) || ((e) => e);
	a && (o.context = a);
	let _ = { ...un(), ...(h.options && h.options.react) },
		v = u || g.ns || (h.options && h.options.defaultNS);
	v = typeof v == `string` ? [v] : v || [`translation`];
	let y = Fw(t, _),
		b = c || y || _.transEmptyNodeValue || i,
		{ hashTransKey: ee } = _,
		te = i || (ee ? ee(y || b) : y || b);
	h.options &&
		h.options.interpolation &&
		h.options.interpolation.defaultVariables &&
		(s =
			s && Object.keys(s).length > 0
				? { ...s, ...h.options.interpolation.defaultVariables }
				: { ...h.options.interpolation.defaultVariables });
	let ne = s
			? o.interpolation
			: { interpolation: { ...o.interpolation, prefix: `#$?`, suffix: `?$#` } },
		re = { ...o, count: n, ...s, ...ne, defaultValue: b, ns: v },
		x = te ? g(te, re) : b;
	l &&
		Object.keys(l).forEach((e) => {
			let t = l[e];
			if (
				typeof t.type == `function` ||
				!t.props ||
				!t.props.children ||
				(x.indexOf(`${e}/>`) < 0 && x.indexOf(`${e} />`) < 0)
			)
				return;
			function n() {
				return k.createElement(k.Fragment, null, t);
			}
			l[e] = k.createElement(n, null);
		});
	let ie = Sye(l || t, x, h, _, re, p),
		ae = r === void 0 ? _.defaultTransParent : r;
	return ae ? (0, k.createElement)(ae, m, ie) : ie;
}
var Iw = (0, k.createContext)(),
	wye = class {
		constructor() {
			this.usedNamespaces = {};
		}
		addUsedNamespaces(e) {
			e.forEach((e) => {
				this.usedNamespaces[e] || (this.usedNamespaces[e] = !0);
			});
		}
		getUsedNamespaces() {
			return Object.keys(this.usedNamespaces);
		}
	};
function Lw(e) {
	let {
			children: t,
			count: n,
			parent: r,
			i18nKey: i,
			context: a,
			tOptions: o = {},
			values: s,
			defaults: c,
			components: l,
			ns: u,
			i18n: d,
			t: f,
			shouldUnescape: p,
			...m
		} = e,
		{ i18n: h, defaultNS: g } = (0, k.useContext)(Iw) || {},
		_ = d || h || mt(),
		v = f || (_ && _.t.bind(_));
	return Cye({
		children: t,
		count: n,
		parent: r,
		i18nKey: i,
		context: a,
		tOptions: o,
		values: s,
		defaults: c,
		components: l,
		ns: u || (v && v.ns) || g || (_ && _.options && _.options.defaultNS),
		i18n: _,
		t: f,
		shouldUnescape: p,
		...m,
	});
}
var Tye = (e, t) => {
	let n = (0, k.useRef)();
	return (
		(0, k.useEffect)(() => {
			n.current = t ? n.current : e;
		}, [e, t]),
		n.current
	);
};
function Rw(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
		{ i18n: n } = t,
		{ i18n: r, defaultNS: i } = (0, k.useContext)(Iw) || {},
		a = n || r || mt();
	if ((a && !a.reportNamespaces && (a.reportNamespaces = new wye()), !a)) {
		Ow(
			`You will need to pass in an i18next instance by using initReactI18next`,
		);
		let e = (e, t) =>
				typeof t == `string`
					? t
					: t && typeof t == `object` && typeof t.defaultValue == `string`
						? t.defaultValue
						: Array.isArray(e)
							? e[e.length - 1]
							: e,
			t = [e, {}, !1];
		return (t.t = e), (t.i18n = {}), (t.ready = !1), t;
	}
	a.options.react &&
		a.options.react.wait !== void 0 &&
		Ow(
			`It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.`,
		);
	let o = { ...un(), ...a.options.react, ...t },
		{ useSuspense: s, keyPrefix: c } = o,
		l = e || i || (a.options && a.options.defaultNS);
	(l = typeof l == `string` ? [l] : l || [`translation`]),
		a.reportNamespaces.addUsedNamespaces &&
			a.reportNamespaces.addUsedNamespaces(l);
	let u =
		(a.isInitialized || a.initializedStoreOnce) && l.every((e) => yye(e, a, o));
	function d() {
		return a.getFixedT(t.lng || null, o.nsMode === `fallback` ? l : l[0], c);
	}
	let [f, p] = (0, k.useState)(d),
		m = l.join();
	t.lng && (m = `${t.lng}${m}`);
	let h = Tye(m),
		g = (0, k.useRef)(!0);
	(0, k.useEffect)(() => {
		let { bindI18n: e, bindI18nStore: n } = o;
		(g.current = !0),
			!u &&
				!s &&
				(t.lng
					? jw(a, t.lng, l, () => {
							g.current && p(d);
						})
					: Aw(a, l, () => {
							g.current && p(d);
						})),
			u && h && h !== m && g.current && p(d);
		function r() {
			g.current && p(d);
		}
		return (
			e && a && a.on(e, r),
			n && a && a.store.on(n, r),
			() => {
				(g.current = !1),
					e && a && e.split(` `).forEach((e) => a.off(e, r)),
					n && a && n.split(` `).forEach((e) => a.store.off(e, r));
			}
		);
	}, [a, m]);
	let _ = (0, k.useRef)(!0);
	(0, k.useEffect)(() => {
		g.current && !_.current && p(d), (_.current = !1);
	}, [a, c]);
	let v = [f, a, u];
	if (((v.t = f), (v.i18n = a), (v.ready = u), u || (!u && !s))) return v;
	throw new Promise((e) => {
		t.lng ? jw(a, t.lng, l, () => e()) : Aw(a, l, () => e());
	});
}
var zw = class e extends A {
		constructor(e) {
			super(), (this.abilityChannels = []), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketEntityAction`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `id`, kind: `scalar`, T: 5 },
				{ no: 2, name: `sneak`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 3, name: `sprinting`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 4, name: `punching`, kind: `scalar`, T: 8, opt: !0 },
				{ no: 5, name: `moveStrafe`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 6, name: `moveForward`, kind: `scalar`, T: 2, opt: !0 },
				{ no: 20, name: `fire`, kind: `scalar`, T: 5, opt: !0 },
				{ no: 21, name: `stopSleeping`, kind: `scalar`, T: 8, opt: !0 },
				{
					no: 24,
					name: `ability_channels`,
					kind: `message`,
					T: Eye,
					repeated: !0,
				},
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Eye = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `PBAbilityChannel`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `key`, kind: `scalar`, T: 9 },
				{ no: 2, name: `value`, kind: `scalar`, T: 8 },
			]);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	},
	Bw = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketQueueNext`;
		}
		static {
			this.fields = j.util.newFieldList(() => []);
		}
		static fromBinary(t, n) {
			return new e().fromBinary(t, n);
		}
		static fromJson(t, n) {
			return new e().fromJson(t, n);
		}
		static fromJsonString(t, n) {
			return new e().fromJsonString(t, n);
		}
		static equals(t, n) {
			return j.util.equals(e, t, n);
		}
	};
function Dye(e, t, n, r) {
	let i = (t * n + 2 * e) / n ** 3,
		a = -(2 * t * n + 3 * e) / n ** 2,
		o = t,
		s = e;
	return i * r ** 3 + a * r ** 2 + o * r + s;
}
function Oye(e, t, n, r) {
	let i = (t * n + 2 * e) / n ** 3,
		a = -(2 * t * n + 3 * e) / n ** 2,
		o = t;
	return 3 * i * r ** 2 + 2 * a * r + o;
}
function kye(e, t) {
	Object.entries(typeof e == `number` ? { value: e } : e).map(([e, n]) =>
		t(n, e),
	);
}
var Aye = class {
	constructor(e, t) {
		(this.start = Date.now() / 1e3),
			(this.time = t),
			(this.from = e),
			(this.current = e),
			(this.to = e),
			(this.speed = 0);
	}
	get(e) {
		let t = e / 1e3 - this.start;
		return (
			t < 0 && (t = 0),
			t >= this.time
				? this.to
				: this.to - Dye(this.to - this.from, this.speed, this.time, t)
		);
	}
	pIeFueVf(e) {
		let t = e / 1e3 - this.start;
		return t >= this.time
			? 0
			: Oye(this.to - this.from, this.speed, this.time, t);
	}
	set(e, t) {
		let n = Date.now(),
			r = this.get(n);
		return (
			(this.speed = this.pIeFueVf(n)),
			(this.start = n / 1e3),
			(this.from = r),
			(this.to = e),
			t && (this.time = t),
			r
		);
	}
};
function Vw(e, t = 300) {
	typeof e == `number` && (e = { value: e });
	let n = Object.create(null);
	kye(e, (r, i) => {
		let a = new Aye(r, t / 1e3);
		(n[i] = a),
			Object.defineProperty(e, `_` + i, { value: a }),
			Object.defineProperty(e, `$` + i, { get: () => a.to }),
			Object.defineProperty(e, i, {
				get: () => a.get(Date.now()),
				set: (e) => a.set(e),
				enumerable: !0,
			});
	});
	let r = function (e = `value`, t = Date.now()) {
		return n[e].get(t);
	};
	Object.defineProperty(e, "get", { get: () => r });
	let i = function (e, t = 0) {
		let r = t / 1e3;
		if (typeof e == `number`) {
			n.value.set(e, r);
			return;
		}
		for (let t in e)
			Object.prototype.hasOwnProperty.call(e, t) && n[t].set(e[t], r);
	};
	return Object.defineProperty(e, "set", { get: () => i }), e;
}
var Hw = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__,
	Uw = globalThis,
	Ww = `10.64.0`;
function Gw() {
	return Kw(Uw), Uw;
}
function Kw(e) {
	let t = (e.__SENTRY__ = e.__SENTRY__ || {});
	return (t.version = t.version || `10.64.0`), (t[Ww] = t[`10.64.0`] || {});
}
function qw(e, t, n = Uw) {
	let r = (n.__SENTRY__ = n.__SENTRY__ || {}),
		i = (r[Ww] = r[`10.64.0`] || {});
	return i[e] || (i[e] = t());
}
var jye = [`debug`, `info`, `warn`, `error`, `log`, `assert`, `trace`],
	Mye = `Sentry Logger `,
	Jw = {};
function Yw(e) {
	if (!(`console` in Uw)) return e();
	let t = Uw.console,
		n = {},
		r = Object.keys(Jw);
	r.forEach((e) => {
		let r = Jw[e];
		(n[e] = t[e]), (t[e] = r);
	});
	try {
		return e();
	} finally {
		r.forEach((e) => {
			t[e] = n[e];
		});
	}
}
function Nye() {
	Qw().enabled = !0;
}
function Pye() {
	Qw().enabled = !1;
}
function Xw() {
	return Qw().enabled;
}
function Fye(...e) {
	Zw(`log`, ...e);
}
function Iye(...e) {
	Zw(`warn`, ...e);
}
function Lye(...e) {
	Zw(`error`, ...e);
}
function Zw(e, ...t) {
	Hw &&
		Xw() &&
		Yw(() => {
			Uw.console[e](`${Mye}[${e}]:`, ...t);
		});
}
function Qw() {
	return Hw ? qw(`loggerSettings`, () => ({ enabled: !1 })) : { enabled: !1 };
}
var $w = {
		enable: Nye,
		disable: Pye,
		isEnabled: Xw,
		log: Fye,
		warn: Iye,
		error: Lye,
	},
	eT = 50,
	tT = /\(error: (.*)\)/,
	nT = /captureMessage|captureException/;
function rT(...e) {
	let t = e.sort((e, t) => e[0] - t[0]).map((e) => e[1]);
	return (e, n = 0, r = 0) => {
		let i = [],
			a = e.split(`
`);
		for (let e = n; e < a.length; e++) {
			let n = a[e];
			n.length > 1024 && (n = n.slice(0, 1024));
			let o = tT.test(n) ? n.replace(tT, `$1`) : n;
			if (!o.includes(`Error: `)) {
				for (let e of t) {
					let t = e(o);
					if (t) {
						i.push(t);
						break;
					}
				}
				if (i.length >= eT + r) break;
			}
		}
		return zye(i.slice(r));
	};
}
function Rye(e) {
	return Array.isArray(e) ? rT(...e) : e;
}
function zye(e) {
	if (!e.length) return [];
	let t = Array.from(e);
	return (
		/sentryWrapped/.test(iT(t).function || ``) && t.pop(),
		t.reverse(),
		nT.test(iT(t).function || ``) &&
			(t.pop(), nT.test(iT(t).function || ``) && t.pop()),
		t
			.slice(0, eT)
			.map((e) => ({
				...e,
				filename: e.filename || iT(t).filename,
				function: e.function || `?`,
			}))
	);
}
function iT(e) {
	return e[e.length - 1] || {};
}
var aT = `<anonymous>`;
function oT(e) {
	try {
		return !e || typeof e != `function` ? aT : e.name || aT;
	} catch {
		return aT;
	}
}
function sT(e) {
	let t = e.exception;
	if (t) {
		let e = [];
		try {
			return (
				t.values.forEach((t) => {
					t.stacktrace.frames && e.push(...t.stacktrace.frames);
				}),
				e
			);
		} catch {
			return;
		}
	}
}
var cT = {},
	lT = {};
function uT(e, t) {
	return (
		(cT[e] = cT[e] || []),
		cT[e].push(t),
		() => {
			let n = cT[e];
			if (n) {
				let e = n.indexOf(t);
				e !== -1 && n.splice(e, 1);
			}
		}
	);
}
function dT(e, t) {
	if (!lT[e]) {
		lT[e] = !0;
		try {
			t();
		} catch (t) {
			Hw && $w.error(`Error while instrumenting ${e}`, t);
		}
	}
}
function fT(e, t) {
	let n = e && cT[e];
	if (n)
		for (let r of n)
			try {
				r(t);
			} catch (t) {
				Hw &&
					$w.error(
						`Error while triggering instrumentation handler.
Type: ${e}
Name: ${oT(r)}
Error:`,
						t,
					);
			}
}
var pT = null;
function mT(e) {
	let t = `error`;
	uT(t, e), dT(t, Bye);
}
function Bye() {
	(pT = Uw.onerror),
		(Uw.onerror = function (e, t, n, r, i) {
			return (
				fT(`error`, { column: r, error: i, line: n, msg: e, url: t }),
				pT ? pT.apply(this, arguments) : !1
			);
		}),
		(Uw.onerror.__SENTRY_INSTRUMENTED__ = !0);
}
var hT = null;
function gT(e) {
	let t = `unhandledrejection`;
	uT(t, e), dT(t, Vye);
}
function Vye() {
	(hT = Uw.onunhandledrejection),
		(Uw.onunhandledrejection = function (e) {
			return fT(`unhandledrejection`, e), hT ? hT.apply(this, arguments) : !0;
		}),
		(Uw.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0);
}
var _T = Object.prototype.toString;
function vT(e) {
	switch (_T.call(e)) {
		case `[object Error]`:
		case `[object Exception]`:
		case `[object DOMException]`:
		case `[object WebAssembly.Exception]`:
			return !0;
		default:
			return OT(e, Error);
	}
}
function yT(e, t) {
	return _T.call(e) === `[object ${t}]`;
}
function bT(e) {
	return yT(e, `ErrorEvent`);
}
function xT(e) {
	return yT(e, `DOMError`);
}
function Hye(e) {
	return yT(e, `DOMException`);
}
function ST(e) {
	return yT(e, `String`);
}
function CT(e) {
	return (
		typeof e == `object` &&
		!!e &&
		`__sentry_template_string__` in e &&
		`__sentry_template_values__` in e
	);
}
function wT(e) {
	return (
		e === null || CT(e) || (typeof e != `object` && typeof e != `function`)
	);
}
function TT(e) {
	return yT(e, `Object`);
}
function ET(e) {
	return typeof Event < `u` && OT(e, Event);
}
function Uye(e) {
	return yT(e, `RegExp`);
}
function DT(e) {
	return !!(e?.then && typeof e.then == `function`);
}
function OT(e, t) {
	try {
		return e instanceof t;
	} catch {
		return !1;
	}
}
function kT(e) {
	return typeof Request < `u` && OT(e, Request);
}
function AT(e, t, n) {
	if (!(t in e)) return;
	let r = e[t];
	if (typeof r != `function`) return;
	let i = n(r);
	typeof i == `function` && MT(i, r);
	try {
		e[t] = i;
	} catch {
		Hw && $w.log(`Failed to replace method "${t}" in object`, e);
	}
}
function jT(e, t, n) {
	try {
		Object.defineProperty(e, t, { value: n, writable: !0, configurable: !0 });
	} catch {
		Hw &&
			$w.log(
				`Failed to add non-enumerable property "${String(t)}" to object`,
				e,
			);
	}
}
function MT(e, t) {
	try {
		(e.prototype = t.prototype = t.prototype || {}),
			jT(e, `__sentry_original__`, t);
	} catch {}
}
function NT(e) {
	return e.__sentry_original__;
}
function PT(e) {
	if (vT(e))
		return { message: e.message, name: e.name, stack: e.stack, ...FT(e) };
	if (ET(e)) {
		let { type: t, target: n, currentTarget: r, detail: i } = e;
		return {
			type: t,
			target: n,
			currentTarget: r,
			...(i ? { detail: i } : {}),
			...FT(e),
		};
	}
	return e;
}
function FT(e) {
	return typeof e == `object` && e ? Object.fromEntries(Object.entries(e)) : {};
}
function Wye(e) {
	let t = Object.keys(PT(e));
	return t.sort(), t[0] ? t.join(`, `) : `[object has no keys]`;
}
var IT;
function LT(e) {
	if (IT !== void 0) return IT ? IT(e) : e();
	let t = Symbol.for(`__SENTRY_SAFE_RANDOM_ID_WRAPPER__`),
		n = Uw;
	return t in n && typeof n[t] == `function`
		? ((IT = n[t]), IT(e))
		: ((IT = null), e());
}
function RT() {
	return LT(() => Math.random());
}
function zT() {
	return LT(() => Date.now());
}
var Gye = Symbol.for(`sentry.skipNormalization`),
	Kye = Symbol.for(`sentry.overrideNormalizationDepth`);
function qye(e) {
	return !!e[Gye];
}
function Jye(e) {
	let t = e[Kye];
	return typeof t == `number` ? t : void 0;
}
var BT;
function VT(e) {
	BT = e;
}
function HT(e, t = 100, n = 1 / 0) {
	try {
		return WT(``, e, t, n);
	} catch (e) {
		return { ERROR: `**non-serializable** (${e})` };
	}
}
function UT(e, t = 3, n = 100 * 1024) {
	let r = HT(e, t);
	return Zye(r) > n ? UT(e, t - 1, n) : r;
}
function WT(e, t, n = 1 / 0, r = 1 / 0, i = Qye()) {
	let [a, o] = i;
	if (
		t == null ||
		[`boolean`, `string`].includes(typeof t) ||
		(typeof t == `number` && Number.isFinite(t))
	)
		return t;
	let s = GT(e, t);
	if (!s.startsWith(`[object `)) return s;
	if (qye(t)) return t;
	let c = Jye(t),
		l = c === void 0 ? n : c;
	if (l === 0) return s.replace(`object `, ``);
	if (a(t)) return `[Circular ~]`;
	let u = t;
	if (u && typeof u.toJSON == `function`)
		try {
			return WT(``, u.toJSON(), l - 1, r, i);
		} catch {}
	let d = Array.isArray(t) ? [] : {},
		f = 0,
		p = PT(t);
	for (let e in p) {
		if (!Object.prototype.hasOwnProperty.call(p, e)) continue;
		if (f >= r) {
			d[e] = `[MaxProperties ~]`;
			break;
		}
		let t = p[e];
		(d[e] = WT(e, t, l - 1, r, i)), f++;
	}
	return o(t), d;
}
function GT(e, t) {
	try {
		if (BT) {
			let e = BT(t);
			if (e) return e;
		}
		return typeof global < `u` && t === global
			? `[Global]`
			: typeof t == `number` && !Number.isFinite(t)
				? `[${t}]`
				: typeof t == `function`
					? `[Function: ${oT(t)}]`
					: typeof t == `symbol`
						? `[${String(t)}]`
						: typeof t == `bigint`
							? `[BigInt: ${String(t)}]`
							: `[object ${Yye(t)}]`;
	} catch (e) {
		return `**non-serializable** (${e})`;
	}
}
function Yye(e) {
	let t = Object.getPrototypeOf(e);
	return t?.constructor ? t.constructor.name : `null prototype`;
}
function Xye(e) {
	return ~-encodeURI(e).split(/%..|./).length;
}
function Zye(e) {
	return Xye(JSON.stringify(e));
}
function Qye() {
	let e = new WeakSet();
	function t(t) {
		return e.has(t) ? !0 : (e.add(t), !1);
	}
	function n(t) {
		e.delete(t);
	}
	return [t, n];
}
function KT(e, t = 0) {
	return typeof e != `string` || t === 0 || e.length <= t
		? e
		: `${e.slice(0, t)}...`;
}
function qT(e, t) {
	if (!Array.isArray(e)) return ``;
	let n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		wT(r)
			? n.push(String(r))
			: r instanceof Error
				? n.push(r.message ? `${r.name}: ${r.message}` : r.name)
				: n.push(GT(void 0, r));
	}
	return n.join(t);
}
function JT(e, t, n = !1) {
	return ST(e)
		? Uye(t)
			? t.test(e)
			: ST(t)
				? n
					? e === t
					: e.includes(t)
				: typeof t == `function`
					? t(e)
					: !1
		: !1;
}
function YT(e, t = [], n = !1) {
	for (let r of t) if (JT(e, r, n)) return !0;
	return !1;
}
function $ye() {
	let e = Uw;
	return e.crypto || e.msCrypto;
}
var XT;
function ebe() {
	return RT() * 16;
}
function ZT(e = $ye()) {
	try {
		if (e?.randomUUID) return LT(() => e.randomUUID()).replace(/-/g, ``);
	} catch {}
	return (
		(XT ||= `10000000100040008000100000000000`),
		XT.replace(/[018]/g, (e) => (e ^ ((ebe() & 15) >> (e / 4))).toString(16))
	);
}
function QT(e) {
	return e.exception?.values?.[0];
}
function $T(e) {
	let { message: t, event_id: n } = e;
	if (t) return t;
	let r = QT(e);
	return r
		? r.type && r.value
			? `${r.type}: ${r.value}`
			: r.type || r.value || n || `<unknown>`
		: n || `<unknown>`;
}
function eE(e, t, n) {
	let r = (e.exception = e.exception || {}),
		i = (r.values = r.values || []),
		a = (i[0] = i[0] || {});
	(a.value ||= t || ``), (a.type ||= n || `Error`);
}
function tE(e, t) {
	let n = QT(e);
	if (!n) return;
	let r = { type: `generic`, handled: !0 },
		i = n.mechanism;
	if (((n.mechanism = { ...r, ...i, ...t }), t && `data` in t)) {
		let e = { ...i?.data, ...t.data };
		n.mechanism.data = e;
	}
}
function nE(e) {
	if (tbe(e)) return !0;
	try {
		jT(e, `__sentry_captured__`, !0);
	} catch {}
	return !1;
}
function tbe(e) {
	try {
		return e.__sentry_captured__;
	} catch {}
}
var rE = 1e3;
function iE() {
	return zT() / rE;
}
function nbe() {
	let { performance: e } = Uw;
	if (!e?.now || !e.timeOrigin) return iE;
	let t = e.timeOrigin;
	return () => (t + LT(() => e.now())) / rE;
}
var rbe;
function aE() {
	return (rbe ??= nbe())();
}
var oE = null;
function ibe() {
	let { performance: e } = Uw;
	if (!e?.now) return;
	let t = 3e5,
		n = LT(() => e.now()),
		r = zT(),
		i = e.timeOrigin;
	if (typeof i == `number` && Math.abs(i + n - r) < t) return i;
	let a = e.timing?.navigationStart;
	return typeof a == `number` && Math.abs(a + n - r) < t ? a : r - n;
}
function sE() {
	return oE === null && (oE = ibe()), oE;
}
function abe(e) {
	let t = aE(),
		n = {
			sid: ZT(),
			init: !0,
			timestamp: t,
			started: t,
			duration: 0,
			status: `ok`,
			errors: 0,
			ignoreDuration: !1,
			toJSON: () => sbe(n),
		};
	return e && cE(n, e), n;
}
function cE(e, t = {}) {
	if (
		(t.user &&
			(!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address),
			!e.did &&
				!t.did &&
				(e.did = t.user.id || t.user.email || t.user.username)),
		(e.timestamp = t.timestamp || aE()),
		t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism),
		t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration),
		t.sid && (e.sid = t.sid.length === 32 ? t.sid : ZT()),
		t.init !== void 0 && (e.init = t.init),
		!e.did && t.did && (e.did = `${t.did}`),
		typeof t.started == `number` && (e.started = t.started),
		e.ignoreDuration)
	)
		e.duration = void 0;
	else if (typeof t.duration == `number`) e.duration = t.duration;
	else {
		let t = e.timestamp - e.started;
		e.duration = t >= 0 ? t : 0;
	}
	t.release && (e.release = t.release),
		t.environment && (e.environment = t.environment),
		!e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress),
		!e.userAgent && t.userAgent && (e.userAgent = t.userAgent),
		typeof t.errors == `number` && (e.errors = t.errors),
		t.status && (e.status = t.status);
}
function obe(e, t) {
	let n = {};
	t ? (n = { status: t }) : e.status === `ok` && (n = { status: `exited` }),
		cE(e, n);
}
function sbe(e) {
	return {
		sid: `${e.sid}`,
		init: e.init,
		started: new Date(e.started * 1e3).toISOString(),
		timestamp: new Date(e.timestamp * 1e3).toISOString(),
		status: e.status,
		errors: e.errors,
		did:
			typeof e.did == `number` || typeof e.did == `string`
				? `${e.did}`
				: void 0,
		duration: e.duration,
		abnormal_mechanism: e.abnormal_mechanism,
		attrs: {
			release: e.release,
			environment: e.environment,
			ip_address: e.ipAddress,
			user_agent: e.userAgent,
		},
	};
}
function lE(e, t, n = 2) {
	if (!t || typeof t != `object` || n <= 0) return t;
	if (e && Object.keys(t).length === 0) return e;
	let r = { ...e };
	for (let e in t)
		Object.prototype.hasOwnProperty.call(t, e) &&
			(r[e] = lE(r[e], t[e], n - 1));
	return r;
}
function uE() {
	return ZT();
}
function dE() {
	return ZT().substring(16);
}
function fE(e) {
	try {
		let t = Uw.WeakRef;
		if (typeof t == `function`) return new t(e);
	} catch {}
	return e;
}
function pE(e) {
	if (e) {
		if (typeof e == `object` && `deref` in e && typeof e.deref == `function`)
			try {
				return e.deref();
			} catch {
				return;
			}
		return e;
	}
}
var mE = `_sentrySpan`;
function hE(e, t) {
	t ? jT(e, mE, fE(t)) : delete e[mE];
}
function gE(e) {
	return pE(e[mE]);
}
var cbe = 100,
	_E = class e {
		constructor() {
			(this._notifyingListeners = !1),
				(this._scopeListeners = []),
				(this._eventProcessors = []),
				(this._breadcrumbs = []),
				(this._attachments = []),
				(this._user = {}),
				(this._tags = {}),
				(this._attributes = {}),
				(this._extra = {}),
				(this._contexts = {}),
				(this._sdkProcessingMetadata = {}),
				(this._propagationContext = { traceId: uE(), sampleRand: RT() });
		}
		clone() {
			let t = new e();
			return (
				(t._breadcrumbs = [...this._breadcrumbs]),
				(t._tags = { ...this._tags }),
				(t._attributes = { ...this._attributes }),
				(t._extra = { ...this._extra }),
				(t._contexts = { ...this._contexts }),
				this._contexts.flags &&
					(t._contexts.flags = { values: [...this._contexts.flags.values] }),
				(t._user = this._user),
				(t._level = this._level),
				(t._session = this._session),
				(t._transactionName = this._transactionName),
				(t._fingerprint = this._fingerprint),
				(t._eventProcessors = [...this._eventProcessors]),
				(t._attachments = [...this._attachments]),
				(t._sdkProcessingMetadata = { ...this._sdkProcessingMetadata }),
				(t._propagationContext = { ...this._propagationContext }),
				(t._client = this._client),
				(t._lastEventId = this._lastEventId),
				(t._conversationId = this._conversationId),
				hE(t, gE(this)),
				t
			);
		}
		setClient(e) {
			this._client = e;
		}
		setLastEventId(e) {
			this._lastEventId = e;
		}
		getClient() {
			return this._client;
		}
		lastEventId() {
			return this._lastEventId;
		}
		addScopeListener(e) {
			this._scopeListeners.push(e);
		}
		addEventProcessor(e) {
			return this._eventProcessors.push(e), this;
		}
		setUser(e) {
			return (
				(this._user = e || {
					email: void 0,
					id: void 0,
					ip_address: void 0,
					username: void 0,
				}),
				this._session && cE(this._session, { user: e }),
				this._notifyScopeListeners(),
				this
			);
		}
		getUser() {
			return this._user;
		}
		setConversationId(e) {
			return (
				(this._conversationId = e || void 0), this._notifyScopeListeners(), this
			);
		}
		setTags(e) {
			return (
				(this._tags = { ...this._tags, ...e }),
				this._notifyScopeListeners(),
				this
			);
		}
		setTag(e, t) {
			return this.setTags({ [e]: t });
		}
		setAttributes(e) {
			return (
				(this._attributes = { ...this._attributes, ...e }),
				this._notifyScopeListeners(),
				this
			);
		}
		setAttribute(e, t) {
			return this.setAttributes({ [e]: t });
		}
		removeAttribute(e) {
			return (
				e in this._attributes &&
					(delete this._attributes[e], this._notifyScopeListeners()),
				this
			);
		}
		setExtras(e) {
			return (
				(this._extra = { ...this._extra, ...e }),
				this._notifyScopeListeners(),
				this
			);
		}
		setExtra(e, t) {
			return (
				(this._extra = { ...this._extra, [e]: t }),
				this._notifyScopeListeners(),
				this
			);
		}
		setFingerprint(e) {
			return (this._fingerprint = e), this._notifyScopeListeners(), this;
		}
		setLevel(e) {
			return (this._level = e), this._notifyScopeListeners(), this;
		}
		setTransactionName(e) {
			return (this._transactionName = e), this._notifyScopeListeners(), this;
		}
		setContext(e, t) {
			return (
				t === null ? delete this._contexts[e] : (this._contexts[e] = t),
				this._notifyScopeListeners(),
				this
			);
		}
		setSession(e) {
			return (
				e ? (this._session = e) : delete this._session,
				this._notifyScopeListeners(),
				this
			);
		}
		getSession() {
			return this._session;
		}
		update(t) {
			if (!t) return this;
			let n = typeof t == `function` ? t(this) : t,
				{
					tags: r,
					attributes: i,
					extra: a,
					user: o,
					contexts: s,
					level: c,
					fingerprint: l = [],
					propagationContext: u,
					conversationId: d,
				} = (n instanceof e ? n.getScopeData() : TT(n) ? t : void 0) || {};
			return (
				(this._tags = { ...this._tags, ...r }),
				(this._attributes = { ...this._attributes, ...i }),
				(this._extra = { ...this._extra, ...a }),
				(this._contexts = { ...this._contexts, ...s }),
				o && Object.keys(o).length && (this._user = o),
				c && (this._level = c),
				l.length && (this._fingerprint = l),
				u && (this._propagationContext = u),
				d && (this._conversationId = d),
				this
			);
		}
		clear() {
			return (
				(this._breadcrumbs = []),
				(this._tags = {}),
				(this._attributes = {}),
				(this._extra = {}),
				(this._user = {}),
				(this._contexts = {}),
				(this._level = void 0),
				(this._transactionName = void 0),
				(this._fingerprint = void 0),
				(this._session = void 0),
				(this._conversationId = void 0),
				hE(this, void 0),
				(this._attachments = []),
				this.setPropagationContext({ traceId: uE(), sampleRand: RT() }),
				this._notifyScopeListeners(),
				this
			);
		}
		addBreadcrumb(e, t) {
			let n = typeof t == `number` ? t : cbe;
			if (n <= 0) return this;
			let r = {
				timestamp: iE(),
				...e,
				message: e.message ? KT(e.message, 2048) : e.message,
			};
			return (
				this._breadcrumbs.push(r),
				this._breadcrumbs.length > n &&
					((this._breadcrumbs = this._breadcrumbs.slice(-n)),
					this._client?.recordDroppedEvent(`buffer_overflow`, `log_item`)),
				this._notifyScopeListeners(),
				this
			);
		}
		getLastBreadcrumb() {
			return this._breadcrumbs[this._breadcrumbs.length - 1];
		}
		clearBreadcrumbs() {
			return (this._breadcrumbs = []), this._notifyScopeListeners(), this;
		}
		addAttachment(e) {
			return this._attachments.push(e), this;
		}
		clearAttachments() {
			return (this._attachments = []), this;
		}
		getScopeData() {
			return {
				breadcrumbs: this._breadcrumbs,
				attachments: this._attachments,
				contexts: this._contexts,
				tags: this._tags,
				attributes: this._attributes,
				extra: this._extra,
				user: this._user,
				level: this._level,
				fingerprint: this._fingerprint || [],
				eventProcessors: this._eventProcessors,
				propagationContext: this._propagationContext,
				sdkProcessingMetadata: this._sdkProcessingMetadata,
				transactionName: this._transactionName,
				span: gE(this),
				conversationId: this._conversationId,
			};
		}
		setSDKProcessingMetadata(e) {
			return (
				(this._sdkProcessingMetadata = lE(this._sdkProcessingMetadata, e, 2)),
				this
			);
		}
		setPropagationContext(e) {
			return (this._propagationContext = e), this;
		}
		getPropagationContext() {
			return this._propagationContext;
		}
		captureException(e, t) {
			let n = t?.event_id || ZT();
			if (!this._client)
				return (
					Hw &&
						$w.warn(
							`No client configured on scope - will not capture exception!`,
						),
					n
				);
			let r = Error(`Sentry syntheticException`);
			return (
				this._client.captureException(
					e,
					{ originalException: e, syntheticException: r, ...t, event_id: n },
					this,
				),
				n
			);
		}
		captureMessage(e, t, n) {
			let r = n?.event_id || ZT();
			if (!this._client)
				return (
					Hw &&
						$w.warn(
							`No client configured on scope - will not capture message!`,
						),
					r
				);
			let i = n?.syntheticException ?? Error(e);
			return (
				this._client.captureMessage(
					e,
					t,
					{ originalException: e, syntheticException: i, ...n, event_id: r },
					this,
				),
				r
			);
		}
		captureEvent(e, t) {
			let n = e.event_id || t?.event_id || ZT();
			return this._client
				? (this._client.captureEvent(e, { ...t, event_id: n }, this), n)
				: (Hw &&
						$w.warn(`No client configured on scope - will not capture event!`),
					n);
		}
		_notifyScopeListeners() {
			this._notifyingListeners ||=
				((this._notifyingListeners = !0),
				this._scopeListeners.forEach((e) => {
					e(this);
				}),
				!1);
		}
	};
function lbe() {
	return qw(`defaultCurrentScope`, () => new _E());
}
function ube() {
	return qw(`defaultIsolationScope`, () => new _E());
}
var vE = (e) => e instanceof Promise && !e[yE],
	yE = Symbol(`chained PromiseLike`),
	dbe = (e, t, n) => {
		let r = e.then(
			(e) => (t(e), e),
			(e) => {
				throw (n(e), e);
			},
		);
		return vE(r) && vE(e) ? r : fbe(e, r);
	},
	fbe = (e, t) => {
		if (!t) return e;
		let n = !1;
		for (let r in e) {
			if (r in t) continue;
			n = !0;
			let i = e[r];
			typeof i == `function`
				? Object.defineProperty(t, r, {
						value: (...t) => i.apply(e, t),
						enumerable: !0,
						configurable: !0,
						writable: !0,
					})
				: (t[r] = i);
		}
		return n && Object.assign(t, { [yE]: !0 }), t;
	},
	pbe = class {
		constructor(e, t) {
			let n;
			n = e || new _E();
			let r;
			(r = t || new _E()),
				(this._stack = [{ scope: n }]),
				(this._isolationScope = r);
		}
		withScope(e) {
			let t = this._pushScope(),
				n;
			try {
				n = e(t);
			} catch (e) {
				throw (this._popScope(), e);
			}
			return DT(n)
				? dbe(
						n,
						() => this._popScope(),
						() => this._popScope(),
					)
				: (this._popScope(), n);
		}
		getClient() {
			return this.getStackTop().client;
		}
		getScope() {
			return this.getStackTop().scope;
		}
		getIsolationScope() {
			return this._isolationScope;
		}
		getStackTop() {
			return this._stack[this._stack.length - 1];
		}
		_pushScope() {
			let e = this.getScope().clone();
			return this._stack.push({ client: this.getClient(), scope: e }), e;
		}
		_popScope() {
			return this._stack.length <= 1 ? !1 : !!this._stack.pop();
		}
	};
function bE() {
	let e = Kw(Gw());
	return (e.stack = e.stack || new pbe(lbe(), ube()));
}
function mbe(e) {
	return bE().withScope(e);
}
function hbe(e, t) {
	let n = bE();
	return n.withScope(() => ((n.getStackTop().scope = e), t(e)));
}
function xE(e) {
	return bE().withScope(() => e(bE().getIsolationScope()));
}
function gbe() {
	return {
		withIsolationScope: xE,
		withScope: mbe,
		withSetScope: hbe,
		withSetIsolationScope: (e, t) => xE(t),
		getCurrentScope: () => bE().getScope(),
		getIsolationScope: () => bE().getIsolationScope(),
	};
}
function SE(e) {
	let t = Kw(e);
	return t.acs ? t.acs : gbe();
}
function _be(e) {
	return (
		typeof e == `object` &&
		!!e &&
		!Array.isArray(e) &&
		Object.keys(e).includes(`value`)
	);
}
function vbe(e, t) {
	let { value: n, unit: r } = _be(e) ? e : { value: e, unit: void 0 },
		i = ybe(n),
		a = r && typeof r == `string` ? { unit: r } : {};
	if (i) return { ...i, ...a };
	if (!t || (t === `skip-undefined` && n === void 0)) return;
	let o = ``;
	try {
		o = JSON.stringify(n) ?? ``;
	} catch {}
	return { value: o, type: `string`, ...a };
}
function CE(e, t = !1) {
	let n = {};
	for (let [r, i] of Object.entries(e ?? {})) {
		let e = vbe(i, t);
		e && (n[r] = e);
	}
	return n;
}
function ybe(e) {
	if (Array.isArray(e)) return { value: e, type: `array` };
	let t =
		typeof e == `string`
			? `string`
			: typeof e == `boolean`
				? `boolean`
				: typeof e == `number` && !Number.isNaN(e)
					? Number.isInteger(e)
						? `integer`
						: `double`
					: null;
	if (t) return { value: e, type: t };
}
var wE;
function bbe() {
	return wE?.();
}
function xbe() {
	return wE !== void 0;
}
function TE() {
	return SE(Gw()).getCurrentScope();
}
function EE() {
	return SE(Gw()).getIsolationScope();
}
function Sbe() {
	return qw(`globalScope`, () => new _E());
}
function DE(...e) {
	let t = SE(Gw());
	if (e.length === 2) {
		let [n, r] = e;
		return n ? t.withSetScope(n, r) : t.withScope(r);
	}
	return t.withScope(e[0]);
}
function OE() {
	return TE().getClient();
}
function Cbe(e) {
	let t = bbe();
	if (t) return { trace_id: t.traceId, span_id: t.spanId };
	let {
			traceId: n,
			parentSpanId: r,
			propagationSpanId: i,
		} = e.getPropagationContext(),
		a = { trace_id: n, span_id: i || dE() };
	return r && (a.parent_span_id = r), a;
}
var kE = `sentry.source`,
	wbe = `sentry.sample_rate`,
	Tbe = `sentry.previous_trace_sample_rate`,
	AE = `sentry.op`,
	jE = `sentry.origin`,
	ME = `sentry.idle_span_finish_reason`,
	NE = `sentry.measurement_unit`,
	PE = `sentry.measurement_value`,
	FE = `sentry.custom_span_name`,
	IE = `sentry.profile_id`,
	LE = `sentry.exclusive_time`,
	Ebe = `url.full`,
	Dbe = `sentry.link.type`,
	Obe = `gen_ai.conversation.id`;
function kbe(e) {
	if (e < 400 && e >= 100) return { code: 1 };
	if (e >= 400 && e < 500)
		switch (e) {
			case 401:
				return { code: 2, message: `unauthenticated` };
			case 403:
				return { code: 2, message: `permission_denied` };
			case 404:
				return { code: 2, message: `not_found` };
			case 409:
				return { code: 2, message: `already_exists` };
			case 413:
				return { code: 2, message: `failed_precondition` };
			case 429:
				return { code: 2, message: `resource_exhausted` };
			case 499:
				return { code: 2, message: `cancelled` };
			default:
				return { code: 2, message: `invalid_argument` };
		}
	if (e >= 500 && e < 600)
		switch (e) {
			case 501:
				return { code: 2, message: `unimplemented` };
			case 503:
				return { code: 2, message: `unavailable` };
			case 504:
				return { code: 2, message: `deadline_exceeded` };
			default:
				return { code: 2, message: `internal_error` };
		}
	return { code: 2, message: `internal_error` };
}
function RE(e, t) {
	e.setAttribute(`http.response.status_code`, t);
	let n = kbe(t);
	n.message !== `unknown_error` && e.setStatus(n);
}
var zE = `_sentryScope`,
	BE = `_sentryIsolationScope`,
	Abe = Symbol.for(`sentry.otelSourceInference`),
	jbe = Symbol.for(`sentry.otelSourceExplicitlySet`),
	Mbe = Symbol.for(`sentry.tracerProviderSpan`);
function VE(e, t, n) {
	e && (jT(e, BE, fE(n)), jT(e, zE, t));
}
function HE(e) {
	let t = e;
	return { scope: t[zE], isolationScope: pE(t[BE]) };
}
function UE(e) {
	return e[Abe] === !0;
}
function Nbe(e) {
	jT(e, jbe, !0);
}
function WE(e) {
	return e[Mbe] === !0;
}
var GE = `sentry-`;
function KE(e) {
	let t = Fbe(e);
	if (!t) return;
	let n = Object.entries(t).reduce((e, [t, n]) => {
		if (t.startsWith(`sentry-`)) {
			let r = t.slice(7);
			e[r] = n;
		}
		return e;
	}, {});
	if (Object.keys(n).length > 0) return n;
}
function Pbe(e) {
	if (e)
		return Ibe(
			Object.entries(e).reduce(
				(e, [t, n]) => (n && (e[`${GE}${t}`] = n), e),
				{},
			),
		);
}
function Fbe(e) {
	if (!(!e || (!ST(e) && !Array.isArray(e))))
		return Array.isArray(e)
			? e.reduce((e, t) => {
					let n = qE(t);
					return (
						Object.entries(n).forEach(([t, n]) => {
							e[t] = n;
						}),
						e
					);
				}, {})
			: qE(e);
}
function qE(e) {
	return e
		.split(`,`)
		.map((e) => {
			let t = e.indexOf(`=`);
			return t === -1
				? []
				: [e.slice(0, t), e.slice(t + 1)].map((e) => {
						try {
							return decodeURIComponent(e.trim());
						} catch {
							return;
						}
					});
		})
		.reduce((e, [t, n]) => (t && n && (e[t] = n), e), {});
}
function Ibe(e) {
	if (Object.keys(e).length !== 0)
		return Object.entries(e).reduce((e, [t, n], r) => {
			let i = `${encodeURIComponent(t)}=${encodeURIComponent(n)}`,
				a = r === 0 ? i : `${e},${i}`;
			return a.length > 8192
				? (Hw &&
						$w.warn(
							`Not adding key: ${t} with val: ${n} to baggage header due to exceeding baggage size limits.`,
						),
					e)
				: a;
		}, ``);
}
var Lbe = /^o(\d+)\./,
	Rbe =
		/^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)((?:\[[:.%\w]+\]|[\w.-]+))(?::(\d+))?\/(.+)/;
function zbe(e) {
	return e === `http` || e === `https`;
}
function JE(e, t = !1) {
	let {
		host: n,
		path: r,
		pass: i,
		port: a,
		projectId: o,
		protocol: s,
		publicKey: c,
	} = e;
	return `${s}://${c}${t && i ? `:${i}` : ``}@${n}${a ? `:${a}` : ``}/${r && `${r}/`}${o}`;
}
function Bbe(e) {
	let t = Rbe.exec(e);
	if (!t) {
		Yw(() => {
			console.error(`Invalid Sentry Dsn: ${e}`);
		});
		return;
	}
	let [n, r, i = ``, a = ``, o = ``, s = ``] = t.slice(1),
		c = ``,
		l = s,
		u = l.split(`/`);
	if ((u.length > 1 && ((c = u.slice(0, -1).join(`/`)), (l = u.pop())), l)) {
		let e = l.match(/^\d+/);
		e && (l = e[0]);
	}
	return YE({
		host: a,
		pass: i,
		path: c,
		projectId: l,
		port: o,
		protocol: n,
		publicKey: r,
	});
}
function YE(e) {
	return {
		protocol: e.protocol,
		publicKey: e.publicKey || ``,
		pass: e.pass || ``,
		host: e.host,
		port: e.port || ``,
		path: e.path || ``,
		projectId: e.projectId,
	};
}
function Vbe(e) {
	if (!Hw) return !0;
	let { port: t, projectId: n, protocol: r } = e;
	return [`protocol`, `publicKey`, `host`, `projectId`].find((t) =>
		e[t] ? !1 : ($w.error(`Invalid Sentry Dsn: ${t} missing`), !0),
	)
		? !1
		: n.match(/^\d+$/)
			? zbe(r)
				? t && isNaN(parseInt(t, 10))
					? ($w.error(`Invalid Sentry Dsn: Invalid port ${t}`), !1)
					: !0
				: ($w.error(`Invalid Sentry Dsn: Invalid protocol ${r}`), !1)
			: ($w.error(`Invalid Sentry Dsn: Invalid projectId ${n}`), !1);
}
function Hbe(e) {
	return e.match(Lbe)?.[1];
}
function Ube(e) {
	let t = e.getOptions(),
		{ host: n } = e.getDsn() || {},
		r;
	return t.orgId ? (r = String(t.orgId)) : n && (r = Hbe(n)), r;
}
function XE(e) {
	let t = typeof e == `string` ? Bbe(e) : YE(e);
	if (!(!t || !Vbe(t))) return t;
}
function ZE(e) {
	if (typeof e == `boolean`) return Number(e);
	let t = typeof e == `string` ? parseFloat(e) : e;
	if (!(typeof t != `number` || isNaN(t) || t < 0 || t > 1)) return t;
}
var QE = RegExp(`^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$`);
function Wbe(e) {
	if (!e) return;
	let t = e.match(QE);
	if (!t) return;
	let n;
	return (
		t[3] === `1` ? (n = !0) : t[3] === `0` && (n = !1),
		{ traceId: t[1], parentSampled: n, parentSpanId: t[2] }
	);
}
function Gbe(e, t) {
	let n = Wbe(e),
		r = KE(t);
	if (!n?.traceId) return { traceId: uE(), sampleRand: RT() };
	let i = Kbe(n, r);
	r && (r.sample_rand = i.toString());
	let { traceId: a, parentSpanId: o, parentSampled: s } = n;
	return {
		traceId: a,
		parentSpanId: o,
		sampled: s,
		dsc: r || {},
		sampleRand: i,
	};
}
function $E(e = uE(), t = dE(), n) {
	let r = ``;
	return n !== void 0 && (r = n ? `-1` : `-0`), `${e}-${t}${r}`;
}
function eD(e = uE(), t = dE(), n) {
	return `00-${e}-${t}-${n ? `01` : `00`}`;
}
function Kbe(e, t) {
	let n = ZE(t?.sample_rand);
	if (n !== void 0) return n;
	let r = ZE(t?.sample_rate);
	return r && e?.parentSampled !== void 0
		? e.parentSampled
			? RT() * r
			: r + RT() * (1 - r)
		: RT();
}
var qbe = !1;
function Jbe(e) {
	let { spanId: t, traceId: n } = e.spanContext(),
		{
			data: r,
			op: i,
			parent_span_id: a,
			status: o,
			origin: s,
			links: c,
		} = aD(e);
	return {
		parent_span_id: a,
		span_id: t,
		trace_id: n,
		data: r,
		op: i,
		status: o,
		origin: s,
		links: c,
	};
}
function Ybe(e) {
	let { spanId: t, traceId: n, isRemote: r } = e.spanContext(),
		i = r ? t : aD(e).parent_span_id,
		a = HE(e).scope;
	return {
		parent_span_id: i,
		span_id: r ? a?.getPropagationContext().propagationSpanId || dE() : t,
		trace_id: n,
	};
}
function Xbe(e) {
	let { traceId: t, spanId: n } = e.spanContext();
	return $E(t, n, uD(e));
}
function Zbe(e) {
	let { traceId: t, spanId: n } = e.spanContext();
	return eD(t, n, uD(e));
}
function tD(e) {
	if (e && e.length > 0)
		return e.map(
			({
				context: { spanId: e, traceId: t, traceFlags: n, ...r },
				attributes: i,
			}) => ({
				span_id: e,
				trace_id: t,
				sampled: n === 1,
				attributes: i,
				...r,
			}),
		);
}
function nD(e) {
	if (e?.length)
		return e.map(
			({
				context: { spanId: e, traceId: t, traceFlags: n },
				attributes: r,
			}) => ({ span_id: e, trace_id: t, sampled: n === 1, attributes: r }),
		);
}
function rD(e) {
	return typeof e == `number`
		? iD(e)
		: Array.isArray(e)
			? e[0] + e[1] / 1e9
			: e instanceof Date
				? iD(e.getTime())
				: aE();
}
function iD(e) {
	return e > 9999999999 ? e / 1e3 : e;
}
function aD(e) {
	if (lD(e)) return e.getSpanJSON();
	let { spanId: t, traceId: n } = e.spanContext();
	if (cD(e)) {
		let {
			attributes: r,
			startTime: i,
			name: a,
			endTime: o,
			status: s,
			links: c,
		} = e;
		return {
			span_id: t,
			trace_id: n,
			data: r,
			description: a,
			parent_span_id: sD(e),
			start_timestamp: rD(i),
			timestamp: rD(o) || void 0,
			status: dD(s),
			op: r[AE],
			origin: r[jE],
			links: tD(c),
		};
	}
	return { span_id: t, trace_id: n, start_timestamp: 0, data: {} };
}
function oD(e) {
	if (lD(e)) return e.getStreamedSpanJSON();
	let { spanId: t, traceId: n } = e.spanContext();
	if (cD(e)) {
		let {
			attributes: r,
			startTime: i,
			name: a,
			endTime: o,
			status: s,
			links: c,
		} = e;
		return {
			name: a,
			span_id: t,
			trace_id: n,
			parent_span_id: sD(e),
			start_timestamp: rD(i),
			end_timestamp: rD(o),
			is_segment: e === yD(e),
			status: fD(s),
			attributes: pD(r, s),
			links: nD(c),
		};
	}
	return {
		span_id: t,
		trace_id: n,
		start_timestamp: 0,
		name: ``,
		end_timestamp: 0,
		status: `ok`,
		is_segment: e === yD(e),
	};
}
function sD(e) {
	return `parentSpanId` in e
		? e.parentSpanId
		: `parentSpanContext` in e
			? e.parentSpanContext?.spanId
			: void 0;
}
function Qbe(e) {
	return {
		...e,
		attributes: CE(e.attributes),
		links: e.links?.map((e) => ({ ...e, attributes: CE(e.attributes) })),
	};
}
function cD(e) {
	let t = e;
	return (
		!!t.attributes && !!t.startTime && !!t.name && !!t.endTime && !!t.status
	);
}
function lD(e) {
	return typeof e.getSpanJSON == `function`;
}
function uD(e) {
	let { traceFlags: t } = e.spanContext();
	return t === 1;
}
function dD(e) {
	if (!(!e || e.code === 0))
		return e.code === 1 ? `ok` : e.message || `internal_error`;
}
function fD(e) {
	return !e || e.code === 1 || e.code === 0 || e.message === `cancelled`
		? `ok`
		: `error`;
}
function pD(e, t) {
	let n = fD(t) === `error` ? t?.message : void 0;
	return { ...(n && { "sentry.status.message": n }), ...e };
}
var mD = `_sentryChildSpans`,
	hD = `_sentryRootSpan`;
function gD(e, t) {
	jT(t, hD, e[hD] || e), e[mD] ? e[mD].add(t) : jT(e, mD, new Set([t]));
}
function $be(e, t) {
	e[mD] && e[mD].delete(t);
}
function _D(e) {
	let t = new Set();
	function n(e) {
		if (!t.has(e) && uD(e)) {
			t.add(e);
			let r = e[mD] ? Array.from(e[mD]) : [];
			for (let e of r) n(e);
		}
	}
	return n(e), Array.from(t);
}
var vD = yD;
function yD(e) {
	return e[hD] || e;
}
function bD() {
	let e = SE(Gw());
	return e.getActiveSpan ? e.getActiveSpan() : gE(TE());
}
function xD() {
	qbe ||=
		(Yw(() => {
			console.warn(
				"[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.",
			);
		}),
		!0);
}
var SD = !1;
function exe() {
	if (SD) return;
	function e() {
		let e = bD(),
			t = e && vD(e);
		if (t) {
			let e = `internal_error`;
			Hw && $w.log(`[Tracing] Root span: ${e} -> Global error occurred`),
				t.setStatus({ code: 2, message: e });
		}
	}
	(SD = !0), mT(e), gT(e);
}
function CD(e) {
	if (typeof __SENTRY_TRACING__ == `boolean` && !__SENTRY_TRACING__) return !1;
	let t = e || OE()?.getOptions();
	return !!t && (t.tracesSampleRate != null || !!t.tracesSampler);
}
function wD(e) {
	$w.log(
		`Ignoring span ${e.op} - ${e.description} because it matches \`ignoreSpans\`.`,
	);
}
function TD(e, t) {
	if (!t?.length) return !1;
	for (let n of t) {
		if (rxe(n)) {
			if (e.description && JT(e.description, n)) return Hw && wD(e), !0;
			continue;
		}
		let t = !!n.attributes && Object.keys(n.attributes).length > 0;
		if (!n.name && !n.op && !t) continue;
		let r = n.name ? e.description && JT(e.description, n.name) : !0,
			i = n.op ? e.op && JT(e.op, n.op) : !0,
			a = n.attributes
				? Object.entries(n.attributes).every(([t, n]) =>
						txe(e.attributes?.[t], n),
					)
				: !0;
		if (r && i && a) return Hw && wD(e), !0;
	}
	return !1;
}
function txe(e, t) {
	return typeof e == `string` && (typeof t == `string` || t instanceof RegExp)
		? JT(e, t)
		: Array.isArray(e) && Array.isArray(t)
			? e.length === t.length && e.every((e, n) => e === t[n])
			: e === t;
}
function nxe(e, t) {
	let n = t.parent_span_id,
		r = t.span_id;
	if (n) for (let t of e) t.parent_span_id === r && (t.parent_span_id = n);
}
function rxe(e) {
	return typeof e == `string` || e instanceof RegExp;
}
var ED = Symbol.for(`sentry.nonRecordingSpan`),
	DD = class {
		constructor(e = {}) {
			(this._traceId = e.traceId || uE()),
				(this._spanId = e.spanId || dE()),
				(this.dropReason = e.dropReason),
				jT(this, ED, !0);
		}
		spanContext() {
			return { spanId: this._spanId, traceId: this._traceId, traceFlags: 0 };
		}
		end(e) {}
		setAttribute(e, t) {
			return this;
		}
		setAttributes(e) {
			return this;
		}
		setStatus(e) {
			return this;
		}
		updateName(e) {
			return this;
		}
		isRecording() {
			return !1;
		}
		addEvent(e, t, n) {
			return this;
		}
		addLink(e) {
			return this;
		}
		addLinks(e) {
			return this;
		}
		recordException(e, t) {}
	};
function OD(e) {
	return !!e && e[ED] === !0;
}
var ixe = `production`,
	kD = `_frozenDsc`;
function AD(e, t) {
	jT(e, kD, t);
}
function jD(e, t) {
	let n = t.getOptions(),
		{ publicKey: r } = t.getDsn() || {},
		i = {
			environment: n.environment || `production`,
			release: n.release,
			public_key: r,
			trace_id: e,
			org_id: Ube(t),
		};
	return t.emit(`createDsc`, i), i;
}
function MD(e, t) {
	let n = t.getPropagationContext();
	return n.dsc || jD(n.traceId, e);
}
function ND(e) {
	let t = OE();
	if (!t) return {};
	let n = vD(e),
		r = aD(n),
		i = r.data,
		a = n.spanContext().traceState,
		o =
			a?.get(`sentry.sample_rate`) ??
			i[`sentry.sample_rate`] ??
			i[`sentry.previous_trace_sample_rate`];
	function s(e) {
		return (
			(typeof o == `number` || typeof o == `string`) &&
				(e.sample_rate = `${o}`),
			e
		);
	}
	let c = n[kD];
	if (c) return s(c);
	if (OD(n) && !CD(t.getOptions())) {
		let e = HE(n).scope;
		if (e) return s({ ...MD(t, e) });
	}
	let l = a?.get(`sentry.dsc`),
		u = l && KE(l);
	if (u) return s(u);
	let d = jD(e.spanContext().traceId, t),
		f = i[`sentry.source`] ?? i[`sentry.span.source`],
		p = r.description;
	return (
		f !== `url` && p && (d.transaction = p),
		CD() &&
			((d.sampled = String(uD(n))),
			(d.sample_rand =
				a?.get(`sentry.sample_rand`) ??
				HE(n).scope?.getPropagationContext().sampleRand.toString())),
		s(d),
		t.emit(`createDsc`, d, n),
		d
	);
}
function PD(e) {
	return !!e && typeof e == `function` && `_streamed` in e && !!e._streamed;
}
function FD(e, t = []) {
	return [e, t];
}
function ID(e, t) {
	let [n, r] = e;
	return [n, [...r, t]];
}
function LD(e, t) {
	let n = e[1];
	for (let e of n) {
		let n = e[0].type;
		if (t(e, n)) return !0;
	}
	return !1;
}
function axe(e, t) {
	return LD(e, (e, n) => t.includes(n));
}
function RD(e) {
	let t = Kw(Uw);
	return t.encodePolyfill ? t.encodePolyfill(e) : new TextEncoder().encode(e);
}
function oxe(e) {
	let [t, n] = e,
		r = JSON.stringify(t);
	function i(e) {
		typeof r == `string`
			? (r = typeof e == `string` ? r + e : [RD(r), e])
			: r.push(typeof e == `string` ? RD(e) : e);
	}
	for (let e of n) {
		let [t, n] = e;
		if (
			(i(`
${JSON.stringify(t)}
`),
			typeof n == `string` || n instanceof Uint8Array)
		)
			i(n);
		else {
			let e;
			try {
				e = JSON.stringify(n);
			} catch {
				e = JSON.stringify(HT(n));
			}
			i(e);
		}
	}
	return typeof r == `string` ? r : sxe(r);
}
function sxe(e) {
	let t = e.reduce((e, t) => e + t.length, 0),
		n = new Uint8Array(t),
		r = 0;
	for (let t of e) n.set(t, r), (r += t.length);
	return n;
}
function cxe(e) {
	return [{ type: `span` }, e];
}
function lxe(e) {
	let t = typeof e.data == `string` ? RD(e.data) : e.data;
	return [
		{
			type: `attachment`,
			length: t.length,
			filename: e.filename,
			content_type: e.contentType,
			attachment_type: e.attachmentType,
		},
		t,
	];
}
var zD = {
	sessions: `session`,
	event: `error`,
	client_report: `internal`,
	user_report: `default`,
	profile_chunk: `profile`,
	replay_event: `replay`,
	replay_recording: `replay`,
	check_in: `monitor`,
	raw_security: `security`,
	log: `log_item`,
	trace_metric: `metric`,
};
function uxe(e) {
	return e in zD;
}
function BD(e) {
	return uxe(e) ? zD[e] : e;
}
function VD(e) {
	if (!e?.sdk) return;
	let { name: t, version: n } = e.sdk;
	return { name: t, version: n };
}
function dxe(e, t, n, r) {
	let i = e.sdkProcessingMetadata?.dynamicSamplingContext;
	return {
		event_id: e.event_id,
		sent_at: new Date(zT()).toISOString(),
		...(t && { sdk: t }),
		...(!!n && r && { dsn: JE(r) }),
		...(i && { trace: i }),
	};
}
function fxe(e, t) {
	if (!t) return e;
	let n = e.sdk || {};
	return (
		(e.sdk = {
			...n,
			name: n.name || t.name,
			version: n.version || t.version,
			integrations: [...(e.sdk?.integrations || []), ...(t.integrations || [])],
			packages: [...(e.sdk?.packages || []), ...(t.packages || [])],
			settings:
				e.sdk?.settings || t.settings
					? { ...e.sdk?.settings, ...t.settings }
					: void 0,
		}),
		e
	);
}
function pxe(e, t, n, r) {
	let i = VD(n);
	return FD(
		{
			sent_at: new Date(zT()).toISOString(),
			...(i && { sdk: i }),
			...(!!r && t && { dsn: JE(t) }),
		},
		[
			`aggregates` in e
				? [{ type: `sessions` }, e]
				: [{ type: `session` }, e.toJSON()],
		],
	);
}
function mxe(e, t, n, r) {
	let i = VD(n),
		a = e.type && e.type !== `replay_event` ? e.type : `event`;
	fxe(e, n?.sdk);
	let o = dxe(e, i, r, t);
	return delete e.sdkProcessingMetadata, FD(o, [[{ type: a }, e]]);
}
function hxe(e, t) {
	function n(e) {
		return !!e.trace_id && !!e.public_key;
	}
	let r = ND(e[0]),
		i = t?.getDsn(),
		a = t?.getOptions().tunnel,
		o = {
			sent_at: new Date(zT()).toISOString(),
			...(n(r) && { trace: r }),
			...(!!a && i && { dsn: JE(i) }),
		},
		{ beforeSendSpan: s, ignoreSpans: c } = t?.getOptions() || {},
		l = c?.length
			? e.filter((e) => {
					let t = aD(e);
					return !TD(
						{ description: t.description, op: t.op, attributes: t.data },
						c,
					);
				})
			: e,
		u = e.length - l.length;
	u && t?.recordDroppedEvent(`before_send`, `span`, u);
	let d = s
			? (e) => {
					let t = aD(e);
					return (PD(s) ? t : s(t)) || (xD(), t);
				}
			: aD,
		f = [];
	for (let e of l) {
		let t = d(e);
		t && f.push(cxe(t));
	}
	return FD(o, f);
}
function gxe(e) {
	if (!Hw) return;
	let {
			description: t = `< unknown name >`,
			op: n = `< unknown op >`,
			parent_span_id: r,
		} = aD(e),
		{ spanId: i } = e.spanContext(),
		a = uD(e),
		o = vD(e),
		s = o === e,
		c = `[Tracing] Starting ${a ? `sampled` : `unsampled`} ${s ? `root ` : ``}span`,
		l = [`op: ${n}`, `name: ${t}`, `ID: ${i}`];
	if ((r && l.push(`parent ID: ${r}`), !s)) {
		let { op: e, description: t } = aD(o);
		l.push(`root ID: ${o.spanContext().spanId}`),
			e && l.push(`root op: ${e}`),
			t && l.push(`root description: ${t}`);
	}
	$w.log(`${c}
  ${l.join(`
  `)}`);
}
function _xe(e) {
	if (!Hw) return;
	let { description: t = `< unknown name >`, op: n = `< unknown op >` } = aD(e),
		{ spanId: r } = e.spanContext(),
		i = `[Tracing] Finishing "${n}" ${vD(e) === e ? `root ` : ``}span "${t}" with ID ${r}`;
	$w.log(i);
}
function HD(e, t, n, r = bD()) {
	let i = r && vD(r);
	i &&
		(Hw &&
			$w.log(
				`[Measurement] Setting measurement on root span: ${e} = ${t} ${n}`,
			),
		i.addEvent(e, { [PE]: t, [NE]: n }));
}
function UD(e) {
	if (!e || e.length === 0) return;
	let t = {};
	return (
		e.forEach((e) => {
			let n = e.attributes || {},
				r = n[NE],
				i = n[PE];
			typeof r == `string` &&
				typeof i == `number` &&
				(t[e.name] = { value: i, unit: r });
		}),
		t
	);
}
function WD() {
	return Kw(Gw()).segmentSpanCaptureStrategy;
}
function GD(e) {
	return e.getOptions().traceLifecycle === `stream`;
}
var KD = 1e3,
	qD = class {
		constructor(e = {}) {
			(this._traceId = e.traceId || uE()),
				(this._spanId = e.spanId || dE()),
				(this._startTime = e.startTimestamp || aE()),
				(this._links = e.links),
				(this._attributes = {}),
				this.setAttributes({ [jE]: `manual`, [AE]: e.op, ...e.attributes }),
				(this._name = e.name),
				e.parentSpanId && (this._parentSpanId = e.parentSpanId),
				`sampled` in e && (this._sampled = e.sampled),
				e.endTimestamp && (this._endTime = e.endTimestamp),
				(this._events = []),
				(this._isStandaloneSpan = e.isStandalone),
				this._endTime && this._onSpanEnded();
		}
		addLink(e) {
			return (
				this._frozen ||
					(this._links ? this._links.push(e) : (this._links = [e])),
				this
			);
		}
		addLinks(e) {
			return (
				this._frozen ||
					(this._links ? this._links.push(...e) : (this._links = e)),
				this
			);
		}
		recordException(e, t) {}
		spanContext() {
			let { _spanId: e, _traceId: t, _sampled: n } = this;
			return { spanId: e, traceId: t, traceFlags: +!!n };
		}
		setAttribute(e, t) {
			return this._frozen
				? this
				: (t === void 0
						? delete this._attributes[e]
						: (this._attributes[e] = t),
					e === `sentry.source` && t !== void 0 && UE(this) && Nbe(this),
					this);
		}
		setAttributes(e) {
			return Object.keys(e).forEach((t) => this.setAttribute(t, e[t])), this;
		}
		updateStartTime(e) {
			this._frozen || (this._startTime = rD(e));
		}
		setStatus(e) {
			return this._frozen || (this._status = e), this;
		}
		updateName(e) {
			return this._frozen
				? this
				: ((this._name = e), UE(this) || this.setAttribute(kE, `custom`), this);
		}
		end(e) {
			if (this._endTime) {
				this._frozen = WE(this);
				return;
			}
			(this._endTime = rD(e)),
				_xe(this),
				this._onSpanEnded(),
				(this._frozen = WE(this));
		}
		getSpanJSON() {
			return {
				data: this._attributes,
				description: this._name,
				op: this._attributes[AE],
				parent_span_id: this._parentSpanId,
				span_id: this._spanId,
				start_timestamp: this._startTime,
				status: dD(this._status),
				timestamp: this._endTime,
				trace_id: this._traceId,
				origin: this._attributes[jE],
				profile_id: this._attributes[IE],
				exclusive_time: this._attributes[LE],
				measurements: UD(this._events),
				is_segment: (this._isStandaloneSpan && vD(this) === this) || void 0,
				segment_id: this._isStandaloneSpan
					? vD(this).spanContext().spanId
					: void 0,
				links: tD(this._links),
			};
		}
		getStreamedSpanJSON() {
			return {
				name: this._name ?? ``,
				span_id: this._spanId,
				trace_id: this._traceId,
				parent_span_id: this._parentSpanId,
				start_timestamp: this._startTime,
				end_timestamp: this._endTime ?? this._startTime,
				is_segment: this._isStandaloneSpan || this === vD(this),
				status: fD(this._status),
				attributes: pD(this._attributes, this._status),
				links: nD(this._links),
			};
		}
		isRecording() {
			return !this._endTime && !!this._sampled;
		}
		addEvent(e, t, n) {
			if (this._frozen) return this;
			Hw && $w.log(`[Tracing] Adding an event to span:`, e);
			let r = JD(t) ? t : n || aE(),
				i = JD(t) ? {} : t || {},
				a = { name: e, time: rD(r), attributes: i };
			return this._events.push(a), this;
		}
		isStandaloneSpan() {
			return !!this._isStandaloneSpan;
		}
		_onSpanEnded() {
			let e = OE();
			e &&
				(e.emit(`spanEnd`, this),
				this._isStandaloneSpan || e.emit(`afterSpanEnd`, this));
			let t = vD(this),
				n = this._isStandaloneSpan || this === t;
			if (this._isStandaloneSpan) {
				this._sampled
					? yxe(hxe([this], e))
					: (Hw &&
							$w.log(
								`[Tracing] Discarding standalone span because its trace was not chosen to be sampled.`,
							),
						e && e.recordDroppedEvent(`sample_rate`, `span`));
				return;
			}
			if (!n) {
				let e = WD();
				if (e) {
					let n = HE(this).scope || TE();
					e.onChildSpanEnded(
						this,
						t,
						(e) => this._convertSpanToTransaction(e),
						n,
					);
				}
				return;
			}
			if (e && GD(e)) {
				e.emit(`afterSegmentSpanEnd`, this);
				return;
			}
			let r = HE(this).scope || TE(),
				i = WD();
			if (i) i.onSegmentSpanEnded((e) => this._convertSpanToTransaction(e), r);
			else {
				let e = this._convertSpanToTransaction();
				e && r.captureEvent(e);
			}
		}
		_convertSpanToTransaction(e = {}) {
			if (!YD(aD(this))) return;
			this._name ||=
				(Hw &&
					$w.warn(
						"Transaction has no name, falling back to `<unlabeled transaction>`.",
					),
				`<unlabeled transaction>`);
			let { scope: t, isolationScope: n } = HE(this),
				r = t?.getScopeData().sdkProcessingMetadata?.normalizedRequest;
			if (this._sampled !== !0) return;
			e.onSpanCaptured?.(this);
			let i = [];
			for (let t of _D(this)) {
				if (t === this || vxe(t) || e.isSpanAlreadyCaptured?.(t)) continue;
				let n = aD(t);
				YD(n) && (e.onSpanCaptured?.(t), i.push(n));
			}
			let a = this._attributes[kE];
			delete this._attributes[FE];
			let o = !1;
			i.forEach((e) => {
				delete e.data[FE], e.op?.startsWith(`gen_ai.`) && (o = !0);
			});
			let s = {
					contexts: { trace: Jbe(this) },
					spans:
						i.length > KD
							? i
									.sort((e, t) => e.start_timestamp - t.start_timestamp)
									.slice(0, KD)
							: i,
					start_timestamp: this._startTime,
					timestamp: this._endTime,
					transaction: this._name,
					type: `transaction`,
					sdkProcessingMetadata: {
						capturedSpanScope: t,
						capturedSpanIsolationScope: n,
						dynamicSamplingContext: ND(this),
						hasGenAiSpans: o,
					},
					request: r,
					...(a && { transaction_info: { source: a } }),
				},
				c = UD(this._events);
			return (
				c &&
					Object.keys(c).length &&
					(Hw &&
						$w.log(
							`[Measurements] Adding measurements to transaction event`,
							JSON.stringify(c, void 0, 2),
						),
					(s.measurements = c)),
				s
			);
		}
	};
function JD(e) {
	return (e && typeof e == `number`) || e instanceof Date || Array.isArray(e);
}
function YD(e) {
	return !!e.start_timestamp && !!e.timestamp && !!e.span_id && !!e.trace_id;
}
function vxe(e) {
	return e instanceof qD && e.isStandaloneSpan();
}
function yxe(e) {
	let t = OE();
	if (!t) return;
	let n = e[1];
	if (!n || n.length === 0) {
		t.recordDroppedEvent(`before_send`, `span`);
		return;
	}
	t.sendEnvelope(e);
}
function bxe(e, t, n) {
	if (!CD(e)) return [!1];
	let r, i;
	typeof e.tracesSampler == `function`
		? ((i = e.tracesSampler({
				...t,
				inheritOrSampleWith: (e) =>
					typeof t.parentSampleRate == `number`
						? t.parentSampleRate
						: typeof t.parentSampled == `boolean`
							? Number(t.parentSampled)
							: e,
			})),
			(r = !0))
		: t.parentSampled === void 0
			? e.tracesSampleRate !== void 0 && ((i = e.tracesSampleRate), (r = !0))
			: (i = t.parentSampled);
	let a = ZE(i);
	if (a === void 0)
		return (
			Hw &&
				$w.warn(
					`[Tracing] Discarding root span because of invalid sample rate. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(i)} of type ${JSON.stringify(typeof i)}.`,
				),
			[!1]
		);
	if (!a)
		return (
			Hw &&
				$w.log(
					`[Tracing] Discarding transaction because ${typeof e.tracesSampler == `function` ? `tracesSampler returned 0 or false` : `a negative sampling decision was inherited or tracesSampleRate is set to 0`}`,
				),
			[!1, a, r]
		);
	let o = n < a;
	return (
		o ||
			(Hw &&
				$w.log(
					`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(i)})`,
				)),
		[o, a, r]
	);
}
var xxe = `__SENTRY_SUPPRESS_TRACING__`;
function XD(e) {
	let t = $D();
	return t.startInactiveSpan ? t.startInactiveSpan(e) : Sxe(e);
}
function Sxe(e) {
	let t = Txe(e),
		{ forceTransaction: n, parentSpan: r } = e;
	return (
		e.scope
			? (t) => DE(e.scope, t)
			: r === void 0
				? (e) => e()
				: (e) => ZD(r, e)
	)(() => {
		let i = TE(),
			a = Dxe(i, r),
			o = OE();
		return e.onlyIfParent && !a
			? Cxe(i, o)
			: wxe({ parentSpan: a, spanArguments: t, forceTransaction: n, scope: i });
	});
}
function ZD(e, t) {
	let n = $D();
	return n.withActiveSpan
		? n.withActiveSpan(e, t)
		: DE((n) => (hE(n, e || void 0), t(n)));
}
function QD(e = TE()) {
	let t = $D();
	return t.isTracingSuppressed
		? t.isTracingSuppressed(e)
		: e.getScopeData().sdkProcessingMetadata[xxe] === !0;
}
function Cxe(e, t) {
	t?.recordDroppedEvent(`no_parent_span`, `span`);
	let n = new DD({ traceId: e.getPropagationContext().traceId });
	return VE(n, e, EE()), n;
}
function wxe({
	parentSpan: e,
	spanArguments: t,
	forceTransaction: n,
	scope: r,
}) {
	let i = EE();
	if (!CD()) {
		let t = { ...i.getPropagationContext(), ...r.getPropagationContext() },
			a = new DD({ traceId: e ? e.spanContext().traceId : t.traceId });
		return e && !n && gD(e, a), VE(a, r, i), a;
	}
	let a = OE();
	if (Oxe(a, t)) {
		QD(r) || a?.recordDroppedEvent(`ignored`, `span`);
		let t = new DD({
			dropReason: `ignored`,
			traceId: e?.spanContext().traceId ?? r.getPropagationContext().traceId,
		});
		return VE(t, r, i), t;
	}
	let o;
	if (e && !n) (o = Exe(e, r, t, i)), gD(e, o);
	else if (e) {
		let n = ND(e),
			{ traceId: a, spanId: s } = e.spanContext(),
			c = uD(e);
		(o = eO({ traceId: a, parentSpanId: s, ...t }, r, i, c)), AD(o, n);
	} else {
		let {
			traceId: e,
			dsc: n,
			parentSpanId: a,
			sampled: s,
		} = { ...i.getPropagationContext(), ...r.getPropagationContext() };
		(o = eO({ traceId: e, parentSpanId: a, ...t }, r, i, s)), n && AD(o, n);
	}
	return gxe(o), o;
}
function Txe(e) {
	let t = { isStandalone: (e.experimental || {}).standalone, ...e };
	if (e.startTime) {
		let n = { ...t };
		return (n.startTimestamp = rD(e.startTime)), delete n.startTime, n;
	}
	return t;
}
function $D() {
	return SE(Gw());
}
function eO(e, t, n, r) {
	let i = OE(),
		a = i?.getOptions() || {},
		{ name: o = `` } = e,
		s = { spanAttributes: { ...e.attributes }, spanName: o, parentSampled: r };
	i?.emit(`beforeSampling`, s, { decision: !1 });
	let c = s.parentSampled ?? r,
		l = s.spanAttributes,
		u = t.getPropagationContext(),
		d = QD(t),
		[f, p, m] = d
			? [!1]
			: bxe(
					a,
					{
						name: o,
						parentSampled: c,
						attributes: l,
						normalizedRequest:
							n.getScopeData().sdkProcessingMetadata.normalizedRequest,
						parentSampleRate: ZE(u.dsc?.sample_rate),
					},
					u.sampleRand,
				),
		h = new qD({
			...e,
			attributes: {
				[kE]: `custom`,
				[wbe]: p !== void 0 && m ? p : void 0,
				...l,
			},
			sampled: f,
		});
	return (
		!f &&
			i &&
			!d &&
			(Hw &&
				$w.log(
					`[Tracing] Discarding root span because its trace was not chosen to be sampled.`,
				),
			i.recordDroppedEvent(`sample_rate`, GD(i) ? `span` : `transaction`)),
		VE(h, t, n),
		i && i.emit(`spanStart`, h),
		h
	);
}
function Exe(e, t, n, r) {
	let { spanId: i, traceId: a } = e.spanContext(),
		o = QD(t),
		s = o ? !1 : uD(e),
		c = s
			? new qD({ ...n, parentSpanId: i, traceId: a, sampled: s })
			: new DD({ traceId: a });
	gD(e, c), VE(c, t, r);
	let l = OE();
	return l
		? (GD(l) &&
				OD(c) &&
				(OD(e) && e.dropReason
					? ((c.dropReason = e.dropReason),
						l.recordDroppedEvent(e.dropReason, `span`))
					: o ||
						((c.dropReason = `sample_rate`),
						l.recordDroppedEvent(`sample_rate`, `span`))),
			l.emit(`spanStart`, c),
			n.endTimestamp && (l.emit(`spanEnd`, c), l.emit(`afterSpanEnd`, c)),
			c)
		: c;
}
function Dxe(e, t) {
	if (t) return t;
	if (t === null) return;
	let n = gE(e);
	if (!n) return;
	let r = OE();
	return (r ? r.getOptions() : {}).parentSpanIsAlwaysRootSpan ? vD(n) : n;
}
function Oxe(e, t) {
	let n = e?.getOptions().ignoreSpans;
	return !e || !GD(e) || !n?.length
		? !1
		: TD(
				{
					description: t.name || ``,
					op: t.attributes?.[`sentry.op`] || t.op,
					attributes: t.attributes,
				},
				n,
			);
}
var tO = { idleTimeout: 1e3, finalTimeout: 3e4, childSpanTimeout: 15e3 },
	kxe = `heartbeatFailed`,
	Axe = `idleTimeout`,
	jxe = `finalTimeout`,
	Mxe = `externalFinish`;
function nO(e, t = {}) {
	let n = new Map(),
		r = !1,
		i,
		a = Mxe,
		o = !t.disableAutoFinish,
		s = [],
		{
			idleTimeout: c = tO.idleTimeout,
			finalTimeout: l = tO.finalTimeout,
			childSpanTimeout: u = tO.childSpanTimeout,
			beforeSpanEnd: d,
			trimIdleSpanEndTimestamp: f = !0,
		} = t,
		p = OE(),
		m = TE();
	if (!p || !CD()) {
		let e = new DD({ traceId: m.getPropagationContext().traceId });
		return VE(e, m, EE()), e;
	}
	let h = bD(),
		g = Nxe(e);
	g.end = new Proxy(g.end, {
		apply(e, t, n) {
			if ((d && d(g), OD(t))) return;
			let [r, ...i] = n,
				a = rD(r || aE()),
				o = _D(g).filter((e) => e !== g),
				s = aD(g);
			if (!o.length || !f) return te(a), Reflect.apply(e, t, [a, ...i]);
			let c = p.getOptions().ignoreSpans,
				u = o?.reduce(
					(e, t) => {
						let n = aD(t);
						return !n.timestamp ||
							(c &&
								TD(
									{ description: n.description, op: n.op, attributes: n.data },
									c,
								))
							? e
							: e
								? Math.max(e, n.timestamp)
								: n.timestamp;
					},
					void 0,
				),
				m = s.start_timestamp,
				h = Math.min(
					m ? m + l / 1e3 : 1 / 0,
					Math.max(m || -1 / 0, Math.min(a, u || 1 / 0)),
				);
			return te(h), Reflect.apply(e, t, [h, ...i]);
		},
	});
	function _() {
		i &&= (clearTimeout(i), void 0);
	}
	function v(e) {
		_(),
			(i = setTimeout(() => {
				!r && n.size === 0 && o && ((a = Axe), g.end(e));
			}, c));
	}
	function y(e) {
		i = setTimeout(() => {
			!r && o && ((a = kxe), g.end(e));
		}, u);
	}
	function b(e) {
		_(), n.set(e, !0), y(aE() + u / 1e3);
	}
	function ee(e) {
		n.has(e) && n.delete(e), n.size === 0 && v(aE() + c / 1e3);
	}
	function te(e) {
		(r = !0), n.clear(), s.forEach((e) => e()), hE(m, h);
		let t = aD(g),
			{ start_timestamp: i } = t;
		if (!i) return;
		t.data[`sentry.idle_span_finish_reason`] || g.setAttribute(ME, a);
		let o = t.status;
		(!o || o === `unknown`) && g.setStatus({ code: 1 }),
			$w.log(`[Tracing] Idle span "${t.op}" finished`);
		let u = _D(g).filter((e) => e !== g),
			d = 0;
		u.forEach((t) => {
			t.isRecording() &&
				(t.setStatus({ code: 2, message: `cancelled` }),
				t.end(e),
				Hw &&
					$w.log(
						`[Tracing] Cancelling span since span ended early`,
						JSON.stringify(t, void 0, 2),
					));
			let { timestamp: n = 0, start_timestamp: r = 0 } = aD(t),
				i = r <= e,
				a = (l + c) / 1e3,
				o = n - r <= a;
			if (Hw) {
				let e = JSON.stringify(t, void 0, 2);
				i
					? o ||
						$w.log(
							`[Tracing] Discarding span since it finished after idle span final timeout`,
							e,
						)
					: $w.log(
							`[Tracing] Discarding span since it happened after idle span was finished`,
							e,
						);
			}
			(!o || !i) && ($be(g, t), d++);
		}),
			d > 0 && g.setAttribute(`sentry.idle_span_discarded_spans`, d);
	}
	return (
		s.push(
			p.on(`spanStart`, (e) => {
				r ||
					e === g ||
					aD(e).timestamp ||
					(e instanceof qD && e.isStandaloneSpan()) ||
					(_D(g).includes(e) && b(e.spanContext().spanId));
			}),
		),
		s.push(
			p.on(`spanEnd`, (e) => {
				r || ee(e.spanContext().spanId);
			}),
		),
		s.push(
			p.on(`idleSpanEnableAutoFinish`, (e) => {
				e === g && ((o = !0), v(), n.size && y());
			}),
		),
		t.disableAutoFinish || v(),
		setTimeout(() => {
			r ||
				(g.setStatus({ code: 2, message: `deadline_exceeded` }),
				(a = jxe),
				g.end());
		}, l),
		g
	);
}
function Nxe(e) {
	let t = XD(e);
	return hE(TE(), t), Hw && $w.log(`[Tracing] Started span is an idle span`), t;
}
function Pxe(e, t) {
	let { fingerprint: n, span: r, breadcrumbs: i, sdkProcessingMetadata: a } = t;
	Fxe(e, t), r && Rxe(e, r), zxe(e, n), Ixe(e, i), Lxe(e, a);
}
function rO(e, t) {
	let {
		extra: n,
		tags: r,
		attributes: i,
		user: a,
		contexts: o,
		level: s,
		sdkProcessingMetadata: c,
		breadcrumbs: l,
		fingerprint: u,
		eventProcessors: d,
		attachments: f,
		propagationContext: p,
		transactionName: m,
		span: h,
	} = t;
	iO(e, `extra`, n),
		iO(e, `tags`, r),
		iO(e, `attributes`, i),
		iO(e, `user`, a),
		iO(e, `contexts`, o),
		(e.sdkProcessingMetadata = lE(e.sdkProcessingMetadata, c, 2)),
		s && (e.level = s),
		m && (e.transactionName = m),
		h && (e.span = h),
		l.length && (e.breadcrumbs = [...e.breadcrumbs, ...l]),
		u.length && (e.fingerprint = [...e.fingerprint, ...u]),
		d.length && (e.eventProcessors = [...e.eventProcessors, ...d]),
		f.length && (e.attachments = [...e.attachments, ...f]),
		(e.propagationContext = { ...e.propagationContext, ...p });
}
function iO(e, t, n) {
	e[t] = lE(e[t], n, 1);
}
function aO(e, t) {
	let n = Sbe().getScopeData();
	return e && rO(n, e.getScopeData()), t && rO(n, t.getScopeData()), n;
}
function Fxe(e, t) {
	let {
		extra: n,
		tags: r,
		user: i,
		contexts: a,
		level: o,
		transactionName: s,
	} = t;
	Object.keys(n).length && (e.extra = { ...n, ...e.extra }),
		Object.keys(r).length && (e.tags = { ...r, ...e.tags }),
		Object.keys(i).length && (e.user = { ...i, ...e.user }),
		Object.keys(a).length && (e.contexts = { ...a, ...e.contexts }),
		o && (e.level = o),
		s && e.type !== `transaction` && (e.transaction = s);
}
function Ixe(e, t) {
	let n = [...(e.breadcrumbs || []), ...t];
	e.breadcrumbs = n.length ? n : void 0;
}
function Lxe(e, t) {
	e.sdkProcessingMetadata = { ...e.sdkProcessingMetadata, ...t };
}
function Rxe(e, t) {
	(e.contexts = { trace: Ybe(t), ...e.contexts }),
		(e.sdkProcessingMetadata = {
			dynamicSamplingContext: ND(t),
			...e.sdkProcessingMetadata,
		});
	let n = aD(vD(t)).description;
	n && !e.transaction && e.type === `transaction` && (e.transaction = n);
}
function zxe(e, t) {
	(e.fingerprint = e.fingerprint
		? Array.isArray(e.fingerprint)
			? e.fingerprint
			: [e.fingerprint]
		: []),
		t && (e.fingerprint = e.fingerprint.concat(t)),
		e.fingerprint.length || delete e.fingerprint;
}
function oO(e, t) {
	let n = (e.attributes ??= {});
	Object.entries(t).forEach(([e, t]) => {
		t != null && !(e in n) && (n[e] = t);
	});
}
var sO = 0,
	cO = 1,
	lO = 2;
function uO(e) {
	return new fO((t) => {
		t(e);
	});
}
function dO(e) {
	return new fO((t, n) => {
		n(e);
	});
}
var fO = class e {
	constructor(e) {
		(this._state = sO), (this._handlers = []), this._runExecutor(e);
	}
	then(t, n) {
		return new e((e, r) => {
			this._handlers.push([
				!1,
				(n) => {
					if (!t) e(n);
					else
						try {
							e(t(n));
						} catch (e) {
							r(e);
						}
				},
				(t) => {
					if (!n) r(t);
					else
						try {
							e(n(t));
						} catch (e) {
							r(e);
						}
				},
			]),
				this._executeHandlers();
		});
	}
	catch(e) {
		return this.then((e) => e, e);
	}
	finally(t) {
		return new e((e, n) => {
			let r, i;
			return this.then(
				(e) => {
					(i = !1), (r = e), t && t();
				},
				(e) => {
					(i = !0), (r = e), t && t();
				},
			).then(() => {
				if (i) {
					n(r);
					return;
				}
				e(r);
			});
		});
	}
	_executeHandlers() {
		if (this._state === sO) return;
		let e = this._handlers.slice();
		(this._handlers = []),
			e.forEach((e) => {
				e[0] ||=
					(this._state === cO && e[1](this._value),
					this._state === lO && e[2](this._value),
					!0);
			});
	}
	_runExecutor(e) {
		let t = (e, t) => {
				if (this._state === sO) {
					if (DT(t)) {
						t.then(n, r);
						return;
					}
					(this._state = e), (this._value = t), this._executeHandlers();
				}
			},
			n = (e) => {
				t(cO, e);
			},
			r = (e) => {
				t(lO, e);
			};
		try {
			e(n, r);
		} catch (e) {
			r(e);
		}
	}
};
function Bxe(e, t, n, r = 0) {
	try {
		let i = pO(t, n, e, r);
		return DT(i) ? i : uO(i);
	} catch (e) {
		return dO(e);
	}
}
function pO(e, t, n, r) {
	let i = n[r];
	if (!e || !i) return e;
	let a = i({ ...e }, t);
	return (
		Hw &&
			a === null &&
			$w.log(`Event processor "${i.id || `?`}" dropped event`),
		DT(a) ? a.then((e) => pO(e, t, n, r + 1)) : pO(a, t, n, r + 1)
	);
}
var mO, hO, gO, _O;
function Vxe(e) {
	let t = Uw._sentryDebugIds,
		n = Uw._debugIds;
	if (!t && !n) return {};
	let r = t ? Object.keys(t) : [],
		i = n ? Object.keys(n) : [];
	if (_O && r.length === hO && i.length === gO) return _O;
	(hO = r.length), (gO = i.length), (_O = {}), (mO ||= {});
	let a = (t, n) => {
		for (let r of t) {
			let t = n[r],
				i = mO?.[r];
			if (i && _O && t) (_O[i[0]] = t), mO && (mO[r] = [i[0], t]);
			else if (t) {
				let n = e(r);
				for (let e = n.length - 1; e >= 0; e--) {
					let i = n[e]?.filename;
					if (i && _O && mO) {
						(_O[i] = t), (mO[r] = [i, t]);
						break;
					}
				}
			}
		}
	};
	return t && a(r, t), n && a(i, n), _O;
}
function Hxe(e, t, n, r, i, a) {
	let { normalizeDepth: o = 3, normalizeMaxBreadth: s = 1e3 } = e,
		c = {
			...t,
			event_id: t.event_id || n.event_id || ZT(),
			timestamp: t.timestamp || iE(),
		},
		l = n.integrations || e.integrations.map((e) => e.name);
	Uxe(c, e),
		Kxe(c, l),
		i && i.emit(`applyFrameMetadata`, t),
		t.type === void 0 && Wxe(c, e.stackParser);
	let u = Jxe(r, n.captureContext);
	n.mechanism && tE(c, n.mechanism);
	let d = i ? i.getEventProcessors() : [],
		f = aO(a, u),
		p = [...(n.attachments || []), ...f.attachments];
	p.length && (n.attachments = p), Pxe(c, f);
	let m = [...d, ...f.eventProcessors];
	return (n.data && n.data.__sentry__ === !0 ? uO(c) : Bxe(m, c, n)).then(
		(e) => (e && Gxe(e), typeof o == `number` && o > 0 ? qxe(e, o, s) : e),
	);
}
function Uxe(e, t) {
	let { environment: n, release: r, dist: i, maxValueLength: a } = t;
	(e.environment = e.environment || n || `production`),
		!e.release && r && (e.release = r),
		!e.dist && i && (e.dist = i);
	let o = e.request;
	o?.url && a && (o.url = KT(o.url, a)),
		a &&
			e.exception?.values?.forEach((e) => {
				e.value &&= KT(e.value, a);
			});
}
function Wxe(e, t) {
	let n = Vxe(t);
	e.exception?.values?.forEach((e) => {
		e.stacktrace?.frames?.forEach((e) => {
			e.filename && (e.debug_id = n[e.filename]);
		});
	});
}
function Gxe(e) {
	let t = {};
	if (
		(e.exception?.values?.forEach((e) => {
			e.stacktrace?.frames?.forEach((e) => {
				e.debug_id &&
					(e.abs_path
						? (t[e.abs_path] = e.debug_id)
						: e.filename && (t[e.filename] = e.debug_id),
					delete e.debug_id);
			});
		}),
		Object.keys(t).length === 0)
	)
		return;
	(e.debug_meta = e.debug_meta || {}),
		(e.debug_meta.images = e.debug_meta.images || []);
	let n = e.debug_meta.images;
	Object.entries(t).forEach(([e, t]) => {
		n.push({ type: `sourcemap`, code_file: e, debug_id: t });
	});
}
function Kxe(e, t) {
	t.length > 0 &&
		((e.sdk = e.sdk || {}),
		(e.sdk.integrations = [...(e.sdk.integrations || []), ...t]));
}
function qxe(e, t, n) {
	if (!e) return null;
	let r = {
		...e,
		...(e.breadcrumbs && {
			breadcrumbs: e.breadcrumbs.map((e) => ({
				...e,
				...(e.data && { data: HT(e.data, t, n) }),
			})),
		}),
		...(e.user && { user: HT(e.user, t, n) }),
		...(e.contexts && { contexts: HT(e.contexts, t, n) }),
		...(e.extra && { extra: HT(e.extra, t, n) }),
	};
	return (
		e.contexts?.trace &&
			r.contexts &&
			((r.contexts.trace = e.contexts.trace),
			e.contexts.trace.data &&
				(r.contexts.trace.data = HT(e.contexts.trace.data, t, n))),
		e.spans &&
			(r.spans = e.spans.map((e) => ({
				...e,
				...(e.data && { data: HT(e.data, t, n) }),
			}))),
		e.contexts?.flags &&
			r.contexts &&
			(r.contexts.flags = HT(e.contexts.flags, 3, n)),
		r
	);
}
function Jxe(e, t) {
	if (!t) return e;
	let n = e ? e.clone() : new _E();
	return n.update(t), n;
}
function Yxe(e) {
	if (e) return Xxe(e) || Qxe(e) ? { captureContext: e } : e;
}
function Xxe(e) {
	return e instanceof _E || typeof e == `function`;
}
var Zxe = [
	`user`,
	`level`,
	`extra`,
	`contexts`,
	`tags`,
	`fingerprint`,
	`propagationContext`,
];
function Qxe(e) {
	return Object.keys(e).some((e) => Zxe.includes(e));
}
function vO(e, t) {
	return TE().captureException(e, Yxe(t));
}
function yO(e, t) {
	let n = typeof t == `string` ? t : void 0,
		r = typeof t == `string` ? void 0 : { captureContext: t };
	return TE().captureMessage(e, n, r);
}
function bO(e, t) {
	return TE().captureEvent(e, t);
}
function $xe(e, t) {
	EE().setContext(e, t);
}
function eSe() {
	return EE().lastEventId();
}
function tSe() {
	let e = OE();
	return e?.getOptions().enabled !== !1 && !!e?.getTransport();
}
function xO(e) {
	let t = EE(),
		{ user: n } = aO(t, TE()),
		{ userAgent: r } = Uw.navigator || {},
		i = abe({ user: n, ...(r && { userAgent: r }), ...e }),
		a = t.getSession();
	return (
		a?.status === `ok` && cE(a, { status: `exited` }), SO(), t.setSession(i), i
	);
}
function SO() {
	let e = EE(),
		t = TE().getSession() || e.getSession();
	t && obe(t), CO(), e.setSession();
}
function CO() {
	let e = EE(),
		t = OE(),
		n = e.getSession();
	n && t && t.captureSession(n);
}
function wO(e = !1) {
	if (e) {
		SO();
		return;
	}
	CO();
}
function TO(e) {
	return typeof e == `object` && typeof e.unref == `function` && e.unref(), e;
}
function EO(e) {
	let t = e.protocol ? `${e.protocol}:` : ``,
		n = e.port ? `:${e.port}` : ``;
	return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ``}/api/`;
}
function nSe(e) {
	return `${EO(e)}${e.projectId}/envelope/`;
}
function rSe(e, t) {
	let n = { sentry_version: `7` };
	return (
		e.publicKey && (n.sentry_key = e.publicKey),
		t && (n.sentry_client = `${t.name}/${t.version}`),
		new URLSearchParams(n).toString()
	);
}
function iSe(e, t, n) {
	return t || `${nSe(e)}?${rSe(e, n)}`;
}
function aSe(e, t) {
	let n = XE(e);
	if (!n) return ``;
	let r = `${EO(n)}embed/error-page/`,
		i = `dsn=${JE(n)}`;
	for (let e in t)
		if (e !== `dsn` && e !== `onClose`)
			if (e === `user`) {
				let e = t.user;
				if (!e) continue;
				e.name && (i += `&name=${encodeURIComponent(e.name)}`),
					e.email && (i += `&email=${encodeURIComponent(e.email)}`);
			} else i += `&${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`;
	return `${r}?${i}`;
}
var DO = [];
function oSe(e) {
	let t = {};
	return (
		e.forEach((e) => {
			let { name: n } = e,
				r = t[n];
			(r && !r.isDefaultInstance && e.isDefaultInstance) || (t[n] = e);
		}),
		Object.values(t)
	);
}
function sSe(e) {
	let t = e.defaultIntegrations || [],
		n = e.integrations;
	t.forEach((e) => {
		e.isDefaultInstance = !0;
	});
	let r;
	if (Array.isArray(n)) r = [...t, ...n];
	else if (typeof n == `function`) {
		let e = n(t);
		r = Array.isArray(e) ? e : [e];
	} else r = t;
	return oSe(r);
}
function cSe(e, t) {
	let n = {};
	return (
		t.forEach((t) => {
			t?.beforeSetup && t.beforeSetup(e);
		}),
		t.forEach((t) => {
			t && kO(e, t, n);
		}),
		n
	);
}
function OO(e, t) {
	for (let n of t) n?.afterAllSetup && n.afterAllSetup(e);
}
function kO(e, t, n) {
	if (n[t.name]) {
		Hw &&
			$w.log(`Integration skipped because it was already installed: ${t.name}`);
		return;
	}
	if (
		((n[t.name] = t),
		!DO.includes(t.name) &&
			typeof t.setupOnce == `function` &&
			(t.setupOnce(), DO.push(t.name)),
		t.setup && typeof t.setup == `function` && t.setup(e),
		typeof t.preprocessEvent == `function`)
	) {
		let n = t.preprocessEvent.bind(t);
		e.on(`preprocessEvent`, (t, r) => n(t, r, e));
	}
	if (typeof t.processEvent == `function`) {
		let n = t.processEvent.bind(t),
			r = Object.assign((t, r) => n(t, r, e), { id: t.name });
		e.addEventProcessor(r);
	}
	[`processSpan`, `processSegmentSpan`].forEach((n) => {
		let r = t[n];
		typeof r == `function` && e.on(n, (n) => r.call(t, n, e));
	}),
		Hw && $w.log(`Integration installed: ${t.name}`);
}
function AO(e) {
	return e;
}
function lSe() {
	return typeof __SENTRY_BROWSER_BUNDLE__ < `u` && !!__SENTRY_BROWSER_BUNDLE__;
}
function uSe() {
	return `npm`;
}
function dSe() {
	return (
		!lSe() &&
		Object.prototype.toString.call(typeof process < `u` ? process : 0) ===
			`[object process]`
	);
}
function jO() {
	return typeof window < `u` && (!dSe() || fSe());
}
function fSe() {
	return Uw.process?.type === `renderer`;
}
function pSe(e, t) {
	let n = t ? `auto` : `never`;
	return [
		{
			type: `log`,
			item_count: e.length,
			content_type: `application/vnd.sentry.items.log+json`,
		},
		{
			version: 2,
			...(jO() && { ingest_settings: { infer_ip: n, infer_user_agent: n } }),
			items: e,
		},
	];
}
function mSe(e, t, n, r, i) {
	let a = {};
	return (
		t?.sdk && (a.sdk = { name: t.sdk.name, version: t.sdk.version }),
		n && r && (a.dsn = JE(r)),
		FD(a, [pSe(e, i)])
	);
}
function MO(e, t) {
	let n = t ?? hSe(e) ?? [];
	if (n.length === 0) return;
	let r = e.getOptions(),
		i = mSe(
			n,
			r._metadata,
			r.tunnel,
			e.getDsn(),
			e.getDataCollectionOptions().userInfo,
		);
	NO().set(e, []), e.emit(`flushLogs`), e.sendEnvelope(i);
}
function hSe(e) {
	return NO().get(e);
}
function NO() {
	return qw(`clientToLogBufferMap`, () => new WeakMap());
}
function gSe(e, t) {
	let n = t ? `auto` : `never`;
	return [
		{
			type: `trace_metric`,
			item_count: e.length,
			content_type: `application/vnd.sentry.items.trace-metric+json`,
		},
		{
			version: 2,
			...(jO() && { ingest_settings: { infer_ip: n, infer_user_agent: n } }),
			items: e,
		},
	];
}
function _Se(e, t, n, r, i) {
	let a = {};
	return (
		t?.sdk && (a.sdk = { name: t.sdk.name, version: t.sdk.version }),
		n && r && (a.dsn = JE(r)),
		FD(a, [gSe(e, i)])
	);
}
function vSe(e, t) {
	let n = t ?? ySe(e) ?? [];
	if (n.length === 0) return;
	let r = e.getOptions(),
		i = _Se(
			n,
			r._metadata,
			r.tunnel,
			e.getDsn(),
			e.getDataCollectionOptions().userInfo,
		);
	PO().set(e, []), e.emit(`flushMetrics`), e.sendEnvelope(i);
}
function ySe(e) {
	return PO().get(e);
}
function PO() {
	return qw(`clientToMetricBufferMap`, () => new WeakMap());
}
function bSe(e) {
	return Qbe({
		trace_id: e.trace_id,
		span_id: e.span_id,
		parent_span_id: e.parent_span_id,
		name: e.description || ``,
		start_timestamp: e.start_timestamp,
		end_timestamp: e.timestamp || e.start_timestamp,
		status:
			!e.status || e.status === `ok` || e.status === `cancelled`
				? `ok`
				: `error`,
		is_segment: !1,
		attributes: { ...e.data },
		links: e.links,
	});
}
function xSe(e, t) {
	if (
		e.type !== `transaction` ||
		!e.spans?.length ||
		!e.sdkProcessingMetadata?.hasGenAiSpans ||
		t.getOptions().streamGenAiSpans === !1 ||
		GD(t)
	)
		return;
	let n = [],
		r = [];
	for (let t of e.spans)
		t.op?.startsWith(`gen_ai.`) ? n.push(bSe(t)) : r.push(t);
	if (n.length === 0) return;
	e.spans = r;
	let i = t.getDataCollectionOptions().userInfo ? `auto` : `never`;
	return [
		{
			type: `span`,
			item_count: n.length,
			content_type: `application/vnd.sentry.items.span.v2+json`,
		},
		{
			version: 2,
			...(jO() && { ingest_settings: { infer_ip: i, infer_user_agent: i } }),
			items: n,
		},
	];
}
var FO = Symbol.for(`SentryBufferFullError`);
function IO(e = 100) {
	let t = new Set();
	function n() {
		return t.size < e;
	}
	function r(e) {
		t.delete(e);
	}
	function i(e) {
		if (!n()) return dO(FO);
		let i = e();
		return (
			t.add(i),
			i.then(
				() => r(i),
				() => r(i),
			),
			i
		);
	}
	function a(e) {
		if (!t.size) return uO(!0);
		let n = Promise.allSettled(Array.from(t)).then(() => !0);
		if (!e) return n;
		let r = [n, new Promise((t) => TO(setTimeout(() => t(!1), e)))];
		return Promise.race(r);
	}
	return {
		get $() {
			return Array.from(t);
		},
		add: i,
		drain: a,
	};
}
var SSe = 60 * 1e3;
function CSe(e, t = zT()) {
	let n = parseInt(`${e}`, 10);
	if (!isNaN(n)) return n * 1e3;
	let r = Date.parse(`${e}`);
	return isNaN(r) ? SSe : r - t;
}
function wSe(e, t) {
	return e[t] || e.all || 0;
}
function TSe(e, t, n = zT()) {
	return wSe(e, t) > n;
}
function ESe(e, { statusCode: t, headers: n }, r = zT()) {
	let i = { ...e },
		a = n?.[`x-sentry-rate-limits`],
		o = n?.[`retry-after`];
	if (a)
		for (let e of a.trim().split(`,`)) {
			let [t, n, , , a] = e.split(`:`, 5),
				o = parseInt(t, 10),
				s = (isNaN(o) ? 60 : o) * 1e3;
			if (!n) i.all = r + s;
			else
				for (let e of n.split(`;`))
					e === `metric_bucket`
						? (!a || a.split(`;`).includes(`custom`)) && (i[e] = r + s)
						: (i[e] = r + s);
		}
	else o ? (i.all = r + CSe(o, r)) : t === 429 && (i.all = r + 60 * 1e3);
	return i;
}
function DSe(e, t, n = IO(e.bufferSize || 64)) {
	let r = {},
		i = (e) => n.drain(e);
	function a(i) {
		let a = [];
		if (
			(LD(i, (t, n) => {
				let i = BD(n);
				TSe(r, i) ? e.recordDroppedEvent(`ratelimit_backoff`, i) : a.push(t);
			}),
			a.length === 0)
		)
			return Promise.resolve({});
		let o = FD(i[0], a),
			s = (t) => {
				if (axe(o, [`client_report`])) {
					Hw &&
						$w.warn(
							`Dropping client report. Will not send outcomes (reason: ${t}).`,
						);
					return;
				}
				LD(o, (n, r) => {
					e.recordDroppedEvent(t, BD(r));
				});
			};
		return n
			.add(() =>
				t({ body: oxe(o) }).then(
					(e) =>
						e.statusCode === 413
							? (Hw &&
									$w.error(
										`Sentry responded with status code 413. Envelope was discarded due to exceeding size limits.`,
									),
								s(`send_error`),
								e)
							: (Hw &&
									e.statusCode !== void 0 &&
									(e.statusCode < 200 || e.statusCode >= 300) &&
									$w.warn(
										`Sentry responded with status code ${e.statusCode} to sent event.`,
									),
								(r = ESe(r, e)),
								e),
					(e) => {
						throw (
							(s(`network_error`),
							Hw && $w.error(`Encountered error running transport request:`, e),
							e)
						);
					},
				),
			)
			.then(
				(e) => e,
				(e) => {
					if (e === FO)
						return (
							Hw && $w.error(`Skipped sending event because buffer is full.`),
							s(`queue_overflow`),
							Promise.resolve({})
						);
					throw e;
				},
			);
	}
	return { send: a, flush: i };
}
function OSe(e, t, n) {
	let r = [
		{ type: `client_report` },
		{ timestamp: n || iE(), discarded_events: e },
	];
	return FD(t ? { dsn: t } : {}, [r]);
}
function LO(e) {
	let t = [];
	e.message && t.push(e.message);
	try {
		let n = e.exception.values[e.exception.values.length - 1];
		n?.value && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`));
	} catch {}
	return t;
}
function kSe(e) {
	let {
		trace_id: t,
		parent_span_id: n,
		span_id: r,
		status: i,
		origin: a,
		data: o,
		op: s,
	} = e.contexts?.trace ?? {};
	return {
		data: o ?? {},
		description: e.transaction,
		op: s,
		parent_span_id: n,
		span_id: r ?? ``,
		start_timestamp: e.start_timestamp ?? 0,
		status: i,
		timestamp: e.timestamp,
		trace_id: t ?? ``,
		origin: a,
		profile_id: o?.[IE],
		exclusive_time: o?.[LE],
		measurements: e.measurements,
		is_segment: !0,
	};
}
function ASe(e) {
	return {
		type: `transaction`,
		timestamp: e.timestamp,
		start_timestamp: e.start_timestamp,
		transaction: e.description,
		contexts: {
			trace: {
				trace_id: e.trace_id,
				span_id: e.span_id,
				parent_span_id: e.parent_span_id,
				op: e.op,
				status: e.status,
				origin: e.origin,
				data: {
					...e.data,
					...(e.profile_id && { "sentry.profile_id": e.profile_id }),
					...(e.exclusive_time && {
						"sentry.exclusive_time": e.exclusive_time,
					}),
				},
			},
		},
		measurements: e.measurements,
	};
}
var RO = [`forwarded`, `-ip`, `remote-`, `via`, `-user`];
function jSe(e) {
	return e === !0
		? {
				userInfo: !0,
				cookies: !0,
				httpHeaders: { request: !0, response: !0 },
				httpBodies: [
					`incomingRequest`,
					`outgoingRequest`,
					`incomingResponse`,
					`outgoingResponse`,
				],
				queryParams: !0,
				genAI: { inputs: !0, outputs: !0 },
				stackFrameVariables: !0,
				frameContextLines: 7,
			}
		: {
				userInfo: !1,
				cookies: { deny: RO },
				httpHeaders: { request: { deny: RO }, response: { deny: RO } },
				httpBodies: [],
				queryParams: { deny: RO },
				genAI: { inputs: !1, outputs: !1 },
				stackFrameVariables: !0,
				frameContextLines: 7,
			};
}
var MSe = {
	userInfo: !0,
	cookies: !0,
	httpHeaders: { request: !0, response: !0 },
	httpBodies: [
		`incomingRequest`,
		`outgoingRequest`,
		`incomingResponse`,
		`outgoingResponse`,
	],
	queryParams: !0,
	genAI: { inputs: !0, outputs: !0 },
	stackFrameVariables: !0,
	frameContextLines: 5,
};
function NSe(e) {
	let t = e.dataCollection == null ? jSe(e.sendDefaultPii) : MSe,
		n = e.dataCollection ?? {};
	return {
		userInfo: n.userInfo ?? t.userInfo,
		cookies: n.cookies ?? t.cookies,
		httpHeaders: {
			request: n.httpHeaders?.request ?? t.httpHeaders.request,
			response: n.httpHeaders?.response ?? t.httpHeaders.response,
		},
		httpBodies: n.httpBodies ?? t.httpBodies,
		queryParams: n.queryParams ?? t.queryParams,
		genAI: {
			inputs: n.genAI?.inputs ?? t.genAI.inputs,
			outputs: n.genAI?.outputs ?? t.genAI.outputs,
		},
		stackFrameVariables: n.stackFrameVariables ?? t.stackFrameVariables,
		frameContextLines: n.frameContextLines ?? t.frameContextLines,
	};
}
var zO = `Not capturing exception because it's already been captured.`,
	BO = `Discarded session because of missing or non-string release`,
	VO = Symbol.for(`SentryInternalError`),
	HO = Symbol.for(`SentryDoNotSendEventError`),
	PSe = 5e3;
function UO(e) {
	return { message: e, [VO]: !0 };
}
function WO(e) {
	return { message: e, [HO]: !0 };
}
function GO(e) {
	return !!e && typeof e == `object` && VO in e;
}
function KO(e) {
	return !!e && typeof e == `object` && HO in e;
}
function qO(e, t, n, r, i) {
	let a = 0,
		o,
		s = !1;
	e.on(n, () => {
		(a = 0), clearTimeout(o), (s = !1);
	}),
		e.on(t, (t) => {
			if (((a += r(t)), a >= 8e5)) i(e);
			else if (!s) {
				let t = e.getOptions()._flushInterval ?? PSe;
				t > 0 &&
					((s = !0),
					(o = TO(
						setTimeout(() => {
							i(e);
						}, t),
					)));
			}
		}),
		e.on(`flush`, () => {
			i(e);
		});
}
var FSe = class {
	constructor(e) {
		if (
			((this._options = e),
			(this._integrations = {}),
			(this._numProcessing = 0),
			(this._outcomes = {}),
			(this._hooks = {}),
			(this._eventProcessors = []),
			(this._promiseBuffer = IO(e.transportOptions?.bufferSize ?? 64)),
			(this._dataCollection = NSe(e)),
			e.dsn
				? (this._dsn = XE(e.dsn))
				: Hw && $w.warn(`No DSN provided, client will not send events.`),
			this._dsn)
		) {
			let t = iSe(this._dsn, e.tunnel, e._metadata ? e._metadata.sdk : void 0);
			this._transport = e.transport({
				tunnel: this._options.tunnel,
				recordDroppedEvent: this.recordDroppedEvent.bind(this),
				...e.transportOptions,
				url: t,
			});
		}
		(this._options.enableLogs =
			this._options.enableLogs ?? this._options._experiments?.enableLogs),
			this._options.enableLogs &&
				qO(this, `afterCaptureLog`, `flushLogs`, zSe, MO),
			(this._options.enableMetrics ??
				this._options._experiments?.enableMetrics ??
				!0) &&
				qO(this, `afterCaptureMetric`, `flushMetrics`, RSe, vSe);
	}
	captureException(e, t, n) {
		let r = ZT();
		if (nE(e)) return Hw && $w.log(zO), r;
		let i = { event_id: r, ...t };
		return (
			this._process(
				() =>
					this.eventFromException(e, i)
						.then((e) => this._captureEvent(e, i, n))
						.then((e) => e),
				`error`,
			),
			i.event_id
		);
	}
	captureMessage(e, t, n, r) {
		let i = { event_id: ZT(), ...n },
			a = CT(e) ? e : String(e),
			o = wT(e),
			s = o ? this.eventFromMessage(a, t, i) : this.eventFromException(e, i);
		return (
			this._process(
				() => s.then((e) => this._captureEvent(e, i, r)),
				o ? `unknown` : `error`,
			),
			i.event_id
		);
	}
	captureEvent(e, t, n) {
		let r = ZT();
		if (t?.originalException && nE(t.originalException))
			return Hw && $w.log(zO), r;
		let i = { event_id: r, ...t },
			a = e.sdkProcessingMetadata || {},
			o = a.capturedSpanScope,
			s = a.capturedSpanIsolationScope,
			c = JO(e.type);
		return (
			this._process(() => this._captureEvent(e, i, o || n, s), c), i.event_id
		);
	}
	captureSession(e) {
		this.sendSession(e), cE(e, { init: !1 });
	}
	getDsn() {
		return this._dsn;
	}
	getOptions() {
		return this._options;
	}
	getDataCollectionOptions() {
		return this._dataCollection;
	}
	getSdkMetadata() {
		return this._options._metadata;
	}
	getTransport() {
		return this._transport;
	}
	async flush(e) {
		let t = this._transport;
		if ((this.emit(`flush`), !t)) return !0;
		let n = await this._isClientDoneProcessing(e),
			r = await t.flush(e);
		return n && r;
	}
	async close(e) {
		MO(this);
		let t = await this.flush(e);
		return (this.getOptions().enabled = !1), this.emit(`close`), t;
	}
	getEventProcessors() {
		return this._eventProcessors;
	}
	addEventProcessor(e) {
		this._eventProcessors.push(e);
	}
	init() {
		(this._isEnabled() ||
			this._options.integrations.some(({ name: e }) =>
				e.startsWith(`Spotlight`),
			)) &&
			this._setupIntegrations();
	}
	getIntegrationByName(e) {
		return this._integrations[e];
	}
	getIntegrationNames() {
		return Object.keys(this._integrations);
	}
	addIntegration(e) {
		let t = this._integrations[e.name];
		!t && e.beforeSetup && e.beforeSetup(this),
			kO(this, e, this._integrations),
			t || OO(this, [e]);
	}
	sendEvent(e, t = {}) {
		this.emit(`beforeSendEvent`, e, t);
		let n = xSe(e, this),
			r = mxe(e, this._dsn, this._options._metadata, this._options.tunnel);
		for (let e of t.attachments || []) r = ID(r, lxe(e));
		n && (r = ID(r, n)),
			this.sendEnvelope(r).then((t) => this.emit(`afterSendEvent`, e, t));
	}
	sendSession(e) {
		let { release: t, environment: n = ixe } = this._options;
		if (`aggregates` in e) {
			let r = e.attrs || {};
			if (!r.release && !t) {
				Hw && $w.warn(BO);
				return;
			}
			(r.release = r.release || t),
				(r.environment = r.environment || n),
				(e.attrs = r);
		} else {
			if (!e.release && !t) {
				Hw && $w.warn(BO);
				return;
			}
			(e.release = e.release || t), (e.environment = e.environment || n);
		}
		this.emit(`beforeSendSession`, e);
		let r = pxe(e, this._dsn, this._options._metadata, this._options.tunnel);
		this.sendEnvelope(r);
	}
	recordDroppedEvent(e, t, n = 1) {
		if (this._options.sendClientReports) {
			let r = `${e}:${t}`;
			Hw && $w.log(`Recording outcome: "${r}"${n > 1 ? ` (${n} times)` : ``}`),
				(this._outcomes[r] = (this._outcomes[r] || 0) + n);
		}
	}
	on(e, t) {
		let n = (this._hooks[e] = this._hooks[e] || new Set()),
			r = (...e) => t(...e);
		return (
			n.add(r),
			() => {
				n.delete(r);
			}
		);
	}
	emit(e, ...t) {
		let n = this._hooks[e];
		n && n.forEach((e) => e(...t));
	}
	async sendEnvelope(e) {
		if ((this.emit(`beforeEnvelope`, e), this._isEnabled() && this._transport))
			try {
				return await this._transport.send(e);
			} catch (e) {
				return Hw && $w.error(`Error while sending envelope:`, e), {};
			}
		return Hw && $w.error(`Transport disabled`), {};
	}
	registerCleanup(e) {}
	dispose() {}
	_setupIntegrations() {
		let { integrations: e } = this._options;
		(this._integrations = cSe(this, e)), OO(this, e);
	}
	_updateSessionFromEvent(e, t) {
		let n = t.level === `fatal`,
			r = !1,
			i = t.exception?.values;
		if (i) {
			(r = !0), (n = !1);
			for (let e of i)
				if (e.mechanism?.handled === !1) {
					n = !0;
					break;
				}
		}
		let a = e.status === `ok`;
		((a && e.errors === 0) || (a && n)) &&
			(cE(e, {
				...(n && { status: `crashed` }),
				errors: e.errors || Number(r || n),
			}),
			this.captureSession(e));
	}
	async _isClientDoneProcessing(e) {
		let t = 0;
		for (; !e || t < e; ) {
			if ((await new Promise((e) => setTimeout(e, 1)), !this._numProcessing))
				return !0;
			t++;
		}
		return !1;
	}
	_isEnabled() {
		return this.getOptions().enabled !== !1 && this._transport !== void 0;
	}
	_prepareEvent(e, t, n, r) {
		let i = this.getOptions(),
			a = this.getIntegrationNames();
		return (
			!t.integrations && a.length && (t.integrations = a),
			this.emit(`preprocessEvent`, e, t),
			e.type || r.setLastEventId(e.event_id || t.event_id),
			Hxe(i, e, t, n, this, r).then((e) =>
				e === null
					? e
					: (this.emit(`postprocessEvent`, e, t),
						(e.contexts = {
							trace: { ...e.contexts?.trace, ...Cbe(n) },
							...e.contexts,
						}),
						(e.sdkProcessingMetadata = {
							dynamicSamplingContext: MD(this, n),
							...e.sdkProcessingMetadata,
						}),
						e),
			)
		);
	}
	_captureEvent(e, t = {}, n = TE(), r = EE()) {
		return (
			Hw &&
				YO(e) &&
				$w.log(`Captured error event \`${LO(e)[0] || `<unknown>`}\``),
			this._processEvent(e, t, n, r).then(
				(e) => e.event_id,
				(e) => {
					Hw &&
						(KO(e)
							? $w.log(e.message)
							: GO(e)
								? $w.warn(e.message)
								: $w.warn(e));
				},
			)
		);
	}
	_processEvent(e, t, n, r) {
		let i = this.getOptions(),
			{ sampleRate: a } = i,
			o = XO(e),
			s = YO(e),
			c = `before send for type \`${e.type || `error`}\``,
			l = a === void 0 ? void 0 : ZE(a);
		if (s && typeof l == `number` && RT() > l)
			return (
				this.recordDroppedEvent(`sample_rate`, `error`),
				dO(
					WO(
						`Discarding event because it's not included in the random sample (sampling rate = ${a})`,
					),
				)
			);
		let u = JO(e.type);
		return this._prepareEvent(e, t, n, r)
			.then((e) => {
				if (e === null)
					throw (
						(this.recordDroppedEvent(`event_processor`, u),
						WO("An event processor returned `null`, will not send event."))
					);
				return t.data?.__sentry__ === !0 ? e : ISe(LSe(this, i, e, t), c);
			})
			.then((i) => {
				if (i === null) {
					if ((this.recordDroppedEvent(`before_send`, u), o)) {
						let t = 1 + (e.spans || []).length;
						this.recordDroppedEvent(`before_send`, `span`, t);
					}
					throw WO(`${c} returned \`null\`, will not send event.`);
				}
				let a = n.getSession() || r.getSession();
				if ((s && a && this._updateSessionFromEvent(a, i), o)) {
					let e =
						(i.sdkProcessingMetadata?.spanCountBeforeProcessing || 0) -
						(i.spans ? i.spans.length : 0);
					e > 0 && this.recordDroppedEvent(`before_send`, `span`, e);
				}
				let l = i.transaction_info;
				return (
					o &&
						l &&
						i.transaction !== e.transaction &&
						(i.transaction_info = { ...l, source: `custom` }),
					this.sendEvent(i, t),
					i
				);
			})
			.then(null, (e) => {
				throw KO(e) || GO(e)
					? e
					: (this.captureException(e, {
							mechanism: { handled: !1, type: `internal` },
							data: { __sentry__: !0 },
							originalException: e,
						}),
						UO(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${e}`));
			});
	}
	_process(e, t) {
		this._numProcessing++,
			this._promiseBuffer.add(e).then(
				(e) => (this._numProcessing--, e),
				(e) => (
					this._numProcessing--,
					e === FO && this.recordDroppedEvent(`queue_overflow`, t),
					e
				),
			);
	}
	_clearOutcomes() {
		let e = this._outcomes;
		return (
			(this._outcomes = {}),
			Object.entries(e).map(([e, t]) => {
				let [n, r] = e.split(`:`);
				return { reason: n, category: r, quantity: t };
			})
		);
	}
	_flushOutcomes() {
		Hw && $w.log(`Flushing outcomes...`);
		let e = this._clearOutcomes();
		if (e.length === 0) {
			Hw && $w.log(`No outcomes to send`);
			return;
		}
		if (!this._dsn) {
			Hw && $w.log(`No dsn provided, will not send outcomes`);
			return;
		}
		Hw && $w.log(`Sending outcomes:`, e);
		let t = OSe(e, this._options.tunnel && JE(this._dsn));
		this.sendEnvelope(t);
	}
};
function JO(e) {
	return e === `replay_event` ? `replay` : e || `error`;
}
function ISe(e, t) {
	let n = `${t} must return \`null\` or a valid event.`;
	if (DT(e))
		return e.then(
			(e) => {
				if (!TT(e) && e !== null) throw UO(n);
				return e;
			},
			(e) => {
				throw UO(`${t} rejected with ${e}`);
			},
		);
	if (!TT(e) && e !== null) throw UO(n);
	return e;
}
function LSe(e, t, n, r) {
	let { beforeSend: i, beforeSendTransaction: a, ignoreSpans: o } = t,
		s = !PD(t.beforeSendSpan) && t.beforeSendSpan,
		c = n;
	if (YO(c) && i) return i(c, r);
	if (XO(c)) {
		if (s || o) {
			let t = kSe(c);
			if (
				o?.length &&
				TD({ description: t.description, op: t.op, attributes: t.data }, o)
			)
				return null;
			if (s) {
				let e = s(t);
				e ? (c = lE(n, ASe(e))) : xD();
			}
			if (c.spans) {
				let t = [],
					n = c.spans;
				for (let e of n) {
					if (
						o?.length &&
						TD({ description: e.description, op: e.op, attributes: e.data }, o)
					) {
						nxe(n, e);
						continue;
					}
					if (s) {
						let n = s(e);
						n ? t.push(n) : (xD(), t.push(e));
					} else t.push(e);
				}
				let r = c.spans.length - t.length;
				r && e.recordDroppedEvent(`before_send`, `span`, r), (c.spans = t);
			}
		}
		if (a) {
			if (c.spans) {
				let e = c.spans.length;
				c.sdkProcessingMetadata = {
					...n.sdkProcessingMetadata,
					spanCountBeforeProcessing: e,
				};
			}
			return a(c, r);
		}
	}
	return c;
}
function YO(e) {
	return e.type === void 0;
}
function XO(e) {
	return e.type === `transaction`;
}
function RSe(e) {
	let t = 0;
	return e.name && (t += e.name.length * 2), (t += 8), t + ZO(e.attributes);
}
function zSe(e) {
	let t = 0;
	return e.message && (t += e.message.length * 2), t + ZO(e.attributes);
}
function ZO(e) {
	if (!e) return 0;
	let t = 0;
	return (
		Object.values(e).forEach((e) => {
			Array.isArray(e)
				? (t += e.length * QO(e[0]))
				: wT(e)
					? (t += QO(e))
					: (t += 100);
		}),
		t
	);
}
function QO(e) {
	return typeof e == `string`
		? e.length * 2
		: typeof e == `number`
			? 8
			: typeof e == `boolean`
				? 4
				: 0;
}
function BSe(e, t) {
	t.debug === !0 &&
		(Hw
			? $w.enable()
			: Yw(() => {
					console.warn(
						"[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.",
					);
				})),
		TE().update(t.initialScope);
	let n = new e(t);
	return VSe(n), n.init(), n;
}
function VSe(e) {
	TE().setClient(e);
}
var HSe = `thismessage:/`;
function $O(e) {
	return `isRelative` in e;
}
function ek(e, t) {
	let n = e.indexOf(`://`) <= 0 && e.indexOf(`//`) !== 0,
		r = t ?? (n ? HSe : void 0);
	try {
		if (`canParse` in URL && !URL.canParse(e, r)) return;
		let t = new URL(e, r);
		return n
			? { isRelative: n, pathname: t.pathname, search: t.search, hash: t.hash }
			: t;
	} catch {}
}
function tk(e) {
	if ($O(e)) return e.pathname;
	let t = new URL(e);
	return (
		(t.search = ``),
		(t.hash = ``),
		[`80`, `443`].includes(t.port) && (t.port = ``),
		(t.password &&= `%filtered%`),
		(t.username &&= `%filtered%`),
		t.toString()
	);
}
function nk(e) {
	if (!e) return {};
	let t = e.match(
		/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/,
	);
	if (!t) return {};
	let n = t[6] || ``,
		r = t[8] || ``;
	return {
		host: t[4],
		path: t[5],
		protocol: t[2],
		search: n,
		hash: r,
		relative: t[5] + n + r,
	};
}
function USe(e) {
	return e.split(/[?#]/, 1)[0];
}
function rk(e, t = !0) {
	if (e.startsWith(`data:`)) {
		let n = e.match(/^data:([^;,]+)/),
			r = n ? n[1] : `text/plain`,
			i = e.includes(`;base64,`),
			a = e.indexOf(`,`),
			o = ``;
		if (t && a !== -1) {
			let t = e.slice(a + 1);
			o = t.length > 10 ? `${t.slice(0, 10)}... [truncated]` : t;
		}
		return `data:${r}${i ? `,base64` : ``}${o ? `,${o}` : ``}`;
	}
	return e;
}
function WSe(e) {
	`aggregates` in e
		? e.attrs?.ip_address === void 0 &&
			(e.attrs = { ...e.attrs, ip_address: `{{auto}}` })
		: e.ipAddress === void 0 && (e.ipAddress = `{{auto}}`);
}
function ik(e, t, n = [t], r = `npm`) {
	let i = ((e._metadata = e._metadata || {}).sdk = e._metadata.sdk || {});
	i.name ||
		((i.name = `sentry.javascript.${t}`),
		(i.packages = n.map((e) => ({ name: `${r}:@sentry/${e}`, version: Ww }))),
		(i.version = Ww));
}
function ak(e = {}) {
	let t = e.client || OE();
	if (!tSe() || !t) return {};
	let n = SE(Gw());
	if (n.getTraceData) return n.getTraceData(e);
	let r = e.scope || TE(),
		i = e.span || bD(),
		a = OD(i) && !CD(t.getOptions());
	if (!i && xbe()) return {};
	let o = i && !a ? Xbe(i) : GSe(r),
		s = Pbe(i ? ND(i) : MD(t, r));
	if (!QE.test(o))
		return $w.warn(`Invalid sentry-trace data. Cannot generate trace data`), {};
	let c = { "sentry-trace": o, baggage: s };
	return (
		e.propagateTraceparent && (c.traceparent = i && !a ? Zbe(i) : KSe(r)), c
	);
}
function GSe(e) {
	let {
		traceId: t,
		sampled: n,
		propagationSpanId: r,
	} = e.getPropagationContext();
	return $E(t, r, n);
}
function KSe(e) {
	let {
		traceId: t,
		sampled: n,
		propagationSpanId: r,
	} = e.getPropagationContext();
	return eD(t, r, n);
}
var qSe = 100;
function ok(e, t) {
	let n = OE(),
		r = EE();
	if (!n) return;
	let { beforeBreadcrumb: i = null, maxBreadcrumbs: a = qSe } = n.getOptions();
	if (a <= 0) return;
	let o = { timestamp: iE(), ...e },
		s = i ? Yw(() => i(o, t)) : o;
	s !== null &&
		(n.emit && n.emit(`beforeAddBreadcrumb`, s, t), r.addBreadcrumb(s, a));
}
var sk,
	JSe = `FunctionToString`,
	ck = new WeakMap(),
	YSe = AO(() => ({
		name: JSe,
		setupOnce() {
			sk = Function.prototype.toString;
			try {
				Function.prototype.toString = function (...e) {
					let t = NT(this),
						n = ck.has(OE()) && t !== void 0 ? t : this;
					return sk.apply(n, e);
				};
			} catch {}
		},
		setup(e) {
			ck.set(e, !0);
		},
	})),
	XSe = [
		/^Script error\.?$/,
		/^Javascript error: Script error\.? on line 0$/,
		/^ResizeObserver loop completed with undelivered notifications.$/,
		/^Cannot redefine property: googletag$/,
		/^Can't find variable: gmo$/,
		/^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,
		/can't redefine non-configurable property "solana"/,
		/vv\(\)\.getRestrictions is not a function/,
		/Can't find variable: _AutofillCallbackHandler/,
		/Object Not Found Matching Id:\d+, MethodName:simulateEvent/,
		/^Java exception was raised during method invocation$/,
	],
	ZSe = `EventFilters`,
	QSe = AO((e = {}) => {
		let t;
		return {
			name: ZSe,
			setup(n) {
				t = lk(e, n.getOptions());
			},
			processEvent(n, r, i) {
				return (t ||= lk(e, i.getOptions())), eCe(n, t) ? null : n;
			},
		};
	}),
	$Se = AO((e = {}) => ({ ...QSe(e), name: `InboundFilters` }));
function lk(e = {}, t = {}) {
	return {
		allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
		denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
		ignoreErrors: [
			...(e.ignoreErrors || []),
			...(t.ignoreErrors || []),
			...(e.disableErrorDefaults ? [] : XSe),
		],
		ignoreTransactions: [
			...(e.ignoreTransactions || []),
			...(t.ignoreTransactions || []),
		],
	};
}
function eCe(e, t) {
	if (!e.type) {
		if (tCe(e, t.ignoreErrors))
			return (
				Hw &&
					$w.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${$T(e)}`),
				!0
			);
		if (oCe(e))
			return (
				Hw &&
					$w.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${$T(e)}`),
				!0
			);
		if (rCe(e, t.denyUrls))
			return (
				Hw &&
					$w.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${$T(e)}.
Url: ${uk(e)}`),
				!0
			);
		if (!iCe(e, t.allowUrls))
			return (
				Hw &&
					$w.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${$T(e)}.
Url: ${uk(e)}`),
				!0
			);
	} else if (e.type === `transaction` && nCe(e, t.ignoreTransactions))
		return (
			Hw &&
				$w.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${$T(e)}`),
			!0
		);
	return !1;
}
function tCe(e, t) {
	return t?.length ? LO(e).some((e) => YT(e, t)) : !1;
}
function nCe(e, t) {
	if (!t?.length) return !1;
	let n = e.transaction;
	return n ? YT(n, t) : !1;
}
function rCe(e, t) {
	if (!t?.length) return !1;
	let n = uk(e);
	return n ? YT(n, t) : !1;
}
function iCe(e, t) {
	if (!t?.length) return !0;
	let n = uk(e);
	return n ? YT(n, t) : !0;
}
function aCe(e = []) {
	for (let t = e.length - 1; t >= 0; t--) {
		let n = e[t];
		if (n && n.filename !== `<anonymous>` && n.filename !== `[native code]`)
			return n.filename || null;
	}
	return null;
}
function uk(e) {
	try {
		let t = [...(e.exception?.values ?? [])]
			.reverse()
			.find(
				(e) =>
					e.mechanism?.parent_id === void 0 && e.stacktrace?.frames?.length,
			)?.stacktrace?.frames;
		return t ? aCe(t) : null;
	} catch {
		return Hw && $w.error(`Cannot extract url for event ${$T(e)}`), null;
	}
}
function oCe(e) {
	return e.exception?.values?.length
		? !e.message &&
				!e.exception.values.some(
					(e) => e.stacktrace || (e.type && e.type !== `Error`) || e.value,
				)
		: !1;
}
function sCe(e, t, n, r, i, a) {
	if (!i.exception?.values || !a || !OT(a.originalException, Error)) return;
	let o =
		i.exception.values.length > 0
			? i.exception.values[i.exception.values.length - 1]
			: void 0;
	o &&
		(i.exception.values = dk(
			e,
			t,
			r,
			a.originalException,
			n,
			i.exception.values,
			o,
			0,
		));
}
function dk(e, t, n, r, i, a, o, s) {
	if (a.length >= n + 1) return a;
	let c = [...a];
	if (OT(r[i], Error)) {
		pk(o, s, r);
		let a = e(t, r[i]),
			l = c.length;
		mk(a, i, l, s), (c = dk(e, t, n, r[i], i, [a, ...c], a, l));
	}
	return (
		fk(r) &&
			r.errors.forEach((a, l) => {
				if (OT(a, Error)) {
					pk(o, s, r);
					let u = e(t, a),
						d = c.length;
					mk(u, `errors[${l}]`, d, s), (c = dk(e, t, n, a, i, [u, ...c], u, d));
				}
			}),
		c
	);
}
function fk(e) {
	return Array.isArray(e.errors);
}
function pk(e, t, n) {
	e.mechanism = {
		handled: !0,
		type: `auto.core.linked_errors`,
		...(fk(n) && { is_exception_group: !0 }),
		...e.mechanism,
		exception_id: t,
	};
}
function mk(e, t, n, r) {
	e.mechanism = {
		handled: !0,
		...e.mechanism,
		type: `chained`,
		source: t,
		exception_id: n,
		parent_id: r,
	};
}
function cCe(e) {
	return (
		vT(e) &&
		`__sentry_fetch_url_host__` in e &&
		typeof e.__sentry_fetch_url_host__ == `string`
	);
}
function hk(e) {
	return cCe(e) ? `${e.message} (${e.__sentry_fetch_url_host__})` : e.message;
}
var gk = new Set([]);
function lCe(e) {
	let t = `console`,
		n = uT(t, e);
	return dT(t, uCe), n;
}
function uCe() {
	`console` in Uw &&
		jye.forEach(function (e) {
			e in Uw.console &&
				AT(Uw.console, e, function (t) {
					return (
						(Jw[e] = t),
						function (...t) {
							let n = t[0],
								r = Jw[e],
								i = gk.size && typeof n == `string` && YT(n, gk);
							i || fT(`console`, { args: t, level: e }),
								(!i || (Hw && $w.isEnabled())) && r?.apply(Uw.console, t);
						}
					);
				});
		});
}
function dCe(e) {
	return e === `warn`
		? `warning`
		: [`fatal`, `error`, `warning`, `log`, `info`, `debug`].includes(e)
			? e
			: `log`;
}
var fCe = `Dedupe`,
	pCe = AO(() => {
		let e;
		return {
			name: fCe,
			processEvent(t) {
				if (t.type) return t;
				try {
					if (mCe(t, e))
						return (
							Hw &&
								$w.warn(
									`Event dropped due to being a duplicate of previously captured event.`,
								),
							null
						);
				} catch {}
				return (e = t);
			},
		};
	});
function mCe(e, t) {
	return t ? !!(hCe(e, t) || gCe(e, t)) : !1;
}
function hCe(e, t) {
	let n = e.message,
		r = t.message;
	return !(
		(!n && !r) ||
		(n && !r) ||
		(!n && r) ||
		n !== r ||
		!vk(e, t) ||
		!_k(e, t)
	);
}
function gCe(e, t) {
	let n = yk(t),
		r = yk(e);
	return !(
		!n ||
		!r ||
		n.type !== r.type ||
		n.value !== r.value ||
		!vk(e, t) ||
		!_k(e, t)
	);
}
function _k(e, t) {
	let n = sT(e),
		r = sT(t);
	if (!n && !r) return !0;
	if ((n && !r) || (!n && r) || ((n = n), (r = r), r.length !== n.length))
		return !1;
	for (let e = 0; e < r.length; e++) {
		let t = r[e],
			i = n[e];
		if (
			t.filename !== i.filename ||
			t.lineno !== i.lineno ||
			t.colno !== i.colno ||
			t.function !== i.function
		)
			return !1;
	}
	return !0;
}
function vk(e, t) {
	let n = e.fingerprint,
		r = t.fingerprint;
	if (!n && !r) return !0;
	if ((n && !r) || (!n && r)) return !1;
	(n = n), (r = r);
	try {
		return n.join(``) === r.join(``);
	} catch {
		return !1;
	}
}
function yk(e) {
	return e.exception?.values?.[0];
}
var _Ce = `ConversationId`,
	vCe = AO(() => ({
		name: _Ce,
		setup(e) {
			e.on(`spanStart`, (e) => {
				let t = TE().getScopeData(),
					n = EE().getScopeData(),
					r = t.conversationId || n.conversationId;
				if (r) {
					let { op: t, data: n, description: i } = aD(e);
					if (
						!t?.startsWith(`gen_ai.`) &&
						!n[`ai.operationId`] &&
						!i?.startsWith(`ai.`)
					)
						return;
					e.setAttribute(Obe, r);
				}
			});
		},
	}));
function yCe(e, t, n, r, i) {
	if (!e.fetchData) return;
	let { method: a, url: o } = e.fetchData,
		s = CD() && t(o);
	if (e.endTimestamp) {
		let t = e.fetchData.__span;
		if (!t) return;
		let n = r[t];
		n && (s && (SCe(n, e), bCe(n, e, i)), delete r[t]);
		return;
	}
	let { spanOrigin: c = `auto.http.browser`, propagateTraceparent: l = !1 } =
			typeof i == `object` ? i : { spanOrigin: i },
		u = OE(),
		d = !!bD() || (!!u && GD(u)),
		f = s && d ? XD(TCe(o, a, c)) : new DD();
	if (
		(s && !d && u?.recordDroppedEvent(`no_parent_span`, `span`),
		(e.fetchData.__span = f.spanContext().spanId),
		(r[f.spanContext().spanId] = f),
		n(e.fetchData.url))
	) {
		let t = e.args[0],
			n = { ...(e.args[1] || {}) },
			r = xCe(t, n, CD() && d ? f : void 0, l);
		r && ((e.args[1] = n), (n.headers = r));
	}
	if (u) {
		let t = {
			input: e.args,
			response: e.response,
			startTimestamp: e.startTimestamp,
			endTimestamp: e.endTimestamp,
		};
		u.emit(`beforeOutgoingRequestSpan`, f, t);
	}
	return f;
}
function bCe(e, t, n) {
	(typeof n == `object` && n ? n.onRequestSpanEnd : void 0)?.(e, {
		headers: t.response?.headers,
		error: t.error,
	});
}
function xCe(e, t, n, r) {
	let i = ak({ span: n, propagateTraceparent: r }),
		a = i[`sentry-trace`],
		o = i.baggage,
		s = i.traceparent;
	if (!a) return;
	let c = t.headers || (kT(e) ? e.headers : void 0);
	if (!c) return { ...i };
	if (CCe(c)) {
		let e = new Headers(c);
		if (
			(e.get(`sentry-trace`) || e.set(`sentry-trace`, a),
			r && s && !e.get(`traceparent`) && e.set(`traceparent`, s),
			o)
		) {
			let t = e.get(`baggage`);
			t ? bk(t) || e.set(`baggage`, `${t},${o}`) : e.set(`baggage`, o);
		}
		return e;
	} else if (wCe(c)) {
		let e = [...c];
		e.find((e) => e[0] === `sentry-trace`) || e.push([`sentry-trace`, a]),
			r &&
				s &&
				!e.find((e) => e[0] === `traceparent`) &&
				e.push([`traceparent`, s]);
		let t = c.find(
			(e) => e[0] === `baggage` && typeof e[1] == `string` && bk(e[1]),
		);
		return o && !t && e.push([`baggage`, o]), e;
	} else {
		let e = `sentry-trace` in c ? c[`sentry-trace`] : void 0,
			t = `traceparent` in c ? c.traceparent : void 0,
			n = `baggage` in c ? c.baggage : void 0,
			i = n ? (Array.isArray(n) ? [...n] : [n]) : [],
			l = n && (Array.isArray(n) ? n.find((e) => bk(e)) : bk(n));
		o && !l && i.push(o);
		let u = Object.assign({}, c, {
			"sentry-trace": e ?? a,
			baggage: i.length > 0 ? i.join(`,`) : void 0,
		});
		return r && s && !t && (u.traceparent = s), u;
	}
}
function SCe(e, t) {
	if (t.response) {
		RE(e, t.response.status);
		let n = t.response?.headers?.get(`content-length`);
		if (n) {
			let t = parseInt(n);
			t > 0 && e.setAttribute(`http.response_content_length`, t);
		}
	} else t.error && e.setStatus({ code: 2, message: `internal_error` });
	e.end();
}
function bk(e) {
	return typeof e == `string`
		? e.split(`,`).some((e) => e.trim().startsWith(GE))
		: !1;
}
function CCe(e) {
	return typeof Headers < `u` && OT(e, Headers);
}
function wCe(e) {
	return Array.isArray(e)
		? e.every(
				(e) => Array.isArray(e) && e.length === 2 && typeof e[0] == `string`,
			)
		: !1;
}
function TCe(e, t, n) {
	if (e.startsWith(`data:`))
		return { name: `${t} ${rk(e)}`, attributes: xk(e, void 0, t, n) };
	let r = ek(e);
	return { name: `${t} ${r ? tk(r) : e}`, attributes: xk(e, r, t, n) };
}
function xk(e, t, n, r) {
	let i = {
		url: rk(e),
		type: `fetch`,
		"http.method": n,
		[jE]: r,
		[AE]: `http.client`,
	};
	return (
		t &&
			($O(t) || ((i[`http.url`] = rk(t.href)), (i[`server.address`] = t.host)),
			t.search && (i[`http.query`] = t.search),
			t.hash && (i[`http.fragment`] = t.hash)),
		i
	);
}
function Sk(e) {
	if (e !== void 0) {
		if (e >= 400 && e < 500) return `warning`;
		if (e >= 500) return `error`;
	}
}
var Ck = Uw;
function ECe() {
	return `history` in Ck && !!Ck.history;
}
function DCe() {
	if (!(`fetch` in Ck)) return !1;
	try {
		return new Headers(), new Request(`data:,`), new Response(), !0;
	} catch {
		return !1;
	}
}
function wk(e) {
	return (
		e && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString())
	);
}
function OCe() {
	if (typeof EdgeRuntime == `string`) return !0;
	if (!DCe()) return !1;
	if (wk(Ck.fetch)) return !0;
	let e = !1,
		t = Ck.document;
	if (t && typeof t.createElement == `function`)
		try {
			let n = t.createElement(`iframe`);
			(n.hidden = !0),
				t.head.appendChild(n),
				n.contentWindow?.fetch && (e = wk(n.contentWindow.fetch)),
				t.head.removeChild(n);
		} catch (e) {
			Hw &&
				$w.warn(
					`Could not create sandbox iframe for pure fetch check, bailing to window.fetch: `,
					e,
				);
		}
	return e;
}
function Tk(e, t) {
	let n = `fetch`,
		r = uT(n, e);
	return dT(n, () => Ek(void 0, t)), r;
}
function kCe(e) {
	let t = `fetch-body-resolved`,
		n = uT(t, e);
	return dT(t, () => Ek(jCe)), n;
}
function Ek(e, t = !1) {
	(t && !OCe()) ||
		AT(Uw, `fetch`, function (t) {
			return function (...n) {
				let r = Error(),
					{ method: i, url: a } = MCe(n),
					o = {
						args: n,
						fetchData: { method: i, url: a },
						startTimestamp: aE() * 1e3,
						virtualError: r,
						headers: NCe(n),
					};
				return (
					e || fT(`fetch`, { ...o }),
					t.apply(Uw, n).then(
						async (t) => (
							e
								? e(t)
								: fT(`fetch`, { ...o, endTimestamp: aE() * 1e3, response: t }),
							t
						),
						(e) => {
							fT(`fetch`, { ...o, endTimestamp: aE() * 1e3, error: e }),
								vT(e) &&
									e.stack === void 0 &&
									((e.stack = r.stack), jT(e, `framesToPop`, 1));
							let t = OE()?.getOptions().enhanceFetchErrorMessages ?? `always`;
							if (
								t !== !1 &&
								e instanceof TypeError &&
								(e.message === `Failed to fetch` ||
									e.message === `Load failed` ||
									e.message ===
										`NetworkError when attempting to fetch resource.`)
							)
								try {
									let n = new URL(o.fetchData.url).host;
									t === `always`
										? (e.message = `${e.message} (${n})`)
										: jT(e, `__sentry_fetch_url_host__`, n);
								} catch {}
							throw e;
						},
					)
				);
			};
		});
}
async function ACe(e, t) {
	if (e?.body) {
		let n = e.body,
			r = n.getReader(),
			i = setTimeout(() => {
				n.cancel().then(null, () => {});
			}, 90 * 1e3),
			a = !0;
		for (; a; ) {
			let e;
			try {
				e = setTimeout(() => {
					n.cancel().then(null, () => {});
				}, 5e3);
				let { done: i } = await r.read();
				clearTimeout(e), i && (t(), (a = !1));
			} catch {
				a = !1;
			} finally {
				clearTimeout(e);
			}
		}
		clearTimeout(i), r.releaseLock(), n.cancel().then(null, () => {});
	}
}
function jCe(e) {
	let t;
	try {
		t = e.clone();
	} catch {
		return;
	}
	ACe(t, () => {
		fT(`fetch-body-resolved`, { endTimestamp: aE() * 1e3, response: e });
	});
}
function Dk(e, t) {
	return !!e && typeof e == `object` && !!e[t];
}
function Ok(e) {
	return typeof e == `string`
		? e
		: e
			? Dk(e, `url`)
				? e.url
				: e.toString
					? e.toString()
					: ``
			: ``;
}
function MCe(e) {
	if (e.length === 0) return { method: `GET`, url: `` };
	if (e.length === 2) {
		let [t, n] = e;
		return {
			url: Ok(t),
			method: Dk(n, `method`)
				? String(n.method).toUpperCase()
				: kT(t) && Dk(t, `method`)
					? String(t.method).toUpperCase()
					: `GET`,
		};
	}
	let t = e[0];
	return {
		url: Ok(t),
		method: Dk(t, `method`) ? String(t.method).toUpperCase() : `GET`,
	};
}
function NCe(e) {
	let [t, n] = e;
	try {
		if (typeof n == `object` && n && `headers` in n && n.headers)
			return new Headers(n.headers);
		if (kT(t)) return new Headers(t.headers);
	} catch {}
}
var kk = Uw;
function Ak() {
	try {
		return kk.document.location.href;
	} catch {
		return ``;
	}
}
function jk(e, t = 5) {
	if (!kk.HTMLElement) return null;
	let n = e;
	for (let e = 0; e < t; e++) {
		if (!n) return null;
		if (n instanceof HTMLElement) {
			if (n.dataset.sentryComponent) return n.dataset.sentryComponent;
			if (n.dataset.sentryElement) return n.dataset.sentryElement;
		}
		n = n.parentNode;
	}
	return null;
}
var Mk = Uw,
	Nk = 0;
function Pk() {
	return Nk > 0;
}
function PCe() {
	Nk++,
		setTimeout(() => {
			Nk--;
		});
}
function Fk(e, t = {}) {
	function n(e) {
		return typeof e == `function`;
	}
	if (!n(e)) return e;
	try {
		if (Object.prototype.hasOwnProperty.call(e, `__sentry_wrapped__`)) {
			let t = e.__sentry_wrapped__;
			return typeof t == `function` ? t : e;
		}
		if (NT(e)) return e;
	} catch {
		return e;
	}
	let r = function (...n) {
		Uw._sentryWrappedDepth = (Uw._sentryWrappedDepth || 0) + 1;
		try {
			let r = n.map((e) => Fk(e, t));
			return e.apply(this, r);
		} catch (e) {
			throw (
				(PCe(),
				DE((r) => {
					r.addEventProcessor(
						(e) => (
							t.mechanism && (eE(e, void 0, void 0), tE(e, t.mechanism)),
							(e.extra = { ...e.extra, arguments: n }),
							e
						),
					),
						vO(e);
				}),
				e)
			);
		} finally {
			Uw._sentryWrappedDepth = (Uw._sentryWrappedDepth || 0) - 1;
		}
	};
	try {
		for (let t in e)
			Object.prototype.hasOwnProperty.call(e, t) && (r[t] = e[t]);
	} catch {}
	MT(r, e), jT(e, `__sentry_wrapped__`, r);
	try {
		Object.getOwnPropertyDescriptor(r, `name`).configurable &&
			Object.defineProperty(r, "name", {
				get() {
					return e.name;
				},
			});
	} catch {}
	return r;
}
function Ik() {
	let e = Ak(),
		{ referrer: t } = Mk.document || {},
		{ userAgent: n } = Mk.navigator || {};
	return {
		url: e,
		headers: { ...(t && { Referer: t }), ...(n && { "User-Agent": n }) },
	};
}
function Lk(e, t) {
	let n = zk(e, t),
		r = { type: zCe(t), value: BCe(t) };
	return (
		n.length && (r.stacktrace = { frames: n }),
		r.type === void 0 &&
			r.value === `` &&
			(r.value = `Unrecoverable error caught`),
		r
	);
}
function FCe(e, t, n, r) {
	let i = OE()?.getOptions().normalizeDepth,
		a = GCe(t),
		o = { __serialized__: UT(t, i) };
	if (a) return { exception: { values: [Lk(e, a)] }, extra: o };
	let s = {
		exception: {
			values: [
				{
					type: ET(t) ? t.constructor.name : r ? `UnhandledRejection` : `Error`,
					value: UCe(t, { isUnhandledRejection: r }),
				},
			],
		},
		extra: o,
	};
	if (n) {
		let t = zk(e, n);
		t.length && (s.exception.values[0].stacktrace = { frames: t });
	}
	return s;
}
function Rk(e, t) {
	return { exception: { values: [Lk(e, t)] } };
}
function zk(e, t) {
	let n = t.stacktrace || t.stack || ``,
		r = LCe(t),
		i = RCe(t);
	try {
		return e(n, r, i);
	} catch {}
	return [];
}
var ICe = /Minified React error #\d+;/i;
function LCe(e) {
	return e && ICe.test(e.message) ? 1 : 0;
}
function RCe(e) {
	return typeof e.framesToPop == `number` ? e.framesToPop : 0;
}
function Bk(e) {
	return typeof WebAssembly < `u` && WebAssembly.Exception !== void 0
		? e instanceof WebAssembly.Exception
		: !1;
}
function zCe(e) {
	let t = e?.name;
	return !t && Bk(e)
		? e.message && Array.isArray(e.message) && e.message.length == 2
			? e.message[0]
			: `WebAssembly.Exception`
		: t;
}
function BCe(e) {
	let t = e?.message;
	return Bk(e)
		? Array.isArray(e.message) && e.message.length == 2
			? e.message[1]
			: `wasm exception`
		: t
			? t.error && typeof t.error.message == `string`
				? hk(t.error)
				: hk(e)
			: `No error message`;
}
function VCe(e, t, n, r) {
	let i = Vk(e, t, n?.syntheticException || void 0, r);
	return (
		tE(i), (i.level = `error`), n?.event_id && (i.event_id = n.event_id), uO(i)
	);
}
function HCe(e, t, n = `info`, r, i) {
	let a = Hk(e, t, r?.syntheticException || void 0, i);
	return (a.level = n), r?.event_id && (a.event_id = r.event_id), uO(a);
}
function Vk(e, t, n, r, i) {
	let a;
	if (bT(t) && t.error) return Rk(e, t.error);
	if (xT(t) || Hye(t)) {
		let i = t;
		if (`stack` in t) {
			a = Rk(e, t);
			let i = a.exception?.values?.[0];
			if (r && n && i && !i.stacktrace) {
				let t = zk(e, n);
				t.length && ((i.stacktrace = { frames: t }), tE(a, { synthetic: !0 }));
			}
		} else {
			let t = i.name || (xT(i) ? `DOMError` : `DOMException`),
				o = i.message ? `${t}: ${i.message}` : t;
			(a = Hk(e, o, n, r)), eE(a, o);
		}
		return (
			`code` in i && (a.tags = { ...a.tags, "DOMException.code": `${i.code}` }),
			a
		);
	}
	return vT(t)
		? Rk(e, t)
		: TT(t) || ET(t)
			? ((a = FCe(e, t, n, i)), tE(a, { synthetic: !0 }), a)
			: ((a = Hk(e, t, n, r)),
				eE(a, `${t}`, void 0),
				tE(a, { synthetic: !0 }),
				a);
}
function Hk(e, t, n, r) {
	let i = {};
	if (r && n) {
		let r = zk(e, n);
		r.length &&
			(i.exception = { values: [{ value: t, stacktrace: { frames: r } }] }),
			tE(i, { synthetic: !0 });
	}
	if (CT(t)) {
		let { __sentry_template_string__: e, __sentry_template_values__: n } = t;
		return (i.logentry = { message: e, params: n }), i;
	}
	return (i.message = t), i;
}
function UCe(e, { isUnhandledRejection: t }) {
	let n = Wye(e),
		r = t ? `promise rejection` : `exception`;
	return bT(e)
		? `Event \`ErrorEvent\` captured as ${r} with message \`${e.message}\``
		: ET(e)
			? `Event \`${WCe(e)}\` (type=${e.type}) captured as ${r}`
			: `Object captured as ${r} with keys: ${n}`;
}
function WCe(e) {
	try {
		let t = Object.getPrototypeOf(e);
		return t ? t.constructor.name : void 0;
	} catch {}
}
function GCe(e) {
	return Object.values(e).find((e) => e instanceof Error);
}
var KCe = class extends FSe {
	constructor(e) {
		let t = qCe(e);
		ik(t, `browser`, [`browser`], Mk.SENTRY_SDK_SOURCE || uSe()), super(t);
		let { userInfo: n } = this.getDataCollectionOptions();
		t._metadata?.sdk &&
			(t._metadata.sdk.settings = {
				infer_ip: n ? `auto` : `never`,
				...t._metadata.sdk.settings,
			});
		let { sendClientReports: r } = this._options;
		Mk.document &&
			Mk.document.addEventListener(`visibilitychange`, () => {
				Mk.document.visibilityState === `hidden` &&
					(r && this._flushOutcomes(),
					queueMicrotask(() => {
						this.flush();
					}));
			}),
			n && this.on(`beforeSendSession`, WSe);
	}
	eventFromException(e, t) {
		return VCe(this._options.stackParser, e, t, this._options.attachStacktrace);
	}
	eventFromMessage(e, t = `info`, n) {
		return HCe(
			this._options.stackParser,
			e,
			t,
			n,
			this._options.attachStacktrace,
		);
	}
	_prepareEvent(e, t, n, r) {
		return (
			(e.platform = e.platform || `javascript`), super._prepareEvent(e, t, n, r)
		);
	}
};
function qCe(e) {
	return {
		release:
			typeof __SENTRY_RELEASE__ == `string`
				? __SENTRY_RELEASE__
				: Mk.SENTRY_RELEASE?.id,
		sendClientReports: !0,
		parentSpanIsAlwaysRootSpan: !0,
		...e,
	};
}
var Uk = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__,
	Wk = Uw,
	JCe = (e, t) => (e > t[1] ? `poor` : e > t[0] ? `needs-improvement` : `good`),
	Gk = (e, t, n, r) => {
		let i, a;
		return (o) => {
			t.value >= 0 &&
				(o || r) &&
				((a = t.value - (i ?? 0)),
				(a || i === void 0) &&
					((i = t.value), (t.delta = a), (t.rating = JCe(t.value, n)), e(t)));
		};
	},
	Kk = (e = !0) => {
		let t = Wk.performance?.getEntriesByType?.(`navigation`)[0];
		if (!e || (t && t.responseStart > 0 && t.responseStart < performance.now()))
			return t;
	},
	qk = () => Kk()?.activationStart ?? 0;
function Jk(e, t, n) {
	Wk.document && Wk.addEventListener(e, t, n);
}
function Yk(e, t, n) {
	Wk.document && Wk.removeEventListener(e, t, n);
}
var Xk = -1,
	Zk = new Set(),
	YCe = () =>
		Wk.document?.visibilityState === `hidden` && !Wk.document?.prerendering
			? 0
			: 1 / 0,
	Qk = (e) => {
		if (XCe(e) && Xk > -1) {
			if (e.type === `visibilitychange` || e.type === `pagehide`)
				for (let e of Zk) e();
			isFinite(Xk) ||
				((Xk = e.type === `visibilitychange` ? e.timeStamp : 0),
				Yk(`prerenderingchange`, Qk, !0));
		}
	},
	$k = () => {
		if (Wk.document && Xk < 0) {
			let e = qk();
			(Xk =
				(Wk.document.prerendering
					? void 0
					: globalThis.performance
							.getEntriesByType(`visibility-state`)
							.filter((t) => t.name === `hidden` && t.startTime > e)[0]
							?.startTime) ?? YCe()),
				Jk(`visibilitychange`, Qk, !0),
				Jk(`pagehide`, Qk, !0),
				Jk(`prerenderingchange`, Qk, !0);
		}
		return {
			get firstHiddenTime() {
				return Xk;
			},
			onHidden(e) {
				Zk.add(e);
			},
		};
	};
function XCe(e) {
	return e.type === `pagehide` || Wk.document?.visibilityState === `hidden`;
}
var ZCe = () =>
		`v5-${Date.now()}-${Math.floor(Math.random() * 8999999999999) + 0xe8d4a51000}`,
	eA = (e, t = -1) => {
		let n = Kk(),
			r = `navigate`;
		return (
			n &&
				(Wk.document?.prerendering || qk() > 0
					? (r = `prerender`)
					: Wk.document?.wasDiscarded
						? (r = `restore`)
						: n.type && (r = n.type.replace(/_/g, `-`))),
			{
				name: e,
				value: t,
				rating: `good`,
				delta: 0,
				entries: [],
				id: ZCe(),
				navigationType: r,
			}
		);
	},
	tA = new WeakMap();
function nA(e, t) {
	try {
		return tA.get(e) || tA.set(e, new t()), tA.get(e);
	} catch {
		return new t();
	}
}
var QCe = class {
		constructor() {
			(this._sessionValue = 0), (this._sessionEntries = []);
		}
		_processEntry(e) {
			if (e.hadRecentInput) return;
			let t = this._sessionEntries[0],
				n = this._sessionEntries[this._sessionEntries.length - 1];
			this._sessionValue &&
			t &&
			n &&
			e.startTime - n.startTime < 1e3 &&
			e.startTime - t.startTime < 5e3
				? ((this._sessionValue += e.value), this._sessionEntries.push(e))
				: ((this._sessionValue = e.value), (this._sessionEntries = [e])),
				this._onAfterProcessingUnexpectedShift?.(e);
		}
	},
	rA = (e, t, n = {}) => {
		try {
			if (PerformanceObserver.supportedEntryTypes.includes(e)) {
				let r = new PerformanceObserver((e) => {
					Promise.resolve().then(() => {
						t(e.getEntries());
					});
				});
				return r.observe({ type: e, buffered: !0, ...n }), r;
			}
		} catch {}
	},
	iA = (e) => {
		let t = !1;
		return () => {
			t ||= (e(), !0);
		};
	},
	aA = (e) => {
		Wk.document?.prerendering
			? addEventListener(`prerenderingchange`, () => e(), !0)
			: e();
	},
	$Ce = [1800, 3e3],
	ewe = (e, t = {}) => {
		aA(() => {
			let n = $k(),
				r = eA(`FCP`),
				i,
				a = rA(`paint`, (e) => {
					for (let t of e)
						t.name === `first-contentful-paint` &&
							(a.disconnect(),
							t.startTime < n.firstHiddenTime &&
								((r.value = Math.max(t.startTime - qk(), 0)),
								r.entries.push(t),
								i(!0)));
				});
			a && (i = Gk(e, r, $Ce, t.reportAllChanges));
		});
	},
	twe = [0.1, 0.25],
	nwe = (e, t = {}) => {
		ewe(
			iA(() => {
				let n = eA(`CLS`, 0),
					r,
					i = $k(),
					a = nA(t, QCe),
					o = (e) => {
						for (let t of e) a._processEntry(t);
						a._sessionValue > n.value &&
							((n.value = a._sessionValue),
							(n.entries = a._sessionEntries),
							r());
					},
					s = rA(`layout-shift`, o);
				s &&
					((r = Gk(e, n, twe, t.reportAllChanges)),
					i.onHidden(() => {
						o(s.takeRecords()), r(!0);
					}),
					Wk?.setTimeout?.(r));
			}),
		);
	},
	oA = 0,
	sA = 1 / 0,
	cA = 0,
	rwe = (e) => {
		e.forEach((e) => {
			e.interactionId &&
				((sA = Math.min(sA, e.interactionId)),
				(cA = Math.max(cA, e.interactionId)),
				(oA = cA ? (cA - sA) / 7 + 1 : 0));
		});
	},
	lA,
	uA = () => (lA ? oA : performance.interactionCount || 0),
	iwe = () => {
		`interactionCount` in performance ||
			lA ||
			(lA = rA(`event`, rwe, {
				type: `event`,
				buffered: !0,
				durationThreshold: 0,
			}));
	},
	dA = 10,
	fA = 0,
	awe = () => uA() - fA,
	owe = class {
		constructor() {
			(this._longestInteractionList = []),
				(this._longestInteractionMap = new Map());
		}
		_resetInteractions() {
			(fA = uA()),
				(this._longestInteractionList.length = 0),
				this._longestInteractionMap.clear();
		}
		_estimateP98LongestInteraction() {
			let e = Math.min(
				this._longestInteractionList.length - 1,
				Math.floor(awe() / 50),
			);
			return this._longestInteractionList[e];
		}
		_processEntry(e) {
			if (
				(this._onBeforeProcessingEntry?.(e),
				!(e.interactionId || e.entryType === `first-input`))
			)
				return;
			let t = this._longestInteractionList.at(-1),
				n = this._longestInteractionMap.get(e.interactionId);
			if (
				n ||
				this._longestInteractionList.length < dA ||
				e.duration > t._latency
			) {
				if (
					(n
						? e.duration > n._latency
							? ((n.entries = [e]), (n._latency = e.duration))
							: e.duration === n._latency &&
								e.startTime === n.entries[0].startTime &&
								n.entries.push(e)
						: ((n = {
								id: e.interactionId,
								entries: [e],
								_latency: e.duration,
							}),
							this._longestInteractionMap.set(n.id, n),
							this._longestInteractionList.push(n)),
					this._longestInteractionList.sort((e, t) => t._latency - e._latency),
					this._longestInteractionList.length > dA)
				) {
					let e = this._longestInteractionList.splice(dA);
					for (let t of e) this._longestInteractionMap.delete(t.id);
				}
				this._onAfterProcessingINPCandidate?.(n);
			}
		}
	},
	pA = (e) => {
		let t = Wk.requestIdleCallback || Wk.setTimeout;
		Wk.document?.visibilityState === `hidden`
			? e()
			: ((e = iA(e)),
				Jk(`visibilitychange`, e, { once: !0, capture: !0 }),
				Jk(`pagehide`, e, { once: !0, capture: !0 }),
				t(() => {
					e(),
						Yk(`visibilitychange`, e, { capture: !0 }),
						Yk(`pagehide`, e, { capture: !0 });
				}));
	},
	swe = [200, 500],
	cwe = 40,
	lwe = (e, t = {}) => {
		if (
			!(
				globalThis.PerformanceEventTiming &&
				`interactionId` in PerformanceEventTiming.prototype
			)
		)
			return;
		let n = $k();
		aA(() => {
			iwe();
			let r = eA(`INP`),
				i,
				a = nA(t, owe),
				o = (e) => {
					pA(() => {
						for (let t of e) a._processEntry(t);
						let t = a._estimateP98LongestInteraction();
						t &&
							t._latency !== r.value &&
							((r.value = t._latency), (r.entries = t.entries), i());
					});
				},
				s = rA(`event`, o, { durationThreshold: t.durationThreshold ?? cwe });
			(i = Gk(e, r, swe, t.reportAllChanges)),
				s &&
					(s.observe({ type: `first-input`, buffered: !0 }),
					n.onHidden(() => {
						o(s.takeRecords()), i(!0);
					}));
		});
	},
	uwe = class {
		_processEntry(e) {
			this._onBeforeProcessingEntry?.(e);
		}
	},
	dwe = [2500, 4e3],
	fwe = (e, t = {}) => {
		aA(() => {
			let n = $k(),
				r = eA(`LCP`),
				i,
				a = nA(t, uwe),
				o = (e) => {
					t.reportAllChanges || (e = e.slice(-1));
					for (let t of e)
						a._processEntry(t),
							t.startTime < n.firstHiddenTime &&
								((r.value = Math.max(t.startTime - qk(), 0)),
								(r.entries = [t]),
								i());
				},
				s = rA(`largest-contentful-paint`, o);
			if (s) {
				i = Gk(e, r, dwe, t.reportAllChanges);
				let n = iA(() => {
						o(s.takeRecords()), s.disconnect(), i(!0);
					}),
					a = (e) => {
						e.isTrusted && (pA(n), Yk(e.type, a, { capture: !0 }));
					};
				for (let e of [`keydown`, `click`, `visibilitychange`])
					Jk(e, a, { capture: !0 });
			}
		});
	},
	pwe = [800, 1800],
	mA = (e) => {
		Wk.document?.prerendering
			? aA(() => mA(e))
			: Wk.document?.readyState === `complete`
				? setTimeout(e)
				: addEventListener(`load`, () => mA(e), !0);
	},
	mwe = (e, t = {}) => {
		let n = eA(`TTFB`),
			r = Gk(e, n, pwe, t.reportAllChanges);
		mA(() => {
			let e = Kk();
			e &&
				((n.value = Math.max(e.responseStart - qk(), 0)),
				(n.entries = [e]),
				r(!0));
		});
	},
	hA = {},
	gA = {},
	_A,
	vA,
	yA,
	bA;
function xA(e, t = !1) {
	return EA(`cls`, e, gwe, _A, t);
}
function SA(e, t = !1) {
	return EA(`lcp`, e, _we, vA, t);
}
function hwe(e) {
	return EA(`ttfb`, e, vwe, yA);
}
function CA(e) {
	return EA(`inp`, e, ywe, bA);
}
function wA(e, t) {
	return DA(e, t), gA[e] || (bwe(e), (gA[e] = !0)), OA(e, t);
}
function TA(e, t) {
	let n = hA[e];
	if (n?.length)
		for (let r of n)
			try {
				r(t);
			} catch (t) {
				Uk &&
					$w.error(
						`Error while triggering instrumentation handler.
Type: ${e}
Name: ${oT(r)}
Error:`,
						t,
					);
			}
}
function gwe() {
	return nwe(
		(e) => {
			TA(`cls`, { metric: e }), (_A = e);
		},
		{ reportAllChanges: !0 },
	);
}
function _we() {
	return fwe(
		(e) => {
			TA(`lcp`, { metric: e }), (vA = e);
		},
		{ reportAllChanges: !0 },
	);
}
function vwe() {
	return mwe((e) => {
		TA(`ttfb`, { metric: e }), (yA = e);
	});
}
function ywe() {
	return lwe((e) => {
		TA(`inp`, { metric: e }), (bA = e);
	});
}
function EA(e, t, n, r, i = !1) {
	DA(e, t);
	let a;
	return (
		gA[e] || ((a = n()), (gA[e] = !0)),
		r && t({ metric: r }),
		OA(e, t, i ? a : void 0)
	);
}
function bwe(e) {
	let t = {};
	e === `event` && (t.durationThreshold = 0),
		rA(
			e,
			(t) => {
				TA(e, { entries: t });
			},
			t,
		);
}
function DA(e, t) {
	(hA[e] = hA[e] || []), hA[e].push(t);
}
function OA(e, t, n) {
	return () => {
		n && n();
		let r = hA[e];
		if (!r) return;
		let i = r.indexOf(t);
		i !== -1 && r.splice(i, 1);
	};
}
function xwe(e) {
	return `duration` in e;
}
var Swe = 80,
	kA = {};
try {
	typeof Node < `u` &&
		(kA.parentNode = Object.getOwnPropertyDescriptor(
			Node.prototype,
			`parentNode`,
		).get),
		typeof Element < `u` &&
			((kA.tagName = Object.getOwnPropertyDescriptor(
				Element.prototype,
				`tagName`,
			).get),
			(kA.id = Object.getOwnPropertyDescriptor(Element.prototype, `id`).get),
			(kA.className = Object.getOwnPropertyDescriptor(
				Element.prototype,
				`className`,
			).get),
			(kA.getAttribute = Element.prototype.getAttribute)),
		typeof HTMLElement < `u` &&
			(kA.dataset = Object.getOwnPropertyDescriptor(
				HTMLElement.prototype,
				`dataset`,
			).get);
} catch {}
function AA(e, t, n) {
	let r = kA[t];
	if (r)
		try {
			return r.call(e, n);
		} catch {}
	let i = e[t];
	return typeof i == `function` ? i.call(e, n) : i;
}
function jA(e, t = {}) {
	if (!e) return `<unknown>`;
	try {
		let n = e,
			r = [],
			i = 0,
			a = 0,
			o,
			s = Array.isArray(t) ? t : t.keyAttrs,
			c = (!Array.isArray(t) && t.maxStringLength) || Swe;
		for (
			;
			n &&
			i++ < 5 &&
			((o = Cwe(n, s)),
			!(o === `html` || (i > 1 && a + r.length * 3 + o.length >= c)));
		)
			r.push(o), (a += o.length), (n = AA(n, `parentNode`));
		return r.reverse().join(` > `);
	} catch {
		return `<unknown>`;
	}
}
function Cwe(e, t) {
	let n = [],
		r = AA(e, `tagName`);
	if (!r) return ``;
	if (typeof HTMLElement < `u` && e instanceof HTMLElement) {
		let t = AA(e, `dataset`);
		if (t) {
			if (t.sentryComponent) return t.sentryComponent;
			if (t.sentryElement) return t.sentryElement;
		}
	}
	n.push(r.toLowerCase());
	let i = t?.length
		? t
				.filter((t) => AA(e, `getAttribute`, t))
				.map((t) => [t, AA(e, `getAttribute`, t)])
		: null;
	if (i?.length)
		i.forEach((e) => {
			n.push(`[${e[0]}="${e[1]}"]`);
		});
	else {
		let t = AA(e, `id`);
		t && n.push(`#${t}`);
		let r = AA(e, `className`);
		if (r && ST(r)) {
			let e = r.split(/\s+/);
			for (let t of e) n.push(`.${t}`);
		}
	}
	for (let t of [`aria-label`, `type`, `name`, `title`, `alt`]) {
		let r = AA(e, `getAttribute`, t);
		r && n.push(`[${t}="${r}"]`);
	}
	return n.join(``);
}
var wwe = (e) => {
	let t = (t) => {
		(t.type === `pagehide` || Wk.document?.visibilityState === `hidden`) &&
			e(t);
	};
	Jk(`visibilitychange`, t, { capture: !0, once: !0 }),
		Jk(`pagehide`, t, { capture: !0, once: !0 });
};
function MA(e) {
	return typeof e == `number` && isFinite(e);
}
function NA(e, t, n, { ...r }) {
	let i = aD(e).start_timestamp;
	return (
		i &&
			i > t &&
			typeof e.updateStartTime == `function` &&
			e.updateStartTime(t),
		ZD(e, () => {
			let e = XD({ startTime: t, ...r });
			return e && e.end(n), e;
		})
	);
}
function PA(e) {
	let t = OE();
	if (!t) return;
	let { name: n, transaction: r, attributes: i, startTime: a } = e,
		{ release: o, environment: s } = t.getOptions(),
		{ userInfo: c } = t.getDataCollectionOptions(),
		l = t.getIntegrationByName(`Replay`)?.getReplayId(),
		u = TE(),
		d = u.getUser(),
		f = d === void 0 ? void 0 : d.email || d.id || d.ip_address,
		p;
	try {
		p = u.getScopeData().contexts.profile.profile_id;
	} catch {}
	return XD({
		name: n,
		attributes: {
			release: o,
			environment: s,
			user: f || void 0,
			profile_id: p || void 0,
			replay_id: l || void 0,
			transaction: r,
			"user_agent.original": Wk.navigator?.userAgent,
			"client.address": c ? `{{auto}}` : void 0,
			...i,
		},
		startTime: a,
		experimental: { standalone: !0 },
	});
}
function FA() {
	return Wk.addEventListener && Wk.performance;
}
function IA(e) {
	return e / 1e3;
}
function Twe(e) {
	let t = `unknown`,
		n = `unknown`,
		r = ``;
	for (let i of e) {
		if (i === `/`) {
			[t, n] = e.split(`/`);
			break;
		}
		if (!isNaN(Number(i))) {
			(t = r === `h` ? `http` : r), (n = e.split(r)[1]);
			break;
		}
		r += i;
	}
	return r === e && (t = r), { name: t, version: n };
}
function LA(e) {
	try {
		return PerformanceObserver.supportedEntryTypes.includes(e);
	} catch {
		return !1;
	}
}
function RA(e, t) {
	let n,
		r = !1;
	function i(e) {
		!r && n && t(e, n.spanContext().spanId, n), (r = !0);
	}
	wwe(() => {
		i(`pagehide`);
	});
	let a = e.on(`beforeStartNavigationSpan`, (e, t) => {
			t?.isRedirect || (i(`navigation`), a(), o());
		}),
		o = e.on(`afterStartPageLoadSpan`, (e) => {
			(n = e), o();
		});
}
function Ewe(e) {
	let t = 0,
		n;
	if (!LA(`layout-shift`)) return;
	let r = xA(({ metric: e }) => {
		let r = e.entries[e.entries.length - 1];
		r && ((t = e.value), (n = r));
	}, !0);
	RA(e, (e, i) => {
		Dwe(t, n, i, e), r();
	});
}
function Dwe(e, t, n, r) {
	Uk && $w.log(`Sending CLS span (${e})`);
	let i = t ? IA((sE() || 0) + t.startTime) : aE(),
		a = TE().getScopeData().transactionName,
		o = t ? jA(t.sources[0]?.node) : `Layout shift`,
		s = {
			[jE]: `auto.http.browser.cls`,
			[AE]: `ui.webvital.cls`,
			[LE]: 0,
			"sentry.pageload.span_id": n,
			"sentry.report_event": r,
		};
	t?.sources &&
		t.sources.forEach((e, t) => {
			s[`cls.source.${t + 1}`] = jA(e.node);
		});
	let c = PA({ name: o, transaction: a, attributes: s, startTime: i });
	c && (c.addEvent(`cls`, { [NE]: ``, [PE]: e }), c.end(i));
}
function zA(e) {
	return e != null && e > 0 && e <= 6e4;
}
function Owe(e) {
	let t = 0,
		n;
	if (!LA(`largest-contentful-paint`)) return;
	let r = SA(({ metric: e }) => {
		let r = e.entries[e.entries.length - 1];
		!r || !zA(e.value) || ((t = e.value), (n = r));
	}, !0);
	RA(e, (e, i) => {
		kwe(t, n, i, e), r();
	});
}
function kwe(e, t, n, r) {
	if (!zA(e)) return;
	Uk && $w.log(`Sending LCP span (${e})`);
	let i = IA((sE() || 0) + (t?.startTime || 0)),
		a = TE().getScopeData().transactionName,
		o = t ? jA(t.element) : `Largest contentful paint`,
		s = {
			[jE]: `auto.http.browser.lcp`,
			[AE]: `ui.webvital.lcp`,
			[LE]: 0,
			"sentry.pageload.span_id": n,
			"sentry.report_event": r,
		};
	t &&
		(t.element && (s[`lcp.element`] = jA(t.element)),
		t.id && (s[`lcp.id`] = t.id),
		t.url && (s[`lcp.url`] = t.url),
		t.loadTime != null && (s[`lcp.loadTime`] = t.loadTime),
		t.renderTime != null && (s[`lcp.renderTime`] = t.renderTime),
		t.size != null && (s[`lcp.size`] = t.size));
	let c = PA({ name: o, transaction: a, attributes: s, startTime: i });
	c && (c.addEvent(`lcp`, { [NE]: `millisecond`, [PE]: e }), c.end(i));
}
function BA(e) {
	return e && ((sE() || performance.timeOrigin) + e) / 1e3;
}
function VA(e) {
	let t = {};
	if (e.nextHopProtocol != null) {
		let { name: n, version: r } = Twe(e.nextHopProtocol);
		(t[`network.protocol.version`] = r), (t[`network.protocol.name`] = n);
	}
	return sE() || FA()?.timeOrigin
		? Awe({
				...t,
				"http.request.redirect_start": BA(e.redirectStart),
				"http.request.redirect_end": BA(e.redirectEnd),
				"http.request.worker_start": BA(e.workerStart),
				"http.request.fetch_start": BA(e.fetchStart),
				"http.request.domain_lookup_start": BA(e.domainLookupStart),
				"http.request.domain_lookup_end": BA(e.domainLookupEnd),
				"http.request.connect_start": BA(e.connectStart),
				"http.request.secure_connection_start": BA(e.secureConnectionStart),
				"http.request.connection_end": BA(e.connectEnd),
				"http.request.request_start": BA(e.requestStart),
				"http.request.response_start": BA(e.responseStart),
				"http.request.response_end": BA(e.responseEnd),
				"http.request.time_to_first_byte":
					e.responseStart == null ? void 0 : e.responseStart / 1e3,
			})
		: t;
}
function Awe(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e != null));
}
var jwe = 2147483647,
	HA = 0,
	UA = {},
	WA,
	GA;
function Mwe({
	recordClsStandaloneSpans: e,
	recordLcpStandaloneSpans: t,
	client: n,
}) {
	let r = FA();
	if (r && sE()) {
		r.mark && Wk.performance.mark(`sentry-tracing-init`);
		let i = t ? Owe(n) : t === !1 ? Lwe() : void 0,
			a = e ? Ewe(n) : e === !1 ? Iwe() : void 0,
			o = Rwe(),
			s = zwe();
		return () => {
			o(), s(), i?.(), a?.();
		};
	}
	return () => void 0;
}
function Nwe() {
	wA(`longtask`, ({ entries: e }) => {
		let t = bD();
		if (!t) return;
		let { op: n, start_timestamp: r } = aD(t);
		for (let i of e) {
			let e = IA(sE() + i.startTime),
				a = IA(i.duration);
			(n === `navigation` && r && e < r) ||
				NA(t, e, e + a, {
					name: `Main UI thread blocked`,
					op: `ui.long-task`,
					attributes: { [jE]: `auto.ui.browser.metrics` },
				});
		}
	});
}
function Pwe() {
	new PerformanceObserver((e) => {
		let t = bD();
		if (t)
			for (let n of e.getEntries()) {
				if (!n.scripts[0]) continue;
				let e = IA(sE() + n.startTime),
					{ start_timestamp: r, op: i } = aD(t);
				if (i === `navigation` && r && e < r) continue;
				let a = IA(n.duration),
					o = { [jE]: `auto.ui.browser.metrics` },
					{
						invoker: s,
						invokerType: c,
						sourceURL: l,
						sourceFunctionName: u,
						sourceCharPosition: d,
					} = n.scripts[0];
				(o[`browser.script.invoker`] = s),
					(o[`browser.script.invoker_type`] = c),
					l && (o[`code.filepath`] = l),
					u && (o[`code.function`] = u),
					d !== -1 && (o[`browser.script.source_char_position`] = d),
					NA(t, e, e + a, {
						name: `Main UI thread blocked`,
						op: `ui.long-animation-frame`,
						attributes: o,
					});
			}
	}).observe({ type: `long-animation-frame`, buffered: !0 });
}
function Fwe() {
	wA(`event`, ({ entries: e }) => {
		let t = bD();
		if (t) {
			for (let n of e)
				if (n.name === `click`) {
					let e = IA(sE() + n.startTime),
						r = IA(n.duration),
						i = {
							name: jA(n.target),
							op: `ui.interaction.${n.name}`,
							startTime: e,
							attributes: { [jE]: `auto.ui.browser.metrics` },
						},
						a = jk(n.target);
					a && (i.attributes[`ui.component_name`] = a), NA(t, e, e + r, i);
				}
		}
	});
}
function Iwe() {
	return xA(({ metric: e }) => {
		let t = e.entries[e.entries.length - 1];
		t && ((UA.cls = { value: e.value, unit: `` }), (GA = t));
	}, !0);
}
function Lwe() {
	return SA(({ metric: e }) => {
		let t = e.entries[e.entries.length - 1];
		!t ||
			!zA(e.value) ||
			((UA.lcp = { value: e.value, unit: `millisecond` }), (WA = t));
	}, !0);
}
function Rwe() {
	return hwe(({ metric: e }) => {
		e.entries[e.entries.length - 1] &&
			(UA.ttfb = { value: e.value, unit: `millisecond` });
	});
}
function zwe() {
	return wA(`paint`, ({ entries: e }) => {
		let t = $k();
		for (let n of e) {
			let e = n.startTime < t.firstHiddenTime;
			n.name === `first-paint` &&
				e &&
				(UA.fp = { value: n.startTime, unit: `millisecond` }),
				n.name === `first-contentful-paint` &&
					e &&
					(UA.fcp = { value: n.startTime, unit: `millisecond` });
		}
	});
}
function Bwe(e, t) {
	let n = FA(),
		r = sE();
	if (!n?.getEntries || !r) return;
	let {
			spanStreamingEnabled: i,
			ignorePerformanceApiSpans: a,
			ignoreResourceSpans: o,
		} = t,
		s = IA(r),
		c = n.getEntries(),
		{ op: l, start_timestamp: u } = aD(e);
	c.slice(HA).forEach((t) => {
		let n = IA(t.startTime),
			r = IA(Math.max(0, t.duration));
		if (!(l === `navigation` && u && s + n < u))
			switch (t.entryType) {
				case `navigation`:
					Gwe(e, t, s);
					break;
				case `mark`:
				case `paint`:
				case `measure`:
					Uwe(e, t, n, r, s, a);
					break;
				case `resource`:
					Jwe(e, t, t.name, n, r, s, o);
					break;
			}
	}),
		(HA = Math.max(c.length - 1, 0)),
		Ywe(e, i);
}
function Vwe(e, t) {
	let n = sE();
	if (!FA()?.getEntries || !n) {
		KA();
		return;
	}
	let {
			spanStreamingEnabled: r,
			recordClsOnPageloadSpan: i,
			recordLcpOnPageloadSpan: a,
		} = t,
		o = IA(n);
	if (aD(e).op === `pageload`) {
		if ((Qwe(UA), r)) {
			let t = (t, n, r) => {
				let i = r ?? `browser.web_vital.${t}.value`;
				e.setAttribute(i, n),
					Uk &&
						$w.log(
							`Setting web vital attribute`,
							{ [i]: n },
							`on pageload span`,
						);
			};
			[`ttfb`, `fp`, `fcp`].forEach((e) => {
				UA[e] && t(e, UA[e].value);
			}),
				UA[`ttfb.requestTime`] &&
					t(
						`ttfb.requestTime`,
						UA[`ttfb.requestTime`].value,
						`browser.web_vital.ttfb.request_time`,
					);
		} else
			i || delete UA.cls,
				a || delete UA.lcp,
				Object.entries(UA).forEach(([t, n]) => {
					HD(t, n.value, n.unit, e);
				}),
				Xwe(e, t);
		e.setAttribute(
			r ? `browser.performance.time_origin` : `performance.timeOrigin`,
			o,
		),
			e.setAttribute(
				r
					? `browser.performance.navigation.activation_start`
					: `performance.activationStart`,
				qk(),
			);
	}
	KA();
}
function KA() {
	(WA = void 0), (GA = void 0), (UA = {});
}
function Hwe(e) {
	if (e?.entryType === `measure`)
		try {
			return e.detail.devtools.track === `Components ⚛`;
		} catch {
			return;
		}
}
function Uwe(e, t, n, r, i, a) {
	if (Hwe(t) || ([`mark`, `measure`].includes(t.entryType) && YT(t.name, a)))
		return;
	let o = Kk(!1),
		s = IA(o ? o.requestStart : 0),
		c = i + Math.max(n, s),
		l = i + n,
		u = l + r,
		d = { [jE]: `auto.resource.browser.metrics` };
	c !== l &&
		((d[`sentry.browser.measure_happened_before_request`] = !0),
		(d[`sentry.browser.measure_start_time`] = c)),
		Wwe(d, t),
		c <= u && NA(e, c, u, { name: t.name, op: t.entryType, attributes: d });
}
function Wwe(e, t) {
	try {
		let n = t.detail;
		if (!n) return;
		if (typeof n == `object`) {
			for (let [t, r] of Object.entries(n))
				if (r && wT(r)) e[`sentry.browser.measure.detail.${t}`] = r;
				else if (r !== void 0)
					try {
						e[`sentry.browser.measure.detail.${t}`] = JSON.stringify(r);
					} catch {}
			return;
		}
		if (wT(n)) {
			e[`sentry.browser.measure.detail`] = n;
			return;
		}
		try {
			e[`sentry.browser.measure.detail`] = JSON.stringify(n);
		} catch {}
	} catch {}
}
function Gwe(e, t, n) {
	[
		`unloadEvent`,
		`redirect`,
		`domContentLoadedEvent`,
		`loadEvent`,
		`connect`,
	].forEach((r) => {
		qA(e, t, r, n);
	}),
		qA(e, t, `secureConnection`, n, `TLS/SSL`),
		qA(e, t, `fetch`, n, `cache`),
		qA(e, t, `domainLookup`, n, `DNS`),
		qwe(e, t, n);
}
function qA(e, t, n, r, i = n) {
	let a = t[Kwe(n)],
		o = t[`${n}Start`];
	!o ||
		!a ||
		NA(e, r + IA(o), r + IA(a), {
			op: `browser.${i}`,
			name: t.name,
			attributes: {
				[jE]: `auto.ui.browser.metrics`,
				...(n === `redirect` && t.redirectCount != null
					? { "http.redirect_count": t.redirectCount }
					: {}),
			},
		});
}
function Kwe(e) {
	return e === `secureConnection`
		? `connectEnd`
		: e === `fetch`
			? `domainLookupStart`
			: `${e}End`;
}
function qwe(e, t, n) {
	let r = n + IA(t.requestStart),
		i = n + IA(t.responseEnd),
		a = n + IA(t.responseStart);
	t.responseEnd &&
		(NA(e, r, i, {
			op: `browser.request`,
			name: t.name,
			attributes: { [jE]: `auto.ui.browser.metrics` },
		}),
		NA(e, a, i, {
			op: `browser.response`,
			name: t.name,
			attributes: { [jE]: `auto.ui.browser.metrics` },
		}));
}
function Jwe(e, t, n, r, i, a, o) {
	if (t.initiatorType === `xmlhttprequest` || t.initiatorType === `fetch`)
		return;
	let s = t.initiatorType ? `resource.${t.initiatorType}` : `resource.other`;
	if (o?.includes(s)) return;
	let c = { [jE]: `auto.resource.browser.metrics` },
		l = nk(n);
	l.protocol && (c[`url.scheme`] = l.protocol.split(`:`).pop()),
		l.host && (c[`server.address`] = l.host),
		(c[`url.same_origin`] = n.includes(Wk.location.origin)),
		(c[Ebe] = n),
		Zwe(t, c, [
			[`responseStatus`, `http.response.status_code`],
			[`transferSize`, `http.response_transfer_size`],
			[`encodedBodySize`, `http.response_content_length`],
			[`decodedBodySize`, `http.decoded_response_content_length`],
			[`renderBlockingStatus`, `resource.render_blocking_status`],
			[`deliveryType`, `http.response_delivery_type`],
		]);
	let u = { ...c, ...VA(t) },
		d = a + r;
	NA(e, d, d + i, {
		name: n.replace(Wk.location.origin, ``),
		op: s,
		attributes: u,
	});
}
function Ywe(e, t) {
	let n = Wk.navigator;
	if (!n) return;
	let r = n.connection;
	r &&
		(r.effectiveType &&
			e.setAttribute(
				t ? `network.connection.effective_type` : `effectiveConnectionType`,
				r.effectiveType,
			),
		r.type &&
			e.setAttribute(t ? `network.connection.type` : `connectionType`, r.type),
		MA(r.rtt) &&
			(t
				? e.setAttribute(`network.connection.rtt`, r.rtt)
				: aD(e).op === `pageload` &&
					HD(`connection.rtt`, r.rtt, `millisecond`))),
		MA(n.deviceMemory) &&
			(t
				? e.setAttribute(`device.memory.estimated_capacity`, n.deviceMemory)
				: e.setAttribute(`deviceMemory`, `${n.deviceMemory} GB`)),
		MA(n.hardwareConcurrency) &&
			(t
				? e.setAttribute(`device.processor_count`, n.hardwareConcurrency)
				: e.setAttribute(`hardwareConcurrency`, String(n.hardwareConcurrency)));
}
function Xwe(e, t) {
	WA &&
		t.recordLcpOnPageloadSpan &&
		(WA.element && e.setAttribute(`lcp.element`, jA(WA.element)),
		WA.id && e.setAttribute(`lcp.id`, WA.id),
		WA.url && e.setAttribute(`lcp.url`, WA.url.trim().slice(0, 200)),
		WA.loadTime != null && e.setAttribute(`lcp.loadTime`, WA.loadTime),
		WA.renderTime != null && e.setAttribute(`lcp.renderTime`, WA.renderTime),
		e.setAttribute(`lcp.size`, WA.size)),
		GA?.sources &&
			t.recordClsOnPageloadSpan &&
			GA.sources.forEach((t, n) =>
				e.setAttribute(`cls.source.${n + 1}`, jA(t.node)),
			);
}
function Zwe(e, t, n) {
	n.forEach(([n, r]) => {
		let i = e[n];
		i != null &&
			((typeof i == `number` && i < jwe) || typeof i == `string`) &&
			(t[r] = i);
	});
}
function Qwe(e) {
	let t = Kk(!1);
	if (!t) return;
	let { responseStart: n, requestStart: r } = t;
	r <= n && (e[`ttfb.requestTime`] = { value: n - r, unit: `millisecond` });
}
var JA = [],
	YA = new Map(),
	XA = new Map();
function $we() {
	if (FA() && sE()) {
		let e = eTe();
		return () => {
			e();
		};
	}
	return () => void 0;
}
var ZA = {
	click: `click`,
	pointerdown: `click`,
	pointerup: `click`,
	mousedown: `click`,
	mouseup: `click`,
	touchstart: `click`,
	touchend: `click`,
	mouseover: `hover`,
	mouseout: `hover`,
	mouseenter: `hover`,
	mouseleave: `hover`,
	pointerover: `hover`,
	pointerout: `hover`,
	pointerenter: `hover`,
	pointerleave: `hover`,
	dragstart: `drag`,
	dragend: `drag`,
	drag: `drag`,
	dragenter: `drag`,
	dragleave: `drag`,
	dragover: `drag`,
	drop: `drag`,
	keydown: `press`,
	keyup: `press`,
	keypress: `press`,
	input: `press`,
};
function eTe() {
	return CA(tTe);
}
var tTe = ({ metric: e }) => {
	if (e.value == null) return;
	let t = IA(e.value);
	if (t > 60) return;
	let n = e.entries.find((t) => t.duration === e.value && ZA[t.name]);
	if (!n) return;
	let { interactionId: r } = n,
		i = ZA[n.name],
		a = IA(sE() + n.startTime),
		o = bD(),
		s = o ? vD(o) : void 0,
		c = r == null ? void 0 : YA.get(r),
		l = c?.span || s,
		u = l ? aD(l).description : TE().getScopeData().transactionName,
		d = PA({
			name: c?.elementName || jA(n.target),
			transaction: u,
			attributes: {
				[jE]: `auto.http.browser.inp`,
				[AE]: `ui.interaction.${i}`,
				[LE]: n.duration,
			},
			startTime: a,
		});
	d &&
		(d.addEvent(`inp`, { [NE]: `millisecond`, [PE]: e.value }), d.end(a + t));
};
function nTe(e) {
	return e == null ? void 0 : YA.get(e);
}
function rTe() {
	let e = Object.keys(ZA);
	jO() &&
		e.forEach((e) => {
			Wk.addEventListener(e, t, { capture: !0, passive: !0 });
		});
	function t(e) {
		let t = e.target;
		if (!t) return;
		let n = jA(t),
			r = Math.round(e.timeStamp);
		if ((XA.set(r, n), XA.size > 50)) {
			let e = XA.keys().next().value;
			e !== void 0 && XA.delete(e);
		}
	}
	function n(e) {
		let t = Math.round(e.startTime),
			n = XA.get(t);
		if (!n)
			for (let e = -5; e <= 5; e++) {
				let r = XA.get(t + e);
				if (r) {
					n = r;
					break;
				}
			}
		return n || `<unknown>`;
	}
	let r = ({ entries: e }) => {
		let t = bD(),
			r = t && vD(t);
		e.forEach((e) => {
			if (!xwe(e)) return;
			let t = e.interactionId;
			if (t == null || YA.has(t)) return;
			let i = e.target ? jA(e.target) : n(e);
			if (JA.length > 10) {
				let e = JA.shift();
				YA.delete(e);
			}
			JA.push(t), YA.set(t, { span: r, elementName: i });
		});
	};
	wA(`event`, r), wA(`first-input`, r);
}
function QA(e) {
	let {
			name: t,
			op: n,
			origin: r,
			metricName: i,
			value: a,
			attributes: o,
			parentSpan: s,
			reportEvent: c,
			startTime: l,
			endTime: u,
		} = e,
		d = TE().getScopeData().transactionName,
		f = {
			[jE]: r,
			[AE]: n,
			[LE]: 0,
			[`browser.web_vital.${i}.value`]: a,
			"sentry.transaction": d,
			"user_agent.original": Wk.navigator?.userAgent,
			...o,
		};
	s &&
		oD(s).attributes?.[`sentry.op`] === `pageload` &&
		(f[`sentry.pageload.span_id`] = s.spanContext().spanId),
		c && (f[`browser.web_vital.${i}.report_event`] = c);
	let p = XD({ name: t, attributes: f, startTime: l, parentSpan: s });
	p && p.end(u ?? l);
}
function iTe(e) {
	let t = 0,
		n;
	if (!LA(`largest-contentful-paint`)) return;
	let r = SA(({ metric: e }) => {
		let r = e.entries[e.entries.length - 1];
		!r || !zA(e.value) || ((t = e.value), (n = r));
	}, !0);
	RA(e, (e, i, a) => {
		aTe(t, n, a, e), r();
	});
}
function aTe(e, t, n, r) {
	if (!zA(e)) return;
	Uk && $w.log(`Sending LCP span (${e})`);
	let i = sE() || 0,
		a = IA(i),
		o = IA(i + (t?.startTime || 0)),
		s = t ? jA(t.element) : `Largest contentful paint`,
		c = {};
	t?.element && (c[`browser.web_vital.lcp.element`] = jA(t.element)),
		t?.id && (c[`browser.web_vital.lcp.id`] = t.id),
		t?.url && (c[`browser.web_vital.lcp.url`] = t.url),
		t?.loadTime != null && (c[`browser.web_vital.lcp.load_time`] = t.loadTime),
		t?.renderTime != null &&
			(c[`browser.web_vital.lcp.render_time`] = t.renderTime),
		t?.size != null && (c[`browser.web_vital.lcp.size`] = t.size),
		QA({
			name: s,
			op: `ui.webvital.lcp`,
			origin: `auto.http.browser.lcp`,
			metricName: `lcp`,
			value: e,
			attributes: c,
			parentSpan: n,
			reportEvent: r,
			startTime: a,
			endTime: o,
		});
}
function oTe(e) {
	let t = 0,
		n;
	if (!LA(`layout-shift`)) return;
	let r = xA(({ metric: e }) => {
		let r = e.entries[e.entries.length - 1];
		r && ((t = e.value), (n = r));
	}, !0);
	RA(e, (e, i, a) => {
		sTe(t, n, a, e), r();
	});
}
function sTe(e, t, n, r) {
	Uk && $w.log(`Sending CLS span (${e})`);
	let i = t ? IA((sE() || 0) + t.startTime) : aE(),
		a = t ? jA(t.sources[0]?.node) : `Layout shift`,
		o = {};
	t?.sources &&
		t.sources.forEach((e, t) => {
			o[`browser.web_vital.cls.source.${t + 1}`] = jA(e.node);
		}),
		QA({
			name: a,
			op: `ui.webvital.cls`,
			origin: `auto.http.browser.cls`,
			metricName: `cls`,
			value: e,
			attributes: o,
			parentSpan: n,
			reportEvent: r,
			startTime: i,
		});
}
function cTe() {
	!FA() ||
		!sE() ||
		CA(({ metric: e }) => {
			if (e.value == null || IA(e.value) > 60) return;
			let t = e.entries.find((t) => t.duration === e.value && ZA[t.name]);
			t && lTe(e.value, t);
		});
}
function lTe(e, t) {
	Uk && $w.log(`Sending INP span (${e})`);
	let n = IA(sE() + t.startTime),
		r = IA(e),
		i = ZA[t.name],
		a = nTe(t.interactionId),
		o = bD(),
		s = o ? vD(o) : void 0,
		c = a?.span || s,
		l = c ? oD(c).name : TE().getScopeData().transactionName;
	QA({
		name: a?.elementName || jA(t.target),
		op: `ui.interaction.${i}`,
		origin: `auto.http.browser.inp`,
		metricName: `inp`,
		value: e,
		attributes: { [LE]: t.duration, "sentry.transaction": l },
		startTime: n,
		endTime: n + r,
		parentSpan: c,
	});
}
var uTe = 1e3,
	$A,
	ej,
	tj;
function dTe(e) {
	uT(`dom`, e), dT(`dom`, fTe);
}
function fTe() {
	if (!Wk.document) return;
	let e = fT.bind(null, `dom`),
		t = nj(e, !0);
	Wk.document.addEventListener(`click`, t, !1),
		Wk.document.addEventListener(`keypress`, t, !1),
		[`EventTarget`, `Node`].forEach((t) => {
			let n = Wk[t]?.prototype;
			n?.hasOwnProperty?.(`addEventListener`) &&
				(AT(n, `addEventListener`, function (t) {
					return function (n, r, i) {
						if (n === `click` || n == `keypress`)
							try {
								let r = (this.__sentry_instrumentation_handlers__ =
										this.__sentry_instrumentation_handlers__ || {}),
									a = (r[n] = r[n] || { refCount: 0 });
								if (!a.handler) {
									let r = nj(e);
									(a.handler = r), t.call(this, n, r, i);
								}
								a.refCount++;
							} catch {}
						return t.call(this, n, r, i);
					};
				}),
				AT(n, `removeEventListener`, function (e) {
					return function (t, n, r) {
						if (t === `click` || t == `keypress`)
							try {
								let n = this.__sentry_instrumentation_handlers__ || {},
									i = n[t];
								i &&
									(i.refCount--,
									i.refCount <= 0 &&
										(e.call(this, t, i.handler, r),
										(i.handler = void 0),
										delete n[t]),
									Object.keys(n).length === 0 &&
										delete this.__sentry_instrumentation_handlers__);
							} catch {}
						return e.call(this, t, n, r);
					};
				}));
		});
}
function pTe(e) {
	if (e.type !== ej) return !1;
	try {
		if (!e.target || e.target._sentryId !== tj) return !1;
	} catch {}
	return !0;
}
function mTe(e, t) {
	return e === `keypress`
		? t?.tagName
			? !(
					t.tagName === `INPUT` ||
					t.tagName === `TEXTAREA` ||
					t.isContentEditable
				)
			: !0
		: !1;
}
function nj(e, t = !1) {
	return (n) => {
		if (!n || n._sentryCaptured) return;
		let r = hTe(n);
		if (mTe(n.type, r)) return;
		jT(n, `_sentryCaptured`, !0), r && !r._sentryId && jT(r, `_sentryId`, ZT());
		let i = n.type === `keypress` ? `input` : n.type;
		pTe(n) ||
			(e({ event: n, name: i, global: t }),
			(ej = n.type),
			(tj = r ? r._sentryId : void 0)),
			clearTimeout($A),
			($A = Wk.setTimeout(() => {
				(tj = void 0), (ej = void 0);
			}, uTe));
	};
}
function hTe(e) {
	try {
		return e.target;
	} catch {
		return null;
	}
}
var rj;
function ij(e) {
	let t = `history`;
	uT(t, e), dT(t, gTe);
}
function gTe() {
	if (
		(Wk.addEventListener(`popstate`, () => {
			let e = Wk.location.href,
				t = rj;
			(rj = e), t !== e && fT(`history`, { from: t, to: e });
		}),
		!ECe())
	)
		return;
	function e(e) {
		return function (...t) {
			let n = t.length > 2 ? t[2] : void 0;
			if (n) {
				let r = rj,
					i = _Te(String(n));
				if (((rj = i), r === i)) return e.apply(this, t);
				fT(`history`, { from: r, to: i });
			}
			return e.apply(this, t);
		};
	}
	AT(Wk.history, `pushState`, e), AT(Wk.history, `replaceState`, e);
}
function _Te(e) {
	try {
		return new URL(e, Wk.location.origin).toString();
	} catch {
		return e;
	}
}
var aj = {};
function vTe(e) {
	let t = aj[e];
	if (t) return t;
	let n = Wk[e];
	if (wk(n)) return (aj[e] = n.bind(Wk));
	let r = Wk.document;
	if (r && typeof r.createElement == `function`)
		try {
			let t = r.createElement(`iframe`);
			(t.hidden = !0), r.head.appendChild(t);
			let i = t.contentWindow;
			i?.[e] && (n = i[e]), r.head.removeChild(t);
		} catch (t) {
			Uk &&
				$w.warn(
					`Could not create sandbox iframe for ${e} check, bailing to window.${e}: `,
					t,
				);
		}
	return n && (aj[e] = n.bind(Wk));
}
function yTe(e) {
	aj[e] = void 0;
}
var oj = `__sentry_xhr_v3__`;
function sj(e) {
	uT(`xhr`, e), dT(`xhr`, bTe);
}
function bTe() {
	if (!Wk.XMLHttpRequest) return;
	let e = XMLHttpRequest.prototype;
	(e.open = new Proxy(e.open, {
		apply(e, t, n) {
			let r = Error(),
				i = aE() * 1e3,
				a = ST(n[0]) ? n[0].toUpperCase() : void 0,
				o = xTe(n[1]);
			if (!a || !o) return e.apply(t, n);
			(t[oj] = { method: a, url: o, request_headers: {} }),
				a === `POST` &&
					o.match(/sentry_key/) &&
					(t.__sentry_own_request__ = !0);
			let s = () => {
				let e = t[oj];
				if (e && t.readyState === 4) {
					try {
						e.status_code = t.status;
					} catch {}
					fT(`xhr`, {
						endTimestamp: aE() * 1e3,
						startTimestamp: i,
						xhr: t,
						virtualError: r,
					});
				}
			};
			return (
				`onreadystatechange` in t && typeof t.onreadystatechange == `function`
					? (t.onreadystatechange = new Proxy(t.onreadystatechange, {
							apply(e, t, n) {
								return s(), e.apply(t, n);
							},
						}))
					: t.addEventListener(`readystatechange`, s),
				(t.setRequestHeader = new Proxy(t.setRequestHeader, {
					apply(e, t, n) {
						let [r, i] = n,
							a = t[oj];
						return (
							a && ST(r) && ST(i) && (a.request_headers[r.toLowerCase()] = i),
							e.apply(t, n)
						);
					},
				})),
				e.apply(t, n)
			);
		},
	})),
		(e.send = new Proxy(e.send, {
			apply(e, t, n) {
				let r = t[oj];
				return r
					? (n[0] !== void 0 && (r.body = n[0]),
						fT(`xhr`, { startTimestamp: aE() * 1e3, xhr: t }),
						e.apply(t, n))
					: e.apply(t, n);
			},
		}));
}
function xTe(e) {
	if (ST(e)) return e;
	try {
		return e.toString();
	} catch {}
}
function STe(e) {
	let t;
	try {
		t = e.getAllResponseHeaders();
	} catch (t) {
		return Uk && $w.error(t, `Failed to get xhr response headers`, e), {};
	}
	return t
		? t
				.split(`\r
`)
				.reduce((e, t) => {
					let [n, r] = t.split(`: `);
					return r && (e[n.toLowerCase()] = r), e;
				}, {})
		: {};
}
function CTe(e) {
	if (typeof Element > `u`) return !1;
	try {
		return e instanceof Element;
	} catch {
		return !1;
	}
}
var wTe = 40;
function TTe(e, t = vTe(`fetch`)) {
	let n = 0,
		r = 0;
	async function i(i) {
		let a = i.body.length;
		(n += a), r++;
		let o = {
			body: i.body,
			method: `POST`,
			referrerPolicy: `strict-origin`,
			headers: e.headers,
			keepalive: n <= 6e4 && r < 15,
			...e.fetchOptions,
		};
		try {
			let n = await t(e.url, o);
			return {
				statusCode: n.status,
				headers: {
					"x-sentry-rate-limits": n.headers.get(`X-Sentry-Rate-Limits`),
					"retry-after": n.headers.get(`Retry-After`),
				},
			};
		} catch (e) {
			throw (yTe(`fetch`), e);
		} finally {
			(n -= a), r--;
		}
	}
	return DSe(e, i, IO(e.bufferSize || wTe));
}
var cj = typeof __SENTRY_DEBUG__ > `u` || __SENTRY_DEBUG__,
	ETe = 30,
	DTe = 50;
function lj(e, t, n, r) {
	let i = { filename: e, function: t === `<anonymous>` ? `?` : t, in_app: !0 };
	return n !== void 0 && (i.lineno = n), r !== void 0 && (i.colno = r), i;
}
var OTe = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
	kTe =
		/^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
	ATe = /\((\S*)(?::(\d+))(?::(\d+))\)/,
	jTe = /at (.+?) ?\(data:(.+?),/,
	MTe = [
		ETe,
		(e) => {
			let t = e.match(jTe);
			if (t) return { filename: `<data:${t[2]}>`, function: t[1] };
			let n = OTe.exec(e);
			if (n) {
				let [, e, t, r] = n;
				return lj(e, `?`, +t, +r);
			}
			let r = kTe.exec(e);
			if (r) {
				if (r[2]?.indexOf(`eval`) === 0) {
					let e = ATe.exec(r[2]);
					e && ((r[2] = e[1]), (r[3] = e[2]), (r[4] = e[3]));
				}
				let [e, t] = uj(r[1] || `?`, r[2]);
				return lj(t, e, r[3] ? +r[3] : void 0, r[4] ? +r[4] : void 0);
			}
		},
	],
	NTe =
		/^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
	PTe = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
	FTe = rT(MTe, [
		DTe,
		(e) => {
			let t = NTe.exec(e);
			if (t) {
				if (t[3] && t[3].indexOf(` > eval`) > -1) {
					let e = PTe.exec(t[3]);
					e &&
						((t[1] = t[1] || `eval`),
						(t[3] = e[1]),
						(t[4] = e[2]),
						(t[5] = ``));
				}
				let e = t[3],
					n = t[1] || `?`;
				return (
					([n, e] = uj(n, e)),
					lj(e, n, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0)
				);
			}
		},
	]),
	uj = (e, t) => {
		let n = e.indexOf(`safari-extension`) !== -1,
			r = e.indexOf(`safari-web-extension`) !== -1;
		return n || r
			? [
					e.indexOf(`@`) === -1 ? `?` : e.split(`@`)[0],
					n ? `safari-extension:${t}` : `safari-web-extension:${t}`,
				]
			: [e, t];
	},
	dj = 1024,
	ITe = `Breadcrumbs`,
	LTe = AO((e = {}) => {
		let t = {
			console: !0,
			dom: !0,
			fetch: !0,
			history: !0,
			sentry: !0,
			xhr: !0,
			...e,
		};
		return {
			name: ITe,
			setup(e) {
				t.console && lCe(BTe(e)),
					t.dom && dTe(zTe(e, t.dom)),
					t.xhr && sj(VTe(e)),
					t.fetch && Tk(HTe(e)),
					t.history && ij(UTe(e)),
					t.sentry && e.on(`beforeSendEvent`, RTe(e));
			},
		};
	});
function RTe(e) {
	return function (t) {
		OE() === e &&
			ok(
				{
					category: `sentry.${t.type === `transaction` ? `transaction` : `event`}`,
					event_id: t.event_id,
					level: t.level,
					message: $T(t),
				},
				{ event: t },
			);
	};
}
function zTe(e, t) {
	return function (n) {
		if (OE() !== e) return;
		let r,
			i,
			a = typeof t == `object` ? t.serializeAttribute : void 0,
			o =
				typeof t == `object` && typeof t.maxStringLength == `number`
					? t.maxStringLength
					: void 0;
		o &&
			o > dj &&
			(cj &&
				$w.warn(
					`\`dom.maxStringLength\` cannot exceed ${dj}, but a value of ${o} was configured. Sentry will use ${dj} instead.`,
				),
			(o = dj)),
			typeof a == `string` && (a = [a]);
		try {
			let e = n.event,
				t = WTe(e) ? e.target : e;
			(r = jA(t, { keyAttrs: a, maxStringLength: o })), (i = jk(t));
		} catch {
			r = `<unknown>`;
		}
		if (r.length === 0) return;
		let s = { category: `ui.${n.name}`, message: r };
		i && (s.data = { "ui.component_name": i }),
			ok(s, { event: n.event, name: n.name, global: n.global });
	};
}
function BTe(e) {
	return function (t) {
		if (OE() !== e) return;
		let n = {
			category: `console`,
			data: { arguments: t.args, logger: `console` },
			level: dCe(t.level),
			message: qT(t.args, ` `),
		};
		if (t.level === `assert`)
			if (t.args[0] === !1)
				(n.message = `Assertion failed: ${qT(t.args.slice(1), ` `) || `console.assert`}`),
					(n.data.arguments = t.args.slice(1));
			else return;
		ok(n, { input: t.args, level: t.level });
	};
}
function VTe(e) {
	return function (t) {
		if (OE() !== e) return;
		let { startTimestamp: n, endTimestamp: r } = t,
			i = t.xhr[oj];
		if (!n || !r || !i) return;
		let { method: a, url: o, status_code: s, body: c } = i,
			l = { method: a, url: o, status_code: s },
			u = { xhr: t.xhr, input: c, startTimestamp: n, endTimestamp: r },
			d = { category: `xhr`, data: l, type: `http`, level: Sk(s) };
		e.emit(`beforeOutgoingRequestBreadcrumb`, d, u), ok(d, u);
	};
}
function HTe(e) {
	return function (t) {
		if (OE() !== e) return;
		let { startTimestamp: n, endTimestamp: r } = t;
		if (
			r &&
			!(t.fetchData.url.match(/sentry_key/) && t.fetchData.method === `POST`)
		)
			if (t.error) {
				let i = {
						data: t.error,
						input: t.args,
						startTimestamp: n,
						endTimestamp: r,
					},
					a = {
						category: `fetch`,
						data: t.fetchData,
						level: `error`,
						type: `http`,
					};
				e.emit(`beforeOutgoingRequestBreadcrumb`, a, i), ok(a, i);
			} else {
				let i = t.response,
					a = { ...t.fetchData, status_code: i?.status },
					o = {
						input: t.args,
						response: i,
						startTimestamp: n,
						endTimestamp: r,
					},
					s = {
						category: `fetch`,
						data: a,
						type: `http`,
						level: Sk(a.status_code),
					};
				e.emit(`beforeOutgoingRequestBreadcrumb`, s, o), ok(s, o);
			}
	};
}
function UTe(e) {
	return function (t) {
		if (OE() !== e) return;
		let n = t.from,
			r = t.to,
			i = nk(Mk.location.href),
			a = n ? nk(n) : void 0,
			o = nk(r);
		a?.path || (a = i),
			i.protocol === o.protocol && i.host === o.host && (r = o.relative),
			i.protocol === a.protocol && i.host === a.host && (n = a.relative),
			ok({ category: `navigation`, data: { from: n, to: r } });
	};
}
function WTe(e) {
	return !!e && !!e.target;
}
var GTe =
		`EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload`.split(
			`,`,
		),
	KTe = `BrowserApiErrors`,
	qTe = AO((e = {}) => {
		let t = {
			XMLHttpRequest: !0,
			eventTarget: !0,
			requestAnimationFrame: !0,
			setInterval: !0,
			setTimeout: !0,
			unregisterOriginalCallbacks: !1,
			...e,
		};
		return {
			name: KTe,
			setupOnce() {
				t.setTimeout && AT(Mk, `setTimeout`, fj),
					t.setInterval && AT(Mk, `setInterval`, fj),
					t.requestAnimationFrame && AT(Mk, `requestAnimationFrame`, JTe),
					t.XMLHttpRequest &&
						`XMLHttpRequest` in Mk &&
						AT(XMLHttpRequest.prototype, `send`, YTe);
				let e = t.eventTarget;
				e && (Array.isArray(e) ? e : GTe).forEach((e) => XTe(e, t));
			},
		};
	});
function fj(e) {
	return function (...t) {
		let n = t[0];
		return (
			(t[0] = Fk(n, {
				mechanism: {
					handled: !1,
					type: `auto.browser.browserapierrors.${oT(e)}`,
				},
			})),
			e.apply(this, t)
		);
	};
}
function JTe(e) {
	return function (t) {
		return e.apply(this, [
			Fk(t, {
				mechanism: {
					data: { handler: oT(e) },
					handled: !1,
					type: `auto.browser.browserapierrors.requestAnimationFrame`,
				},
			}),
		]);
	};
}
function YTe(e) {
	return function (...t) {
		let n = this;
		return (
			[`onload`, `onerror`, `onprogress`, `onreadystatechange`].forEach((e) => {
				e in n &&
					typeof n[e] == `function` &&
					AT(n, e, function (t) {
						let n = {
								mechanism: {
									data: { handler: oT(t) },
									handled: !1,
									type: `auto.browser.browserapierrors.xhr.${e}`,
								},
							},
							r = NT(t);
						return r && (n.mechanism.data.handler = oT(r)), Fk(t, n);
					});
			}),
			e.apply(this, t)
		);
	};
}
function XTe(e, t) {
	let n = Mk[e]?.prototype;
	n?.hasOwnProperty?.(`addEventListener`) &&
		(AT(n, `addEventListener`, function (n) {
			return function (r, i, a) {
				try {
					ZTe(i) &&
						(i.handleEvent = Fk(i.handleEvent, {
							mechanism: {
								data: { handler: oT(i), target: e },
								handled: !1,
								type: `auto.browser.browserapierrors.handleEvent`,
							},
						}));
				} catch {}
				return (
					t.unregisterOriginalCallbacks && QTe(this, r, i),
					n.apply(this, [
						r,
						Fk(i, {
							mechanism: {
								data: { handler: oT(i), target: e },
								handled: !1,
								type: `auto.browser.browserapierrors.addEventListener`,
							},
						}),
						a,
					])
				);
			};
		}),
		AT(n, `removeEventListener`, function (e) {
			return function (t, n, r) {
				try {
					if (Object.prototype.hasOwnProperty.call(n, `__sentry_wrapped__`)) {
						let i = n.__sentry_wrapped__;
						i && e.call(this, t, i, r);
					}
				} catch {}
				return e.call(this, t, n, r);
			};
		}));
}
function ZTe(e) {
	return typeof e.handleEvent == `function`;
}
function QTe(e, t, n) {
	e &&
		typeof e == `object` &&
		`removeEventListener` in e &&
		typeof e.removeEventListener == `function` &&
		e.removeEventListener(t, n);
}
var $Te = AO((e = {}) => {
		let t = e.lifecycle ?? `route`;
		return {
			name: `BrowserSession`,
			setupOnce() {
				if (Mk.document === void 0) {
					cj &&
						$w.warn(
							"Using the `browserSessionIntegration` in non-browser environments is not supported.",
						);
					return;
				}
				xO({ ignoreDuration: !0 });
				let e = !1;
				pA(() => {
					e ||= (wO(), !0);
				});
				let n = EE(),
					r = n.getUser();
				n.addScopeListener((t) => {
					let n = t.getUser();
					(r?.id !== n?.id || r?.ip_address !== n?.ip_address) &&
						((r = n), e && wO());
				}),
					t === `route` &&
						ij(({ from: t, to: n }) => {
							t !== n && (xO({ ignoreDuration: !0 }), wO(), (e = !0));
						});
			},
		};
	}),
	eEe = `CultureContext`,
	tEe = AO(() => ({
		name: eEe,
		preprocessEvent(e) {
			let t = pj();
			t &&
				(e.contexts = {
					...e.contexts,
					culture: { ...t, ...e.contexts?.culture },
				});
		},
		processSegmentSpan(e) {
			let t = pj();
			t &&
				oO(e, {
					"culture.locale": t.locale,
					"culture.timezone": t.timezone,
					"culture.calendar": t.calendar,
				});
		},
	}));
function pj() {
	try {
		let e = Mk.Intl;
		if (!e) return;
		let t = e.DateTimeFormat().resolvedOptions();
		return { locale: t.locale, timezone: t.timeZone, calendar: t.calendar };
	} catch {
		return;
	}
}
var nEe = `GlobalHandlers`,
	rEe = AO((e = {}) => {
		let t = { onerror: !0, onunhandledrejection: !0, ...e };
		return {
			name: nEe,
			setupOnce() {
				Error.stackTraceLimit = 50;
			},
			setup(e) {
				t.onerror && (iEe(e), mj(`onerror`)),
					t.onunhandledrejection && (aEe(e), mj(`onunhandledrejection`));
			},
		};
	});
function iEe(e) {
	mT((t) => {
		let { stackParser: n, attachStacktrace: r } = hj();
		if (OE() !== e || Pk()) return;
		let { msg: i, url: a, line: o, column: s, error: c } = t,
			l = cEe(Vk(n, c || i, void 0, r, !1), a, o, s);
		(l.level = `error`),
			bO(l, {
				originalException: c,
				mechanism: {
					handled: !1,
					type: `auto.browser.global_handlers.onerror`,
				},
			});
	});
}
function aEe(e) {
	gT((t) => {
		let { stackParser: n, attachStacktrace: r } = hj();
		if (OE() !== e || Pk()) return;
		let i = oEe(t),
			a = wT(i) ? sEe(i) : Vk(n, i, void 0, r, !0);
		(a.level = `error`),
			bO(a, {
				originalException: i,
				mechanism: {
					handled: !1,
					type: `auto.browser.global_handlers.onunhandledrejection`,
				},
			});
	});
}
function oEe(e) {
	if (wT(e)) return e;
	try {
		if (`reason` in e) return e.reason;
		if (`detail` in e && `reason` in e.detail) return e.detail.reason;
	} catch {}
	return e;
}
function sEe(e) {
	return {
		exception: {
			values: [
				{
					type: `UnhandledRejection`,
					value: `Non-Error promise rejection captured with value: ${String(e)}`,
				},
			],
		},
	};
}
function cEe(e, t, n, r) {
	let i = (e.exception = e.exception || {}),
		a = (i.values = i.values || []),
		o = (a[0] = a[0] || {}),
		s = (o.stacktrace = o.stacktrace || {}),
		c = (s.frames = s.frames || []);
	return (
		c.length === 0 &&
			c.push({
				colno: r,
				lineno: n,
				filename: lEe(t) ?? Ak(),
				function: `?`,
				in_app: !0,
			}),
		e
	);
}
function mj(e) {
	cj && $w.log(`Global Handler attached: ${e}`);
}
function hj() {
	return OE()?.getOptions() || { stackParser: () => [], attachStacktrace: !1 };
}
function lEe(e) {
	if (!(!ST(e) || e.length === 0))
		return e.startsWith(`data:`) ? `<${rk(e, !1)}>` : e;
}
var uEe = AO(() => ({
		name: `HttpContext`,
		preprocessEvent(e) {
			if (!Mk.navigator && !Mk.location && !Mk.document) return;
			let t = Ik(),
				n = { ...t.headers, ...e.request?.headers };
			e.request = { ...t, ...e.request, headers: n };
		},
		processSegmentSpan(e) {
			let t = e.attributes?.[AE];
			if (!Mk.navigator && !Mk.location && !Mk.document) return;
			let n = Ik();
			oO(e, {
				"url.full": t === `http.client` ? void 0 : n.url,
				"http.request.header.user_agent": n.headers[`User-Agent`],
				"http.request.header.referer": n.headers.Referer,
			});
		},
	})),
	dEe = `cause`,
	fEe = 5,
	pEe = `LinkedErrors`,
	mEe = AO((e = {}) => {
		let t = e.limit || fEe,
			n = e.key || dEe;
		return {
			name: pEe,
			preprocessEvent(e, r, i) {
				sCe(Lk, i.getOptions().stackParser, n, t, e, r);
			},
		};
	}),
	hEe = /^HTML(\w*)Element$/;
function gj(e) {
	if (typeof window < `u` && e === window) return `[Window]`;
	if (typeof document < `u` && e === document) return `[Document]`;
	if (CTe(e)) {
		let t = gEe(e);
		if (hEe.test(t)) return `[HTMLElement: ${jA(e)}]`;
	}
}
function gEe(e) {
	let t = Object.getPrototypeOf(e);
	return t?.constructor ? t.constructor.name : `null prototype`;
}
function _Ee() {
	return vEe()
		? (cj &&
				Yw(() => {
					console.error(
						`[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/`,
					);
				}),
			!0)
		: !1;
}
function vEe() {
	if (Mk.window === void 0) return !1;
	let e = Mk;
	if (e.nw || !(e.chrome || e.browser)?.runtime?.id) return !1;
	let t = Ak();
	return !(
		Mk === Mk.top &&
		/^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(
			t,
		)
	);
}
function yEe(e) {
	return [
		$Se(),
		YSe(),
		vCe(),
		qTe(),
		LTe(),
		rEe(),
		mEe(),
		pCe(),
		uEe(),
		tEe(),
		$Te(),
	];
}
function bEe(e = {}) {
	let t = !e.skipBrowserExtensionCheck && _Ee(),
		n = e.defaultIntegrations == null ? yEe() : e.defaultIntegrations,
		r = {
			...e,
			enabled: t ? !1 : e.enabled,
			stackParser: Rye(e.stackParser || FTe),
			integrations: sSe({
				integrations: e.integrations,
				defaultIntegrations: n,
			}),
			transport: e.transport || TTe,
		};
	return VT(gj), BSe(KCe, r);
}
function _j(e = {}) {
	let t = Mk.document,
		n = t?.head || t?.body;
	if (!n) {
		cj && $w.error(`[showReportDialog] Global document not defined`);
		return;
	}
	let r = TE(),
		i = OE()?.getDsn();
	if (!i) {
		cj && $w.error(`[showReportDialog] DSN not configured`);
		return;
	}
	let a = {
			...e,
			user: { ...r.getUser(), ...e.user },
			eventId: e.eventId || eSe(),
		},
		o = Mk.document.createElement(`script`);
	(o.async = !0), (o.crossOrigin = `anonymous`), (o.src = aSe(i, a));
	let { onLoad: s, onClose: c } = a;
	if ((s && (o.onload = s), c)) {
		let e = (t) => {
			if (t.data === `__sentry_reportdialog_closed__`)
				try {
					c();
				} finally {
					Mk.removeEventListener(`message`, e);
				}
		};
		Mk.addEventListener(`message`, e);
	}
	n.appendChild(o);
}
function xEe(e) {
	return e.split(`,`).some((e) => e.trim().startsWith(`sentry-`));
}
function vj(e) {
	try {
		return new URL(e, Mk.location.origin).href;
	} catch {
		return;
	}
}
function SEe(e) {
	return (
		e.entryType === `resource` &&
		`initiatorType` in e &&
		typeof e.nextHopProtocol == `string` &&
		(e.initiatorType === `fetch` || e.initiatorType === `xmlhttprequest`)
	);
}
function yj(e) {
	try {
		return new Headers(e);
	} catch {
		return;
	}
}
var bj = {
	traceFetch: !0,
	traceXHR: !0,
	enableHTTPTimings: !0,
	trackFetchStreamPerformance: !1,
};
function CEe(e, t) {
	let {
			traceFetch: n,
			traceXHR: r,
			shouldCreateSpanForRequest: i,
			enableHTTPTimings: a,
			tracePropagationTargets: o,
			onRequestSpanStart: s,
			onRequestSpanEnd: c,
		} = { ...bj, ...t },
		l = typeof i == `function` ? i : (e) => !0,
		u = (e) => TEe(e, o),
		d = {},
		f = e.getOptions().propagateTraceparent;
	n &&
		Tk((t) => {
			let n = yCe(t, l, u, d, { propagateTraceparent: f, onRequestSpanEnd: c });
			if (n) {
				let r = vj(t.fetchData.url),
					i = r ? nk(r).host : void 0,
					o = r ? rk(r) : void 0;
				n.setAttributes({ "http.url": o, "url.full": o, "server.address": i }),
					a && xj(n, e),
					s?.(n, { headers: t.headers });
			}
		}),
		r &&
			sj((t) => {
				let n = EEe(t, l, u, d, f, c);
				n &&
					(a && xj(n, e),
					s?.(n, { headers: yj(t.xhr.__sentry_xhr_v3__?.request_headers) }));
			});
}
var wEe = 300;
function xj(e, t) {
	let { url: n } = aD(e).data;
	if (!n || typeof n != `string`) return;
	let r = () => void setTimeout(i);
	if (GD(t)) {
		let t = e.end.bind(e);
		e.end = (e) => {
			let n = e ?? aE(),
				a = !1,
				o = () => {
					a || ((a = !0), setTimeout(i), t(n), clearTimeout(s));
				};
			r = o;
			let s = setTimeout(o, wEe);
		};
	}
	let i = wA(`resource`, ({ entries: t }) => {
		t.forEach((t) => {
			SEe(t) && t.name.endsWith(n) && (e.setAttributes(VA(t)), r());
		});
	});
}
function TEe(e, t) {
	let n = Ak();
	if (n) {
		let r, i;
		try {
			(r = new URL(e, n)), (i = new URL(n).origin);
		} catch {
			return !1;
		}
		let a = r.origin === i;
		return t ? YT(r.toString(), t) || (a && YT(r.pathname, t)) : a;
	} else {
		let n = !!e.match(/^\/(?!\/)/);
		return t ? YT(e, t) : n;
	}
}
function EEe(e, t, n, r, i, a) {
	let o = e.xhr,
		s = o?.[oj];
	if (!o || o.__sentry_own_request__ || !s) return;
	let { url: c, method: l } = s,
		u = CD() && t(c);
	if (e.endTimestamp) {
		let t = o.__sentry_xhr_span_id__;
		if (!t) return;
		let n = r[t];
		n &&
			(u &&
				s.status_code !== void 0 &&
				(RE(n, s.status_code),
				n.end(),
				a?.(n, { headers: yj(STe(o)), error: e.error })),
			delete r[t]);
		return;
	}
	let d = vj(c),
		f = nk(d || c),
		p = d ? rk(d) : void 0,
		m = rk(USe(c)),
		h = OE(),
		g = !!bD() || (!!h && GD(h)),
		_ =
			u && g
				? XD({
						name: `${l} ${m}`,
						attributes: {
							url: rk(c),
							type: `xhr`,
							"http.method": l,
							"http.url": p,
							"url.full": p,
							"server.address": f?.host,
							[jE]: `auto.http.browser`,
							[AE]: `http.client`,
							...(f?.search && { "http.query": f?.search }),
							...(f?.hash && { "http.fragment": f?.hash }),
						},
					})
				: new DD();
	return (
		u && !g && h?.recordDroppedEvent(`no_parent_span`, `span`),
		(o.__sentry_xhr_span_id__ = _.spanContext().spanId),
		(r[o.__sentry_xhr_span_id__] = _),
		n(c) && DEe(o, CD() && g ? _ : void 0, i),
		h && h.emit(`beforeOutgoingRequestSpan`, _, e),
		_
	);
}
function DEe(e, t, n) {
	let {
		"sentry-trace": r,
		baggage: i,
		traceparent: a,
	} = ak({ span: t, propagateTraceparent: n });
	r && OEe(e, r, i, a);
}
function OEe(e, t, n, r) {
	let i = e.__sentry_xhr_v3__?.request_headers;
	if (!(i?.[`sentry-trace`] || !e.setRequestHeader))
		try {
			if (
				(e.setRequestHeader(`sentry-trace`, t),
				r && !i?.traceparent && e.setRequestHeader(`traceparent`, r),
				n)
			) {
				let t = i?.baggage;
				(!t || !xEe(t)) && e.setRequestHeader(`baggage`, n);
			}
		} catch {}
}
var Sj = new WeakMap(),
	Cj = new WeakMap(),
	kEe = 9e4,
	AEe = [
		`text/event-stream`,
		`application/x-ndjson`,
		`application/stream+json`,
	],
	jEe = AO(() => ({
		name: `FetchStreamPerformance`,
		setup() {
			kCe((e) => {
				if (e.response) {
					let t = Sj.get(e.response);
					if (t && e.endTimestamp) {
						t.end(e.endTimestamp);
						let n = Cj.get(e.response);
						n && clearTimeout(n);
					}
				}
			}),
				Tk((e) => {
					if (e.endTimestamp && e.response) {
						let t = e.response.headers?.get(`content-type`) || ``;
						if (
							e.response.headers?.get(`content-length`) ||
							!AEe.some((e) => t.startsWith(e))
						)
							return;
						let n = e.fetchData?.url || ``,
							r = e.fetchData?.method || `GET`,
							i = ek(n),
							a = XD({
								name: `${r} ${n.startsWith(`data:`) ? rk(n) : i ? tk(i) : n}`,
								startTime: e.endTimestamp,
								attributes: {
									url: rk(n),
									"http.method": r,
									type: `fetch`,
									[AE]: `http.client.stream`,
									[jE]: `auto.http.browser.stream`,
								},
							});
						Sj.set(e.response, a);
						let o = setTimeout(() => {
							a.isRecording() && a.end();
						}, kEe);
						Cj.set(e.response, o);
					}
				});
		},
	})),
	MEe = `WebVitals`,
	NEe = AO((e = {}) => {
		let t = new Set(e.ignore ?? []);
		return {
			name: MEe,
			setup(n) {
				let r = GD(n),
					{ enableStandaloneClsSpans: i, enableStandaloneLcpSpans: a } =
						e._experiments ?? {},
					o = r || t.has(`cls`) ? void 0 : i || !1,
					s = r || t.has(`lcp`) ? void 0 : a || !1,
					c = Mwe({
						recordClsStandaloneSpans: o,
						recordLcpStandaloneSpans: s,
						client: n,
					}),
					l = new WeakSet();
				n.on(`afterStartPageLoadSpan`, (e) => {
					l.add(e);
				}),
					n.on(`spanEnd`, (e) => {
						l.delete(e) &&
							(c(),
							Vwe(e, {
								recordClsOnPageloadSpan: o === !1,
								recordLcpOnPageloadSpan: s === !1,
								spanStreamingEnabled: r,
							}));
					}),
					r
						? (t.has(`lcp`) || iTe(n),
							t.has(`cls`) || oTe(n),
							t.has(`inp`) || cTe())
						: t.has(`inp`) || $we();
			},
			afterAllSetup() {
				t.has(`inp`) || rTe();
			},
		};
	});
function PEe() {
	Mk.document
		? Mk.document.addEventListener(`visibilitychange`, () => {
				let e = bD();
				if (!e) return;
				let t = vD(e);
				if (Mk.document.hidden && t) {
					let e = `cancelled`,
						{ op: n, status: r } = aD(t);
					cj &&
						$w.log(
							`[Tracing] Transaction: ${e} -> since tab moved to the background, op: ${n}`,
						),
						r || t.setStatus({ code: 2, message: e }),
						t.setAttribute(`sentry.cancellation_reason`, `document.hidden`),
						t.end();
				}
			})
		: cj &&
			$w.warn(
				`[Tracing] Could not set up background tab detection due to lack of global document`,
			);
}
var wj = `sentry_previous_trace`,
	FEe = `sentry.previous_trace`;
function IEe(e, { linkPreviousTrace: t, consistentTraceSampling: n }) {
	let r = t === `session-storage`,
		i = r ? zEe() : void 0;
	e.on(`spanStart`, (e) => {
		if (vD(e) !== e) return;
		let t = TE().getPropagationContext();
		(i = LEe(i, e, t)), r && REe(i);
	});
	let a = !0;
	n &&
		e.on(`beforeSampling`, (e) => {
			if (!i) return;
			let t = TE(),
				n = t.getPropagationContext();
			if (a && n.parentSpanId) {
				a = !1;
				return;
			}
			t.setPropagationContext({
				...n,
				dsc: {
					...n.dsc,
					sample_rate: String(i.sampleRate),
					sampled: String(Tj(i.spanContext)),
				},
				sampleRand: i.sampleRand,
			}),
				(e.parentSampled = Tj(i.spanContext)),
				(e.parentSampleRate = i.sampleRate),
				(e.spanAttributes = { ...e.spanAttributes, [Tbe]: i.sampleRate });
		});
}
