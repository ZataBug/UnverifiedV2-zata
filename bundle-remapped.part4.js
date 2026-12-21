var THe = {
		protocol: 5,
		Encoder: class {
			encode = (e) => (
				(e.t = e.type),
				(e.d = e.data),
				delete e.type,
				delete e.nsp,
				delete e.data,
				e.t === XB.EVENT &&
					e.d[1] &&
					e.d[1].toBinary &&
					((e.d[1] = e.d[1].toBinary()), (e.d[0] = dJ.nameToId[e.d[0]])),
				[zLe(e)]
			);
		},
		Decoder: class extends QLe {
			worker = null;
			inlineQueue = [];
			inlineProcessing = !1;
			decodeFailures = 0;
			decodeFailuresReported = 0;
			recoveryRequested = !1;
			inlinePrimeCtx = Yq(!X.plainFrames);
			constructor() {
				super(),
					oHe((e) =>
						this.worker?.postMessage({ type: `frameDict`, enabled: e }),
					),
					X.useDecodeWorker && this.spawnWorker();
			}
			spawnWorker() {
				try {
					(this.worker = new Worker(
						new URL(
							`/assets/NetworkDecodeWorker-CeeN3MXo.js`,
							`` + import.meta.url,
						),
						{ type: `module` },
					)),
						this.worker.postMessage({
							type: `codec`,
							seed: fJ,
							permVersion: dJ.permVersion,
							plainFrames: X.plainFrames,
						}),
						(this.worker.onmessage = (e) => {
							let { packets: t, error: n, context: r } = e.data ?? {};
							if (n) {
								this.onDecodeFailure(
									r ? new Wq(r, Error(String(n))) : Error(String(n)),
								);
								return;
							}
							for (let e of t) X.netSim.ZLLNMPTB(() => this.emit(`decoded`, e));
						}),
						(this.worker.onerror = (e) => {
							S.error(`NetworkDecodeWorker crashed; decoding inline`, e),
								(this.worker = null),
								(this.workerBroken = !0),
								cJ();
						});
				} catch (e) {
					S.error(`NetworkDecodeWorker init failed; decoding inline`, e),
						(this.worker = null),
						(this.workerBroken = !0);
				}
			}
			workerBroken = !1;
			destroy() {
				this.worker?.terminate(),
					(this.worker = null),
					(this.inlineQueue.length = 0),
					(this.inlinePrimeCtx = Yq(!X.plainFrames));
			}
			add = async (e) => {
				if (
					(!this.worker &&
						!this.workerBroken &&
						X.useDecodeWorker &&
						this.spawnWorker(),
					this.worker)
				)
					try {
						let t = e.slice(0);
						this.worker.postMessage(
							{ buffer: t, useJsBrotli: Q.isDiscordActivity || !1 },
							[t],
						);
						return;
					} catch (e) {
						S.error(`decode worker post failed; decoding inline`, e),
							this.worker?.terminate(),
							(this.worker = null),
							(this.workerBroken = !0),
							cJ();
					}
				this.inlineQueue.push(e.slice(0)), this.pumpInline();
			};
			async pumpInline() {
				if (!this.inlineProcessing) {
					this.inlineProcessing = !0;
					try {
						for (; this.inlineQueue.length > 0; ) {
							let e = this.inlineQueue.shift();
							try {
								let t = 0,
									n = 0,
									r = await rHe(
										e,
										Q.isDiscordActivity || !1,
										{
											shouldProfile: (e) =>
												e === `CPacketChunkData` && oW.running,
											beginPhase: (e) => {
												n = e ? oW.heapBytes() : 0;
											},
											onDecompress: (e, r, i) => {
												(t = r),
													i &&
														oW.recordEvent(
															`chunk.brotli`,
															r,
															oW.heapBytes() - n,
														);
											},
											onParse: (e, r, i) => {
												i &&
													oW.recordEvent(`chunk.proto`, r, oW.heapBytes() - n),
													$?.resourceMonitor?.recordPacketDecode(e, t, r);
											},
										},
										dJ.idToPacket,
										iHe(),
										this.inlinePrimeCtx,
									);
								for (let e of r)
									X.netSim.ZLLNMPTB(() => this.emit(`decoded`, e));
							} catch (e) {
								this.onDecodeFailure(e);
							}
						}
					} finally {
						this.inlineProcessing = !1;
					}
				}
			}
			onDecodeFailure(e) {
				this.decodeFailures++, S.error(`ClientDecoder.add`, e);
				let t = e instanceof Wq ? e.context : void 0;
				this.decodeFailuresReported < bHe &&
					(this.decodeFailuresReported++,
					vO(e, {
						tags: {
							decode_path: t?.path ?? `unknown`,
							decode_packet:
								t?.packetName ?? (t ? `id=${t.wireId}` : `unknown`),
							brotli_wasm: String(t?.brotliWasm ?? Uq()),
							decode_host:
								typeof window < `u` ? window.location.hostname : `unknown`,
						},
						extra: { ...(t ?? {}), decodeFailures: this.decodeFailures },
					}));
				let n = t?.resyncNeeded === !0;
				!this.recoveryRequested &&
					(n || this.decodeFailures >= xHe) &&
					((this.recoveryRequested = !0),
					S.warn(
						n
							? `frame-encode desync detected; forcing one reconnect to restart the frame chain`
							: `decode failures cascading (${this.decodeFailures}); forcing one reconnect to resync`,
					),
					SHe());
			}
		},
	},
	X = class e {
		static socket;
		static id;
		static disconnectMessage = null;
		static netSim = new lHe();
		static useDecodeWorker = (() => {
			try {
				let e = localStorage.getItem(`netDecodeWorker`);
				if (e === `1`) return !0;
				if (e === `0`) return !1;
			} catch {}
			return !0;
		})();
		static serverBaseUrl = ``;
		static setUrl(t, n) {
			(this.serverBaseUrl = /^[a-z]+:\/\//i.test(t)
				? t
				: `${window.location.protocol}//${t}`),
				(fJ = wHe());
			let r = CHe();
			(dJ = oze(fJ, r)),
				iJ(!1),
				sJ(!1),
				aHe(!e.plainFrames),
				(this.socket = rW(t, {
					transports: [`websocket`],
					autoConnect: !1,
					forceNew: !0,
					closeOnBeforeunload: !1,
					auth: {
						permSeed: fJ,
						permVersion: r,
						clientVersion: it,
						frameDictHash: bM.byteLength > 0 && !e.plainFrames ? eOe : void 0,
						framePrime: bM.byteLength > 0 && !e.plainFrames ? !0 : void 0,
						frameStream: bM.byteLength > 0 && !e.plainFrames ? !0 : void 0,
					},
					parser: THe,
					reconnection: !0,
					reconnectionAttempts: 4,
					reconnectionDelay: 5e3,
					reconnectionDelayMax: 3e4,
					timeout: 5e3,
					randomizationFactor: 0,
					path: n || `/socket.io`,
				}));
		}
		static connect() {
			this.socket.on(`disconnect`, () => uJ.drop()),
				this.socket.on(`connect`, () => {
					(e.id = this.socket.id), iJ(!1), sJ(!1);
				}),
				sHe(() => {
					S.warn(
						`primed decode context lost; forcing reconnect to restart the frame chain`,
					),
						this.forceResync(`prime_context_lost`);
				}),
				(pJ = () => this.forceResync(`decode_failure`)),
				this.socket.connect();
		}
		static plainFrames = !1;
		static forcedResyncHandler = null;
		static forceResync(e) {
			if (this.forcedResyncHandler) {
				this.forcedResyncHandler(e);
				return;
			}
			this.socket.disconnect(), this.socket.connect();
		}
		static disconnect(e) {
			if (((this.disconnectMessage = e), this.netSim.flush(), !this.socket)) {
				S.error(`CSocket.disconnect: socket is null`);
				return;
			}
			this.socket.disconnect();
		}
		static once(e, t) {
			this.socket.once(e, t);
		}
		static on(e, t) {
			let n = !0,
				r = (...e) => {
					try {
						t.apply(null, e);
					} catch (e) {
						if (n) throw ((n = !1), e);
					}
				},
				i =
					typeof e == `string` && e.startsWith(`CPacket`)
						? (...t) => {
								uJ.active && !uJ.exempt(e, t[0]?.id)
									? uJ.enqueue(() => r(...t))
									: r(...t);
							}
						: r;
			this.socket.on(e, i);
		}
		static sendPacket(e) {
			let t = e.constructor.typeName;
			this.netSim.ZLLNMPTB(() => {
				this.socket?.emit(t, e);
			}, `send`);
		}
	},
	mJ = new (class {
		lastSentSlot = -1;
		isHittingBlock = !1;
		eZZoaQrCImopryYIMaZ() {
			if (Z.isSpectatingOtherPlayer()) return;
			let e = Z.inventory.currentItem;
			e !== this.lastSentSlot &&
				((this.lastSentSlot = e), X.sendPacket(new FH({ slot: e })));
		}
		pFZXWPUaXNirl() {
			return this.isHittingBlock;
		}
		sendEnchantPacket(e, t) {
			X.sendPacket(new HH({ windowId: e, button: t }));
		}
		sendRenamePacket(e, t) {
			X.sendPacket(new XH({ windowId: e, name: t }));
		}
	})(),
	EHe = 80,
	hJ = new rr(),
	gJ = new E(),
	_J = new rr(),
	DHe = new rr(new E(0, 0, 0), new E(0, 0, 0)),
	OHe = new E(),
	kHe = new E(),
	vJ = new (class {
		prevBlock = void 0;
		lastBreakSoundPlay = 0;
		key = { leftClick: 0 };
		rightClick = !1;
		rightClickInitial = !1;
		leftHeld = !1;
		leftClickInitial = !1;
		weaponCooldown = 0;
		burstRemaining = 0;
		burstGap = 0;
		scopeToggled = !1;
		scopeHeartbeat = 0;
		objectMouseOver = new Gf(Wf.MISS, null, null, null, null);
		hoverKey = ``;
		lastHoverKeyAt = 0;
		rightClickDelayTimer;
		currBreakingLocation;
		constructor() {
			hc(this, { objectMouseOver: !1 });
		}
		reset() {
			this.key.leftClick = 0;
		}
		hYpBAEfWdWglEZQUylZdq() {
			return Z.abilities.creative ? 5 : 4.5;
		}
		crosshairOverride = 0;
		withCrosshair(e) {
			this.crosshairOverride++;
			try {
				return e();
			} finally {
				this.crosshairOverride--;
			}
		}
		leftClick(e) {
			if (e)
				(this.key.leftClick = 0),
					(this.currBreakingLocation = null),
					(this.leftHeld = !1),
					(this.leftClickInitial = !1);
			else if ((uz(), Q.isActive() || Q.isMobile)) {
				if (this.heldWeapon()) {
					(this.leftHeld = !0),
						(this.leftClickInitial = !0),
						this.tryFireWeapon();
					return;
				}
				this.lKTFYwQzkBcmqOG();
				let t = this.punch();
				Z.abilities.creative && !e && !t && this.mine(!0);
			}
		}
		heldWeapon() {
			let e = Z.inventory.getCurrentItem();
			return e?.item ? e.item.getWeaponConfig() : null;
		}
		countCarried(e) {
			let t = 0;
			for (let n of Z.inventory.main) n?.item?.name === e && (t += n.stackSize);
			return t;
		}
		tryFireWeapon() {
			if (!$.inGame() || $.info.menus.isOpen(`inventory`)) return;
			let e = this.heldWeapon();
			if (!(!e || this.weaponCooldown > 0 || this.burstRemaining > 0)) {
				if (e.ammo && !Z.abilities.creative && this.countCarried(e.ammo) < 1) {
					this.leftClickInitial &&
						((this.leftClickInitial = !1), kt.play(`random.click`, 1, 1.6));
					return;
				}
				(this.weaponCooldown = Math.max(1, e.fireRateTicks ?? 5)),
					this.fireRound(e, this.leftClickInitial),
					(this.leftClickInitial = !1),
					(e.burst ?? 1) > 1 &&
						((this.burstRemaining = (e.burst ?? 1) - 1),
						(this.burstGap = e.burstGapTicks ?? 2));
			}
		}
		fireRound(e, t) {
			X.sendPacket(new ez({ initialPress: t, button: `left` })),
				OP.notifyFired(),
				(az.heat = Math.min(1, az.heat + (e.heatPerShot ?? 0.34))),
				(az.lastShotMs = performance.now());
			let n = e.fireSound;
			kt.play(n?.name ?? `random.explode`, n?.volume ?? 0.5, n?.pitch ?? 1.9);
			let r = Math.max(1, e.pellets ?? 1);
			for (let t = 0; t < r; t++) this.predictShot(e);
		}
		predictShot(e) {
			let t = e.projectile;
			if (!t || !pv(t)) return;
			let n = Z.getLook(),
				r = Math.hypot(n.x, n.z) || 1,
				i = -n.z / r,
				a = n.x / r,
				o = -a * n.y,
				s = a * n.x - i * n.z,
				c = i * n.y,
				l = e.muzzle ?? {},
				u = l.fwd ?? 1,
				d = l.right ?? 0.44,
				f = l.down ?? 0.25,
				p = e.speed ?? 3,
				m = Z.pos,
				h = m.y + Z.getEyeHeight(),
				g = m.x + n.x * u + i * d,
				_ = h - f + n.y * u,
				v = m.z + n.z * u + a * d,
				y = Kf(new E(m.x, h, m.z), new E(g, _, v), !1, !0, !1, $.world);
			if (y?.hitVec != null && y.typeOfHit === Wf.BLOCK) {
				let e = y.hitVec.x,
					t = y.hitVec.y,
					r = y.hitVec.z;
				(g = e - n.x * 0.05), (_ = t - n.y * 0.05), (v = r - n.z * 0.05);
			}
			let b = OP.recoilAimOffset(),
				ee = az.reticleSpread * 0.006,
				te = () => (Math.random() * 2 - 1) * ee,
				ne = te() - b.yaw,
				re = te() + b.pitch,
				x = n.x + i * ne + o * re,
				ie = n.y + s * re,
				ae = n.z + a * ne + c * re,
				oe = Math.hypot(x, ie, ae) || 1;
			(x /= oe), (ie /= oe), (ae /= oe);
			let se = m.x + x * 32 - g,
				ce = h + ie * 32 - _,
				le = m.z + ae * 32 - v,
				ue = Math.hypot(se, ce, le) || 1,
				de = new _v($.world, Z, t);
			(de.predicted = !0),
				(de.id = this.nextPredictedId--),
				de.setPosition(new E(g, _, v)),
				de.zglSjsbYWwM((se / ue) * p, (ce / ue) * p, (le / ue) * p),
				HL.addLocalEntity(de);
		}
		nextPredictedId = -1e6;
		DsOVCcAvwmq(e) {
			e || (Q.isActive() && this.zoQvsmiMx());
		}
		rightClickMouse(e = !1) {
			if (
				!$.inGame() ||
				$.info.menus.isOpen(`inventory`) ||
				this.tryOpenSpectateMenu()
			)
				return;
			this.rightClickDelayTimer = 4;
			let t = this.resolveUseHand(),
				n = Z.getHeldItem(t);
			if (((Z.pendingUseHand = t), this.objectMouseOver == null))
				throw Error(`ray trace result is null, this should not happen!`);
			let r = !0;
			if (
				this.objectMouseOver.typeOfHit === Wf.ENTITY &&
				this.objectMouseOver.entity
			)
				this.ftmrnZhBnvtpCcaSteSocNZpLtuJ(Z, this.objectMouseOver.entity) &&
					(r = !1);
			else if (this.objectMouseOver.typeOfHit === Wf.BLOCK) {
				let e = this.objectMouseOver,
					i = e.block;
				if ($.world.getBlockState(i).getBlock().material != R.air) {
					let a = n == null ? 0 : n.stackSize;
					if (
						(this.onPlayerRightClick(Z, $.world, n, i, e.side, e.hitVec, t) &&
							((r = !1), this.swingHand(t)),
						n == null)
					)
						return;
					if (n.stackSize == 0) {
						this.setHeldStack(Z, t, null);
						return;
					}
					if (n.stackSize != a || Z.abilities.creative) {
						let e = Z.getHeldItem(t);
						e && !e.item.equals(W.bow) && this.swingHand(t);
					}
				}
			}
			r &&
				this.gWMSpyYTMIx(Z, $.world, n, e, t) &&
				n != null &&
				this.swingHand(t),
				(Z.pendingUseHand = Dh.MAIN_HAND);
		}
		swingHand(e) {
			JR.swingArm(e), Z.QkHIUCWQVFdPos()?.swingArm?.(e);
		}
		hasRightClickUse(e) {
			if (e == null || e.stackSize <= 0) return !1;
			let t = e.item;
			return (
				t.isItemBlock() ||
				t.hasRightClick() ||
				t.getItemUseAction(e) !== Bu.NONE ||
				t.onItemUse !== Wu.prototype.onItemUse ||
				t.onItemRightClick !== Wu.prototype.onItemRightClick
			);
		}
		resolveUseHand() {
			let e = Z.getHeldItem(Dh.MAIN_HAND);
			return BFe(e, Z.getHeldItem(Dh.OFF_HAND), this.hasRightClickUse(e));
		}
		setHeldStack(e, t, n) {
			t === Dh.OFF_HAND
				? (e.inventory.offHand[0] = n)
				: (e.inventory.main[e.inventory.currentItem] = n);
		}
		onPlayerRightClick(e, t, n, r, i, a, o = Dh.MAIN_HAND) {
			mJ.eZZoaQrCImopryYIMaZ();
			let s = a.x - r.x,
				c = a.y - r.y,
				l = a.z - r.z;
			if (e.mode.isSpectator()) return !1;
			X.sendPacket(
				new $R({
					positionIn: r,
					side: i.toProto(),
					hitX: s,
					hitY: c,
					hitZ: l,
					hand: o,
				}),
			);
			let u = t.getBlockState(r),
				d = !1;
			if (
				(!e.sneak || e.getActiveItemStack() == null) &&
				u.getBlock().onBlockActivated(t, r, u, e, i, s, c, l)
			)
				(d = !0), (this.rightClick = !1);
			else if (
				n != null &&
				n.item.isItemBlock() &&
				!n.item.canPlaceBlockOnSide(t, r, i, e, n)
			)
				return !1;
			if (d) return !0;
			if (n == null) return !1;
			{
				let a = n.onItemUse(e, t, r, i, s, c, l);
				return a && n.item.isItemBlock() && (sz.markPlaced(), Vt.light()), a;
			}
		}
		gWMSpyYTMIx(e, t, n, r = !1, i = Dh.MAIN_HAND) {
			if (
				e.mode.isSpectator() ||
				(r && n != null && n.getItemUseAction() === Bu.BLOCK) ||
				(n != null && !e.tryStartItemUseCooldown(n.item))
			)
				return !1;
			mJ.eZZoaQrCImopryYIMaZ(),
				this.rightClickInitial &&
					this.heldWeapon()?.adsFov != null &&
					(this.scopeToggled = !this.scopeToggled);
			let a = this.rightClickInitial;
			if (
				((this.rightClickInitial = !1),
				X.sendPacket(new ez({ initialPress: a, button: `right`, hand: i })),
				n == null)
			)
				return !1;
			e.pendingUseHand = i;
			let o = n.stackSize,
				s = n.useItemRightClick(t, e);
			return !s || s.stackSize === 0
				? (this.setHeldStack(e, i, null), !0)
				: s.equals(n) || s.stackSize != o
					? !1
					: (this.setHeldStack(e, i, s), !0);
		}
		windowClick(e, t, n, r, i) {
			let a = i.openContainer.getNextTransactionID(i.inventory),
				o = i.openContainer.slotClick(t, n, r, i);
			return (
				X.sendPacket(
					new tz({
						windowId: e,
						slotId: t,
						button: n,
						mode: r,
						itemStack: o ? o.toProto() : U.PB_EMPTY,
						transactionId: a,
					}),
				),
				o
			);
		}
		onStoppedUsingItem(e) {
			mJ.eZZoaQrCImopryYIMaZ(),
				X.sendPacket(
					new nz({
						position: I.ORIGIN.toProto(),
						facing: F.DOWN.getIndex(),
						action: YR.RELEASE_USE_ITEM,
					}),
				),
				e.bjwVQXphZZJQh();
		}
		select() {
			if (Z.mode.isSpectator()) {
				Z.selectBox.visible = !1;
				return;
			}
			if (this.objectMouseOver && this.objectMouseOver.typeOfHit === Wf.BLOCK) {
				let e = 0.001,
					t = this.objectMouseOver.block,
					n = t.x,
					r = t.y,
					i = t.z,
					a = $.world.getBlockState(t),
					o = a.getBlock().getBoundingBox(a, $.world, t);
				if (
					(Z.selectBox.box.min.set(
						n + o.min.x - e,
						r + o.min.y - e,
						i + o.min.z - e,
					),
					Z.selectBox.box.max.set(
						n + o.max.x + e,
						r + o.max.y + e,
						i + o.max.z + e,
					),
					(Z.selectBox.visible = !0),
					Z.selectBox.updateMatrixWorld(),
					this.prevBlock &&
						!this.prevBlock.equals(new E(n, r, i)) &&
						this.key.leftClick)
				) {
					let e = I.fromVector(this.prevBlock);
					$.chunkRenderManager.chunkRenderWorkerManager.setDamagedBlock(e, -1),
						Z.mode.isSurvival() && (this.key.leftClick = Date.now()),
						(this.prevBlock = new E(n, r, i));
				}
			} else Z.selectBox && (Z.selectBox.visible = !1);
		}
		tryOpenSpectateMenu() {
			return $.info.spectating || !UFe(Z.inventory.getCurrentItem())
				? !1
				: ($.info.menus.open(`inventory`, oz.SPECTATE), EB(), !0);
		}
		punch() {
			if (this.tryOpenSpectateMenu() || this.heldWeapon()) return !1;
			if (!(Z.mode.isSpectator() || Z.isBlocking())) {
				if (
					((this.key.leftClick = Date.now()),
					JR.swingArm(),
					Z.trySpearLunge(),
					this.objectMouseOver && this.objectMouseOver.typeOfHit === Wf.BLOCK
						? X.sendPacket(new QR({ location: this.objectMouseOver.block }))
						: X.sendPacket(new QR({})),
					this.objectMouseOver.typeOfHit === Wf.ENTITY)
				) {
					let e = this.objectMouseOver.entity;
					return e ? (this.attackEntity(e), !0) : !1;
				}
				return !1;
			}
		}
		attackEntity(e) {
			mJ.eZZoaQrCImopryYIMaZ(),
				X.sendPacket(
					new rz({
						id: e.id,
						action: 1,
						hitVec: new lf({
							x: this.objectMouseOver.hitVec.x,
							y: this.objectMouseOver.hitVec.y,
							z: this.objectMouseOver.hitVec.z,
						}),
						yaw: Z.yaw,
						pitch: Z.pitch,
						sequence: Z.inputSequenceNumber,
					}),
				),
				ZP.noteLocalAttack(e.id, e.pos.x - Z.pos.x, e.pos.z - Z.pos.z),
				Z.attack(e),
				Vt.hit();
		}
		ftmrnZhBnvtpCcaSteSocNZpLtuJ(e, t) {
			return t
				? (mJ.eZZoaQrCImopryYIMaZ(),
					X.sendPacket(
						new rz({
							id: t.id,
							action: 0,
							hitVec: new lf({
								x: this.objectMouseOver.hitVec.x,
								y: this.objectMouseOver.hitVec.y,
								z: this.objectMouseOver.hitVec.z,
							}),
						}),
					),
					e.jMaGLVyvYafz(t))
				: !1;
		}
		ZhzICRYIXZPrzKPCbWQcfuXRMu(e) {
			for (let t = 0; t < 9; t++)
				if (Z.inventory.main[t] && Z.inventory.main[t].item.equals(e)) return t;
			for (let e = 0; e < 9; e++) if (!Z.inventory.main[e]) return e;
			return Z.inventory.currentItem;
		}
		getTargetedBlockCoords() {
			return this.objectMouseOver.typeOfHit === Wf.BLOCK
				? this.objectMouseOver.block
				: null;
		}
		getTargetedBlockState() {
			let e = this.getTargetedBlockCoords();
			return e ? $.world.getBlockState(e) : null;
		}
		AwYBXeFRYXQg(e, t, n) {
			let r = $.gameScene.camera;
			r.updateWorldMatrix(!0, !1), r.getWorldPosition(t);
			let i = ((mz.x - pP.rectLeft) / pP.rectWidth) * 2 - 1,
				a = -(((mz.y - pP.rectTop) / pP.rectHeight) * 2 - 1),
				o = kHe.set(i, a, 0.5).unproject(r).sub(t).normalize(),
				s = t.distanceTo(Z.ozXtBGKQa());
			n.copy(t).addScaledVector(o, e + s);
		}
		lKTFYwQzkBcmqOG() {
			if (!$.inGame() || Z.getHealth() < 0) return;
			let e = this.hYpBAEfWdWglEZQUylZdq(),
				t = null,
				n = Z.ozXtBGKQa(),
				r = Z.getLook(),
				i = n,
				a = n.clone().add(r.multiplyScalar(e)),
				o =
					Q.isMobile &&
					(this.crosshairOverride > 0 ||
						T.crosshairTargeting.value ||
						(Date.now() - CB.lastLook > 500 && CB.lookId == null));
			OP.enabled || o
				? (this.objectMouseOver = qf(Z, $.world, e))
				: ((i = OHe),
					this.AwYBXeFRYXQg(e, i, a),
					(this.objectMouseOver = Kf(i, a, !0, !1, !1, $.world)),
					this.objectMouseOver &&
						this.objectMouseOver.hitVec.distanceTo(n) > e &&
						(this.objectMouseOver = null));
			let s = e;
			this.objectMouseOver != null &&
				(s = this.objectMouseOver.hitVec.distanceTo(n));
			let c = null,
				l = $.world.entities,
				u = e,
				d = Z.inventory.getCurrentItem()?.item.getAttackReach() || 0,
				f = Z.abilities.creative ? e : Math.max(3, d),
				p = (e + 8) ** 2;
			for (let e of l.values()) {
				if (
					e.id == Z.id ||
					!e.canBeCollidedWith() ||
					(e.pos.distanceToSquared(n) > p &&
						(!e.mesh || e.mesh.position.distanceToSquared(n) > p))
				)
					continue;
				let r;
				e instanceof nI
					? (hJ.copy(e.getEntityBoundingBox()),
						gJ.copy(e.pos),
						e.setPosition(e.mesh.position),
						(r = _J.copy(e.getEntityBoundingBox())),
						e.boundingBox.copy(hJ),
						e.pos.copy(gJ),
						e.mode.isSpectator() && (r = DHe))
					: (r = _J.copy(e.getEntityBoundingBox()));
				let o = tp(r, i, a);
				if (r.containsPoint(n))
					u >= 0 && ((t = e), (c = o == null ? n : o.hitVec), (u = 0));
				else if (o != null) {
					let r = n.distanceTo(o.hitVec);
					if (r > f) continue;
					(r < u || u == 0) && ((t = e), (c = o.hitVec), (u = r));
				}
			}
			(u < s || this.objectMouseOver == null) &&
				(this.objectMouseOver = new Gf(Wf.ENTITY, c, null, null, t));
			let m = this.objectMouseOver,
				h = ``;
			if (m) {
				if (m.typeOfHit === Wf.BLOCK && m.block)
					h = `b:${m.block.x},${m.block.y},${m.block.z}`;
				else if (m.typeOfHit === Wf.ENTITY && m.entity) {
					let e = m.entity,
						t =
							typeof e.getHealth == `function`
								? Math.round(e.getHealth() * 10)
								: 0;
					h = `e:${m.entity.id}:${t}`;
				}
			}
			if (h !== this.hoverKey) {
				let e = Date.now();
				(h === `` || e - this.lastHoverKeyAt >= EHe) &&
					((this.lastHoverKeyAt = e), (this.hoverKey = h));
			}
		}
		zoQvsmiMx() {
			if (!Z.abilities.creative) {
				if (
					Z.isSpectatingOtherPlayer() ||
					this.objectMouseOver?.typeOfHit !== Wf.BLOCK
				)
					return;
				let e = this.getTargetedBlockState()?.getBlock();
				if (!e || e.isAir() || !e.hasItemForm()) return;
				let t = W.getItemByBlock(e);
				if (!t) return;
				for (let e = 0; e < 9; e++)
					if (Z.inventory.main[e]?.item === t) {
						(Z.inventory.currentItem = e), ($.info.selectedSlot = e);
						return;
					}
				return;
			}
			if (this.objectMouseOver.typeOfHit === Wf.ENTITY) {
				let e = this.getSpawnEggForEntity(this.objectMouseOver.entity);
				e && this.giveHotbarItem(e);
				return;
			}
			let e = this.getTargetedBlockState();
			if (!e) return;
			let t = e.getBlock(),
				n,
				r = null;
			if (t instanceof Wx) {
				n = W.getItemByName(`player_head`);
				let e = $.world.getTileEntity(this.getTargetedBlockCoords());
				e instanceof Yg && (r = { skinOwner: e.skinOwner });
			} else if (t instanceof Kx) {
				n = W.getItemByName(t.type + `_sign`);
				let e = $.world.getTileEntity(this.getTargetedBlockCoords());
				e instanceof t_ &&
					e.signText.some((e) => e) &&
					(r = { signText: [...e.signText] });
			} else {
				if (!t.hasItemForm()) return;
				n = W.getItemByBlock(t);
				let e = $.world.getTileEntity(this.getTargetedBlockCoords()),
					i = e ? rm(e) : null;
				if (i) {
					if ((i.Items.length > 0 && (r = { BlockEntityTag: i }), n)) {
						let e = this.giveHotbarItem(n, r, !0);
						X.sendPacket(
							new nz({
								action: YR.PICK_BLOCK,
								facing: XR.DOWN,
								position: this.getTargetedBlockCoords().toProto(),
								slot: e,
							}),
						);
					}
					return;
				}
			}
			n && this.giveHotbarItem(n, r);
		}
		getSpawnEggForEntity(e) {
			if (!e) return null;
			let t = Ry.REGISTRY.find((t) => e.constructor === t.ctor);
			if (!t) return null;
			for (let e of W.itemsIterator())
				if (e instanceof Hy && e.mobName === t.summonName) return e;
			return null;
		}
		giveHotbarItem(e, t = null, n = !1) {
			let r = this.ZhzICRYIXZPrzKPCbWQcfuXRMu(e),
				i = new U(e);
			return (
				t && (i.data = t),
				(Z.inventory.main[r] = i),
				(Z.inventory.currentItem = r),
				($.info.selectedSlot = r),
				n || X.sendPacket(Z.inventory.sendInventoryToServer()),
				r
			);
		}
		miningProgress() {
			if (
				!this.key.leftClick ||
				this.heldWeapon() ||
				Z.isBlocking() ||
				Z.mode.isSpectator() ||
				this.objectMouseOver.typeOfHit !== Wf.BLOCK
			)
				return null;
			let { x: e, y: t, z: n } = this.getTargetedBlockCoords(),
				r = new I(e, t, n),
				i = $.world.getBlockState(r).getBlock();
			if (i.isAir() || (t == 0 && i.equals(G.bedrock))) return null;
			let a = i.getPlayerRelativeBlockHardness(Z, i);
			if (!(a > 0)) return null;
			let o = (Math.ceil(1 / a) / 20) * 1e3;
			return (
				Z.mode.isCreative() && (o = 200),
				(0, N.clamp)((Date.now() - this.key.leftClick) / o, 0, 1)
			);
		}
		mine(e) {
			if (
				Q.isActive() &&
				!this.heldWeapon() &&
				!Z.isBlocking() &&
				!Z.mode.isSpectator() &&
				Z.canPlayerEdit() &&
				((e &&= Z.mode.isCreative()),
				this.objectMouseOver.typeOfHit === Wf.BLOCK)
			) {
				let { x: t, y: n, z: r } = this.getTargetedBlockCoords(),
					i = new I(t, n, r),
					a = Date.now() - this.key.leftClick,
					o = $.world.getBlockState(i),
					s = o.getBlock();
				if (s.isAir() || (n == 0 && s.equals(G.bedrock))) return;
				let c =
					(Math.ceil(1 / s.getPlayerRelativeBlockHardness(Z, s)) / 20) * 1e3;
				Z.mode.isCreative() && (c = 200),
					this.key.leftClick &&
						!this.currBreakingLocation?.equals(i) &&
						!Z.mode.isCreative() &&
						((this.currBreakingLocation = i),
						X.sendPacket(
							new ZR({ location: { x: t, y: n, z: r }, start: !0 }),
						));
				let l = a > c || e;
				if (this.key.leftClick && l) {
					$.chunkRenderManager.chunkRenderWorkerManager.setDamagedBlock(i, -1),
						(Z.selectBox.visible = !1),
						X.sendPacket(new ZR({ location: { x: t, y: n, z: r }, start: !1 })),
						(this.currBreakingLocation = null),
						sz.markBroke(),
						Vt.light(),
						$.serverInfo.worldType !== `ONEBLOCK` &&
							($.world.setAirXYZ(t, n, r),
							$.chunkRenderManager.chunkRenderQueue.enqueueHighPriority(
								Mm.fromCoords(t, r),
							));
					let e = s.sound;
					if (
						(e && kt.play(e.getBreakSound(), e.volume * 0.7, e.frequency),
						$.gameScene.effectRenderer.addBlockDestroyEffects(i, o, $.world),
						Z.mode.isSurvival())
					) {
						let e = Z.getActiveItemStack();
						e != null &&
							(e.onBlockDestroyed($.world, s, i, Z),
							e.stackSize == 0 && Z.uASPyDeeEnIBZmXDRRvdsonOSa());
					}
					this.key.leftClick = Date.now();
				} else
					this.key.leftClick &&
						(Date.now() - JR.lastPunch) / 120 > 2 &&
						(JR.swingArm(),
						$.gameScene.effectRenderer.addBlockHitEffects(
							i,
							this.objectMouseOver.side,
							$.world,
						));
				if (this.key.leftClick) {
					this.prevBlock ??
						((this.prevBlock = new E(t, n, r)),
						(this.key.leftClick = Date.now()));
					let e = (0, N.clamp)(Math.floor((a / c) * 10), 0, 9);
					if (
						Z.mode.isSurvival() &&
						s.hardness > 0 &&
						($.chunkRenderManager.chunkRenderWorkerManager.setDamagedBlock(
							i,
							e,
						),
						Date.now() - this.lastBreakSoundPlay > 200)
					) {
						let e = s.sound;
						e &&
							(kt.play(
								e.getStepSound(),
								e.volume / 8 + 0.125,
								e.frequency / 2,
								void 0,
								`blocks`,
							),
							(this.lastBreakSoundPlay = Date.now()));
					}
				} else
					this.prevBlock &&=
						($.chunkRenderManager.chunkRenderWorkerManager.setDamagedBlock(
							i,
							-1,
						),
						null);
			}
		}
		swapOffhand() {
			Z.getHealth() <= 0 ||
				Z.mode.isSpectator() ||
				Z.isSpectatingOtherPlayer() ||
				(Z.isUsingItem() && Z.BAWTAofSVUCufH(),
				Z.swapHandItems(),
				$.info.touchInventory(),
				X.sendPacket(
					new nz({
						action: YR.SWAP_ITEM_WITH_OFFHAND,
						facing: XR.DOWN,
						position: I.ORIGIN.toProto(),
					}),
				));
		}
		dropItem(e = !1) {
			if (
				Z.getHealth() <= 0 ||
				Z.mode.isSpectator() ||
				Z.isSpectatingOtherPlayer()
			)
				return;
			let t = Z.getActiveItemStack();
			!t ||
				t.stackSize <= 0 ||
				X.sendPacket(
					new nz({
						action: e ? YR.DROP_ALL_ITEMS : YR.DROP_ITEM,
						facing: XR.DOWN,
						position: I.ORIGIN.toProto(),
					}),
				);
		}
		update() {
			if (
				(this.rightClickDelayTimer > 0 && --this.rightClickDelayTimer,
				this.rightClick &&
					this.rightClickDelayTimer == 0 &&
					!Z.isUsingItem() &&
					this.rightClickMouse(),
				this.scopeToggled &&
					!this.rightClick &&
					!Z.isSpectatingOtherPlayer() &&
					++this.scopeHeartbeat >= 4 &&
					((this.scopeHeartbeat = 0),
					X.sendPacket(new ez({ initialPress: !1, button: `right` }))),
				this.weaponCooldown > 0 && --this.weaponCooldown,
				this.burstRemaining > 0)
			) {
				let e = this.heldWeapon();
				!e || (e.burst ?? 1) <= 1
					? (this.burstRemaining = 0)
					: --this.burstGap <= 0 &&
						(e.ammo && !Z.abilities.creative && this.countCarried(e.ammo) < 1
							? (this.burstRemaining = 0)
							: (this.fireRound(e, !1),
								--this.burstRemaining > 0 &&
									(this.burstGap = e.burstGapTicks ?? 2)));
			}
			this.leftHeld &&
				this.weaponCooldown === 0 &&
				this.heldWeapon()?.auto &&
				this.tryFireWeapon(),
				this.updateWeaponFeel();
		}
		updateWeaponFeel() {
			performance.now() - az.lastShotMs > 150 &&
				(az.heat = Math.max(0, az.heat - 0.2)),
				this.scopeToggled &&
					(!Q.isActive() || Z.dead || Z.isSpectatingOtherPlayer()) &&
					(this.scopeToggled = !1);
			let e = this.heldWeapon();
			if (!e) {
				(this.scopeToggled = !1),
					(az.aiming = !1),
					(az.adsFovMul = 1),
					(az.reticleSpread = 0);
				return;
			}
			e.adsFov ?? (this.scopeToggled = !1);
			let t = this.scopeToggled && e.adsFov != null;
			(az.aiming = t), (az.adsFovMul = t ? e.adsFov : 1);
			let n = e.reticle;
			if (!n) {
				az.reticleSpread = 0;
				return;
			}
			let r = Math.hypot(Z.motion.x, Z.motion.z),
				i = Math.min(1, r / 0.15),
				a =
					(n.base ?? 2) + (n.move ?? 6) * i + (n.fire ?? 6) * az.heat * az.heat;
			t && (a *= n.adsMul ?? 0.4),
				Z.sneak && (a *= n.crouchMul ?? 0.5),
				Z.onGround || (a += n.jump ?? 14);
			let o = az.reticleSpread,
				s = o + (a - o) * (a > o ? 0.45 : 0.18);
			az.reticleSpread = Math.abs(s - a) < 0.05 ? a : s;
		}
		render() {
			this.lKTFYwQzkBcmqOG(), this.select(), this.mine();
		}
	})();
function yJ(e, t) {
	return e < t ? -1 : +(e > t);
}
function AHe(e, t) {
	return e.groupOrder === t.groupOrder
		? e.renderOrder === t.renderOrder
			? e.material.id === t.material.id
				? e.materialVariant === t.materialVariant
					? e.z === t.z
						? yJ(e.id, t.id)
						: yJ(e.z, t.z)
					: yJ(e.materialVariant, t.materialVariant)
				: yJ(e.material.id, t.material.id)
			: yJ(e.renderOrder, t.renderOrder)
		: yJ(e.groupOrder, t.groupOrder);
}
function jHe(e, t) {
	return e.groupOrder === t.groupOrder
		? e.renderOrder === t.renderOrder
			? e.z === t.z
				? yJ(e.id, t.id)
				: yJ(t.z, e.z)
			: yJ(e.renderOrder, t.renderOrder)
		: yJ(e.groupOrder, t.groupOrder);
}
var bJ = {
		color: 16777215,
		startMs: 0,
		durationMs: 0,
		maxAlpha: 0,
		captureWanted: !1,
		afterimage: null,
	},
	MHe = 0.6;
function xJ(e, t, n) {
	(bJ.color = e),
		(bJ.startMs = performance.now()),
		(bJ.durationMs = Math.max(50, t * 50)),
		(bJ.maxAlpha = Math.min(1, Math.max(0, n))),
		(bJ.captureWanted = bJ.maxAlpha >= MHe),
		bJ.captureWanted || (bJ.afterimage = null);
}
function SJ() {
	if (bJ.maxAlpha <= 0 || bJ.durationMs <= 0) return null;
	let e = (performance.now() - bJ.startMs) / bJ.durationMs;
	return e < 0 || e >= 1 ? (CJ(), null) : e;
}
function CJ() {
	(bJ.maxAlpha = 0),
		(bJ.durationMs = 0),
		(bJ.captureWanted = !1),
		(bJ.afterimage = null);
}
function wJ() {
	let e = SJ();
	if (e == null) return 0;
	let t = 0.2;
	if (e <= t) return bJ.maxAlpha;
	let n = 1 - (e - t) / (1 - t);
	return bJ.maxAlpha * n * n;
}
function TJ() {
	let e = SJ();
	return e == null || !bJ.afterimage ? 0 : (1 - e) * bJ.maxAlpha;
}
function NHe() {
	return wJ() > 0 || TJ() > 0;
}
var EJ = class extends Error {
		cause;
		constructor(e) {
			super(`Could not create a WebGL context for the main renderer`),
				(this.name = `WebGLUnavailableError`),
				(this.cause = e);
		}
	},
	PHe = `Can't start the game`,
	FHe = `Your browser couldn't create a graphics (WebGL) context, so the game can't start. Try closing other tabs and reloading the page. If that doesn't help, update your browser or graphics drivers, turn on hardware acceleration in your browser settings, or try a different browser.`,
	DJ = 0.5,
	IHe = 4,
	LHe = 1,
	OJ = 1.35,
	RHe = -16 / wM,
	zHe = class extends fr {
		_scene;
		_camera;
		_chunkMeshes;
		_ambientMeshes;
		_entityMeshes;
		_leaderboardMeshes;
		_hudItemGroup;
		_hudCamera;
		_itemEmitters = [];
		emissiveTarget;
		blurTargetA;
		blurTargetB;
		emissiveMaterial;
		occluderMaterial;
		blurMaterial;
		compositeMaterial;
		blurQuad;
		compositeQuad;
		_map = null;
		_time = 0;
		_intensity = OJ;
		_occluderExclude = null;
		_prevClearColor = new Sr();
		constructor(e) {
			super(),
				(this._scene = e.scene),
				(this._camera = e.camera),
				(this._chunkMeshes = e.chunkMeshes),
				(this._ambientMeshes = e.ambientMeshes),
				(this._entityMeshes = e.entityMeshes),
				(this._leaderboardMeshes = e.leaderboardMeshes),
				(this._hudItemGroup = e.hudItemGroup),
				(this._hudCamera = e.hudCamera),
				(this.needsSwap = !0),
				(this.occluderMaterial = new kn({
					colorWrite: !1,
					depthWrite: !0,
					depthTest: !0,
					side: 0,
				}));
			let t = { minFilter: bn, magFilter: bn, type: jn, wrapS: _r, wrapT: _r };
			(this.emissiveTarget = new Nn(1, 1, { ...t, depthBuffer: !0 })),
				(this.blurTargetA = new Nn(1, 1, { ...t, depthBuffer: !1 })),
				(this.blurTargetB = new Nn(1, 1, { ...t, depthBuffer: !1 })),
				(this.emissiveMaterial = new Xn({
					uniforms: {
						map: { value: null },
						time: { value: 0 },
						frameStep: { value: RHe },
						uItemEmissive: { value: 0 },
					},
					vertexShader: `
        attribute vec4 color;
        attribute vec2 animation; // x = frame count, y = ticks per frame
        attribute float emissive; // 0..1 bloom strength
        attribute vec4 tileUv; // merged terrain quads (tileRepeatGlsl.ts); zero elsewhere
        varying vec4 vTileUv;
        varying vec2 vUv;
        varying vec4 vColor;
        varying vec2 vAnimation;
        varying float vEmissive;
        void main() {
          vUv = uv;
          vColor = color;
          vAnimation = animation;
          vEmissive = emissive;
          vTileUv = vec4(tileUv.xy, abs(tileUv.zw));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
					fragmentShader: `
        uniform sampler2D map;
        uniform float time;
        uniform float frameStep;
        uniform float uItemEmissive;
        varying vec2 vUv;
        varying vec4 vColor;
        varying vec2 vAnimation;
        varying float vEmissive;
        varying vec4 vTileUv;
        ${sF}
        ${lF}
        void main() {
          float strength = max(vEmissive, uItemEmissive);
          float frame = animationFrame(time, vAnimation);
          vec4 tex = texture2D(map, vUv + tileRepeatOffset(vTileUv) + vec2(0.0, frameStep * frame));
          // Drop cut-out texels (e.g. the empty corners of a torch quad) so they neither
          // bloom nor occlude. Solid non-emitters survive and write black + depth, which is
          // exactly what occludes glow behind them.
          if (tex.a < 0.1) discard;
          gl_FragColor = vec4(tex.rgb * vColor.rgb * strength, 1.0);
        }
      `,
					side: 0,
					depthTest: !0,
					depthWrite: !0,
					transparent: !1,
					fog: !1,
				})),
				(this.emissiveMaterial.defaultAttributeValues = {
					...this.emissiveMaterial.defaultAttributeValues,
					emissive: [0],
					animation: [0, 0],
					tileUv: [0, 0, 0, 0],
				});
			let n = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
			(this.blurMaterial = new Xn({
				uniforms: { tDiffuse: { value: null }, direction: { value: new br() } },
				vertexShader: n,
				fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform vec2 direction;
        varying vec2 vUv;
        void main() {
          vec4 sum = texture2D(tDiffuse, vUv) * 0.2270270270;
          sum += texture2D(tDiffuse, vUv + direction * 1.3846153846) * 0.3162162162;
          sum += texture2D(tDiffuse, vUv - direction * 1.3846153846) * 0.3162162162;
          sum += texture2D(tDiffuse, vUv + direction * 3.2307692308) * 0.0702702703;
          sum += texture2D(tDiffuse, vUv - direction * 3.2307692308) * 0.0702702703;
          gl_FragColor = sum;
        }
      `,
				depthTest: !1,
				depthWrite: !1,
			})),
				(this.compositeMaterial = new Xn({
					uniforms: {
						tDiffuse: { value: null },
						tBloom: { value: null },
						intensity: { value: OJ },
					},
					vertexShader: n,
					fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform sampler2D tBloom;
        uniform float intensity;
        varying vec2 vUv;
        void main() {
          vec4 scene = texture2D(tDiffuse, vUv);
          vec3 bloom = texture2D(tBloom, vUv).rgb;
          gl_FragColor = vec4(scene.rgb + bloom * intensity, scene.a);
        }
      `,
					depthTest: !1,
					depthWrite: !1,
				})),
				(this.blurQuad = new cr(this.blurMaterial)),
				(this.compositeQuad = new cr(this.compositeMaterial));
		}
		setIntensity(e) {
			(this._intensity = e),
				(this.compositeMaterial.uniforms.intensity.value = e);
		}
		getIntensity() {
			return this._intensity;
		}
		setStrength(e) {
			this.setIntensity(OJ * Math.max(0, e));
		}
		update(e, t, n) {
			(this._map = e), (this._time = t), (this._occluderExclude = n);
		}
		setSize(e, t) {
			let n = Math.max(1, Math.floor(e * DJ)),
				r = Math.max(1, Math.floor(t * DJ));
			this.emissiveTarget.setSize(n, r),
				this.blurTargetA.setSize(n, r),
				this.blurTargetB.setSize(n, r);
		}
		hasVisibleEmitters(e, t) {
			for (let n of this._chunkMeshes.children) {
				let r = n;
				if (!r.isMesh || !r.visible) continue;
				let i = r.geometry?.userData.hasEmissive;
				if (i === !1) continue;
				let a = r.geometry?.boundingSphere;
				if (
					i === void 0 ||
					!a ||
					isNaN(a.radius) ||
					(t.copy(a).applyMatrix4(r.matrixWorld), e.intersectsSphere(t))
				)
					return !0;
			}
			(this._itemEmitters.length = 0),
				this.collectItemEmitters(this._entityMeshes, this._itemEmitters),
				this._itemEmitters.length === 0 &&
					this.collectItemEmitters(this._hudItemGroup, this._itemEmitters);
			let n = this._itemEmitters.length > 0;
			return (this._itemEmitters.length = 0), n;
		}
		get warmupMaterials() {
			return [this.emissiveMaterial, this.blurMaterial, this.compositeMaterial];
		}
		get overrideMaterials() {
			return [this.occluderMaterial, this.emissiveMaterial];
		}
		render(e, t, n) {
			if (!this._map) {
				(this.compositeMaterial.uniforms.tDiffuse.value = n.texture),
					(this.compositeMaterial.uniforms.tBloom.value = n.texture),
					(this.compositeMaterial.uniforms.intensity.value = 0),
					e.setRenderTarget(this.renderToScreen ? null : t),
					this.compositeQuad.render(e),
					(this.compositeMaterial.uniforms.intensity.value = this._intensity);
				return;
			}
			this.captureEmissive(e);
			let r = this.blur(e);
			(this.compositeMaterial.uniforms.tDiffuse.value = n.texture),
				(this.compositeMaterial.uniforms.tBloom.value = r),
				e.setRenderTarget(this.renderToScreen ? null : t),
				this.compositeQuad.render(e);
		}
		captureEmissive(e) {
			let t = this._scene,
				n = e.getRenderTarget(),
				r = t.overrideMaterial,
				i = t.background,
				a = e.autoClear,
				o = e.shadowMap.autoUpdate;
			e.getClearColor(this._prevClearColor);
			let s = e.getClearAlpha(),
				c = this._chunkMeshes.visible,
				l = this._ambientMeshes.visible,
				u = this._entityMeshes.visible,
				d = this._leaderboardMeshes.visible,
				f = this._occluderExclude,
				p = f?.visible;
			(this._itemEmitters.length = 0),
				this.collectItemEmitters(this._entityMeshes, this._itemEmitters),
				(this._ambientMeshes.visible = !1),
				(this._leaderboardMeshes.visible = !1),
				f && (f.visible = !1),
				(t.background = null),
				(e.shadowMap.autoUpdate = !1),
				(e.autoClear = !1),
				e.setRenderTarget(this.emissiveTarget),
				e.setClearColor(0, 0),
				e.clear(!0, !0, !1),
				(this._chunkMeshes.visible = !1),
				(t.overrideMaterial = this.occluderMaterial),
				e.render(t, this._camera),
				(this._chunkMeshes.visible = !0),
				(this._entityMeshes.visible = !1),
				(this.emissiveMaterial.uniforms.map.value = this._map),
				(this.emissiveMaterial.uniforms.time.value = this._time),
				(this.emissiveMaterial.uniforms.uItemEmissive.value = 0),
				(t.overrideMaterial = this.emissiveMaterial),
				e.render(t, this._camera),
				this.renderItemEmitters(e, this._itemEmitters, this._camera),
				(this._itemEmitters.length = 0),
				this.collectItemEmitters(this._hudItemGroup, this._itemEmitters),
				this._itemEmitters.length > 0 &&
					(this._hudCamera.updateWorldMatrix(!0, !0),
					(this.emissiveMaterial.depthTest = !1),
					this.renderItemEmitters(e, this._itemEmitters, this._hudCamera),
					(this.emissiveMaterial.depthTest = !0)),
				(t.overrideMaterial = r),
				(t.background = i),
				(this._chunkMeshes.visible = c),
				(this._ambientMeshes.visible = l),
				(this._entityMeshes.visible = u),
				(this._leaderboardMeshes.visible = d),
				f && p !== void 0 && (f.visible = p),
				(e.shadowMap.autoUpdate = o),
				e.setClearColor(this._prevClearColor, s),
				(e.autoClear = a),
				e.setRenderTarget(n);
		}
		collectItemEmitters(e, t) {
			e.traverseVisible((e) => {
				let n = e.userData.bloomStrength;
				if (!n || n <= 0) return;
				let r = e;
				if (!r.isMesh) return;
				let i = r.material;
				(Array.isArray(i) ? i.some((e) => e.colorWrite) : i.colorWrite) &&
					t.push(r);
			});
		}
		renderItemEmitters(e, t, n) {
			for (let r of t) {
				let t = r.material;
				(this.emissiveMaterial.uniforms.uItemEmissive.value =
					r.userData.bloomStrength),
					(r.material = this.emissiveMaterial),
					e.render(r, n),
					(r.material = t);
			}
			this.emissiveMaterial.uniforms.uItemEmissive.value = 0;
		}
		blur(e) {
			let t = 1 / this.emissiveTarget.width,
				n = 1 / this.emissiveTarget.height,
				r = this.emissiveTarget.texture;
			for (let i = 0; i < IHe; i++) {
				let a = LHe * (i + 1);
				(this.blurMaterial.uniforms.tDiffuse.value = r),
					this.blurMaterial.uniforms.direction.value.set(t * a, 0),
					e.setRenderTarget(this.blurTargetA),
					this.blurQuad.render(e),
					(this.blurMaterial.uniforms.tDiffuse.value =
						this.blurTargetA.texture),
					this.blurMaterial.uniforms.direction.value.set(0, n * a),
					e.setRenderTarget(this.blurTargetB),
					this.blurQuad.render(e),
					(r = this.blurTargetB.texture);
			}
			return r;
		}
		dispose() {
			this.emissiveTarget.dispose(),
				this.blurTargetA.dispose(),
				this.blurTargetB.dispose(),
				this.emissiveMaterial.dispose(),
				this.occluderMaterial.dispose(),
				this.blurMaterial.dispose(),
				this.compositeMaterial.dispose(),
				this.blurQuad.dispose(),
				this.compositeQuad.dispose();
		}
	},
	BHe = class extends dr {
		constructor() {
			super({
				uniforms: {
					tDiffuse: { value: null },
					exposure: { value: 1 },
					contrast: { value: 1 },
					saturation: { value: 1 },
					balance: { value: new E(1, 1, 1) },
					vignette: { value: 0 },
				},
				vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
				fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float exposure;
        uniform float contrast;
        uniform float saturation;
        uniform vec3 balance;
        uniform float vignette;
        varying vec2 vUv;

        void main() {
          vec4 src = texture2D(tDiffuse, vUv);
          vec3 c = src.rgb * exposure * balance;
          // Contrast pivots on mid grey so it doesn't shift overall brightness.
          c = (c - 0.5) * contrast + 0.5;
          float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = mix(vec3(luma), c, saturation);
          // Vignette: a smooth darkening that starts a third of the way out from the centre.
          float d = length((vUv - 0.5) * vec2(1.0, 0.85)) * 1.41421;
          c *= 1.0 - vignette * smoothstep(0.35, 1.05, d) * 0.85;
          gl_FragColor = vec4(max(c, vec3(0.0)), src.a);
        }
      `,
			});
		}
		setParams(e) {
			(this.uniforms.exposure.value = e.exposure),
				(this.uniforms.contrast.value = e.contrast),
				(this.uniforms.saturation.value = e.saturation),
				this.uniforms.balance.value.set(
					e.balance[0],
					e.balance[1],
					e.balance[2],
				),
				(this.uniforms.vignette.value = e.vignette);
		}
	},
	kJ = 1,
	VHe = 10;
function HHe(e) {
	return kJ + ((VHe - kJ) * Math.min(100, Math.max(0, e))) / 100;
}
function UHe(e) {
	let t = e.temperature / 100,
		n = e.tint / 100,
		r = [1 + 0.18 * t + 0.06 * n, 1 - 0.12 * n, 1 - 0.18 * t + 0.06 * n];
	return {
		exposure: 2 ** (e.exposure / 100),
		contrast: e.contrast / 100,
		saturation: e.saturation / 100,
		balance: r,
		vignette: e.vignette / 100,
	};
}
function WHe(e) {
	return (
		e.exposure === 0 &&
		e.contrast === 100 &&
		e.saturation === 100 &&
		e.temperature === 0 &&
		e.tint === 0 &&
		e.vignette === 0
	);
}
function GHe() {
	return {
		exposure: T.gradeExposure.value,
		contrast: T.gradeContrast.value,
		saturation: T.gradeSaturation.value,
		temperature: T.gradeTemperature.value,
		tint: T.gradeTint.value,
		vignette: T.gradeVignette.value,
	};
}
var KHe = 64,
	qHe = 0.4,
	JHe = 0.2,
	YHe = 0.6,
	XHe = 4,
	AJ = 1e-4,
	ZHe = 2.5,
	QHe = 0.8,
	jJ = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
	$He = class extends fr {
		_lumTargets = [];
		_adaptTargets;
		_adaptIndex = 0;
		_needsReset = !0;
		_luminanceMaterial;
		_downsampleMaterial;
		_adaptMaterial;
		_applyMaterial;
		_quad;
		constructor() {
			super(), (this.needsSwap = !0);
			let e = {
				minFilter: bn,
				magFilter: bn,
				type: jn,
				format: lr,
				depthBuffer: !1,
				stencilBuffer: !1,
				wrapS: _r,
				wrapT: _r,
			};
			for (let t = KHe; t >= 1; t = Math.floor(t / 2))
				this._lumTargets.push(new Nn(t, t, e));
			let t = { ...e, minFilter: Fn, magFilter: Fn };
			(this._adaptTargets = [new Nn(1, 1, t), new Nn(1, 1, t)]),
				(this._luminanceMaterial = new Xn({
					uniforms: { tDiffuse: { value: null } },
					vertexShader: jJ,
					fragmentShader: `
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          // Rec.709 relative luminance; clamp away zero so the log stays finite.
          float lum = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), ${AJ.toExponential()});
          gl_FragColor = vec4(log(lum), 0.0, 0.0, 1.0);
        }
      `,
					depthTest: !1,
					depthWrite: !1,
					blending: 0,
				})),
				(this._downsampleMaterial = new Xn({
					uniforms: { tDiffuse: { value: null } },
					vertexShader: jJ,
					fragmentShader: `
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          gl_FragColor = texture2D(tDiffuse, vUv);
        }
      `,
					depthTest: !1,
					depthWrite: !1,
					blending: 0,
				})),
				(this._adaptMaterial = new Xn({
					uniforms: {
						tCurrentLum: { value: null },
						tPreviousAdapt: { value: null },
						deltaTime: { value: 0 },
						speedUp: { value: ZHe },
						speedDown: { value: QHe },
						reset: { value: 1 },
					},
					vertexShader: jJ,
					fragmentShader: `
        uniform sampler2D tCurrentLum;
        uniform sampler2D tPreviousAdapt;
        uniform float deltaTime;
        uniform float speedUp;
        uniform float speedDown;
        uniform float reset;
        void main() {
          // The chain stored log-luminance; bring it back to a linear average.
          float current = exp(texture2D(tCurrentLum, vec2(0.5)).r);
          float previous = texture2D(tPreviousAdapt, vec2(0.5)).r;
          float speed = current > previous ? speedUp : speedDown;
          float factor = reset > 0.5 ? 1.0 : (1.0 - exp(-deltaTime * speed));
          float adapted = previous + (current - previous) * factor;
          gl_FragColor = vec4(adapted, adapted, adapted, 1.0);
        }
      `,
					depthTest: !1,
					depthWrite: !1,
					blending: 0,
				})),
				(this._applyMaterial = new Xn({
					uniforms: {
						tDiffuse: { value: null },
						tAdapt: { value: null },
						middleGrey: { value: qHe },
						minExposure: { value: YHe },
						maxExposure: { value: XHe },
						strength: { value: 1 },
						daylight: { value: 1 },
						nightTargetFloor: { value: JHe },
					},
					vertexShader: jJ,
					fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform sampler2D tAdapt;
        uniform float middleGrey;
        uniform float minExposure;
        uniform float maxExposure;
        uniform float strength;
        uniform float daylight;
        uniform float nightTargetFloor;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tDiffuse, vUv);
          float adapted = max(texture2D(tAdapt, vec2(0.5)).r, ${AJ.toExponential()});
          // Scale the target with daylight so night keeps its intended darkness (see
          // NIGHT_TARGET_FLOOR) instead of being auto-exposed back up to a daytime level.
          float target = middleGrey * mix(nightTargetFloor, 1.0, daylight);
          float exposure = clamp(target / adapted, minExposure, maxExposure);
          exposure = mix(1.0, exposure, strength);
          gl_FragColor = vec4(color.rgb * exposure, color.a);
        }
      `,
					depthTest: !1,
					depthWrite: !1,
					blending: 0,
				})),
				(this._quad = new cr(this._luminanceMaterial));
		}
		setStrength(e) {
			this._applyMaterial.uniforms.strength.value = zn.clamp(e, 0, 1);
		}
		setDaylight(e) {
			this._applyMaterial.uniforms.daylight.value = zn.clamp(e, 0, 1);
		}
		reset() {
			this._needsReset = !0;
		}
		get warmupMaterials() {
			return [
				this._luminanceMaterial,
				this._downsampleMaterial,
				this._adaptMaterial,
				this._applyMaterial,
			];
		}
		render(e, t, n, r) {
			let i = e.getRenderTarget(),
				a = e.autoClear;
			e.autoClear = !1;
			let o = this._lumTargets[this._lumTargets.length - 1];
			(this._luminanceMaterial.uniforms.tDiffuse.value = n.texture),
				(this._quad.material = this._luminanceMaterial),
				e.setRenderTarget(this._lumTargets[0]),
				this._quad.render(e),
				(this._quad.material = this._downsampleMaterial);
			for (let t = 1; t < this._lumTargets.length; t++)
				(this._downsampleMaterial.uniforms.tDiffuse.value =
					this._lumTargets[t - 1].texture),
					e.setRenderTarget(this._lumTargets[t]),
					this._quad.render(e);
			let s = this._adaptTargets[this._adaptIndex],
				c = this._adaptTargets[1 - this._adaptIndex],
				l = this._adaptMaterial.uniforms;
			(l.tCurrentLum.value = o.texture),
				(l.tPreviousAdapt.value = s.texture),
				(l.deltaTime.value = zn.clamp(r, 0, 0.1)),
				(l.reset.value = +!!this._needsReset),
				(this._quad.material = this._adaptMaterial),
				e.setRenderTarget(c),
				this._quad.render(e),
				(this._adaptIndex = 1 - this._adaptIndex),
				(this._needsReset = !1),
				(this._applyMaterial.uniforms.tDiffuse.value = n.texture),
				(this._applyMaterial.uniforms.tAdapt.value =
					this._adaptTargets[this._adaptIndex].texture),
				(this._quad.material = this._applyMaterial),
				e.setRenderTarget(this.renderToScreen ? null : t),
				this._quad.render(e),
				(e.autoClear = a),
				e.setRenderTarget(i);
		}
		setSize() {}
		dispose() {
			for (let e of this._lumTargets) e.dispose();
			this._adaptTargets[0].dispose(),
				this._adaptTargets[1].dispose(),
				this._luminanceMaterial.dispose(),
				this._downsampleMaterial.dispose(),
				this._adaptMaterial.dispose(),
				this._applyMaterial.dispose(),
				this._quad.dispose();
		}
	},
	eUe = {
		Low: {
			steps: 8,
			occlusionSteps: 0,
			resolutionScale: 0.5,
			temporal: !1,
			maxDistance: 160,
		},
		Medium: {
			steps: 12,
			occlusionSteps: 4,
			resolutionScale: 0.5,
			temporal: !1,
			maxDistance: 200,
		},
		High: {
			steps: 18,
			occlusionSteps: 6,
			resolutionScale: 0.5,
			temporal: !0,
			maxDistance: 260,
		},
	};
function tUe(e) {
	return eUe[e] ?? null;
}
var nUe = 1.6,
	rUe = 0.25,
	iUe = 0.02,
	aUe = 3.5,
	oUe = 1.5;
function sUe(e) {
	return (e / 100) * oUe;
}
function cUe(e) {
	return 2.6 + (e / 100) * -2;
}
var lUe = 16,
	MJ = 0.05,
	uUe = 1 / 120,
	dUe = 0.25,
	fUe = 2.5,
	pUe = 6,
	mUe = 0.99999,
	NJ = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // FullScreenQuad's triangle spans clip space already, so use position directly.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,
	hUe = `
  #define SAMPLES ${lUe}
  #define SKY_DEPTH_THRESHOLD ${mUe}

  uniform sampler2D tDiffuse;      // composited scene so far
  uniform sampler2D tDepth;        // full-res scene depth (RenderPass byproduct)
  uniform mat4 uInvProjection;     // camera.projectionMatrix inverse
  uniform mat4 uCameraMatrixWorld; // camera.matrixWorld (view -> world)
  uniform mat4 uPrevViewProj;      // previous frame's projection * viewMatrix (world -> clip)
  uniform float uVelocityScale;    // shutter-normalised blur strength; 0 disables (exact passthrough)
  uniform float uMaxVelocity;      // cap on the blur length in UV space
  varying vec2 vUv;

  void main() {
    vec4 base = texture2D(tDiffuse, vUv);
    if (uVelocityScale <= 0.0) {
      gl_FragColor = base;
      return;
    }

    // Reproject this pixel through the PREVIOUS frame's camera: the screen-space delta is how
    // far the pixel travelled this frame (rotation AND translation, correctly depth-dependent —
    // near geometry streaks more than far mountains, and the sky only blurs under rotation).
    float depth = texture2D(tDepth, vUv).x;
    vec2 ndcXY = vUv * 2.0 - 1.0;
    vec4 prevClip;
    if (depth >= SKY_DEPTH_THRESHOLD) {
      // Celestial backdrop (cleared sky, sun/moon/stars): treat as infinitely far and reproject
      // the view DIRECTION (w = 0 drops the translation column — exact at infinity). Positions
      // reconstructed at depth ~1.0 divide by a float32-cancelled term when the far plane is
      // huge (this game: 1e7) and NaN out — see SKY_DEPTH_THRESHOLD. The direction comes from a
      // near-plane unprojection, whose divisor (c - 1 ~ -2) can never cancel.
      vec4 nearPos = uInvProjection * vec4(ndcXY, -1.0, 1.0);
      vec3 worldDir = mat3(uCameraMatrixWorld) * (nearPos.xyz / nearPos.w);
      prevClip = uPrevViewProj * vec4(worldDir, 0.0);
    } else {
      // Real geometry: full position reconstruction. Stable here — the cancellation above only
      // bites past ~10k blocks, and everything that far is caught by the sky branch.
      vec4 viewPos = uInvProjection * vec4(ndcXY, depth * 2.0 - 1.0, 1.0);
      vec4 worldPos = uCameraMatrixWorld * (viewPos / viewPos.w);
      prevClip = uPrevViewProj * worldPos;
    }
    // Behind the previous camera (an extreme one-frame flick): no meaningful reprojection.
    if (prevClip.w <= 0.0) {
      gl_FragColor = base;
      return;
    }
    vec2 prevUv = prevClip.xy / prevClip.w * 0.5 + 0.5;
    vec2 velocity = (vUv - prevUv) * uVelocityScale;

    float speed = length(velocity);
    // Negated comparison so a NaN velocity (should be impossible, but GPU float edge cases are
    // exactly what broke the sky) also lands in the passthrough instead of the blur loop.
    if (!(speed > 1e-5)) {
      gl_FragColor = base;
      return;
    }
    velocity *= min(speed, uMaxVelocity) / speed;

    // Accumulate along the motion vector, centred on this pixel so the image doesn't visibly
    // lead or trail the motion. Each pixel's tap phase is jittered with interleaved gradient
    // noise: a fixed tap pattern bands the extreme high-intensity trails into visible ghost
    // steps, while the jitter turns that banding into fine grain. Clamp just inside the frame
    // so edge streaks don't smear the clamped border pixel into a band.
    float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    vec3 color = vec3(0.0);
    for (int i = 0; i < SAMPLES; i++) {
      float t = (float(i) + jitter) / float(SAMPLES) - 0.5;
      vec2 uv = clamp(vUv + velocity * t, vec2(0.001), vec2(0.999));
      color += texture2D(tDiffuse, uv).rgb;
    }
    gl_FragColor = vec4(color / float(SAMPLES), base.a);
  }
`,
	gUe = `
  uniform sampler2D tDiffuse;
  varying vec2 vUv;
  void main() {
    gl_FragColor = texture2D(tDiffuse, vUv);
  }
`,
	_Ue = class extends fr {
		_blur;
		_copy;
		_quad;
		_target;
		_fullWidth = 1;
		_fullHeight = 1;
		_prevViewProj = new Vn();
		_viewScratch = new Vn();
		_camPos = new E();
		_prevCamPos = new E();
		_quat = new Wn();
		_prevQuat = new Wn();
		_prevValid = !1;
		_hasMotion = !1;
		constructor() {
			super(),
				(this.needsSwap = !0),
				(this._target = new Nn(1, 1, {
					minFilter: bn,
					magFilter: bn,
					type: jn,
					format: lr,
					depthBuffer: !1,
					stencilBuffer: !1,
					wrapS: _r,
					wrapT: _r,
				})),
				(this._blur = new Xn({
					vertexShader: NJ,
					fragmentShader: hUe,
					depthTest: !1,
					depthWrite: !1,
					uniforms: {
						tDiffuse: { value: null },
						tDepth: { value: null },
						uInvProjection: { value: new Vn() },
						uCameraMatrixWorld: { value: new Vn() },
						uPrevViewProj: { value: new Vn() },
						uVelocityScale: { value: 0 },
						uMaxVelocity: { value: MJ },
					},
				})),
				(this._copy = new Xn({
					vertexShader: NJ,
					fragmentShader: gUe,
					depthTest: !1,
					depthWrite: !1,
					uniforms: { tDiffuse: { value: null } },
				})),
				(this._quad = new cr(this._blur)),
				T.motionBlur.onChange((e) => {
					e || this.release();
				});
		}
		setSize(e, t) {
			(this._fullWidth = Math.max(1, e)), (this._fullHeight = Math.max(1, t));
		}
		update(e, t, n) {
			let r = this._blur.uniforms;
			(r.tDepth.value = t),
				e.updateMatrixWorld(),
				r.uInvProjection.value.copy(e.projectionMatrix).invert(),
				r.uCameraMatrixWorld.value.copy(e.matrixWorld),
				this._viewScratch.copy(e.matrixWorld).invert(),
				e.getWorldPosition(this._camPos),
				e.getWorldQuaternion(this._quat);
			let i = this._camPos.distanceTo(this._prevCamPos),
				a = i > pUe,
				o = this._quat.angleTo(this._prevQuat),
				s = i > 1e-5 || o > 1e-5,
				c = T.motionBlurIntensity.value / 100;
			(r.uMaxVelocity.value = MJ * Math.max(1, c)),
				(this._hasMotion = this._prevValid && !a && c > 0 && s),
				this._hasMotion
					? (r.uPrevViewProj.value.copy(this._prevViewProj),
						(r.uVelocityScale.value =
							c * zn.clamp(uUe / Math.max(n, 1e-4), dUe, fUe)))
					: (r.uVelocityScale.value = 0),
				this._prevViewProj.multiplyMatrices(
					e.projectionMatrix,
					this._viewScratch,
				),
				this._prevCamPos.copy(this._camPos),
				this._prevQuat.copy(this._quat),
				(this._prevValid = !0);
		}
		get hasMotion() {
			return this._hasMotion;
		}
		get warmupMaterials() {
			return [this._blur, this._copy];
		}
		render(e, t, n) {
			(this._target.width !== this._fullWidth ||
				this._target.height !== this._fullHeight) &&
				this._target.setSize(this._fullWidth, this._fullHeight);
			let r = e.getRenderTarget(),
				i = e.autoClear;
			(e.autoClear = !1),
				(this._blur.uniforms.tDiffuse.value = n.texture),
				(this._quad.material = this._blur),
				e.setRenderTarget(this._target),
				this._quad.render(e),
				(this._copy.uniforms.tDiffuse.value = this._target.texture),
				(this._quad.material = this._copy),
				e.setRenderTarget(this.renderToScreen ? null : t),
				this._quad.render(e),
				(e.autoClear = i),
				e.setRenderTarget(r);
		}
		release() {
			this._target.setSize(1, 1), (this._prevValid = !1);
		}
		dispose() {
			this._target.dispose(),
				this._blur.dispose(),
				this._copy.dispose(),
				this._quad.dispose();
		}
	},
	vUe = class extends dr {
		constructor() {
			super({
				uniforms: {
					tDiffuse: { value: null },
					time: { value: 0 },
					intensity: { value: 0 },
					tint: { value: new Sr(16391446) },
				},
				vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
				fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float time;
        uniform float intensity;
        uniform vec3 tint;
        varying vec2 vUv;

        void main() {
          vec2 centered = vUv - 0.5;
          float dist = length(centered);

          // Woozy wobble: layered travelling sine waves so the whole frame sways and breathes.
          vec2 warp;
          warp.x = sin(vUv.y * 12.0 + time * 1.7) + sin(vUv.y * 23.0 - time * 1.1);
          warp.y = cos(vUv.x * 14.0 + time * 1.3) + cos(vUv.x * 19.0 - time * 0.9);
          warp *= intensity * 0.006;

          // Slow swirl about the centre — the rotation grows with distance so the edges drag
          // around like being pulled into the portal while the middle stays roughly put.
          float swirl = intensity * 0.30 * sin(time * 0.8) * dist;
          float cs = cos(swirl), sn = sin(swirl);
          vec2 swirled = vec2(centered.x * cs - centered.y * sn, centered.x * sn + centered.y * cs);
          vec2 sampleUv = 0.5 + swirled + warp;

          // Chromatic aberration that fans out toward the rim for the disoriented, drunk feel.
          vec2 fringe = centered * intensity * 0.02 * (0.5 + dist);
          float r = texture2D(tDiffuse, sampleUv + fringe).r;
          float g = texture2D(tDiffuse, sampleUv).g;
          float b = texture2D(tDiffuse, sampleUv - fringe).b;
          vec3 color = vec3(r, g, b);

          // Colour wash toward the portal tint, strongest at the edges (vignette) so the centre
          // stays a touch clearer — this replaces the old flat coloured overlay. A gentle pulse
          // keeps it alive.
          float pulse = 0.85 + 0.15 * sin(time * 2.0);
          float vignette = smoothstep(0.15, 0.9, dist);
          float tintAmount = clamp(intensity * (0.30 + 0.45 * vignette) * pulse, 0.0, 0.92);
          color = mix(color, tint, tintAmount);

          // Slight darkening toward the rim to sell the tunnel-vision.
          color *= 1.0 - intensity * vignette * 0.25;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
			});
		}
		get warmupMaterials() {
			return [this.material];
		}
		update(e, t, n) {
			(this.uniforms.intensity.value = e),
				this.uniforms.tint.value.copy(t),
				(this.uniforms.time.value += n);
		}
	},
	yUe = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,
	bUe = `
  uniform sampler2D tDepth;
  uniform float near;
  uniform float far;
  varying vec2 vUv;

  void main() {
    float d = texture2D(tDepth, vUv).r;
    if (d >= 1.0) {
      gl_FragColor = vec4(far, 0.0, 0.0, 1.0);
      return;
    }
    float viewZ = (near * far) / ((far - near) * d - far);
    gl_FragColor = vec4(-viewZ, 0.0, 0.0, 1.0);
  }
`,
	xUe = class {
		target;
		depthTexture;
		linearViewZTarget;
		uniforms = {
			tSceneColor: { value: null },
			tSceneDepth: { value: null },
			tLinearViewZ: { value: null },
			reflectionNear: { value: 0.01 },
			reflectionFar: { value: 256 },
			reflectionResolution: { value: new br(1, 1) },
			reflectionViewProjectionMatrix: { value: new Vn() },
			reflectionViewMatrix: { value: new Vn() },
			reflectionViewMatrixInverse: { value: new Vn() },
			reflectionProjectionMatrixInverse: { value: new Vn() },
			reflectionEnabled: { value: 0 },
		};
		_projInverse = new Vn();
		_fluidVisibility = new Map();
		_ambientWasVisible = !0;
		_entityWasVisible = !0;
		_linearDepthScene;
		_linearDepthCamera;
		_linearDepthMaterial;
		_copySource = null;
		_copied = !1;
		_farViewZ;
		constructor() {
			let e = new In(1, 1);
			(e.type = xn),
				(this.depthTexture = e),
				(e.wrapS = _r),
				(e.wrapT = _r),
				(this.target = new Nn(1, 1, {
					minFilter: bn,
					magFilter: bn,
					depthTexture: e,
					depthBuffer: !0,
				})),
				(this.target.texture.type = jn),
				(this.target.texture.colorSpace = Bn),
				(this.target.texture.wrapS = _r),
				(this.target.texture.wrapT = _r),
				(this.linearViewZTarget = new Nn(1, 1, {
					minFilter: Fn,
					magFilter: Fn,
					type: Mn,
					format: pr,
					depthBuffer: !1,
				})),
				(this.linearViewZTarget.texture.wrapS = _r),
				(this.linearViewZTarget.texture.wrapT = _r),
				(this._linearDepthMaterial = new Xn({
					uniforms: {
						tDepth: { value: e },
						near: { value: 0.01 },
						far: { value: 256 },
					},
					vertexShader: yUe,
					fragmentShader: bUe,
					depthTest: !1,
					depthWrite: !1,
				})),
				(this._farViewZ = new xr(new Float32Array([1e9]), 1, 1, pr, Mn)),
				(this._farViewZ.needsUpdate = !0),
				(this._linearDepthScene = new gr()),
				this._linearDepthScene.add(
					new Dn(new sr(2, 2), this._linearDepthMaterial),
				),
				(this._linearDepthCamera = new Zn(-1, 1, 1, -1, 0, 1));
		}
		configureDepthPrecision(e) {
			e.capabilities.isWebGL2 &&
				((this.depthTexture.type = Mn), (this.depthTexture.needsUpdate = !0));
		}
		resize(e, t) {
			this.target.setSize(e, t),
				this.linearViewZTarget.setSize(e, t),
				this.uniforms.reflectionResolution.value.set(e, t);
		}
		capture(e, t, n, r, i, a, o) {
			let s = e.getRenderTarget(),
				c = e.autoClear;
			this.setFluidMeshesVisible(r, i, !1),
				a && ((this._ambientWasVisible = a.visible), (a.visible = !1)),
				o && ((this._entityWasVisible = o.visible), (o.visible = !1)),
				this.setCameraUniforms(n),
				e.setRenderTarget(this.target),
				(e.autoClear = !0),
				e.clear(),
				e.render(t, n),
				(this._linearDepthMaterial.uniforms.tDepth.value = this.depthTexture),
				(this._linearDepthMaterial.uniforms.near.value = n.near),
				(this._linearDepthMaterial.uniforms.far.value = n.far),
				e.setRenderTarget(this.linearViewZTarget),
				e.clear(),
				e.render(this._linearDepthScene, this._linearDepthCamera),
				this.setFluidMeshesVisible(r, i, !0),
				a && (a.visible = this._ambientWasVisible),
				o && (o.visible = this._entityWasVisible),
				e.setRenderTarget(s),
				(e.autoClear = c),
				(this.uniforms.tSceneColor.value = this.target.texture),
				(this.uniforms.tSceneDepth.value = this.depthTexture),
				(this.uniforms.tLinearViewZ.value = this.linearViewZTarget.texture),
				(this.uniforms.reflectionEnabled.value = 1);
		}
		setCameraUniforms(e) {
			(this.uniforms.reflectionNear.value = e.near),
				(this.uniforms.reflectionFar.value = e.far),
				this.uniforms.reflectionViewProjectionMatrix.value.multiplyMatrices(
					e.projectionMatrix,
					e.matrixWorldInverse,
				),
				this.uniforms.reflectionViewMatrix.value.copy(e.matrixWorldInverse),
				this.uniforms.reflectionViewMatrixInverse.value.copy(e.matrixWorld),
				this._projInverse.copy(e.projectionMatrix).invert(),
				this.uniforms.reflectionProjectionMatrixInverse.value.copy(
					this._projInverse,
				);
		}
		armCopy(e, t, n) {
			return (
				(this._copySource = null),
				!e.capabilities.isWebGL2 ||
				n.samples > 0 ||
				!n.depthTexture ||
				n.width !== this.target.width ||
				n.height !== this.target.height ||
				n.depthTexture.type !== this.depthTexture.type ||
				n.texture.type !== this.target.texture.type
					? !1
					: (e.initRenderTarget(this.target),
						this.setCameraUniforms(t),
						(this.uniforms.tSceneColor.value = this.target.texture),
						(this.uniforms.tSceneDepth.value = this.depthTexture),
						(this.uniforms.tLinearViewZ.value = this._farViewZ),
						(this.uniforms.reflectionEnabled.value = 1),
						(this._copySource = n),
						(this._copied = !1),
						!0)
			);
		}
		disarmCopy() {
			let e = this._copied;
			return (this._copySource = null), (this._copied = !1), e;
		}
		copyOnFluidDraw(e) {
			let t = this._copySource;
			if (t === null || this._copied || e.getRenderTarget() !== t) return;
			this._copied = !0;
			let n = e.getContext(),
				r = e.properties,
				i = r.get(t).__webglFramebuffer,
				a = r.get(this.target).__webglFramebuffer;
			if (!i || !a) return;
			let o = n.getParameter(n.READ_FRAMEBUFFER_BINDING),
				s = n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),
				c = n.isEnabled(n.SCISSOR_TEST),
				l = n.getParameter(n.DEPTH_WRITEMASK),
				u = n.getParameter(n.COLOR_WRITEMASK);
			c && n.disable(n.SCISSOR_TEST),
				n.depthMask(!0),
				n.colorMask(!0, !0, !0, !0),
				n.bindFramebuffer(n.READ_FRAMEBUFFER, i),
				n.bindFramebuffer(n.DRAW_FRAMEBUFFER, a);
			let d = t.width,
				f = t.height;
			n.blitFramebuffer(
				0,
				0,
				d,
				f,
				0,
				0,
				d,
				f,
				n.COLOR_BUFFER_BIT | n.DEPTH_BUFFER_BIT,
				n.NEAREST,
			),
				n.bindFramebuffer(n.READ_FRAMEBUFFER, o),
				n.bindFramebuffer(n.DRAW_FRAMEBUFFER, s),
				n.colorMask(u[0], u[1], u[2], u[3]),
				n.depthMask(l),
				c && n.enable(n.SCISSOR_TEST);
		}
		setFluidMeshesVisible(e, t, n) {
			if (!n) {
				this._fluidVisibility.clear();
				for (let n of e.children)
					n instanceof Dn &&
						n.material === t &&
						(this._fluidVisibility.set(n, n.visible), (n.visible = !1));
				return;
			}
			for (let e of this._fluidVisibility.keys())
				e.visible = this._fluidVisibility.get(e);
			this._fluidVisibility.clear();
		}
	},
	SUe = `float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				// Square shadow map (Sun sets width == height), so a scalar radius in texels is fine.
				float radius = shadowRadius * texelSize.x;

				// Per-fragment rotation: turns the disk's fixed banding into fine noise that
				// reads as a smooth gradient instead of visible sampling rings / speckles.
				float noise = fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
				float rotAngle = noise * 6.2831853;
				float cosR = cos( rotAngle );
				float sinR = sin( rotAngle );
				mat2 rotation = mat2( cosR, sinR, -sinR, cosR );

				const int PCF_SAMPLES = 16;
				// Vogel disk, precomputed: r = sqrt( ( i + 0.5 ) / 16 ), theta = i * 2.3999632 (the
				// golden angle). The points depend only on the loop index — identical for every
				// fragment — so baking them saves 32 sin/cos + 16 sqrt per shadowed fragment; only
				// the noise rotation above stays per-fragment.
				const vec2 VOGEL_DISK[ 16 ] = vec2[](
					vec2( 0.1767767, 0.0000000 ), vec2( -0.2257722, 0.2068258 ), vec2( 0.0345580, -0.3937712 ), vec2( 0.2845713, 0.3711727 ),
					vec2( -0.5222232, -0.0923739 ), vec2( 0.4946953, -0.3146848 ), vec2( -0.1654658, 0.6155250 ), vec2( -0.3155616, -0.6075943 ),
					vec2( 0.6846422, 0.2500301 ), vec2( -0.7122560, 0.2940091 ), vec2( 0.3433543, -0.7337287 ), vec2( 0.2537305, 0.8089319 ),
					vec2( -0.7647461, -0.4431856 ), vec2( 0.8971339, -0.1972327 ), vec2( -0.5475066, 0.7787725 ), vec2( -0.1264872, -0.9760896 )
				);

				float sum = 0.0;

				for ( int i = 0; i < PCF_SAMPLES; i ++ ) {

					vec2 disk = rotation * VOGEL_DISK[ i ];
					// Hardware depth comparison (sampler2DShadow): each tap is itself 2x2 PCF-filtered.
					sum += texture( shadowMap, vec3( shadowCoord.xy + disk * radius, shadowCoord.z ) );

				}

				shadow = sum / float( PCF_SAMPLES );

			}

			return mix( 1.0, shadow, shadowIntensity );

		}`,
	CUe =
		/float getShadow\(\s*sampler2DShadow[\s\S]*?return mix\(\s*1\.0,\s*shadow,\s*shadowIntensity\s*\);\s*\}/,
	PJ = !1;
function wUe() {
	if (PJ) return;
	PJ = !0;
	let e = ir.shadowmap_pars_fragment,
		t = e.replace(CUe, SUe);
	if (t === e) {
		console.warn(
			`[shadows] could not install custom soft PCF; falling back to built-in filtering`,
		);
		return;
	}
	ir.shadowmap_pars_fragment = t;
}
var TUe = 256;
function FJ(e) {
	return e.getBlock().equals(G.water);
}
function IJ(e) {
	return e.getBlock().material === R.lava;
}
function LJ(e, t, n, r) {
	if (r(e.getBlockState(t.up()))) return 1;
	let i = Number(n.getProp(`level`) ?? 0);
	return 1 - $p.getLiquidHeightPercent(i);
}
function EUe(e, t, n, r) {
	let i = new I(Math.floor(t), Math.floor(n), Math.floor(r)),
		a = e.getBlockState(i);
	if (FJ(a)) {
		if (n >= i.y + LJ(e, i, a, FJ))
			return { submerged: !1, lava: !1, depthBelowSurface: 0 };
		let t = i,
			r = a;
		for (; t.y + 1 < TUe; ) {
			let n = t.up(),
				i = e.getBlockState(n);
			if (!FJ(i)) break;
			(t = n), (r = i);
		}
		let o = t.y + LJ(e, t, r, FJ);
		return { submerged: !0, lava: !1, depthBelowSurface: Math.max(0, o - n) };
	}
	return IJ(a)
		? n >= i.y + LJ(e, i, a, IJ)
			? { submerged: !1, lava: !1, depthBelowSurface: 0 }
			: { submerged: !0, lava: !0, depthBelowSurface: 0 }
		: { submerged: !1, lava: !1, depthBelowSurface: 0 };
}
var RJ = { submerged: !1, depthBelowSurface: 0, lava: !1 };
function zJ(e, t = 0, n = !1) {
	(RJ.submerged = e), (RJ.depthBelowSurface = t), (RJ.lava = n);
}
var DUe = 48,
	OUe = 2,
	kUe = 6,
	AUe = 4,
	jUe = 4,
	MUe = 5,
	NUe = 14,
	PUe = 9,
	FUe = 2,
	IUe = 12;
function BJ(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
var LUe = class {
		N = DUe;
		voxelSize = OUe;
		halfVoxel = 1;
		texture = null;
		frontData = new Uint8Array();
		backData = new Uint8Array();
		frontOX = 0;
		frontOY = 0;
		frontOZ = 0;
		backOX = 0;
		backOY = 0;
		backOZ = 0;
		building = !1;
		buildCursor = 0;
		everBuilt = !1;
		refreshCursor = 0;
		uploadDirty = !1;
		_state = {
			texture: null,
			originX: 0,
			originY: 0,
			originZ: 0,
			invExtent: 1,
		};
		out = [0, 0, 0, 255];
		get state() {
			if (!this.everBuilt || !this.texture) return null;
			let e = this.voxelSize;
			return (
				(this._state.texture = this.texture),
				(this._state.originX = this.frontOX * e),
				(this._state.originY = this.frontOY * e),
				(this._state.originZ = this.frontOZ * e),
				(this._state.invExtent = 1 / (this.N * e)),
				this._state
			);
		}
		ensureAllocated() {
			if (this.texture) return;
			let e = this.N * this.N * this.N * 4;
			(this.frontData = new Uint8Array(e)), (this.backData = new Uint8Array(e));
			let t = new Gn(this.frontData, this.N, this.N, this.N);
			(t.format = lr),
				(t.type = Ln),
				(t.minFilter = bn),
				(t.magFilter = bn),
				(t.wrapS = t.wrapT = t.wrapR = _r),
				(t.needsUpdate = !0),
				(this.texture = t);
		}
		update(e, t) {
			this.ensureAllocated();
			let n = this.N >> 1,
				r = Math.floor(t.x / this.voxelSize) - n,
				i = Math.floor(t.y / this.voxelSize) - n,
				a = Math.floor(t.z / this.voxelSize) - n;
			if (this.building) this.advanceBuild(e);
			else {
				let t = Math.max(
					Math.abs(r - this.frontOX),
					Math.abs(i - this.frontOY),
					Math.abs(a - this.frontOZ),
				);
				!this.everBuilt || t > jUe
					? (this.startBuild(r, i, a), this.advanceBuild(e))
					: this.rollingRefresh(e);
			}
			this.uploadDirty &&= (this.uploadTexture(), !1);
		}
		startBuild(e, t, n) {
			(this.building = !0),
				(this.buildCursor = 0),
				(this.backOX = e),
				(this.backOY = t),
				(this.backOZ = n);
		}
		advanceBuild(e) {
			let t = Math.min(this.buildCursor + kUe, this.N);
			for (let n = this.buildCursor; n < t; n++)
				this.buildSlab(
					e,
					this.backData,
					this.backOX,
					this.backOY,
					this.backOZ,
					n,
				);
			if (((this.buildCursor = t), this.buildCursor >= this.N)) {
				let e = this.frontData;
				(this.frontData = this.backData),
					(this.backData = e),
					(this.frontOX = this.backOX),
					(this.frontOY = this.backOY),
					(this.frontOZ = this.backOZ),
					(this.building = !1),
					(this.everBuilt = !0),
					(this.refreshCursor = 0),
					(this.uploadDirty = !0);
			}
		}
		rollingRefresh(e) {
			for (let t = 0; t < AUe; t++) {
				let n = (this.refreshCursor + t) % this.N;
				this.buildSlab(
					e,
					this.frontData,
					this.frontOX,
					this.frontOY,
					this.frontOZ,
					n,
				);
			}
			(this.refreshCursor = (this.refreshCursor + AUe) % this.N),
				(this.uploadDirty = !0);
		}
		buildSlab(e, t, n, r, i, a) {
			let { N: o, voxelSize: s, halfVoxel: c, out: l } = this;
			for (let u = 0; u < o; u++)
				for (let d = 0; d < o; d++) {
					let f = (n + d) * s + c,
						p = (r + u) * s + c,
						m = (i + a) * s + c;
					this.computeVoxel(e, f, p, m);
					let h = (d + o * (u + o * a)) * 4;
					(t[h] = l[0]),
						(t[h + 1] = l[1]),
						(t[h + 2] = l[2]),
						(t[h + 3] = l[3]);
				}
		}
		computeVoxel(e, t, n, r) {
			let i = this.out,
				a = Wm(e, t, n, r),
				o = Wm(e, t, n + PUe, r),
				s = BJ(MUe, NUe, a),
				c = 1 - BJ(FUe, IUe, o);
			(i[0] = (s * 255 + 0.5) | 0),
				(i[1] = (c * 255 + 0.5) | 0),
				(i[2] = 0),
				(i[3] = 255);
		}
		uploadTexture() {
			this.texture &&
				((this.texture.image.data = this.frontData),
				(this.texture.needsUpdate = !0));
		}
		release() {
			(!this.texture && this.frontData.length === 0) ||
				(this.texture?.dispose(),
				(this.texture = null),
				(this.frontData = new Uint8Array()),
				(this.backData = new Uint8Array()),
				(this.everBuilt = !1),
				(this.building = !1),
				(this.buildCursor = 0),
				(this.refreshCursor = 0),
				(this.uploadDirty = !1));
		}
		dispose() {
			this.release();
		}
	},
	VJ = { steps: 16, resolutionScale: 0.5, temporal: !0, maxDistance: 256 },
	RUe = 48,
	zUe = 8,
	HJ = 0.99999,
	BUe = `
  out vec2 vUv;
  void main() {
    vUv = uv;
    // FullScreenQuad's triangle spans clip space already, so use position directly.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,
	VUe = `
  in vec2 vUv;
  out vec4 fragColor;

  #define FOG_MAX_STEPS ${RUe}
  #define FOG_MAX_OCC_STEPS ${zUe}
  #define GI_HDR_RANGE ${(2).toFixed(1)}
  #define SKY_DEPTH_THRESHOLD ${HJ}
  #define GOD_RAYS_BACKSCATTER ${rUe.toFixed(3)}

  uniform sampler2D tDepth;        // full-res scene depth (RenderPass byproduct)
  uniform sampler2D tHistory;      // previous resolved buffer (low res), for temporal accumulation

  // Camera / reconstruction
  uniform mat4 uInvProjection;     // camera.projectionMatrixInverse
  uniform mat4 uCameraMatrixWorld; // camera.matrixWorld (view -> world)
  uniform mat4 uViewProj;          // projection * view (world -> clip), for the sun contact-shadow reproject
  uniform mat4 uPrevViewProj;      // previous frame's projection * viewMatrix (for reprojection)
  uniform vec3 uCameraPos;         // camera world position
  uniform float uNear;             // camera near plane (to linearize depth in the occlusion march)
  uniform float uFar;              // camera far plane
  uniform float uSteps;            // live raymarch step count (<= FOG_MAX_STEPS)
  uniform float uMaxDistance;      // far march distance in blocks
  uniform float uTime;             // seconds, for animated jitter
  uniform float uFrame;            // frame index, decorrelates the jitter across frames

  // Density model (fog)
  uniform float uBaseDensity;      // global fog density (slider * tier); 0 on a god-rays-only frame
  uniform float uHeightFalloff;    // exponential height falloff rate
  uniform float uFogBaseHeight;    // world Y the height fog is densest below
  uniform float uHeightDensity;    // how strongly height fog thickens toward the ground
  uniform float uCaveFactor;       // 0..1 sky visibility at the camera (1 = open sky) — fallback only
  uniform float uCaveDensity;      // density multiplier when fully enclosed AND buried (caves)
  uniform float uBuildingDensity;  // density multiplier when enclosed but thinly covered (buildings)
  uniform float uDimensionDensity; // per-dimension multiplier (Nether/End)
  uniform float uTimeDensity;      // time-of-day factor for SKY-EXPOSED fog (dawn/dusk 1, midday low, night 0)
  uniform float uFogTauCap;        // max total fog optical depth per ray (bounds distant white-out)

  // Per-sample sky-exposure volume (camera-relative). When enabled it replaces the single global
  // uCaveFactor with a value sampled at each marched point, so fog can be suppressed inside a
  // building while the open air around it (and any cave) keeps its fog — regardless of where the
  // camera is. See FogExposureVolume: R = exposure (0 enclosed .. 1 open sky), G = caveness (0 thin
  // cover / building .. 1 deeply buried / cave). It also gates the sun shafts (no shafts indoors).
  uniform float uFogVolEnabled;    // 1 = sample the exposure volume instead of uCaveFactor
  uniform sampler3D uFogVolTex;    // R = exposure, G = caveness
  uniform vec3 uFogVolOrigin;      // world-space min corner of the volume
  uniform vec3 uFogVolInvExtent;   // 1 / extent (per axis)

  // Lighting — ambient (sky)
  uniform vec3 uSkyColor;          // ambient in-scatter colour (sky tint, warm at sunrise/sunset)
  uniform vec3 uFogColor;          // base fog tint (dimension dependent)
  uniform float uSunLight;         // day/night sky multiplier (dims night)

  // Lighting — directional sun shafts (god rays), folded into the same march.
  uniform float uGodRayEnabled;    // 1 = accumulate the sun term + occlusion this frame
  uniform vec3 uSunDir;            // world direction toward the sun
  uniform vec3 uSunColor;          // warm beam tint
  uniform float uGodRayStrength;   // beam exposure (God Rays Intensity)
  uniform float uGodRaySigma;      // thin god-ray air scattering per block (God Rays Density)
  uniform float uPhasePower;       // directional falloff exponent (God Rays Spread)
  uniform float uDayGate;          // 0 at the horizon .. 1 through the day (kills shafts at night)
  uniform float uOcclusionSteps;   // live contact-shadow steps toward the sun (0 = phase glow only)
  uniform float uOcclusionStepLen; // world blocks per occlusion step

  // Emissive (Voxel GI volume)
  uniform float uFogGIEnabled;     // 1 = sample the GI radiance volume for emissive glow
  uniform sampler3D uGITex;        // rgb = encoded radiance, a = occupancy
  uniform vec3 uGIOrigin;          // world-space min corner of the volume
  uniform vec3 uGIInvExtent;       // 1 / extent (per axis)
  uniform float uEmissiveStrength; // multiplier on sampled emissive radiance (clamped)

  // Temporal
  uniform float uTemporal;         // 1 = blend with reprojected history
  uniform float uHistoryWeight;    // 0..~0.9, dropped on fast camera motion

  uniform float uDebugView;        // 0 normal; 1 density; 2 lighting; 3 emissive

  // Robust non-finite test that survives aggressive shader optimisation. The usual x != x NaN
  // check is unreliable under ANGLE/Metal's fast-math (the compiler assumes no NaN/Inf exists and
  // folds the comparison to a constant false), which is exactly why the sky could still go black on
  // macOS while Windows/D3D11 — where the same guard isn't folded — stays fine. Testing the raw IEEE
  // exponent bits instead (all ones => Inf or NaN) can't be optimised away because it never does a
  // floating-point comparison. GLSL3 gives us floatBitsToUint for free.
  bool anyNonFinite(vec4 v) {
    uvec4 expo = floatBitsToUint(v) & uvec4(0x7F800000u);
    return any(equal(expo, uvec4(0x7F800000u)));
  }

  // Hash-based blue-noise-ish dither in [0,1). Decorrelated per pixel and per frame so the
  // jittered ray start spreads banding into fine noise (cleaned up by temporal when on).
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Eye-space distance to the surface and the world-space view ray direction. With the camera's
  // extreme near/far, window depth is crammed against 1.0, so we never threshold it inside the
  // march — we always reconstruct the true view distance and clamp the march to it.
  //
  // Reconstructing at the FAR PLANE (a sky pixel, depth ~ 1.0) is numerically dangerous: with
  // far = 1e7 the perspective w resolves to clip.z*(near-far) + (far+near), the difference of two
  // ~1e7 float32 values, which catastrophically cancels to near-zero noise whose sign and magnitude
  // depend on the GPU's rounding. On ANGLE/D3D11 (Windows Chrome) it lands positive and the sky
  // renders; on ANGLE/Metal (macOS Chrome) it can round to zero or negative, so the divide explodes
  // to Inf and viewPos.xyz / viewDist becomes Inf/Inf = NaN — the NaN poisons the in-scattered
  // colour and the whole sky goes black the instant god rays start marching the backdrop (the
  // composite's x != x guard doesn't reliably survive Metal's fast-math). This is the same
  // cancellation linearizeDepth() already defends against; it bites here only because sky pixels run
  // reconstruct() solely when god rays are on (otherwise they take the early sky bypass).
  //
  // Fix: derive the DIRECTION from a well-conditioned fixed mid-depth (ndc z = 0). The unprojected
  // view points for a pixel are all collinear with the camera origin, so the ray direction is
  // identical at any depth — but mid-depth keeps w well clear of zero, free of the far-plane
  // cancellation. The true depth is used only for the DISTANCE (guarded divide), which the caller
  // ignores for sky pixels (it marches to uMaxDistance instead).
  void reconstruct(vec2 uv, float depth, out float viewDist, out vec3 rayDir) {
    vec2 ndc = uv * 2.0 - 1.0;

    // Depth-independent ray direction from a stable mid-depth unprojection. mat3(uCameraMatrixWorld)
    // is the camera's rotation (orthonormal), so a single normalize after it is exact.
    vec3 dirView = (uInvProjection * vec4(ndc, 0.0, 1.0)).xyz;
    rayDir = normalize(mat3(uCameraMatrixWorld) * dirView);

    // Surface distance from the true depth. length(v/w) == length(v)/|w|, so dividing by the guarded
    // |w| keeps the magnitude correct while making a far-plane sky pixel's ~0 w resolve to a large-
    // but-finite distance instead of Inf/NaN (it is unused for sky, but must never go non-finite).
    vec4 viewPos = uInvProjection * vec4(ndc, depth * 2.0 - 1.0, 1.0);
    viewDist = length(viewPos.xyz) / max(abs(viewPos.w), 1e-6);
  }

  // Per-sample enclosure at a world position, returning BOTH:
  //   .x = density multiplier — open sky => 1 (full outdoor fog); a building interior =>
  //        uBuildingDensity (~0, no fog); a cave => uCaveDensity (the misty boost).
  //   .y = sky-light scale — how much of the sky/sun ambient reaches this point: 1 in open air,
  //        0 deep in a cave. Also gates the sun shafts (carved by enclosure per sample).
  // When the exposure volume isn't available (volume not built, or a skyless dimension) we fall back
  // to the single camera-sampled uCaveFactor for density and let the dimension's ambient sky colour
  // apply in full (sky scale 1), reproducing the original behaviour.
  vec2 fogEnclosure(vec3 pos) {
    if (uFogVolEnabled < 0.5) return vec2(mix(uCaveDensity, 1.0, uCaveFactor), 1.0);
    vec3 c = (pos - uFogVolOrigin) * uFogVolInvExtent;
    // Outside the volume => treat as open sky so distant terrain keeps its fog and sky tint.
    if (any(lessThan(c, vec3(0.0))) || any(greaterThan(c, vec3(1.0)))) return vec2(1.0, 1.0);
    // textureLod (explicit LOD 0): this read lives in the dynamically-exited raymarch loop, where an
    // implicit-LOD fetch's screen-space derivatives are undefined (matches emissiveAt below).
    vec2 v = textureLod(uFogVolTex, c, 0.0).rg;
    float exposure = v.r; // 0 enclosed .. 1 open sky
    float caveness = v.g; // 0 building (thin cover) .. 1 cave (buried)
    float interior = mix(uBuildingDensity, uCaveDensity, caveness);
    return vec2(mix(interior, 1.0, exposure), exposure);
  }

  // Fog density at a world position: global * height (thicker near/below the ground) *
  // enclosure (per-sample: outdoor full, buildings cleared, caves misty) * dimension. Clamped so a
  // low height-falloff can't blow the density up far below the base height. Also outputs the sky
  // scale (how much sky/sun ambient lights this point) so the caller can keep caves out of daylight.
  float fogDensityAt(vec3 pos, out float skyScale) {
    float height = exp(-(pos.y - uFogBaseHeight) * uHeightFalloff);
    height = clamp(mix(1.0, height, uHeightDensity), 0.0, 4.0);
    vec2 enc = fogEnclosure(pos);
    skyScale = enc.y;
    // Time-of-day (morning/evening fog): scales only the sky-exposed air — an enclosed sample
    // (cave) keeps its constant mist, since underground has no day/night cycle. Blended by the
    // per-sample exposure so a cave mouth transitions smoothly.
    float timeScale = mix(1.0, uTimeDensity, enc.y);
    return uBaseDensity * uDimensionDensity * height * enc.x * timeScale;
  }

  // Emissive radiance from the GI volume at a world position (torch/lava/portal glow). Returns
  // zero outside the volume so out-of-range steps add nothing.
  //
  // textureLod (explicit LOD 0), not texture(): this sample lives inside the raymarch loop, which
  // has a dynamic exit. An implicit-LOD fetch needs screen-space derivatives (a "gradient
  // instruction"), which are undefined under non-uniform control flow — ANGLE/D3D warns X3595.
  // The GI volume has no mip chain anyway, so LOD 0 is the only level and the result is identical.
  vec3 emissiveAt(vec3 pos) {
    if (uFogGIEnabled < 0.5) return vec3(0.0);
    vec3 c = (pos - uGIOrigin) * uGIInvExtent;
    if (any(lessThan(c, vec3(0.0))) || any(greaterThan(c, vec3(1.0)))) return vec3(0.0);
    return textureLod(uGITex, c, 0.0).rgb * GI_HDR_RANGE;
  }

  // --- Directional sun (god-ray) helpers ----------------------------------------------------
  // Art-directed scattering weight toward the sun: brightest looking into it, a healthy mid-level at
  // right angles, and a non-zero floor (GOD_RAYS_BACKSCATTER) looking directly away so the sun-lit
  // air stays visible with your back to the sun instead of going black. uPhasePower tunes how tightly
  // the forward lobe concentrates toward the sun; the result still rises monotonically toward it.
  float sunPhase(float cosTheta, float power) {
    float aim = clamp(cosTheta * 0.5 + 0.5, 0.0, 1.0);
    return mix(GOD_RAYS_BACKSCATTER, 1.0, pow(aim, power));
  }

  // Window depth [0,1] -> positive view-space forward distance (blocks). Same well-conditioned form
  // the composite uses (far*(1-d) + d*near never subtracts two ~1e7 values, so a sky pixel resolves
  // to a large-but-finite uFar rather than Inf/NaN). textureLod isn't needed for the value itself,
  // but the tDepth taps that feed it live in the dynamically-exited occlusion loop.
  float linearizeDepth(float d) {
    return (uNear * uFar) / (uFar * (1.0 - d) + d * uNear);
  }

  // Screen-space contact shadow toward the sun: 1.0 if an occluder is found between P and the sun,
  // else 0.0. Marches P toward the WORLD sun direction, reprojects each step into the depth buffer
  // and flags it occluded when the visible surface there sits in front of the step (within a
  // thickness, so a far background isn't mistaken for a thin blocker). Reprojecting world points is
  // what makes this work with the sun off-screen — only the near part of the path needs to be on
  // screen, and that is where the tree/terrain occluders actually are.
  //
  // The depth compare is in view-space FORWARD Z, not Euclidean distance: the reprojected step q and
  // the scene surface sampled at its uv lie on the same camera ray, so their view-z ordering is
  // identical to their distance ordering — but view-z is just clip.w (already computed for the
  // reproject) and linearizeDepth (one madd + divide), which deletes the per-step mat4 unprojection
  // + two length() sqrts the old Euclidean sceneDistAt paid on every one of up to 108 taps/pixel.
  float sunShadow(vec3 P, float jitter) {
    if (uOcclusionSteps < 0.5) return 0.0;
    vec3 q = P + uSunDir * (uOcclusionStepLen * jitter);
    for (int k = 0; k < FOG_MAX_OCC_STEPS; k++) {
      if (float(k) >= uOcclusionSteps) break;
      q += uSunDir * uOcclusionStepLen;
      vec4 clip = uViewProj * vec4(q, 1.0);
      if (clip.w <= 0.0) break;                                        // behind the camera -> assume lit
      vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) break; // path left screen -> assume lit
      float sceneZ = linearizeDepth(textureLod(tDepth, uv, 0.0).r);    // surface forward view-z
      float qZ = clip.w;                                               // step's forward view-z (== -viewZ)
      if (sceneZ < qZ - 0.5 && qZ - sceneZ < 24.0) return 1.0;
    }
    return 0.0;
  }

  void main() {
    float depth = texture(tDepth, vUv).r;
    bool isSky = depth >= SKY_DEPTH_THRESHOLD;

    // Sky / sun / moon / stars (all at view distances ~1e5): on a fog-only frame they skip the
    // raymarch entirely (full transmittance + zero inscatter), so the composite passes the scene
    // through unchanged and the celestial backdrop is never darkened. With god rays on, those same
    // sky pixels still need the directional sun glow, so they ARE marched — but with the fog masked
    // off below (fogMask = 0), so only the shafts accumulate and the sky stays intact.
    if (isSky && uGodRayEnabled < 0.5) {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }

    float viewDist;
    vec3 rayDir;
    reconstruct(vUv, depth, viewDist, rayDir);

    // Terrain stops the march at the visible surface (fog never renders through it); sky pixels
    // march the full air range so the sun glow reads against the backdrop.
    float marchEnd = isSky ? uMaxDistance : min(viewDist, uMaxDistance);
    float fogMask = isSky ? 0.0 : 1.0; // no fog along sky rays — keeps the backdrop un-darkened
    // Bounded surface point for temporal reprojection.
    vec3 reprojWorld = uCameraPos + rayDir * marchEnd;

    int steps = int(uSteps + 0.5);
    float stepLen = marchEnd / uSteps;
    float jitter = hash12(vUv * 1024.0 + uFrame * 7.13 + uTime);

    // Sun terms are constant along a straight view ray, so compute the phase once.
    float phase = sunPhase(dot(rayDir, uSunDir), uPhasePower);

    // Loop invariants: sunSeg and the sky-ambient base are pure uniform products × the constant
    // stepLen, so hoist them out of the per-step body (the shader compiler is not guaranteed to
    // lift them across the loop's data-dependent exit on every driver).
    float sunSeg = uGodRaySigma * uGodRayEnabled * stepLen;    // thin god-ray air per segment
    vec3 skyAmbientBase = uSkyColor * uSunLight * uFogColor;   // sky/sun in-scatter tint, pre-skyScale

    vec3 fogInscatter = vec3(0.0);
    // Raw scattered sun amount (scalar). The warm tint + the saturating beam response are applied
    // once AFTER the march: accumulating linearly here and saturating at the end is what stops
    // terrain toward the sun and distant haze from blowing out while faint near shafts still read.
    float sunAccum = 0.0;
    // Two transmittances: Tscene (fog only) attenuates the scene and is the output alpha; Tsun
    // (fog + thin god-ray air) attenuates/saturates the sun shafts only, so the thin shaft medium
    // never darkens the scene or sky.
    float Tscene = 1.0;
    float Tsun = 1.0;
    vec3 dbgEmissive = vec3(0.0);
    // Total fog optical depth accrued so far, capped at uFogTauCap. Without the cap, a long
    // near-ground ray through the terrain-hugging layer saturates (transmittance -> ~0) and every
    // distant surface collapses into a wall of bright sky-tinted inscatter — the "everything far
    // away is white" artifact. Capping the RAY's total optical depth (not the per-sample density)
    // bounds both the attenuation and the inscatter together, so heavy morning fog still reads
    // dense nearby while distant terrain keeps a visible silhouette through it.
    float fogTau = 0.0;

    float t = stepLen * jitter;
    for (int i = 0; i < FOG_MAX_STEPS; i++) {
      if (i >= steps || t >= marchEnd) break;
      vec3 pos = uCameraPos + rayDir * t;
      float skyScale;
      float fogDens = fogDensityAt(pos, skyScale) * fogMask;
      float fogSeg = fogDens * stepLen;                          // fog optical depth this segment
      fogSeg = min(fogSeg, max(uFogTauCap - fogTau, 0.0));       // spend only the remaining budget
      fogTau += fogSeg;

      // Per-segment extinction, each exp evaluated ONCE and reused for both the in-scatter weight
      // (1 - a) and the running transmittance update (T *= a) below — the old body computed each
      // of these two exp()s twice per step.
      float aScene = exp(-fogSeg);              // fog-only extinction this segment
      float aSun = exp(-(fogSeg + sunSeg));     // fog + thin god-ray air extinction this segment

      // AMBIENT: sky/sun-tinted fog + emissive block glow, scattering off the fog and attenuated by
      // the fog path only. The sky term is scaled by this sample's sky exposure (skyScale), so open-
      // air fog is lit by the sky while cave fog is lit only by emissive sources. The sky colour
      // carries time-of-day warmth, so sunrise/sunset fog reads warm and night fog dim via uSunLight.
      if (fogSeg > 1e-6) {
        vec3 emissive = emissiveAt(pos) * uEmissiveStrength;
        vec3 ambient = skyAmbientBase * skyScale + emissive;
        float w = Tscene * (1.0 - aScene);
        fogInscatter += w * ambient;
        dbgEmissive += w * emissive;
      }

      // SUN SHAFTS (god rays): accumulate the raw directional scatter — carved by the contact march,
      // scattering off the fog AND the thin god-ray air (so the shafts get denser/brighter where the
      // fog is denser, yet still read with fog off), saturated by the combined extinction (Tsun) and
      // killed at night (uDayGate) or underground (per-sample skyScale when the exposure volume is
      // live, else the global cave factor). The tint + tone curve are applied to the total below.
      if (uGodRayEnabled > 0.5) {
        float lit = 1.0 - sunShadow(pos, jitter);
        float gate = uDayGate * (uFogVolEnabled > 0.5 ? skyScale : uCaveFactor);
        float w = Tsun * (1.0 - aSun);
        sunAccum += w * phase * lit * gate;
      }

      Tscene *= aScene;
      Tsun *= aSun;
      if (Tscene < 0.01 && Tsun < 0.01) break;
      t += stepLen;
    }

    // Saturating beam response: uGodRayStrength is an EXPOSURE that lifts faint near shafts without
    // ever pushing the layer past the warm sun tint, so the sun disc / dense haze / terrain toward
    // the sun never blow out (a plain linear add made close-to-sun terrain far too bright). The
    // shafts are denser-but-capped in heavy fog rather than unbounded-bright.
    vec3 sunBeams = (1.0 - exp(-sunAccum * uGodRayStrength)) * uSunColor;
    vec3 inscatter = fogInscatter + sunBeams;

    vec4 result = vec4(inscatter, Tscene);

    // Temporal accumulation: reproject this pixel's surface into the previous frame and blend
    // with the stored result there. History is rejected when it reprojects off-screen, and its
    // weight is dropped on fast camera motion (uHistoryWeight) so motion can't smear/ghost.
    if (uTemporal > 0.5 && uHistoryWeight > 0.001) {
      vec4 prevClip = uPrevViewProj * vec4(reprojWorld, 1.0);
      if (prevClip.w > 0.0) {
        vec2 prevUv = (prevClip.xy / prevClip.w) * 0.5 + 0.5;
        if (all(greaterThanEqual(prevUv, vec2(0.0))) && all(lessThanEqual(prevUv, vec2(1.0)))) {
          vec4 history = texture(tHistory, prevUv);
          result = mix(result, history, uHistoryWeight);
        }
      }
    }

    // Final safety net: if anything in the march produced a NaN/Inf (e.g. a driver-specific
    // far-plane reconstruction quirk we haven't anticipated), collapse this pixel to "no fog, full
    // transmittance" so the composite passes the scene/sky through untouched instead of writing black.
    // Uses the bit-test above, not x != x, so it holds even under Metal's fast-math. Belt-and-braces
    // with the reconstruct() fix: that removes the known source, this guarantees the sky can never go
    // black even if another one exists on some GPU.
    if (anyNonFinite(result)) result = vec4(0.0, 0.0, 0.0, 1.0);

    if (uDebugView > 0.5) {
      if (uDebugView < 1.5) fragColor = vec4(vec3(1.0 - result.a), 1.0);   // density (fog opacity)
      else if (uDebugView < 2.5) fragColor = vec4(result.rgb, 1.0);        // total inscatter (fog + shafts)
      else fragColor = vec4(dbgEmissive, 1.0);                             // emissive only
      return;
    }

    fragColor = result;
  }
`,
	HUe = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,
	UUe = `
  #define SKY_DEPTH_THRESHOLD ${HJ}

  uniform sampler2D tScene;     // the lit scene (HDR)
  uniform sampler2D tFog;       // low-res buffer: rgb = inscatter (fog + shafts), a = transmittance
  uniform sampler2D tDepth;     // full-res scene depth, for the bilateral upsample + flare occlusion
  uniform vec2 uFogTexel;       // 1 / fog buffer resolution
  uniform float uNear;          // camera near (to linearize depth)
  uniform float uFar;           // camera far
  uniform float uMinTransmittance; // floor so fog never fully hides the scene (readability)
  uniform float uDebugView;     // when > 0, show the fog buffer directly (debug)

  // Lens flare (god rays only). The shafts themselves are already in tFog; this is the extra
  // sun-facing screen artifact, drawn only when the sun actually projects on screen.
  uniform float uGodRayEnabled; // 1 = god rays on this frame (gates the flare)
  uniform vec2 uSunScreenPos;   // sun position in UV space
  uniform float uSunOnScreen;   // 1 when the sun projects in front of the camera
  uniform float uSunIntensity;  // 0..1 day/night (gates the flare)
  uniform float uAspect;        // viewport aspect (flare geometry)

  varying vec2 vUv;

  // Window depth [0,1] -> positive view-space distance (blocks). With the camera's huge far
  // plane, window depth is crammed against 1.0, so silhouette edges are invisible in raw depth;
  // linearizing first is what makes the bilateral weighting actually reject across edges.
  //
  // NOTE the denominator is written as far*(1-d) + d*near, NOT the textbook far - d*(far-near):
  // with far ~1e7 the textbook form computes 1e7 - 1e7 in float32 for sky pixels (d == 1.0),
  // which rounds to 0 and yields Inf -> NaN through the weights -> a black sky. This form never
  // subtracts two huge near-equal numbers, so it stays finite (sky -> near*far/(d*near) = far).
  float linearizeDepth(float d) {
    return (uNear * uFar) / (uFar * (1.0 - d) + d * uNear);
  }

  // Joint-bilateral upsample: bilinearly blend the 4 surrounding low-res texels, but weight each by
  // how close its (linear) surface distance is to this full-res pixel's, with a relative tolerance.
  // This keeps the smooth half/quarter-res result from haloing across block edges.
  vec4 upsampleFog(vec2 uv, float centerLin) {
    vec2 res = 1.0 / uFogTexel;
    vec2 fc = uv * res - 0.5;          // continuous low-res texel coordinate
    vec2 base = floor(fc);
    vec2 f = fc - base;                // bilinear fraction
    vec4 sum = vec4(0.0);
    float wsum = 0.0;
    float tol = max(centerLin * 0.15, 1.0);
    for (int j = 0; j < 2; j++) {
      for (int i = 0; i < 2; i++) {
        vec2 texelCenter = (base + vec2(float(i), float(j)) + 0.5) * uFogTexel;
        float bw = (i == 0 ? 1.0 - f.x : f.x) * (j == 0 ? 1.0 - f.y : f.y);
        float lin = linearizeDepth(texture2D(tDepth, texelCenter).r);
        float dw = exp(-abs(lin - centerLin) / tol);
        float w = bw * dw + 1e-4;
        sum += texture2D(tFog, texelCenter) * w;
        wsum += w;
      }
    }
    return sum / wsum;
  }

  float rayHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  // soft 0..1 visibility of the sun's screen position, so the flare fades behind terrain
  float sunOcclusionAt(vec2 sunUv) {
    if (sunUv.x < 0.0 || sunUv.x > 1.0 || sunUv.y < 0.0 || sunUv.y > 1.0) return 0.0;
    float vis = 0.0;
    vis += texture2D(tDepth, sunUv).r >= 0.9999 ? 1.0 : 0.0;
    vis += texture2D(tDepth, sunUv + vec2(0.013, 0.0)).r >= 0.9999 ? 1.0 : 0.0;
    vis += texture2D(tDepth, sunUv + vec2(-0.013, 0.0)).r >= 0.9999 ? 1.0 : 0.0;
    vis += texture2D(tDepth, sunUv + vec2(0.0, 0.013)).r >= 0.9999 ? 1.0 : 0.0;
    vis += texture2D(tDepth, sunUv + vec2(0.0, -0.013)).r >= 0.9999 ? 1.0 : 0.0;
    return vis * 0.2;
  }

  // How much sun actually reaches the eye (read from the composited scene): dims behind clouds.
  float sunSceneBrightness(vec2 sunUv) {
    if (sunUv.x < 0.0 || sunUv.x > 1.0 || sunUv.y < 0.0 || sunUv.y > 1.0) return 0.0;
    vec3 c = texture2D(tScene, sunUv).rgb;
    c += texture2D(tScene, sunUv + vec2(0.014, 0.0)).rgb;
    c += texture2D(tScene, sunUv + vec2(-0.014, 0.0)).rgb;
    c += texture2D(tScene, sunUv + vec2(0.0, 0.014)).rgb;
    c += texture2D(tScene, sunUv + vec2(0.0, -0.014)).rgb;
    float lum = dot(c * 0.2, vec3(0.299, 0.587, 0.114));
    return smoothstep(0.28, 0.72, lum);
  }

  vec3 lensFlare(vec2 uv, vec2 sunUv, float vis) {
    vec2 p = uv - 0.5;
    vec2 s = sunUv - 0.5;
    p.x *= uAspect;
    s.x *= uAspect;

    vec3 col = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float tt = 0.2 + fi * 0.34;
      vec2 ghostPos = s * (1.0 - tt);
      float size = 0.018 + 0.035 * fract(fi * 0.41 + 0.17);
      float g = smoothstep(size, 0.0, length(p - ghostPos));
      vec3 tint = 0.55 + 0.45 * cos(6.28318 * fi * 0.16 + vec3(0.0, 2.1, 4.2));
      col += g * g * tint;
    }
    col *= 0.32;

    float thin = smoothstep(0.012, 0.0, abs(p.y - s.y));
    float ext = smoothstep(0.55, 0.0, abs(p.x - s.x));
    col += vec3(0.35, 0.55, 1.0) * thin * ext * 0.3;

    float aim = 1.0 - smoothstep(0.0, 0.8, length(s));
    return col * vis * aim * uSunIntensity * 0.6;
  }

  void main() {
    vec4 scene = texture2D(tScene, vUv);
    float depth = texture2D(tDepth, vUv).r;
    bool isSky = depth >= SKY_DEPTH_THRESHOLD;

    // Sky bypass: on a fog-only frame the celestial backdrop passes through untouched (the raymarch
    // wrote no inscatter for it anyway). With god rays on, sky pixels carry the sun glow + flare, so
    // they go through the blend below — but as a SKY-forced path (see transmittance/glow below), so a
    // stray value from the march/upsample can never darken or black out the backdrop.
    if (isSky && uGodRayEnabled < 0.5) {
      if (uDebugView > 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
      gl_FragColor = scene;
      return;
    }

    float centerLin = linearizeDepth(depth);
    vec4 fog = upsampleFog(vUv, centerLin);

    if (uDebugView > 0.5) {
      gl_FragColor = vec4(fog.rgb, 1.0);
      return;
    }

    // Sky pixels only reach here with god rays on. By construction the raymarch masks fog OFF the sky
    // ray, so the transmittance is exactly 1 — force it instead of trusting the upsampled alpha, and
    // only ADD a glow clamped to a finite range. This makes the celestial backdrop robust: the worst
    // case is the plain sky with no glow, never a darkened or black sky. (Forcing this, rather than
    // relying on a fast-math-fragile NaN guard, is what reliably stops the macOS/Metal black sky.)
    // For real surfaces keep the physical blend: scene attenuated by the fog transmittance + inscatter.
    float transmittance = isSky ? 1.0 : max(fog.a, uMinTransmittance);
    vec3 outColor = scene.rgb * transmittance + (isSky ? clamp(fog.rgb, 0.0, 8.0) : fog.rgb);

    // Lens flare: additive sun-facing artifact, only when god rays are on and the sun is on screen.
    if (uGodRayEnabled > 0.5 && uSunOnScreen > 0.5) {
      float flareVis = sunOcclusionAt(uSunScreenPos) * mix(0.15, 1.0, sunSceneBrightness(uSunScreenPos));
      outColor += lensFlare(vUv, uSunScreenPos, flareVis);
    }

    // Tiny ordered dither breaks 8-bit banding in the smooth glow.
    outColor += (rayHash(vUv * 1024.0) - 0.5) / 255.0;

    // Safety net: if anything upstream produced a non-finite value (x != x is true only for NaN),
    // fall back to the un-fogged scene so a precision quirk can never black the frame out.
    if (!(outColor.r == outColor.r) || !(transmittance == transmittance)) outColor = scene.rgb;
    gl_FragColor = vec4(outColor, scene.a);
  }
`,
	UJ = 0.011,
	WJ = 0.1,
	GJ = 0.045,
	KJ = 0.7,
	qJ = [
		[0, 1],
		[1500, 1],
		[5e3, 0.12],
		[9e3, 0.12],
		[11500, 0.65],
		[12800, 0.65],
		[13800, 0],
		[23e3, 0],
		[24e3, 1],
	];
function WUe(e) {
	let t = ((e % 24e3) + 24e3) % 24e3;
	for (let e = 1; e < qJ.length; e++) {
		let [n, r] = qJ[e];
		if (t <= n) {
			let [i, a] = qJ[e - 1];
			return a + ((t - i) / (n - i)) * (r - a);
		}
	}
	return qJ[0][1];
}
var JJ = 1.05,
	GUe = 4.6,
	KUe = 2.6,
	qUe = 0,
	JUe = 0.15,
	YUe = 0.5,
	XUe = new Sr(1, 0.95, 0.85),
	ZUe = 0.9,
	QUe = 1.4,
	$Ue = 6,
	eWe = class extends fr {
		_raymarch;
		_composite;
		_quad;
		_fogTargets;
		_historyIndex = 0;
		_marchActive = !1;
		_fogOn = !1;
		_godRayTier = null;
		_resolutionScale = VJ.resolutionScale;
		_fullWidth = 1;
		_fullHeight = 1;
		_prevViewProj = new Vn();
		_viewScratch = new Vn();
		_prevCamPos = new E();
		_prevCamDir = new E(0, 0, -1);
		_prevValid = !1;
		_camDir = new E();
		_frame = 0;
		_sunScreen = new E();
		_debugView = 0;
		constructor() {
			super(), (this.needsSwap = !0);
			let e = {
				minFilter: bn,
				magFilter: bn,
				type: jn,
				format: lr,
				depthBuffer: !1,
				stencilBuffer: !1,
				wrapS: _r,
				wrapT: _r,
			};
			(this._fogTargets = [new Nn(1, 1, e), new Nn(1, 1, e)]),
				(this._raymarch = new Xn({
					glslVersion: nr,
					vertexShader: BUe,
					fragmentShader: VUe,
					depthTest: !1,
					depthWrite: !1,
					uniforms: {
						tDepth: { value: null },
						tHistory: { value: null },
						uInvProjection: { value: new Vn() },
						uCameraMatrixWorld: { value: new Vn() },
						uViewProj: { value: new Vn() },
						uPrevViewProj: { value: new Vn() },
						uCameraPos: { value: new E() },
						uNear: { value: 0.01 },
						uFar: { value: 1e3 },
						uSteps: { value: 16 },
						uMaxDistance: { value: 256 },
						uTime: { value: 0 },
						uFrame: { value: 0 },
						uBaseDensity: { value: UJ },
						uHeightFalloff: { value: WJ },
						uFogBaseHeight: { value: 64 },
						uHeightDensity: { value: 1 },
						uTimeDensity: { value: 1 },
						uFogTauCap: { value: JJ },
						uCaveFactor: { value: 1 },
						uCaveDensity: { value: KUe },
						uBuildingDensity: { value: qUe },
						uDimensionDensity: { value: 1 },
						uFogVolEnabled: { value: 0 },
						uFogVolTex: { value: dF() },
						uFogVolOrigin: { value: new E() },
						uFogVolInvExtent: { value: new E(1, 1, 1) },
						uSkyColor: { value: new Sr(0.6, 0.7, 0.9) },
						uFogColor: { value: new Sr(1, 1, 1) },
						uSunLight: { value: 1 },
						uGodRayEnabled: { value: 0 },
						uSunDir: { value: new E(0, 1, 0) },
						uSunColor: { value: XUe.clone() },
						uGodRayStrength: { value: 1.5 },
						uGodRaySigma: { value: iUe },
						uPhasePower: { value: nUe },
						uDayGate: { value: 1 },
						uOcclusionSteps: { value: 0 },
						uOcclusionStepLen: { value: aUe },
						uFogGIEnabled: { value: 0 },
						uGITex: { value: dF() },
						uGIOrigin: { value: new E() },
						uGIInvExtent: { value: new E(1, 1, 1) },
						uEmissiveStrength: { value: YUe },
						uTemporal: { value: 0 },
						uHistoryWeight: { value: 0 },
						uDebugView: { value: 0 },
					},
				})),
				(this._composite = new Xn({
					vertexShader: HUe,
					fragmentShader: UUe,
					depthTest: !1,
					depthWrite: !1,
					uniforms: {
						tScene: { value: null },
						tFog: { value: null },
						tDepth: { value: null },
						uFogTexel: { value: new br(1, 1) },
						uNear: { value: 0.01 },
						uFar: { value: 1e3 },
						uMinTransmittance: { value: JUe },
						uDebugView: { value: 0 },
						uGodRayEnabled: { value: 0 },
						uSunScreenPos: { value: new br(-1, -1) },
						uSunOnScreen: { value: 0 },
						uSunIntensity: { value: 1 },
						uAspect: { value: 1 },
					},
				})),
				(this._quad = new cr(this._raymarch)),
				this.reconfigure(),
				T.volumetricFog.onChange(() => this.reconfigure()),
				T.fogDensity.onChange(() => this.reconfigure()),
				T.emissiveFogGlow.onChange(() => this.reconfigure()),
				T.godRays.onChange(() => this.reconfigure());
		}
		get active() {
			return this._marchActive;
		}
		get fogEnabled() {
			return this._fogOn;
		}
		reconfigure() {
			let e = T.volumetricFog.value,
				t = tUe(T.godRays.value);
			if (
				((this._fogOn = e),
				(this._godRayTier = t),
				(this._marchActive = e || t != null),
				!this._marchActive)
			)
				return;
			let n = this._raymarch.uniforms,
				r = e ? VJ.steps : 0,
				i = t ? t.steps : 0;
			(n.uSteps.value = Math.max(r, i)),
				(n.uMaxDistance.value = Math.max(
					e ? VJ.maxDistance : 0,
					t ? t.maxDistance : 0,
				)),
				(n.uTemporal.value = (e && VJ.temporal) || (t?.temporal ?? !1) ? 1 : 0),
				(n.uOcclusionSteps.value = t ? t.occlusionSteps : 0),
				(n.uBaseDensity.value = e ? UJ * (T.fogDensity.value / 50) : 0),
				(n.uFogGIEnabled.value = e && T.emissiveFogGlow.value ? 1 : 0),
				(this._resolutionScale = t?.resolutionScale ?? VJ.resolutionScale),
				this.resizeFogTargets();
		}
		resizeFogTargets() {
			if (!this._marchActive) return;
			let e = this._resolutionScale,
				t = Math.max(1, Math.floor(this._fullWidth * e)),
				n = Math.max(1, Math.floor(this._fullHeight * e));
			this._fogTargets[0].setSize(t, n),
				this._fogTargets[1].setSize(t, n),
				this._composite.uniforms.uFogTexel.value.set(1 / t, 1 / n),
				(this._prevValid = !1);
		}
		setSize(e, t) {
			(this._fullWidth = e), (this._fullHeight = t), this.resizeFogTargets();
		}
		update(e) {
			let t = this._raymarch.uniforms;
			(t.tDepth.value = e.depthTexture),
				(t.uNear.value = e.camera.near),
				(t.uFar.value = e.camera.far),
				(this._composite.uniforms.tDepth.value = e.depthTexture),
				(this._composite.uniforms.uNear.value = e.camera.near),
				(this._composite.uniforms.uFar.value = e.camera.far),
				e.camera.updateMatrixWorld(),
				t.uInvProjection.value.copy(e.camera.projectionMatrix).invert(),
				t.uCameraMatrixWorld.value.copy(e.camera.matrixWorld),
				e.camera.getWorldPosition(t.uCameraPos.value),
				this._viewScratch.copy(e.camera.matrixWorld).invert(),
				t.uViewProj.value.multiplyMatrices(
					e.camera.projectionMatrix,
					this._viewScratch,
				),
				t.uSkyColor.value.copy(e.skyColor),
				(t.uSunLight.value = e.sunLight),
				t.uFogColor.value.copy(e.fogColor),
				(t.uFogBaseHeight.value = e.fogBaseHeight),
				(t.uHeightFalloff.value = e.heightFalloff),
				(t.uHeightDensity.value = e.heightDensity),
				(t.uTimeDensity.value = e.timeDensity),
				(t.uFogTauCap.value = e.tauCap),
				(t.uDimensionDensity.value = e.dimensionDensity),
				(t.uCaveFactor.value = e.caveFactor),
				e.fogVolume
					? ((t.uFogVolTex.value = e.fogVolume.texture),
						t.uFogVolOrigin.value.set(
							e.fogVolume.originX,
							e.fogVolume.originY,
							e.fogVolume.originZ,
						),
						t.uFogVolInvExtent.value.set(
							e.fogVolume.invExtent,
							e.fogVolume.invExtent,
							e.fogVolume.invExtent,
						),
						(t.uFogVolEnabled.value = 1))
					: ((t.uFogVolTex.value = dF()), (t.uFogVolEnabled.value = 0)),
				this._fogOn && T.emissiveFogGlow.value && e.gi != null && e.gi
					? ((t.uGITex.value = e.gi.texture),
						t.uGIOrigin.value.set(e.gi.originX, e.gi.originY, e.gi.originZ),
						t.uGIInvExtent.value.set(
							e.gi.invExtent,
							e.gi.invExtent,
							e.gi.invExtent,
						),
						(t.uFogGIEnabled.value = 1))
					: ((t.uGITex.value = dF()), (t.uFogGIEnabled.value = 0));
			let n = this._composite.uniforms,
				r = e.godRays;
			r
				? ((t.uGodRayEnabled.value = 1),
					t.uSunDir.value.copy(r.sunDirWorld).normalize(),
					(t.uGodRayStrength.value = r.strength),
					(t.uPhasePower.value = r.phasePower),
					(t.uDayGate.value = r.dayGate),
					(n.uGodRayEnabled.value = 1),
					(n.uSunIntensity.value = zn.clamp(r.sunIntensity, 0, 1)),
					(n.uAspect.value = e.camera.aspect),
					this._sunScreen.copy(r.sunWorldPos).project(e.camera),
					(n.uSunOnScreen.value = +(this._sunScreen.z < 1)),
					n.uSunScreenPos.value.set(
						this._sunScreen.x * 0.5 + 0.5,
						this._sunScreen.y * 0.5 + 0.5,
					))
				: ((t.uGodRayEnabled.value = 0), (n.uGodRayEnabled.value = 0)),
				(t.uTime.value = e.time),
				(t.uFrame.value = this._frame++ & 1023),
				(t.uDebugView.value = this._debugView <= 3 ? this._debugView : 0),
				(n.uDebugView.value = +(this._debugView >= 1));
			let i = t.uTemporal.value > 0.5;
			if (i && this._prevValid) {
				t.uPrevViewProj.value.copy(this._prevViewProj),
					e.camera.getWorldDirection(this._camDir);
				let n = t.uCameraPos.value.distanceTo(this._prevCamPos),
					r = this._camDir.angleTo(this._prevCamDir),
					i = n * QUe + r * $Ue;
				t.uHistoryWeight.value = ZUe * Math.exp(-i);
			} else t.uHistoryWeight.value = 0;
			this._prevViewProj.multiplyMatrices(
				e.camera.projectionMatrix,
				this._viewScratch,
			),
				this._prevCamPos.copy(t.uCameraPos.value),
				e.camera.getWorldDirection(this._prevCamDir),
				(this._prevValid = i);
		}
		get warmupMaterials() {
			return [this._raymarch, this._composite];
		}
		render(e, t, n) {
			if (!this._marchActive) {
				(this._composite.uniforms.tScene.value = n.texture),
					(this._composite.uniforms.tFog.value = this._fogTargets[0].texture),
					e.setRenderTarget(this.renderToScreen ? null : t),
					(this._quad.material = this._composite),
					this._quad.render(e);
				return;
			}
			let r = e.getRenderTarget(),
				i = e.autoClear;
			e.autoClear = !1;
			let a = this._fogTargets[this._historyIndex],
				o = this._fogTargets[1 - this._historyIndex];
			(this._raymarch.uniforms.tHistory.value = a.texture),
				(this._quad.material = this._raymarch),
				e.setRenderTarget(o),
				this._quad.render(e),
				(this._composite.uniforms.tScene.value = n.texture),
				(this._composite.uniforms.tFog.value = o.texture),
				(this._quad.material = this._composite),
				e.setRenderTarget(this.renderToScreen ? null : t),
				this._quad.render(e),
				(this._historyIndex = 1 - this._historyIndex),
				(e.autoClear = i),
				e.setRenderTarget(r);
		}
		cycleDebug() {
			let e = [`off`, `density`, `lighting`, `emissive`, `fog-only`];
			return (
				(this._debugView = (this._debugView + 1) % e.length),
				console.log(`[fog debug] ${e[this._debugView]}`),
				e[this._debugView]
			);
		}
		dispose() {
			this._fogTargets[0].dispose(),
				this._fogTargets[1].dispose(),
				this._raymarch.dispose(),
				this._composite.dispose(),
				this._quad.dispose();
		}
	},
	YJ = new Map(),
	XJ = { r: 0.6, g: 0.6, b: 0.6 };
function tWe(e) {
	let t = Y.spritesheetPixels;
	if (!t) return null;
	let n = eN(e);
	if (n.size <= 0) return null;
	let r = Y.atlasTilePx,
		i = Y.atlasWidth,
		a = Math.round(n.x * r),
		o = Math.round(n.y * r),
		s = 0,
		c = 0,
		l = 0,
		u = 0;
	for (let e = 0; e < r; e++) {
		let n = o + e;
		for (let e = 0; e < r; e++) {
			let r = (n * i + (a + e)) * 4;
			t[r + 3] < 128 || ((s += t[r]), (c += t[r + 1]), (l += t[r + 2]), u++);
		}
	}
	return u === 0 ? null : { r: s / u / 255, g: c / u / 255, b: l / u / 255 };
}
function nWe(e) {
	let t = e.getIndex(),
		n = YJ.get(t);
	if (n) return n;
	let r = e.block,
		i = null;
	try {
		let t = r.getModelCached(e).faceTextures;
		for (let e = 0; e < t.length && !(t[e] && ((i = tWe(t[e])), i)); e++);
	} catch {}
	if (!i) {
		if (!Y.spritesheetPixels) return XJ;
		i = XJ;
	}
	let a = i;
	try {
		let t = r.colorMultiplier(e, void 0, -1);
		t &&
			(t.r !== 255 || t.g !== 255 || t.b !== 255) &&
			(a = {
				r: i.r * (t.r / 255),
				g: i.g * (t.g / 255),
				b: i.b * (t.b / 255),
			});
	} catch {}
	return YJ.set(t, a), a;
}
function rWe() {
	YJ.clear();
}
var iWe = {
	Low: {
		resolution: 24,
		voxelSize: 4,
		coneCount: 1,
		coneDistance: 20,
		buildSlabsPerFrame: 4,
		refreshSlabsPerFrame: 3,
		temporalAlpha: 0.18,
		intensity: 0.85,
		spatialBlur: !1,
		rebuildThreshold: 3,
	},
	Medium: {
		resolution: 32,
		voxelSize: 3,
		coneCount: 3,
		coneDistance: 24,
		buildSlabsPerFrame: 5,
		refreshSlabsPerFrame: 4,
		temporalAlpha: 0.14,
		intensity: 1,
		spatialBlur: !1,
		rebuildThreshold: 3,
	},
	High: {
		resolution: 48,
		voxelSize: 2,
		coneCount: 5,
		coneDistance: 32,
		buildSlabsPerFrame: 6,
		refreshSlabsPerFrame: 5,
		temporalAlpha: 0.1,
		intensity: 1.05,
		spatialBlur: !0,
		rebuildThreshold: 4,
	},
};
function aWe(e) {
	return iWe[e] ?? null;
}
var oWe = {
	Low: {
		strengthScale: 0.75,
		radiusScale: 0.8,
		minStrength: 0.45,
		flicker: !1,
		refreshDivider: 2,
		temporalAlpha: 0.2,
	},
	Medium: {
		strengthScale: 1,
		radiusScale: 1,
		minStrength: 0.05,
		flicker: !0,
		refreshDivider: 1,
		temporalAlpha: 0.14,
	},
	High: {
		strengthScale: 1.25,
		radiusScale: 1.15,
		minStrength: 0,
		flicker: !0,
		refreshDivider: 1,
		temporalAlpha: 0.1,
	},
};
function sWe(e) {
	return oWe[e] ?? null;
}
var cWe = 1,
	lWe = 0.96,
	uWe = 0.86,
	ZJ = 1,
	QJ = 0.72,
	$J = 0.42,
	dWe = 0.55,
	fWe = 1.6,
	pWe = 0.5,
	mWe = class {
		quality = null;
		N = 0;
		voxelSize = 1;
		halfVoxel = 0;
		texture = null;
		frontData = new Uint8Array();
		backData = new Uint8Array();
		blurScratch = null;
		frontOX = 0;
		frontOY = 0;
		frontOZ = 0;
		backOX = 0;
		backOY = 0;
		backOZ = 0;
		building = !1;
		buildCursor = 0;
		everBuilt = !1;
		refreshCursor = 0;
		uploadDirty = !1;
		sunLight = 1;
		giOn = !1;
		emissive = null;
		strength = 1;
		temporalAlpha = 0.14;
		refreshDivider = 1;
		refreshFrame = 0;
		time = 0;
		configSig = ``;
		pos = new I(0, 0, 0);
		out = [0, 0, 0, 0];
		nSky = 0;
		nBlk = 0;
		countEmissive = !1;
		emissiveCountAccum = 0;
		emissiveVoxelCount = 0;
		constructor() {
			this.reconfigure(),
				T.globalIllumination.onChange(() => this.reconfigure());
		}
		get enabled() {
			return this.quality != null;
		}
		reconfigure() {
			let e = T.globalIllumination.value,
				t = e !== `Off`;
			if (e === this.configSig) return;
			if (((this.configSig = e), !t)) {
				(this.quality = null),
					(this.giOn = !1),
					(this.emissive = null),
					this.dispose(),
					Y.setGIEnabled(!1);
				return;
			}
			let n = aWe(e),
				r = sWe(e);
			(this.giOn = !0),
				(this.emissive = r),
				(this.strength = n.intensity),
				(this.temporalAlpha = Math.min(n.temporalAlpha, r.temporalAlpha)),
				(this.refreshDivider = r.refreshDivider),
				this.setGeometry(n),
				(this.everBuilt = !1),
				(this.building = !1),
				(this.buildCursor = 0),
				(this.refreshCursor = 0),
				(this.refreshFrame = 0);
		}
		setGeometry(e) {
			if (
				((this.quality = e),
				(this.voxelSize = e.voxelSize),
				(this.halfVoxel = (this.voxelSize / 2) | 0),
				this.texture && this.N === e.resolution)
			)
				return;
			(this.N = e.resolution), this.disposeTexture();
			let t = this.N * this.N * this.N * 4;
			(this.frontData = new Uint8Array(t)),
				(this.backData = new Uint8Array(t)),
				(this.blurScratch = null);
			let n = new Gn(this.frontData, this.N, this.N, this.N);
			(n.format = lr),
				(n.type = Ln),
				(n.minFilter = bn),
				(n.magFilter = bn),
				(n.wrapS = n.wrapT = n.wrapR = _r),
				(n.needsUpdate = !0),
				(this.texture = n);
		}
		update(e, t, n) {
			if (!this.quality || !this.texture || !Y.spritesheetPixels) return;
			(this.sunLight = n), (this.time = performance.now() / 1e3);
			let r = this.quality,
				i = this.N >> 1,
				a = Math.floor(t.x / this.voxelSize) - i,
				o = Math.floor(t.y / this.voxelSize) - i,
				s = Math.floor(t.z / this.voxelSize) - i;
			if (this.building) this.advanceBuild(e, r);
			else {
				let t = Math.max(
					Math.abs(a - this.frontOX),
					Math.abs(o - this.frontOY),
					Math.abs(s - this.frontOZ),
				);
				!this.everBuilt || t > r.rebuildThreshold
					? (this.startBuild(a, o, s), this.advanceBuild(e, r))
					: ++this.refreshFrame % this.refreshDivider === 0 &&
						this.rollingRefresh(e, r);
			}
			(this.uploadDirty &&= (this.uploadTexture(), !1)), this.pushUniforms();
		}
		startBuild(e, t, n) {
			(this.building = !0),
				(this.buildCursor = 0),
				(this.backOX = e),
				(this.backOY = t),
				(this.backOZ = n),
				(this.emissiveCountAccum = 0);
		}
		advanceBuild(e, t) {
			this.countEmissive = !0;
			let n = Math.min(this.buildCursor + t.buildSlabsPerFrame, this.N);
			for (let t = this.buildCursor; t < n; t++) this.buildSlab(e, t);
			if (
				((this.countEmissive = !1),
				(this.buildCursor = n),
				this.buildCursor >= this.N)
			) {
				(this.emissiveVoxelCount = this.emissiveCountAccum),
					t.spatialBlur && this.spatialBlur(this.backData);
				let e = this.frontData;
				(this.frontData = this.backData),
					(this.backData = e),
					(this.frontOX = this.backOX),
					(this.frontOY = this.backOY),
					(this.frontOZ = this.backOZ),
					(this.building = !1),
					(this.everBuilt = !0),
					(this.refreshCursor = 0),
					(this.uploadDirty = !0);
			}
		}
		buildSlab(e, t) {
			let { N: n, voxelSize: r, halfVoxel: i, out: a } = this,
				o = this.everBuilt;
			for (let s = 0; s < n; s++)
				for (let c = 0; c < n; c++) {
					let l = (this.backOX + c) * r + i,
						u = (this.backOY + s) * r + i,
						d = (this.backOZ + t) * r + i;
					this.computeVoxel(e, l, u, d);
					let f = (c + n * (s + n * t)) * 4;
					if (o) {
						let e = this.backOX + c - this.frontOX,
							r = this.backOY + s - this.frontOY,
							i = this.backOZ + t - this.frontOZ;
						if (e >= 0 && e < n && r >= 0 && r < n && i >= 0 && i < n) {
							let t = (e + n * (r + n * i)) * 4,
								o = pWe;
							(a[0] = this.frontData[t] * o + a[0] * (1 - o)),
								(a[1] = this.frontData[t + 1] * o + a[1] * (1 - o)),
								(a[2] = this.frontData[t + 2] * o + a[2] * (1 - o));
						}
					}
					(this.backData[f] = a[0]),
						(this.backData[f + 1] = a[1]),
						(this.backData[f + 2] = a[2]),
						(this.backData[f + 3] = a[3]);
				}
		}
		rollingRefresh(e, t) {
			let { N: n, voxelSize: r, halfVoxel: i, out: a } = this,
				o = this.temporalAlpha,
				s = 1 - o;
			for (let c = 0; c < t.refreshSlabsPerFrame; c++) {
				let t = (this.refreshCursor + c) % n;
				for (let c = 0; c < n; c++)
					for (let l = 0; l < n; l++) {
						let u = (this.frontOX + l) * r + i,
							d = (this.frontOY + c) * r + i,
							f = (this.frontOZ + t) * r + i;
						this.computeVoxel(e, u, d, f);
						let p = (l + n * (c + n * t)) * 4;
						(this.frontData[p] = this.frontData[p] * s + a[0] * o),
							(this.frontData[p + 1] = this.frontData[p + 1] * s + a[1] * o),
							(this.frontData[p + 2] = this.frontData[p + 2] * s + a[2] * o),
							(this.frontData[p + 3] = a[3]);
					}
			}
			(this.refreshCursor = (this.refreshCursor + t.refreshSlabsPerFrame) % n),
				(this.uploadDirty = !0);
		}
		computeVoxel(e, t, n, r) {
			let i = this.out;
			if (n < 0 || n >= 256 || !e.chunkProvider.isLoaded(t >> 4, r >> 4)) {
				i[0] = i[1] = i[2] = i[3] = 0;
				return;
			}
			this.pos.set(t, n, r);
			let a = e.getBlockState(this.pos),
				o = a?.block;
			if (!o) {
				i[0] = i[1] = i[2] = i[3] = 0;
				return;
			}
			let s = 0,
				c = 0,
				l = 0,
				u = o.isFullBlock() && o.opaqueCube;
			if (this.giOn) {
				let i = this.emissive ? 0.4 : 1;
				if (u) {
					let o = nWe(a);
					this.maxNeighborLight(e, t, n, r);
					let u = (this.nSky / 15) * this.sunLight,
						d = (this.nBlk / 15) * i;
					(s += o.r * (u * cWe + d * ZJ)),
						(c += o.g * (u * lWe + d * QJ)),
						(l += o.b * (u * uWe + d * $J));
				} else {
					let a = (Um(e, t, n, r) / 15) * dWe * i;
					(s += a * ZJ), (c += a * QJ), (l += a * $J);
				}
			}
			if (this.emissive) {
				let e = WN(o.name);
				if (e && e.emitsGI) {
					let i = e.stateAware ? hke(a) : e.strength;
					if (i > this.emissive.minStrength) {
						let a =
								this.emissive.flicker && e.flickerAmplitude > 0
									? this.flickerFactor(
											e.flickerAmplitude,
											e.flickerSpeed,
											t,
											n,
											r,
										)
									: 1,
							o =
								i *
								this.emissive.strengthScale *
								this.emissive.radiusScale *
								fWe *
								a;
						(s += e.color[0] * o),
							(c += e.color[1] * o),
							(l += e.color[2] * o),
							this.countEmissive && this.emissiveCountAccum++;
					}
				}
			}
			i[3] = u ? 255 : 0;
			let d = 255 / 2;
			(i[0] = s > 0 ? Math.min(255, s * d) : 0),
				(i[1] = c > 0 ? Math.min(255, c * d) : 0),
				(i[2] = l > 0 ? Math.min(255, l * d) : 0);
		}
		flickerFactor(e, t, n, r, i) {
			let a = ((n * 73856093) ^ (r * 19349663) ^ (i * 83492791)) & 1023,
				o = this.time * t + a * 0.0061;
			return 1 - e * (0.5 + 0.5 * Math.sin(o));
		}
		maxNeighborLight(e, t, n, r) {
			let i = 0,
				a = 0;
			(i = Math.max(i, Hm(e, t + 1, n, r))),
				(i = Math.max(i, Hm(e, t - 1, n, r))),
				(i = Math.max(i, Hm(e, t, n + 1, r))),
				(i = Math.max(i, Hm(e, t, n - 1, r))),
				(i = Math.max(i, Hm(e, t, n, r + 1))),
				(i = Math.max(i, Hm(e, t, n, r - 1))),
				(a = Math.max(a, Um(e, t + 1, n, r))),
				(a = Math.max(a, Um(e, t - 1, n, r))),
				(a = Math.max(a, Um(e, t, n + 1, r))),
				(a = Math.max(a, Um(e, t, n - 1, r))),
				(a = Math.max(a, Um(e, t, n, r + 1))),
				(a = Math.max(a, Um(e, t, n, r - 1))),
				(this.nSky = i),
				(this.nBlk = a);
		}
		spatialBlur(e) {
			let { N: t } = this;
			(!this.blurScratch || this.blurScratch.length !== e.length) &&
				(this.blurScratch = new Uint8Array(e.length));
			let n = this.blurScratch;
			n.set(e);
			let r = t * 4,
				i = t * r;
			for (let a = 1; a < t - 1; a++)
				for (let o = 1; o < t - 1; o++)
					for (let s = 1; s < t - 1; s++) {
						let t = s * 4 + o * r + a * i;
						for (let a = 0; a < 3; a++) {
							let o = t + a;
							e[o] =
								(n[o] * 2 +
									n[o - 4] +
									n[o + 4] +
									n[o - r] +
									n[o + r] +
									n[o - i] +
									n[o + i]) /
								8;
						}
					}
		}
		uploadTexture() {
			this.texture &&
				((this.texture.image.data = this.frontData),
				(this.texture.needsUpdate = !0));
		}
		pushUniforms() {
			if (!this.texture || !this.quality) return;
			let e = this.voxelSize,
				t = 1 / (this.N * e);
			Y.setGI({
				texture: this.texture,
				originX: this.frontOX * e,
				originY: this.frontOY * e,
				originZ: this.frontOZ * e,
				invExtent: t,
				voxelSize: e,
				strength: this.strength,
				coneCount: this.quality.coneCount,
				coneDistance: this.quality.coneDistance,
			});
		}
		getEmissiveStats() {
			return {
				emissiveVoxels: this.emissiveVoxelCount,
				giOn: this.giOn,
				emissiveOn: this.emissive != null,
				resolution: this.N,
			};
		}
		getDebugVolume() {
			return !this.quality || !this.everBuilt
				? null
				: {
						data: this.frontData,
						N: this.N,
						voxelSize: this.voxelSize,
						originX: this.frontOX * this.voxelSize,
						originY: this.frontOY * this.voxelSize,
						originZ: this.frontOZ * this.voxelSize,
					};
		}
		disposeTexture() {
			this.texture?.dispose(), (this.texture = null);
		}
		dispose() {
			this.disposeTexture(),
				(this.frontData = new Uint8Array()),
				(this.backData = new Uint8Array()),
				(this.blurScratch = null),
				(this.everBuilt = !1),
				(this.building = !1);
		}
	},
	eY = [`off`, `volume`, `emissive`, `gi-only`],
	hWe = class e {
		gi;
		points;
		geometry;
		positions = new Float32Array();
		colors = new Float32Array();
		mode = 0;
		frame = 0;
		static REBUILD_INTERVAL = 10;
		static EMISSIVE_THRESHOLD = 0.25;
		constructor(e, t) {
			(this.gi = t), (this.geometry = new $n());
			let n = new tr({
				size: 0.6,
				vertexColors: !0,
				sizeAttenuation: !0,
				depthWrite: !1,
				transparent: !0,
			});
			(this.points = new Uee(this.geometry, n)),
				(this.points.visible = !1),
				(this.points.frustumCulled = !1),
				e.add(this.points);
		}
		cycle() {
			return this.setMode((this.mode + 1) % eY.length), eY[this.mode];
		}
		setMode(e) {
			this.mode = e;
			let t = e === 1 || e === 2;
			(this.points.visible = t),
				t || this.geometry.setDrawRange(0, 0),
				Y.setGIDebug(e === 3);
			let n = this.gi.getEmissiveStats();
			console.log(
				`[GI debug] mode=${eY[e]} emissiveVoxels=${n.emissiveVoxels} gi=${n.giOn} emissive=${n.emissiveOn} resolution=${n.resolution}`,
			);
		}
		update() {
			if (
				(this.mode !== 1 && this.mode !== 2) ||
				this.frame++ % e.REBUILD_INTERVAL !== 0
			)
				return;
			let t = this.gi.getDebugVolume();
			if (!t) {
				this.geometry.setDrawRange(0, 0);
				return;
			}
			let {
					data: n,
					N: r,
					voxelSize: i,
					originX: a,
					originY: o,
					originZ: s,
				} = t,
				c = r * r * r;
			this.positions.length !== c * 3 &&
				((this.positions = new Float32Array(c * 3)),
				(this.colors = new Float32Array(c * 3)),
				this.geometry.setAttribute(`position`, new er(this.positions, 3)),
				this.geometry.setAttribute(`color`, new er(this.colors, 3)));
			let l = this.positions,
				u = this.colors,
				d = i / 2,
				f = 2 / 255,
				p = this.mode === 2,
				m = 0;
			for (let t = 0; t < r; t++)
				for (let c = 0; c < r; c++)
					for (let h = 0; h < r; h++) {
						let g = (h + r * (c + r * t)) * 4,
							_ = n[g],
							v = n[g + 1],
							y = n[g + 2],
							b = n[g + 3];
						if (_ === 0 && v === 0 && y === 0 && b === 0) continue;
						let ee = _ * f,
							te = v * f,
							ne = y * f;
						if (p && Math.max(ee, te, ne) < e.EMISSIVE_THRESHOLD) continue;
						let re = m * 3;
						(l[re] = a + h * i + d),
							(l[re + 1] = o + c * i + d),
							(l[re + 2] = s + t * i + d);
						let x = !p && b > 0 ? 0.05 : 0;
						(u[re] = Math.min(1, ee + x)),
							(u[re + 1] = Math.min(1, te + x)),
							(u[re + 2] = Math.min(1, ne + x)),
							m++;
					}
			(this.geometry.getAttribute(`position`).needsUpdate = !0),
				(this.geometry.getAttribute(`color`).needsUpdate = !0),
				this.geometry.setDrawRange(0, m);
		}
	},
	gWe = 2048,
	tY = 65536,
	nY = new Float32Array([
		-0.5, 0.5, 0, 0.5, 0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 0,
	]),
	rY = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
	iY = new Uint16Array([0, 2, 1, 2, 3, 1]),
	_We = `
  attribute vec3 aOffset;
  attribute float aScale;
  attribute vec3 aColor;
  attribute float aAlpha;
  attribute vec4 aUV;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  // Held ("dynamic") lights: the same world-space point lights the terrain/water shaders use, so
  // a torch held by any player/entity also brightens nearby particles. levels are 0..1 (block-light
  // normalised); uHeldLightCount is how many slots are live. Computed per-vertex (the four corners
  // share aOffset, so effectively per particle).
  uniform int uHeldLightCount;
  uniform vec3 uHeldLightPos[8];
  uniform float uHeldLightLevel[8];
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    // Proportional additive boost (keeps each particle's hue, never darkens) with the same
    // quadratic radial falloff the world shaders apply, taking the brightest contributor (a
    // max-blend, matching the terrain). aOffset is the particle's centre relative to the batch
    // render origin, matching uHeldLightPos (shifted into the same space on the CPU).
    float held = 0.0;
    for (int i = 0; i < 8; i++) {
      if (i >= uHeldLightCount) break;
      float lvl = uHeldLightLevel[i];
      float range = lvl * 15.0;
      float falloff = clamp(1.0 - distance(aOffset, uHeldLightPos[i]) / range, 0.0, 1.0);
      held = max(held, lvl * falloff * falloff);
    }
    vColor += vColor * held;
    vUv = aUV.xy + uv * aUV.zw;
    // Billboard: place the centre in view space, then offset the corner along the screen
    // axes so the quad always faces the camera regardless of its world position.
    vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
    mv.xy += position.xy * aScale;
    gl_Position = projectionMatrix * mv;
  }
`,
	vWe = `
  uniform sampler2D uAtlas;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(tex.rgb * vColor, a);
  }
`;
function aY(e) {
	return new Xn({
		uniforms: {
			uAtlas: { value: e },
			uHeldLightCount: { value: 0 },
			uHeldLightPos: { value: Array.from({ length: 8 }, () => new E()) },
			uHeldLightLevel: { value: Array(8).fill(0) },
		},
		vertexShader: _We,
		fragmentShader: vWe,
		transparent: !0,
		depthTest: !0,
		depthWrite: !1,
		side: 2,
		fog: !1,
	});
}
function yWe(e) {
	let t = new En();
	t.setAttribute(`position`, new er(nY, 3)),
		t.setAttribute(`uv`, new er(rY, 2)),
		t.setIndex(new er(iY, 1)),
		t.setAttribute(`aOffset`, new Pn(new Float32Array(3), 3)),
		t.setAttribute(`aScale`, new Pn(new Float32Array(1), 1)),
		t.setAttribute(`aColor`, new Pn(new Float32Array(3), 3)),
		t.setAttribute(`aAlpha`, new Pn(new Float32Array(1), 1)),
		t.setAttribute(`aUV`, new Pn(new Float32Array(4), 4)),
		(t.instanceCount = 0),
		(t.boundingSphere = new or(new E(), 1 / 0));
	let n = new Dn(t, e);
	return (n.frustumCulled = !1), n;
}
var bWe = class {
		scene;
		mesh = null;
		geometry = null;
		capacity = 0;
		count = 0;
		offsets;
		scales;
		colors;
		alphas;
		uvs;
		aOffset;
		aScale;
		aColor;
		aAlpha;
		aUV;
		origin = new E();
		builtAtlasEpoch = -1;
		constructor(e) {
			this.scene = e;
		}
		ensureMesh() {
			if (this.mesh) return !0;
			let e = Y.particleAtlas;
			if (!e) return !1;
			this.allocate(gWe);
			let t = new En();
			t.setAttribute(`position`, new er(nY, 3)),
				t.setAttribute(`uv`, new er(rY, 2)),
				t.setIndex(new er(iY, 1)),
				t.setAttribute(`aOffset`, this.aOffset),
				t.setAttribute(`aScale`, this.aScale),
				t.setAttribute(`aColor`, this.aColor),
				t.setAttribute(`aAlpha`, this.aAlpha),
				t.setAttribute(`aUV`, this.aUV),
				(t.instanceCount = 0),
				(t.boundingSphere = new or(new E(), 1 / 0));
			let n = aY(e);
			this.builtAtlasEpoch = Y.particleAtlasEpoch;
			let r = new Dn(t, n);
			return (
				(r.frustumCulled = !1),
				(r.matrixAutoUpdate = !1),
				(r.matrixWorldAutoUpdate = !1),
				(r.renderOrder = 1),
				r.position.set(0, 0, 0),
				r.updateMatrix(),
				(this.geometry = t),
				(this.mesh = r),
				this.scene.add(r),
				!0
			);
		}
		allocate(e) {
			(this.capacity = e),
				(this.offsets = new Float32Array(e * 3)),
				(this.scales = new Float32Array(e)),
				(this.colors = new Float32Array(e * 3)),
				(this.alphas = new Float32Array(e)),
				(this.uvs = new Float32Array(e * 4)),
				(this.aOffset = new Pn(this.offsets, 3).setUsage(Rn)),
				(this.aScale = new Pn(this.scales, 1).setUsage(Rn)),
				(this.aColor = new Pn(this.colors, 3).setUsage(Rn)),
				(this.aAlpha = new Pn(this.alphas, 1).setUsage(Rn)),
				(this.aUV = new Pn(this.uvs, 4).setUsage(Rn));
		}
		grow() {
			let e = Math.min(this.capacity * 2, tY);
			if (e === this.capacity) return;
			let t = this.offsets,
				n = this.scales,
				r = this.colors,
				i = this.alphas,
				a = this.uvs,
				o = this.count;
			this.allocate(e),
				this.offsets.set(t.subarray(0, o * 3)),
				this.scales.set(n.subarray(0, o)),
				this.colors.set(r.subarray(0, o * 3)),
				this.alphas.set(i.subarray(0, o)),
				this.uvs.set(a.subarray(0, o * 4)),
				this.geometry &&
					(this.geometry.setAttribute(`aOffset`, this.aOffset),
					this.geometry.setAttribute(`aScale`, this.aScale),
					this.geometry.setAttribute(`aColor`, this.aColor),
					this.geometry.setAttribute(`aAlpha`, this.aAlpha),
					this.geometry.setAttribute(`aUV`, this.aUV));
		}
		begin() {
			(this.count = 0),
				this.ensureMesh() &&
					(this.mesh &&
						this.builtAtlasEpoch !== Y.particleAtlasEpoch &&
						Y.particleAtlas &&
						((this.mesh.material.uniforms.uAtlas.value = Y.particleAtlas),
						(this.builtAtlasEpoch = Y.particleAtlasEpoch)),
					this.mesh &&
						this.mesh.parent !== this.scene &&
						this.scene.add(this.mesh));
		}
		add(e) {
			if (!this.mesh) return;
			let t = e.material.map;
			if (!t) return;
			let n = Y.particleAtlasRects.get(t);
			if (
				!n ||
				(this.count >= this.capacity &&
					(this.capacity >= tY || (this.grow(), this.count >= this.capacity)))
			)
				return;
			let r = this.count,
				i = e.position;
			r === 0 && this.origin.copy(i),
				(this.offsets[r * 3] = i.x - this.origin.x),
				(this.offsets[r * 3 + 1] = i.y - this.origin.y),
				(this.offsets[r * 3 + 2] = i.z - this.origin.z),
				(this.scales[r] = e.size);
			let a = e.material.color;
			(this.colors[r * 3] = a.r),
				(this.colors[r * 3 + 1] = a.g),
				(this.colors[r * 3 + 2] = a.b),
				(this.alphas[r] = e.material.opacity),
				(this.uvs[r * 4] = n.x),
				(this.uvs[r * 4 + 1] = n.y),
				(this.uvs[r * 4 + 2] = n.z),
				(this.uvs[r * 4 + 3] = n.w),
				this.count++;
		}
		end() {
			if (!this.mesh || !this.geometry) return;
			let e = this.mesh.material.uniforms,
				t = Y.heldLightCount;
			e.uHeldLightCount.value = t;
			let n = e.uHeldLightPos.value,
				r = e.uHeldLightLevel.value;
			for (let e = 0; e < t; e++)
				n[e].copy(Y.heldLightPositions[e]).sub(this.origin),
					(r[e] = Y.heldLightLevels[e]);
			this.mesh.position.copy(this.origin),
				this.mesh.updateMatrix(),
				(this.geometry.instanceCount = this.count),
				this.count > 0 &&
					((this.aOffset.needsUpdate = !0),
					(this.aScale.needsUpdate = !0),
					(this.aColor.needsUpdate = !0),
					(this.aAlpha.needsUpdate = !0),
					(this.aUV.needsUpdate = !0));
			let i = this.mesh.parent;
			i
				? (i.updateWorldMatrix(!0, !1),
					this.mesh.matrixWorld.multiplyMatrices(
						i.matrixWorld,
						this.mesh.matrix,
					))
				: this.mesh.matrixWorld.copy(this.mesh.matrix);
		}
	},
	oY = 10,
	xWe = 3e4;
function sY(e, t, n, r = null) {
	let i = e.compile(t, n, r),
		a = performance.now() + xWe;
	return new Promise((n) => {
		let r = () => {
			for (let t of i) {
				let n = e.properties?.get(t)?.currentProgram;
				(n == null || n.isReady()) && i.delete(t);
			}
			if (i.size === 0 || performance.now() >= a) {
				n(t);
				return;
			}
			setTimeout(r, oY);
		};
		e.extensions.get(`KHR_parallel_shader_compile`) === null
			? setTimeout(r, oY)
			: r();
	});
}
var SWe = r({ default: () => cY }),
	cY = class e {
		static colorPass;
		static bloomPass;
		static eyeAdaptationPass;
		static colorGradePass;
		static portalPass;
		static fogPass;
		static motionBlurPass;
		static sceneDepthTexture;
		static renderer;
		static composer;
		static composerPixelRatio = 0;
		static game;
		static reflectionBuffer;
		static drawingBufferSize = new br();
		static voxelGI;
		static voxelGIDebug;
		static giFocus = new E();
		static POST_IDLE_RELEASE_FRAMES = 120;
		static postTargetsFull = !1;
		static postIdleFrames = 0;
		static reflectionTargetsFull = !1;
		static reflectionIdleFrames = 0;
		static fogExposureVolume = new LUe();
		static _fogFocus = new E();
		static _caveFactor = 1;
		static _fogParams = {
			depthTexture: null,
			camera: null,
			skyColor: new Sr(),
			sunLight: 1,
			fogColor: new Sr(1, 1, 1),
			fogBaseHeight: 64,
			heightFalloff: WJ,
			heightDensity: 1,
			timeDensity: 1,
			tauCap: JJ,
			dimensionDensity: 1,
			caveFactor: 1,
			fogVolume: null,
			gi: null,
			godRays: null,
			time: 0,
		};
		static _godRayParams = {
			sunDirWorld: new E(0, 1, 0),
			sunWorldPos: new E(),
			sunIntensity: 1,
			dayGate: 1,
			strength: 1.5,
			phasePower: 1.6,
		};
		static _fogSkyFallback = new Sr(0.6, 0.72, 0.92);
		static set renderUnderWater(e) {
			(RJ.submerged = e), e || (RJ.depthBelowSurface = 0);
		}
		static get renderUnderWater() {
			return RJ.submerged;
		}
		static createRenderer() {
			try {
				return new hr({
					antialias: T.antialiasing.value,
					stencil: !0,
					powerPreference: `high-performance`,
				});
			} catch (e) {
				throw new EJ(e);
			}
		}
		static init(e) {
			(this.game = e),
				wUe(),
				(this.renderer = this.createRenderer()),
				this.renderer.setOpaqueSort(AHe),
				this.renderer.setTransparentSort(jHe),
				this.renderer.getContext().getExtension(`KHR_parallel_shader_compile`),
				(this.renderer.debug.checkShaderErrors = T.checkShaderErrors.value),
				T.checkShaderErrors.onChange(
					(e) => (this.renderer.debug.checkShaderErrors = e),
				),
				(this.renderer.shadowMap.enabled = !0),
				(this.renderer.shadowMap.type = 1),
				(this.renderer.shadowMap.autoUpdate = !0),
				(this.renderer.autoClear = !1),
				(this.renderer.info.autoReset = !1),
				(this.renderer.outputColorSpace = Bn),
				(this.reflectionBuffer = new xUe()),
				this.reflectionBuffer.configureDepthPrecision(this.renderer),
				Y.setReflectionBuffer(this.reflectionBuffer),
				T.resolution.onChange(() => this.updateResolution()),
				vP(() => this.updateResolution()),
				this.updateResolution(),
				(this.composer = new Vee(this.renderer)),
				(this.composerPixelRatio = this.renderer.getPixelRatio()),
				this.composer.addPass(new Wee(e.gameScene.scene, e.gameScene.camera)),
				(this.bloomPass = new zHe({
					scene: e.gameScene.scene,
					camera: e.gameScene.camera,
					chunkMeshes: e.gameScene.chunkMeshes,
					ambientMeshes: e.gameScene.ambientMeshes,
					entityMeshes: e.gameScene.entityMeshes,
					leaderboardMeshes: e.gameScene.leaderboardMeshes,
					hudItemGroup: jR.scene,
					hudCamera: jR.camera,
				})),
				(this.bloomPass.enabled = !1),
				this.composer.addPass(this.bloomPass),
				(this.colorPass = new dr({
					uniforms: {
						tDiffuse: { value: null },
						tSceneDepth: { value: null },
						underwaterTint: { value: new Sr(3034466) },
						time: { value: 0 },
						useWaterAbsorption: { value: 0 },
						useLightRefraction: { value: 0 },
						reflectionNear: { value: 0.01 },
						reflectionFar: { value: 256 },
						reflectionProjectionMatrixInverse: { value: new Vn() },
						reflectionViewMatrixInverse: { value: new Vn() },
						murkVisibility: { value: 30 },
						murkHaze: { value: 0.05 },
						murkOpacityDepth: { value: 30 },
						cameraDepthBelowSurface: { value: 0 },
						lavaSubmerged: { value: 0 },
					},
					vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1);
            }
          `,
					fragmentShader: `
            uniform vec3 underwaterTint;
            uniform sampler2D tDiffuse;
            uniform sampler2D tSceneDepth;
            uniform float time;
            uniform float useWaterAbsorption;
            uniform float useLightRefraction;
            uniform float reflectionNear;
            uniform float reflectionFar;
            uniform float murkVisibility;
            uniform float murkHaze;
            uniform float murkOpacityDepth;
            uniform float cameraDepthBelowSurface;
            uniform float lavaSubmerged;
            uniform mat4 reflectionProjectionMatrixInverse;
            uniform mat4 reflectionViewMatrixInverse;
            varying vec2 vUv;

            float viewDistanceFromDepth(vec2 sampleUv) {
              float depth = texture2D(tSceneDepth, sampleUv).r;
              vec4 clip = vec4(sampleUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
              vec4 viewPos = reflectionProjectionMatrixInverse * clip;
              viewPos /= viewPos.w;
              return length(viewPos.xyz);
            }

            float submergedMurkAmount(float fogDist) {
              float haze = 1.0 - exp(-fogDist * murkHaze);
              float murk = 1.0 - exp(-fogDist / murkOpacityDepth);
              return clamp(max(haze, murk), 0.0, 0.99);
            }

            // Lava counterpart to the underwater murk: a near-opaque molten overlay (vanilla-style)
            // so you can only see a block or two. Depth-free — needs no scene-depth capture — with a
            // vignette so the very centre stays slightly clearer and a slow flicker to keep it alive.
            vec3 applyLavaOverlay(vec3 sceneRgb, vec2 uv, float t) {
              vec3 lavaNear = vec3(1.0, 0.42, 0.12);
              vec3 lavaEdge = vec3(0.5, 0.1, 0.02);
              float vignette = smoothstep(0.0, 0.7, length(uv - 0.5));
              vec3 molten = mix(lavaNear, lavaEdge, vignette);
              molten *= 0.92 + 0.08 * sin(t * 0.25 + uv.x * 8.0 + uv.y * 6.0);
              float opacity = mix(0.85, 0.97, vignette); // centre ~15% visible, edges almost opaque
              return mix(sceneRgb, molten, opacity);
            }

            vec3 applyUnderwaterVisibility(vec3 sceneRgb, float viewDist) {
              vec3 shallowMurk = vec3(0.20, 0.38, 0.48);
              vec3 deepMurk = vec3(0.04, 0.10, 0.26);
              float fogDist = viewDist * 1.0001;
              float visibility = exp(-fogDist / murkVisibility);
              float murkAmount = submergedMurkAmount(fogDist);
              vec3 murkColor = mix(shallowMurk, deepMurk, murkAmount);

              vec3 result = sceneRgb * visibility;
              result = mix(result, murkColor, murkAmount);
              result *= mix(1.0, 0.62, murkAmount);
              return mix(result, result * underwaterTint, 0.08 + murkAmount * 0.2);
            }

            void main() {
              vec2 uv = vUv;
              uv.x += sin(uv.y * 40.0 + time * 0.05) * 0.002;
              uv.y += cos(uv.x * 30.0 + time * 0.04) * 0.002;

              vec4 sceneColor = texture2D(tDiffuse, uv);
              vec3 tinted;

              if (lavaSubmerged > 0.5) {
                // Lava: depth-free near-opaque molten overlay (no scene-depth capture needed).
                tinted = applyLavaOverlay(sceneColor.rgb, vUv, time);
              } else if (useWaterAbsorption > 0.5) {
                float viewDist = viewDistanceFromDepth(vUv);
                float fogDist = viewDist;
                tinted = applyUnderwaterVisibility(sceneColor.rgb, fogDist);
              } else {
                tinted = mix(sceneColor.rgb, sceneColor.rgb * underwaterTint, 0.22);
              }

              // Water caustics only (blue) — never on the lava path.
              float caustic = sin(vUv.x * 80.0 + time * 0.1) * sin(vUv.y * 60.0 + time * 0.08) * 0.03;
              tinted += vec3(0.08, 0.14, 0.18) * caustic * useLightRefraction * (1.0 - lavaSubmerged);

              gl_FragColor = vec4(tinted, sceneColor.a);
            }
          `,
				})),
				this.composer.addPass(this.colorPass),
				(this.colorPass.renderToScreen = !0),
				(this.colorPass.enabled = !1),
				(this.eyeAdaptationPass = new $He()),
				(this.eyeAdaptationPass.enabled = !1),
				this.composer.addPass(this.eyeAdaptationPass);
			let t = T.eyeAdaptation.value > 0;
			T.eyeAdaptation.onChange((e) => {
				let n = e > 0;
				n && !t && this.eyeAdaptationPass.reset(), (t = n);
			}),
				(this.colorGradePass = new BHe()),
				(this.colorGradePass.enabled = !1),
				this.composer.addPass(this.colorGradePass),
				this.refreshColorGrade();
			for (let e of [
				T.gradeExposure,
				T.gradeContrast,
				T.gradeSaturation,
				T.gradeTemperature,
				T.gradeTint,
				T.gradeVignette,
			])
				e.onChange(() => this.refreshColorGrade());
			(this.portalPass = new vUe()),
				(this.portalPass.enabled = !1),
				this.composer.addPass(this.portalPass);
			let n = this.composer.renderTarget2;
			(this.sceneDepthTexture = new In(
				Math.max(1, n.width),
				Math.max(1, n.height),
			)),
				(this.sceneDepthTexture.type = Mn),
				(this.sceneDepthTexture.minFilter = Fn),
				(this.sceneDepthTexture.magFilter = Fn),
				(this.sceneDepthTexture.wrapS = _r),
				(this.sceneDepthTexture.wrapT = _r),
				(n.depthTexture = this.sceneDepthTexture),
				(this.fogPass = new eWe()),
				(this.fogPass.enabled = !1),
				this.composer.insertPass(this.fogPass, 1),
				(this.motionBlurPass = new _Ue()),
				(this.motionBlurPass.enabled = !1),
				this.composer.insertPass(this.motionBlurPass, 2),
				T.godRays.onChange((e) => {
					e !== `Off` && this.warmPasses(this.fogPass.warmupMaterials);
				}),
				T.bloom.onChange((e) => {
					e > 0 && this.warmPasses(this.bloomPass.warmupMaterials);
				}),
				T.eyeAdaptation.onChange((e) => {
					e > 0 && this.warmPasses(this.eyeAdaptationPass.warmupMaterials);
				}),
				T.volumetricFog.onChange((e) => {
					e && this.warmPasses(this.fogPass.warmupMaterials);
				}),
				T.motionBlur.onChange((e) => {
					e && this.warmPasses(this.motionBlurPass.warmupMaterials);
				}),
				T.waterShaders.onChange((e) => {
					e && this.warmReflectionWorldVariant();
				}),
				document
					.getElementById(`canvas-holder`)
					.appendChild(this.renderer.domElement),
				pP.refreshCanvasRect(),
				this.renderer.domElement.addEventListener(
					`webglcontextlost`,
					(t) => {
						t.preventDefault(),
							S.warn(
								`WebGL context lost — freeing GPU memory (graphics settings left unchanged)`,
							),
							uM(`context_lost`, e.serverInfo?.serverCategory),
							e.memoryGovernor.handleEmergencyMemory();
					},
					!1,
				),
				this.renderer.domElement.addEventListener(
					`webglcontextrestored`,
					() => {
						S.info(
							`WebGL context restored — reloading chunk and entity meshes`,
						);
						try {
							e.chunkRenderManager?.reload(), HL.ssDRxNOzGjtCPZ();
						} catch (e) {
							S.warn(`WebGL context restore reload failed`, e);
						}
					},
					!1,
				),
				(this.voxelGI = new mWe()),
				(this.voxelGIDebug = new hWe(e.gameScene.ambientMeshes, this.voxelGI)),
				this.composer.setSize(1, 1),
				(this.postTargetsFull = !1);
		}
		static _seenPrograms = new Set();
		static _glInstrumented = !1;
		static _lastProgramCountSeen = 0;
		static instrumentGLStalls(e) {
			if (this._glInstrumented) return;
			this._glInstrumented = !0;
			let t = {
					35714: `LINK_STATUS`,
					35713: `COMPILE_STATUS`,
					35712: `VALIDATE_STATUS`,
					35718: `ACTIVE_UNIFORMS`,
					35721: `ACTIVE_ATTRIBUTES`,
					37297: `COMPLETION_STATUS_KHR`,
				},
				n = e;
			[
				`getProgramParameter`,
				`getProgramInfoLog`,
				`getShaderParameter`,
				`linkProgram`,
				`compileShader`,
				`finish`,
				`readPixels`,
			].forEach((e) => {
				let r = n[e];
				if (typeof r != `function`) return;
				let i = r;
				n[e] = function (...n) {
					let r = performance.now(),
						a = i.apply(this, n),
						o = performance.now() - r;
					if (o >= 5) {
						let r = n[1],
							i = typeof r == `number` ? (t[r] ?? `0x${r.toString(16)}`) : ``;
						S.warn(
							`[gl-stall] ${e}(${i}) took ${o.toFixed(1)}ms\n${Error().stack ?? ``}`,
						);
					}
					return a;
				};
			});
		}
		static logNewPrograms() {
			let e = this.renderer.info.programs;
			if (e)
				for (let t of e) {
					let n = t.cacheKey;
					typeof n == `string` &&
						!this._seenPrograms.has(n) &&
						(this._seenPrograms.add(n),
						S.warn(
							`[shader] program #${this._seenPrograms.size} compiled (live total ${e.length}); cacheKey: ${n.slice(0, 300)}`,
						));
				}
		}
		static buildWorldWarmGroup(e) {
			let t = new An(),
				n = (e, n, r) => {
					if (!e) return;
					let i = new $n();
					i.setAttribute(`position`, new er(new Float32Array(9), 3)),
						i.setAttribute(`normal`, new er(new Float32Array(9), 3)),
						i.setAttribute(`uv`, new er(new Float32Array(6), 2)),
						i.setAttribute(`overlayUV`, new er(new Float32Array(6), 2)),
						i.setAttribute(`animation`, new er(new Float32Array(6), 2)),
						i.setAttribute(`color`, new er(new Float32Array(12), 4)),
						i.setAttribute(`light`, new er(new Float32Array(9), 3)),
						i.setAttribute(`emissive`, new er(new Float32Array(3), 1)),
						n
							? (i.setAttribute(`fluidKind`, new er(new Float32Array(3), 1)),
								i.setAttribute(`waveBlend`, new er(new Float32Array(3), 1)))
							: i.setAttribute(`wave`, new er(new Float32Array(3), 1)),
						i.setIndex([0, 1, 2]);
					let a = new Dn(i, e);
					(a.receiveShadow = r), t.add(a);
				};
			return (
				n(Y.materialWorld, !1, !0),
				n(Y.materialTransparentWorld, !1, !0),
				e && n(Y.materialFluidWorld, !0, !1),
				t
			);
		}
		static disposeWarmGroup(e) {
			e.traverse((e) => e.geometry?.dispose());
		}
		static async prewarmShaders() {
			let e = this.renderer,
				t = this.game?.gameScene;
			if (!e || !t) return;
			let { camera: n, scene: r, sun: i } = t,
				a = this.buildWorldWarmGroup(!0);
			(this.particleWarmMaterial ||= aY(null)),
				a.add(yWe(this.particleWarmMaterial));
			let o = [],
				s = (e) => {
					e && o.push(e);
				};
			s(this.colorPass?.material), s(this.colorGradePass?.material);
			for (let e of this.portalPass?.warmupMaterials ?? []) s(e);
			for (let e of fP.warmupMaterials) s(e);
			if (T.bloom.value > 0)
				for (let e of this.bloomPass?.warmupMaterials ?? []) s(e);
			if (T.eyeAdaptation.value > 0)
				for (let e of this.eyeAdaptationPass?.warmupMaterials ?? []) s(e);
			if (T.volumetricFog.value || T.godRays.value !== `Off`)
				for (let e of this.fogPass?.warmupMaterials ?? []) s(e);
			if (T.motionBlur.value)
				for (let e of this.motionBlurPass?.warmupMaterials ?? []) s(e);
			let c = new An(),
				l = new sr(2, 2);
			for (let e of o) c.add(new Dn(l, e));
			let u = performance.now(),
				d = this.renderer.info.programs?.length ?? 0,
				f = i.sunlight.castShadow,
				p = !0,
				m = null;
			try {
				let o = sY(e, r, n);
				i.sunlight.castShadow = !1;
				let s = sY(e, a, n, r),
					l = Promise.resolve(void 0);
				T.shadowsEnabled() &&
					((i.sunlight.castShadow = !0), (l = sY(e, a, n, r)));
				let u = Promise.resolve(void 0);
				if (T.waterShaders.value) {
					m = this.buildWorldWarmGroup(!1);
					let i = t.ambientMeshes.visible;
					(t.ambientMeshes.visible = !1),
						(u = sY(e, m, n, r)),
						(t.ambientMeshes.visible = i);
				}
				let d = c.children.length > 0 ? sY(e, c, n) : Promise.resolve(void 0),
					f = Promise.all([o, s, l, u, d]).then(() => {
						p = !1;
					}),
					h = new Promise((e) => setTimeout(e, 8e3));
				await Promise.race([f, h]),
					this.touchProgramIntrospection(),
					this.warmTerrainRenderContexts(a),
					await this.warmEntityRenderContexts();
			} catch (e) {
				S.warn(`Shader prewarm failed (will link lazily on first draw)`, e);
			} finally {
				(i.sunlight.castShadow = f),
					this.disposeWarmGroup(a),
					m && this.disposeWarmGroup(m),
					l.dispose();
			}
			this.prewarmSucceeded = !0;
			let h = this.renderer.info.programs?.length ?? 0;
			S.info(
				`[shader] prewarm done in ${(performance.now() - u).toFixed(0)}ms; warmed scene + ${a.children.length} world${m ? ` + ${m.children.length} reflection` : ``} + ${o.length} pass materials; programs ${d} → ${h}; timedOut=${p}`,
			);
		}
		static prewarmPromise = null;
		static prewarmSucceeded = !1;
		static particleWarmMaterial = null;
		static ensurePrewarmed() {
			return this.prewarmSucceeded
				? Promise.resolve()
				: ((this.prewarmPromise ||= this.prewarmShaders().finally(() => {
						this.prewarmSucceeded || (this.prewarmPromise = null);
					})),
					this.prewarmPromise);
		}
		static ACTIVE_WARM_TIMEOUT_MS = 3e3;
		static async warmActiveScene(e) {
			let t = this.renderer,
				n = this.game?.gameScene;
			if (!t || !n) {
				e?.(1);
				return;
			}
			let { scene: r, camera: i } = n,
				a = performance.now(),
				o = t.info.programs?.length ?? 0,
				s = [
					{ weight: 3, run: () => this.ensurePrewarmed() },
					{
						weight: 2,
						run: async () => void (await this.raceWarm(sY(t, r, i))),
					},
					{
						weight: 1,
						run: async () =>
							void (await this.raceWarm(sY(t, jR.scene, jR.camera))),
					},
					{ weight: 1, run: () => this.warmItemMaterials() },
					{ weight: 1, run: () => this.warmShadowOnlyMaterial() },
				];
			T.waterShaders.value &&
				s.push({ weight: 1, run: () => this.warmReflectionOnRealChunks() }),
				T.worldShadowsEnabled() &&
					s.push({ weight: 1, run: () => this.warmActiveShadowPass() }),
				s.push({ weight: 1, run: () => this.touchProgramIntrospection() });
			let c = s.reduce((e, t) => e + t.weight, 0),
				l = 0;
			e?.(0);
			for (let t of s) {
				try {
					await t.run();
				} catch (e) {
					S.warn(
						`Pre-entry warm step failed (will link lazily on first draw)`,
						e,
					);
				}
				(l += t.weight), e?.(l / c);
			}
			let u = t.info.programs?.length ?? 0;
			S.info(
				`[shader] pre-entry scene warm done in ${(performance.now() - a).toFixed(0)}ms; programs ${o} → ${u}`,
			);
		}
		static raceWarm(e) {
			return Promise.race([
				e,
				new Promise((e) => setTimeout(e, this.ACTIVE_WARM_TIMEOUT_MS)),
			]);
		}
		static buildItemWarmMesh() {
			let e = new $n();
			e.setAttribute(`position`, new er(new Float32Array(9), 3)),
				e.setAttribute(`normal`, new er(new Float32Array(9), 3)),
				e.setAttribute(`uv`, new er(new Float32Array(6), 2)),
				e.setAttribute(`color`, new er(new Float32Array(12), 4)),
				e.setIndex([0, 1, 2]);
			let t = new Dn(e);
			return (t.frustumCulled = !1), t;
		}
		static async warmItemMaterials() {
			let e = this.renderer,
				t = this.game?.gameScene;
			if (!e || !t) return;
			let n = [Y.material, Y.materialTransparent, Y.materialEnchanted].filter(
				(e) => !!e,
			);
			if (n.length === 0) return;
			let r = this.buildItemWarmMesh(),
				i = new An();
			i.add(r);
			try {
				for (let a of n)
					(r.material = a),
						await this.raceWarm(sY(e, i, t.camera, t.scene)),
						await this.raceWarm(sY(e, i, jR.camera, jR.scene));
				this.touchProgramIntrospection();
			} catch (e) {
				S.warn(`Item-material warm failed (will link lazily on first draw)`, e);
			} finally {
				r.geometry.dispose();
			}
		}
		static async warmShadowOnlyMaterial() {
			let e = this.renderer,
				t = this.game?.gameScene;
			if (!e || !t) return;
			let { camera: n, scene: r, sun: i } = t,
				a = this.buildSkinnedWarmMesh();
			(a.material = LZ), (a.castShadow = !0);
			let o = new $n();
			o.setAttribute(`position`, new er(new Float32Array(9), 3)),
				o.setAttribute(`normal`, new er(new Float32Array(9), 3)),
				o.setIndex([0, 1, 2]);
			let s = new Dn(o, LZ);
			(s.castShadow = !0), (s.frustumCulled = !1);
			let c = new An();
			c.add(a, s);
			let l = i.sunlight.castShadow;
			try {
				(i.sunlight.castShadow = !1),
					await this.raceWarm(sY(e, c, n, r)),
					T.shadowsEnabled() &&
						((i.sunlight.castShadow = !0),
						await this.raceWarm(sY(e, c, n, r)),
						this.warmGroupShadowDepth(c)),
					this.touchProgramIntrospection();
			} catch (e) {
				S.warn(
					`Shadow-only material warm failed (will link lazily on first draw)`,
					e,
				);
			} finally {
				(i.sunlight.castShadow = l), a.geometry.dispose(), o.dispose();
			}
		}
		static async warmReflectionOnRealChunks() {
			let e = this.renderer,
				t = this.game?.gameScene;
			if (!e || !t) return;
			let n = t.ambientMeshes.visible;
			try {
				t.ambientMeshes.visible = !1;
				let r = sY(e, t.chunkMeshes, t.camera, t.scene);
				(t.ambientMeshes.visible = n), await this.raceWarm(r);
			} catch (e) {
				S.warn(
					`Reflection-variant warm failed (will link lazily on first capture)`,
					e,
				);
			} finally {
				t.ambientMeshes.visible = n;
			}
		}
		static warmGroupShadowDepth(e) {
			let t = this.renderer,
				n = this.game?.gameScene?.camera;
			if (!t || !n) return;
			let r = new gr();
			r.add(e);
			let i = new Yn(16777215, 1),
				a = new yr(16777215, 1);
			a.position.set(0, 10, 0), (a.castShadow = !0);
			let o = a.shadow.camera;
			(o.left = -4),
				(o.right = 4),
				(o.top = 4),
				(o.bottom = -4),
				(o.near = 0.5),
				(o.far = 50),
				o.updateProjectionMatrix(),
				r.add(i, a, a.target);
			let s = t.getRenderTarget(),
				c = t.shadowMap.autoUpdate,
				l = t.shadowMap.needsUpdate,
				u = new Nn(1, 1, { depthBuffer: !0 });
			try {
				t.setRenderTarget(u),
					(t.shadowMap.autoUpdate = !1),
					(t.shadowMap.needsUpdate = !0),
					t.render(r, n);
			} catch (e) {
				S.warn(
					`Group shadow-depth warm failed (will link lazily on first shadowed frame)`,
					e,
				);
			} finally {
				t.setRenderTarget(s),
					(t.shadowMap.autoUpdate = c),
					(t.shadowMap.needsUpdate = l),
					r.remove(e),
					i.dispose(),
					a.dispose(),
					u.dispose();
			}
		}
		static warmActiveShadowPass() {
			let e = this.renderer,
				t = this.game?.gameScene;
			if (!e || !t || !T.worldShadowsEnabled()) return;
			let { scene: n, camera: r, sun: i } = t,
				a = e.getRenderTarget(),
				o = e.shadowMap.autoUpdate,
				s = e.shadowMap.needsUpdate,
				c = i.sunlight.castShadow,
				l = new Nn(1, 1, { depthBuffer: !0 });
			try {
				(i.sunlight.castShadow = !0),
					e.setRenderTarget(l),
					(e.shadowMap.autoUpdate = !1),
					(e.shadowMap.needsUpdate = !0),
					e.render(n, r);
			} catch (e) {
				S.warn(
					`Pre-entry shadow warm failed (will link lazily on first shadowed frame)`,
					e,
				);
			} finally {
				(i.sunlight.castShadow = c),
					e.setRenderTarget(a),
					(e.shadowMap.autoUpdate = o),
					(e.shadowMap.needsUpdate = s),
					l.dispose();
			}
		}
		static touchProgramIntrospection() {
			let e = this.renderer.info.programs ?? [];
			for (let t of e)
				try {
					t.getUniforms?.(), t.getAttributes?.();
				} catch {}
		}
		static async warmPasses(e) {
			let t = e.filter((e) => !!e);
			if (t.length === 0 || !this.renderer || !this.game?.gameScene) return;
			let n = new An(),
				r = new sr(2, 2);
			for (let e of t) n.add(new Dn(r, e));
			try {
				await sY(this.renderer, n, this.game.gameScene.camera),
					this.touchProgramIntrospection();
			} catch (e) {
				S.warn(
					`Shader warm-on-enable failed (will link lazily on first draw)`,
					e,
				);
			} finally {
				r.dispose();
			}
		}
		static async warmReflectionWorldVariant() {
			let e = this.game?.gameScene;
			if (!this.renderer || !e) return;
			let t = this.buildWorldWarmGroup(!1),
				n = e.ambientMeshes.visible;
			try {
				e.ambientMeshes.visible = !1;
				let r = sY(this.renderer, t, e.camera, e.scene);
				(e.ambientMeshes.visible = n),
					await r,
					this.touchProgramIntrospection();
			} catch (e) {
				S.warn(
					`Reflection-variant shader warm failed (will link lazily on first capture)`,
					e,
				);
			} finally {
				(e.ambientMeshes.visible = n), this.disposeWarmGroup(t);
			}
		}
		static warmTerrainRenderContexts(e) {
			let t = this.renderer,
				n = this.game?.gameScene;
			if (!t || !n) return;
			let r = n.camera,
				i = e.children.filter((e) => e.isMesh === !0);
			if (i.length === 0) return;
			let a = T.worldShadowsEnabled(),
				o = T.bloom.value > 0 && !!this.bloomPass,
				s = new gr();
			s.add(e);
			let c = new Yn(16777215, 1),
				l = new yr(16777215, 1),
				u = new yr(16777215, 1);
			if ((l.position.set(0, 10, 0), (l.castShadow = a), a)) {
				let e = l.shadow.camera;
				(e.left = -4),
					(e.right = 4),
					(e.top = 4),
					(e.bottom = -4),
					(e.near = 0.5),
					(e.far = 50),
					e.updateProjectionMatrix();
			}
			s.add(c, l, l.target, u);
			let d = i.map((e) => e.castShadow),
				f = i.map((e) => e.frustumCulled);
			i.forEach((e, t) => {
				(e.castShadow = a && t < 2), (e.frustumCulled = !1);
			});
			let p = t.getRenderTarget(),
				m = t.shadowMap.autoUpdate,
				h = t.shadowMap.needsUpdate,
				g = new Nn(1, 1, { depthBuffer: !0 });
			try {
				if (
					(t.setRenderTarget(g),
					(t.shadowMap.autoUpdate = !1),
					(t.shadowMap.needsUpdate = a),
					t.render(s, r),
					o)
				) {
					t.shadowMap.needsUpdate = !1;
					for (let e of this.bloomPass.overrideMaterials)
						(s.overrideMaterial = e), t.render(s, r);
					s.overrideMaterial = null;
				}
				this.touchProgramIntrospection();
			} catch (e) {
				S.warn(
					`Terrain render-context warm failed (will link lazily on first draw)`,
					e,
				);
			} finally {
				(s.overrideMaterial = null),
					t.setRenderTarget(p),
					(t.shadowMap.autoUpdate = m),
					(t.shadowMap.needsUpdate = h),
					i.forEach((e, t) => {
						(e.castShadow = d[t]), (e.frustumCulled = f[t]);
					}),
					s.remove(e),
					c.dispose(),
					l.dispose(),
					u.dispose(),
					g.dispose();
			}
		}
		static buildSkinnedWarmMesh() {
			let e = new $n();
			e.setAttribute(`position`, new er(new Float32Array(9), 3)),
				e.setAttribute(`normal`, new er(new Float32Array(9), 3)),
				e.setAttribute(`uv`, new er(new Float32Array(6), 2)),
				e.setAttribute(`skinIndex`, new Kn(new Uint16Array(12), 4)),
				e.setAttribute(`skinWeight`, new er(new Float32Array(12), 4)),
				e.setIndex([0, 1, 2]);
			let t = new ur(e),
				n = new Hee();
			return (
				t.add(n),
				t.bind(new Qn([n])),
				(t.receiveShadow = !0),
				(t.castShadow = !0),
				(t.frustumCulled = !1),
				t
			);
		}
		static async warmEntityRenderContexts() {
			let e = this.renderer,
				t = this.game?.gameScene;
			if (!e || !t) return;
			let { camera: n, scene: r, sun: i } = t,
				a = Y.skinManager,
				o = [],
				s = (e) => {
					e && !o.includes(e) && o.push(e);
				};
			s(a?.skins?.bob?.atlasMat);
			let c = a?.armor?.leather;
			if (
				(s(c?.atlasMat),
				s(c?.atlasMat2),
				s(c?.atlasMatEnchant),
				s(c?.atlasMat2Enchant),
				o.length === 0)
			)
				return;
			let l = this.buildSkinnedWarmMesh(),
				u = new An();
			u.add(l);
			let d = T.shadowsEnabled(),
				f = T.bloom.value > 0 && !!this.bloomPass,
				p = i.sunlight.castShadow;
			try {
				let t = (async () => {
					for (let t of o)
						(l.material = t),
							(i.sunlight.castShadow = !1),
							await sY(e, u, n, r),
							d && ((i.sunlight.castShadow = !0), await sY(e, u, n, r));
				})();
				await Promise.race([t, new Promise((e) => setTimeout(e, 8e3))]),
					(i.sunlight.castShadow = p),
					this.touchProgramIntrospection(),
					(d || f) && this.warmSkinnedDrawContexts(l, u, o, d, f);
			} catch (e) {
				S.warn(`Entity shader warm failed (will link lazily on first draw)`, e);
			} finally {
				(i.sunlight.castShadow = p), l.geometry.dispose();
			}
		}
		static warmSkinnedDrawContexts(e, t, n, r, i) {
			let a = this.renderer,
				o = this.game?.gameScene?.camera;
			if (!a || !o) return;
			let s = new gr();
			s.add(t);
			let c = new Yn(16777215, 1),
				l = new yr(16777215, 1),
				u = new yr(16777215, 1);
			if ((l.position.set(0, 10, 0), (l.castShadow = r), r)) {
				let e = l.shadow.camera;
				(e.left = -4),
					(e.right = 4),
					(e.top = 4),
					(e.bottom = -4),
					(e.near = 0.5),
					(e.far = 50),
					e.updateProjectionMatrix();
			}
			s.add(c, l, l.target, u);
			let d = a.getRenderTarget(),
				f = a.shadowMap.autoUpdate,
				p = a.shadowMap.needsUpdate,
				m = new Nn(1, 1, { depthBuffer: !0 });
			try {
				if ((a.setRenderTarget(m), (a.shadowMap.autoUpdate = !1), r))
					for (let t of n)
						(e.material = t), (a.shadowMap.needsUpdate = !0), a.render(s, o);
				i &&
					((a.shadowMap.needsUpdate = !1),
					(e.material = n[0]),
					(s.overrideMaterial = this.bloomPass.overrideMaterials[0]),
					a.render(s, o),
					(s.overrideMaterial = null)),
					this.touchProgramIntrospection();
			} catch (e) {
				S.warn(
					`Skinned draw-context warm failed (will link lazily on first draw)`,
					e,
				);
			} finally {
				(s.overrideMaterial = null),
					a.setRenderTarget(d),
					(a.shadowMap.autoUpdate = f),
					(a.shadowMap.needsUpdate = p),
					s.remove(t),
					c.dispose(),
					l.dispose(),
					u.dispose(),
					m.dispose();
			}
		}
		static _cullFrustum = new yn();
		static _cullMatrix = new Vn();
		static _cullSphere = new or();
		static anyFluidMeshOnScreen() {
			let e = Y.materialFluidWorld;
			if (!e) return !1;
			for (let t of this.game.gameScene.chunkMeshes.children) {
				let n = t;
				if (!n.visible || n.material !== e) continue;
				let r = n.geometry?.boundingSphere;
				if (
					!r ||
					isNaN(r.radius) ||
					(this._cullSphere.copy(r).applyMatrix4(n.matrixWorld),
					this._cullFrustum.intersectsSphere(this._cullSphere))
				)
					return !0;
			}
			return !1;
		}
		static _cameraWorldPos = new E();
		static updateCameraFluid(e) {
			let t = this.game.world;
			if (!t) {
				zJ(!1);
				return;
			}
			e.getWorldPosition(this._cameraWorldPos);
			let n = EUe(
				t,
				this._cameraWorldPos.x,
				this._cameraWorldPos.y,
				this._cameraWorldPos.z,
			);
			zJ(n.submerged, n.depthBelowSurface, n.lava);
		}
		static render() {
			let t = T.waterShaders.value,
				n = this.game.gameScene.camera;
			n.updateMatrixWorld(), this.updateCameraFluid(n);
			let r = RJ.submerged;
			this._cullFrustum.setFromProjectionMatrix(
				this._cullMatrix.multiplyMatrices(
					n.projectionMatrix,
					n.matrixWorldInverse,
				),
			),
				this.voxelGI.enabled &&
					(n.getWorldPosition(this.giFocus),
					oW.measure(`render`, `voxelGI`, () =>
						this.voxelGI.update(this.game.world, this.giFocus, Y.sunLight),
					),
					this.voxelGIDebug.update());
			let i = RJ.lava,
				a = Z.hasDaylightSky() ? 1 - this.game.world.getRainStrength(1) : 1,
				o = T.godRays.value !== `Off` && Z.hasDaylightSky() && !r && a > 0.05,
				s =
					t &&
					((r && !i) || (Z.hasDaylightSky() && this.anyFluidMeshOnScreen())),
				c = !1;
			s
				? ((this.reflectionIdleFrames = 0), this.setReflectionTargetsActive(!0))
				: this.reflectionTargetsFull &&
					++this.reflectionIdleFrames >= e.POST_IDLE_RELEASE_FRAMES &&
					this.setReflectionTargetsActive(!1),
				(this.colorPass.enabled = r),
				r &&
					((this.colorPass.uniforms.time.value += 0.05),
					(this.colorPass.uniforms.lavaSubmerged.value = +!!i),
					(this.colorPass.uniforms.useWaterAbsorption.value = !i && t ? 1 : 0),
					(this.colorPass.uniforms.cameraDepthBelowSurface.value =
						RJ.depthBelowSurface));
			let { sun: l } = this.game.gameScene,
				u = Y.materialWorld,
				d = u?.map ?? null;
			if (
				((this.bloomPass.enabled =
					T.bloom.value > 0 &&
					d != null &&
					this.bloomPass.hasVisibleEmitters(
						this._cullFrustum,
						this._cullSphere,
					)),
				this.bloomPass.enabled)
			) {
				this.bloomPass.setStrength(T.bloom.value / 100);
				let e = Z.QkHIUCWQVFdPos();
				this.bloomPass.update(d, u?.userData?.time?.value ?? 0, e ?? null);
			}
			if (Y.materialFluidWorld)
				if (
					((Y.materialFluidWorld.userData.cameraSubmerged.value = +!!r),
					(Y.materialFluidWorld.userData.cameraDepthBelowSurface.value =
						RJ.depthBelowSurface),
					(Y.materialFluidWorld.depthWrite = !1),
					s)
				) {
					(c = !r), c || this.captureReflection(n);
					let { uniforms: e } = this.reflectionBuffer;
					r &&
						((this.colorPass.uniforms.tSceneDepth.value =
							this.reflectionBuffer.depthTexture),
						(this.colorPass.uniforms.reflectionNear.value =
							e.reflectionNear.value),
						(this.colorPass.uniforms.reflectionFar.value =
							e.reflectionFar.value),
						this.colorPass.uniforms.reflectionProjectionMatrixInverse.value.copy(
							e.reflectionProjectionMatrixInverse.value,
						),
						this.colorPass.uniforms.reflectionViewMatrixInverse.value.copy(
							e.reflectionViewMatrixInverse.value,
						)),
						c || this.syncFluidReflectionUniforms();
				} else this.reflectionBuffer.uniforms.reflectionEnabled.value = 0;
			let f = zn.clamp(l.offset.y / l.sunDist, 0, 1),
				p = o && l.offset.y > 0,
				m = null;
			if (p) {
				let e = this._godRayParams;
				e.sunDirWorld.copy(Y.sunDirection),
					e.sunWorldPos.copy(l.sun.position),
					(e.sunIntensity = l.sunIntensity.value),
					(e.dayGate = zn.smoothstep(f, 0, 0.12)),
					(e.strength = sUe(T.godRaysIntensity.value) * a),
					(e.phasePower = cUe(T.godRaysSpread.value)),
					(m = e);
			}
			(this.eyeAdaptationPass.enabled = T.eyeAdaptation.value > 0),
				this.eyeAdaptationPass.enabled &&
					(this.eyeAdaptationPass.setStrength(T.eyeAdaptation.value / 100),
					this.eyeAdaptationPass.setDaylight(
						Z.hasDaylightSky() ? l.sunIntensity.value : 1,
					));
			let h = (this.fogPass.fogEnabled || p) && !r;
			(this.fogPass.enabled = h),
				h && oW.measure(`render`, `fog`, () => this.updateFog(n, m)),
				!this.fogPass.fogEnabled && !r && this.fogExposureVolume.release();
			let g = T.motionBlur.value;
			g &&
				this.motionBlurPass.update(n, this.sceneDepthTexture, this.game.delta),
				(this.motionBlurPass.enabled = g && this.motionBlurPass.hasMotion);
			let _ = zn.clamp(Z.timeInPortal / 100, 0, 1),
				v = _ <= 0 ? 0 : 1 - (1 - _) * (1 - _);
			(this.portalPass.enabled = v > 0.001),
				this.portalPass.enabled &&
					this.portalPass.update(v, Z.portalTint, this.game.delta),
				this.fogPass.enabled ||
				this.motionBlurPass.enabled ||
				this.colorPass.enabled ||
				this.bloomPass.enabled ||
				this.eyeAdaptationPass.enabled ||
				this.colorGradePass.enabled ||
				this.portalPass.enabled
					? ((this.postIdleFrames = 0), this.setPostTargetsActive(!0))
					: this.postTargetsFull &&
						++this.postIdleFrames >= e.POST_IDLE_RELEASE_FRAMES &&
						this.setPostTargetsActive(!1),
				this.syncSceneDepthSize();
			let y =
				c &&
				!this.composer.isLastEnabledPass(0) &&
				this.reflectionBuffer.armCopy(
					this.renderer,
					n,
					this.composer.renderTarget2,
				);
			if (
				(c &&
					!y &&
					(this.captureReflection(n), this.syncFluidReflectionUniforms()),
				(h || this.motionBlurPass.enabled || y) &&
					((this.composer.readBuffer = this.composer.renderTarget2),
					(this.composer.writeBuffer = this.composer.renderTarget1)),
				y)
			) {
				this.syncFluidReflectionUniforms();
				let e = Y.materialFluidWorld;
				e && (e.onBeforeRender = this.onFluidBeforeRender);
			}
			this.renderer.info.reset(),
				this.renderer.clear(),
				oW.measure(`render`, `composer`, () =>
					this.composer.render(this.game.delta),
				),
				y && this.reflectionBuffer.disarmCopy(),
				oW.measure(`render`, `glowOutline`, () =>
					fP.render(
						this.renderer,
						this.game.gameScene.scene,
						n,
						this.game.gameScene.chunkMeshes,
					),
				),
				this.renderer.clearDepth(),
				oW.measure(`render`, `hud3d`, () =>
					this.renderer.render(jR.scene, jR.camera),
				),
				this.pumpLivePreviews(),
				this.pumpScreenFlashCapture();
		}
		static refreshColorGrade() {
			let e = GHe();
			(this.colorGradePass.enabled = !WHe(e)),
				this.colorGradePass.setParams(UHe(e));
		}
		static updateFog(e, t) {
			let n = this._fogParams;
			(n.depthTexture = this.sceneDepthTexture),
				(n.camera = e),
				e.updateMatrixWorld(),
				e.matrixWorldInverse.copy(e.matrixWorld).invert();
			let r = Z.hasDaylightSky(),
				i = Z.dimension;
			(n.sunLight = r ? Y.sunLight : 1),
				r
					? (n.skyColor.copy(
							this.game.gameScene.sky.color ?? this._fogSkyFallback,
						),
						i === 2
							? n.fogColor.setRGB(0.88, 0.94, 1)
							: n.fogColor.setRGB(1, 1, 1),
						(n.dimensionDensity = 1),
						(n.fogBaseHeight = this.sampleFogGroundHeight() + 2),
						(n.heightFalloff = WJ),
						(n.heightDensity = 1),
						(n.timeDensity = this.sampleFogTimeDensity()))
					: i === -1
						? (n.skyColor.setRGB(0.22, 0.07, 0.05),
							n.fogColor.setRGB(0.55, 0.18, 0.1),
							(n.dimensionDensity = 1.7),
							(n.fogBaseHeight = 48),
							(n.heightFalloff = GJ),
							(n.heightDensity = KJ),
							(n.timeDensity = 1))
						: (n.skyColor.setRGB(0.1, 0.08, 0.14),
							n.fogColor.setRGB(0.3, 0.2, 0.38),
							(n.dimensionDensity = 1.2),
							(n.fogBaseHeight = 48),
							(n.heightFalloff = GJ),
							(n.heightDensity = KJ),
							(n.timeDensity = 1)),
				(n.caveFactor = this.sampleCaveFactor()),
				(n.tauCap = zn.lerp(GUe, JJ, n.caveFactor)),
				this.fogPass.fogEnabled && r && this.game.world
					? (e.getWorldPosition(this._fogFocus),
						oW.measure(`render`, `fogVolume`, () =>
							this.fogExposureVolume.update(this.game.world, this._fogFocus),
						),
						(n.fogVolume = this.fogExposureVolume.state))
					: (n.fogVolume = null),
				(n.gi = Y.giState),
				(n.godRays = t),
				(n.time = performance.now() / 1e3),
				this.fogPass.update(n);
		}
		static sampleCaveFactor() {
			let e = this.game.world,
				t = Math.floor(Z.pos.x),
				n = Math.floor(Z.pos.y + 1.6),
				r = Math.floor(Z.pos.z),
				i = this._caveFactor;
			return (
				e?.chunkProvider?.isLoaded(t >> 4, r >> 4) && (i = Hm(e, t, n, r) / 15),
				(this._caveFactor += (i - this._caveFactor) * 0.08),
				this._caveFactor
			);
		}
		static _fogGroundHeight = 64;
		static sampleFogGroundHeight() {
			let e = this.game.world;
			if (e) {
				let t = Math.floor(Z.pos.x),
					n = Math.floor(Z.pos.y),
					r = Math.floor(Z.pos.z),
					i = Math.min(255, n + 16),
					a = Math.max(0, n - 80),
					o = [];
				for (let n = -2; n <= 2; n++)
					for (let s = -2; s <= 2; s++) {
						let c = t + n * 24,
							l = r + s * 24;
						if (e.chunkProvider?.isLoaded(c >> 4, l >> 4)) {
							for (let t = i; t >= a; t--)
								if (Hm(e, c, t, l) < 15) {
									o.push(t + 1);
									break;
								}
						}
					}
				if (o.length >= 4) {
					o.sort((e, t) => e - t);
					let e = o.slice(0, Math.ceil(o.length / 2)),
						t = e.reduce((e, t) => e + t, 0) / e.length;
					this._fogGroundHeight += (t - this._fogGroundHeight) * 0.03;
				}
			}
			return this._fogGroundHeight;
		}
		static _fogTimeDensity = 1;
		static sampleFogTimeDensity() {
			let e = WUe(this.game.world?.worldTime ?? 6e3);
			return (
				(this._fogTimeDensity += (e - this._fogTimeDensity) * 0.05),
				this._fogTimeDensity
			);
		}
		static captureReflection(e) {
			oW.measure(`render`, `reflectionCapture`, () =>
				this.reflectionBuffer.capture(
					this.renderer,
					this.game.gameScene.scene,
					e,
					this.game.gameScene.chunkMeshes,
					Y.materialFluidWorld,
					this.game.gameScene.ambientMeshes,
					this.game.gameScene.entityMeshes,
				),
			);
		}
		static syncFluidReflectionUniforms() {
			if (!Y.materialFluidWorld) return;
			let { uniforms: e } = this.reflectionBuffer,
				t = Y.materialFluidWorld.userData;
			(t.reflectionEnabled.value = e.reflectionEnabled.value),
				(t.tSceneColor.value = e.tSceneColor.value),
				(t.tSceneDepth.value = e.tSceneDepth.value),
				(t.tLinearViewZ.value = e.tLinearViewZ.value),
				(t.reflectionNear.value = e.reflectionNear.value),
				(t.reflectionFar.value = e.reflectionFar.value),
				t.reflectionResolution.value.copy(e.reflectionResolution.value),
				t.reflectionViewProjectionMatrix.value.copy(
					e.reflectionViewProjectionMatrix.value,
				),
				t.reflectionViewMatrix.value.copy(e.reflectionViewMatrix.value),
				t.reflectionViewMatrixInverse.value.copy(
					e.reflectionViewMatrixInverse.value,
				),
				t.reflectionProjectionMatrixInverse.value.copy(
					e.reflectionProjectionMatrixInverse.value,
				);
		}
		static onFluidBeforeRender = (e) => {
			this.reflectionBuffer.copyOnFluidDraw(e);
		};
		static syncSceneDepthSize() {
			let e = this.composer.renderTarget2,
				t = this.sceneDepthTexture.image;
			(t.width === e.width && t.height === e.height) ||
				((t.width = e.width),
				(t.height = e.height),
				(this.sceneDepthTexture.needsUpdate = !0),
				e.dispose());
		}
		static livePreviewTargets = new Set();
		static livePreviewFrame = 0;
		static LIVE_PREVIEW_FRAME_INTERVAL = 3;
		static addLivePreview(e) {
			this.livePreviewTargets.add(e);
		}
		static removeLivePreview(e) {
			this.livePreviewTargets.delete(e);
		}
		static pumpScreenFlashCapture() {
			if (!bJ.captureWanted) return;
			bJ.captureWanted = !1;
			let e = this.renderer.domElement,
				t = e.width,
				n = e.height;
			if (t === 0 || n === 0) return;
			let r = document.createElement(`canvas`);
			(r.width = Math.max(1, t >> 1)), (r.height = Math.max(1, n >> 1));
			let i = r.getContext(`2d`);
			if (i)
				try {
					i.drawImage(e, 0, 0, r.width, r.height), (bJ.afterimage = r);
				} catch {}
		}
		static pumpLivePreviews() {
			if (
				this.livePreviewTargets.size === 0 ||
				this.livePreviewFrame++ % this.LIVE_PREVIEW_FRAME_INTERVAL !== 0
			)
				return;
			let e = this.renderer.domElement,
				t = e.width,
				n = e.height;
			if (!(t === 0 || n === 0))
				for (let r of this.livePreviewTargets) {
					let i = r.width,
						a = r.height;
					if (i === 0 || a === 0) continue;
					let o = r.getContext(`2d`);
					if (!o) continue;
					let s = Math.max(i / t, a / n),
						c = t * s,
						l = n * s;
					try {
						o.drawImage(e, (i - c) / 2, (a - l) / 2, c, l);
					} catch {}
				}
		}
		static captureDataURL(e = `image/png`) {
			if (!this.renderer || !this.game) return ``;
			let t = Z?.selectBox,
				n = t?.visible;
			t && (t.visible = !1);
			try {
				return this.render(), this.renderer.domElement.toDataURL(e);
			} finally {
				t && (t.visible = n);
			}
		}
		static captureDepthDataURL(e = 960) {
			if (!this.renderer || !this.game) return ``;
			let t = this.renderer,
				n = this.game.gameScene.camera,
				r = this.game.gameScene.scene,
				i = t.domElement;
			if (!i.width || !i.height) return ``;
			let a = Math.min(e, i.width),
				o = Math.max(1, Math.round((a * i.height) / i.width)),
				s = Z?.selectBox,
				c = s?.visible;
			s && (s.visible = !1);
			let l = t.getRenderTarget(),
				u = [];
			try {
				let e = new In(a, o);
				e.type = t.capabilities.isWebGL2 ? Mn : xn;
				let i = new Nn(a, o, { depthTexture: e });
				u.push(i, e), t.setRenderTarget(i), t.clear(), t.render(r, n);
				let s = new Xn({
						uniforms: {
							tDepth: { value: e },
							uNear: { value: n.near },
							uFar: { value: n.far },
						},
						vertexShader: `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
        `,
						fragmentShader: `
          precision highp float;
          varying vec2 vUv;
          uniform sampler2D tDepth;
          uniform float uNear;
          uniform float uFar;
          void main() {
            float z = texture2D(tDepth, vUv).r;
            float viewZ = (uNear * uFar) / ((uFar - uNear) * z - uFar);
            float dist = max(-viewZ, uNear);
            float disp = clamp(${(6).toFixed(1)} / dist, 0.0, 1.0);
            float v = disp * 255.0;
            gl_FragColor = vec4(floor(v) / 255.0, floor(fract(v) * 255.0) / 255.0, 0.0, 1.0);
          }
        `,
						depthTest: !1,
						depthWrite: !1,
					}),
					c = new gr(),
					l = new sr(2, 2);
				c.add(new Dn(l, s));
				let d = new Zn(-1, 1, 1, -1, 0, 1),
					f = new Nn(a, o);
				u.push(f, l, s), t.setRenderTarget(f), t.render(c, d);
				let p = new Uint8Array(a * o * 4);
				t.readRenderTargetPixels(f, 0, 0, a, o, p);
				let m = a * o,
					h = new Float32Array(m),
					g = 1 / 0,
					_ = -1 / 0;
				for (let e = 0; e < m; e++) {
					let t = p[e * 4] + p[e * 4 + 1] / 255;
					(h[e] = t), t < g && (g = t), t > _ && (_ = t);
				}
				if (!(_ - g > 8)) return ``;
				let v = document.createElement(`canvas`);
				(v.width = a), (v.height = o);
				let y = v.getContext(`2d`);
				if (!y) return ``;
				let b = y.createImageData(a, o),
					ee = 255 / (_ - g);
				for (let e = 0; e < o; e++) {
					let t = (o - 1 - e) * a;
					for (let n = 0; n < a; n++) {
						let r = Math.round((h[t + n] - g) * ee),
							i = (e * a + n) * 4;
						(b.data[i] = r),
							(b.data[i + 1] = r),
							(b.data[i + 2] = r),
							(b.data[i + 3] = 255);
					}
				}
				return y.putImageData(b, 0, 0), v.toDataURL(`image/jpeg`, 0.85);
			} catch (e) {
				return (
					console.error(`[captureDepthDataURL] depth capture failed`, e), ``
				);
			} finally {
				t.setRenderTarget(l),
					s && (s.visible = c),
					u.forEach((e) => e.dispose());
			}
		}
		static resize() {
			this.renderer &&
				(this.renderer.setSize(window.innerWidth, window.innerHeight),
				this.postTargetsFull &&
					this.composer?.setSize(window.innerWidth, window.innerHeight),
				this.updateReflectionBufferSize(),
				this.game &&
					((this.game.gameScene.camera.aspect =
						window.innerWidth / window.innerHeight),
					this.game.gameScene.camera.updateProjectionMatrix(),
					(jR.camera.aspect = window.innerWidth / window.innerHeight),
					jR.camera.updateProjectionMatrix()));
		}
		static updateResolution() {
			if (!this.renderer) return;
			let e = yP();
			this.renderer.setPixelRatio(e),
				this.composer &&
					this.composerPixelRatio !== e &&
					((this.composerPixelRatio = e), this.composer.setPixelRatio(e)),
				this.updateReflectionBufferSize();
		}
		static updateReflectionBufferSize() {
			if (!(!this.renderer || !this.reflectionBuffer)) {
				if (!this.reflectionTargetsFull) {
					this.reflectionBuffer.resize(1, 1);
					return;
				}
				this.renderer.getDrawingBufferSize(this.drawingBufferSize),
					this.reflectionBuffer.resize(
						this.drawingBufferSize.x,
						this.drawingBufferSize.y,
					);
			}
		}
		static setPostTargetsActive(e) {
			e === this.postTargetsFull ||
				!this.composer ||
				((this.postTargetsFull = e),
				this.composer.setSize(
					e ? window.innerWidth : 1,
					e ? window.innerHeight : 1,
				));
		}
		static setReflectionTargetsActive(e) {
			e !== this.reflectionTargetsFull &&
				((this.reflectionTargetsFull = e), this.updateReflectionBufferSize());
		}
	},
	lY = document.getElementById(`canvas-hud`).getContext(`2d`),
	uY = new (class {
		selectedItemStack;
		hoveredItemStack;
		hoveredSlot = null;
		blockWidth = 64;
		drawSelectedItemStack() {
			if (!lY) return;
			let e = Z.inventory.getItemStack();
			dR.update(lY, e, pz.x, pz.y),
				e &&
					aR(
						lY,
						pz.x - this.blockWidth / 2,
						pz.y - this.blockWidth / 2,
						e,
						this.blockWidth,
					);
		}
		displayInventory() {
			if (!$.info.menus.isOpen(`inventory`)) {
				dR.reset();
				return;
			}
			this.drawSelectedItemStack();
		}
	})();
function CWe(e, t) {
	return e || t;
}
var dY = new (class {
		canvas = document.getElementById(`canvas-hud`);
		ctx = this.canvas.getContext(`2d`);
		showPlayerTab = !1;
		hudCanvasShown = !0;
		currentScreen;
		showCrosshair;
		consoleHackingWarningPrintCount = 0;
		objects = {};
		constructor() {
			window.addEventListener(
				`resize`,
				() => {
					this.resize();
				},
				!1,
			),
				window.addEventListener(
					`orientationchange`,
					() => {
						this.resize();
					},
					!1,
				);
		}
		get game() {
			return $;
		}
		updateCrosshair() {
			let e =
				!this.game.inGame() ||
				Z.perspective > 0 ||
				$.info.menus.isOpen(`inventory`) ||
				T.debug.value;
			Q.isMobile || (e ||= !OP.enabled),
				!e != this.showCrosshair &&
					((this.showCrosshair = !e),
					($.info.showCrosshair = this.showCrosshair));
		}
		displayGuiScreen(e) {
			this.currentScreen != null && this.currentScreen.onGuiClosed(),
				(this.currentScreen = e),
				e == null
					? ($.info.menus.close(`inventory`), TB())
					: (e.setWorldAndResolution(window.innerWidth, window.innerHeight),
						this.setIngameNotInFocus());
		}
		setIngameNotInFocus() {
			$.info.menus.open(`inventory`, this.currentScreen?.id || `inventory`),
				(pz.event = -1),
				(vJ.rightClick = !1),
				EB();
		}
		update() {
			if (!this.game.inGame()) return;
			let { ctx: e } = this;
			if (!e) return;
			let t = CWe(Q.isMobile, $.info.menus.isOpen(`inventory`));
			(t || this.hudCanvasShown) &&
				(e.clearRect(0, 0, this.canvas.width, this.canvas.height),
				t !== this.hudCanvasShown &&
					((this.hudCanvasShown = t),
					(this.canvas.style.display = t ? `` : `none`))),
				this.game.resourceMonitor.watch(),
				this.updateCrosshair(),
				!T.f1Mode.value && (uY.displayInventory(), CB.update(), CB.render());
		}
		resize() {
			let e = document.getElementById(`canvas-hud`);
			(e.width = window.innerWidth),
				(e.height = window.innerHeight),
				cY.resize(),
				this.checkRotateScreen(),
				this.consoleHackingWarningPrintCount < 3 &&
					(this.consoleHackingWarningPrintCount++,
					console.info(
						`%cHold Up!`,
						`font-weight: bold; font-size: 40px;color: purple;`,
					),
					console.info(
						`%cIf someone told you to paste or do something here, you are being tricked.`,
						`font-size: 16px;`,
					),
					console.info(
						`%cPasting or sharing information from here could give attackers access to your Miniblox account.`,
						`font-weight: bold; font-size: 25px;color: red;`,
					));
		}
		checkRotateScreen(e = !1) {
			if (!Q.isMobile || Q.isCrazyGames) return;
			let t = window.innerWidth > window.innerHeight;
			aB.location === `/rotatescreen`
				? t && aB.navigate(-1)
				: e && !t && aB.navigate(`/rotatescreen`);
		}
	})(),
	fY = document.getElementById(`canvas-hud`).getContext(`2d`),
	wWe = class {
		drawLine(e, t, n, r, i, a, o, s) {
			fY.beginPath(),
				(fY.lineWidth = a),
				fY.moveTo(e, t),
				fY.lineTo(n, r),
				(fY.globalAlpha = s || 1),
				(fY.strokeStyle = i || `black`),
				(fY.lineCap = o || `butt`),
				fY.stroke(),
				(fY.globalAlpha = 1),
				fY.closePath();
		}
		drawRect(e, t, n, r, i, a, o = {}) {
			let s = o.ctx || fY;
			s.translate(e, t),
				s.rotate(i),
				s.beginPath(),
				s.rect(-n / 2, -r / 2, n, r),
				(s.fillStyle = a || `grey`),
				(s.globalAlpha = o.alpha || 1),
				s.fill(),
				(s.globalAlpha = 1),
				s.closePath(),
				s.resetTransform();
		}
		drawRectangle(e, t, n, r, i, a = {}) {
			let o = a.ctx || fY;
			o.save(),
				o.translate(e, t),
				o.beginPath(),
				o.rect(0, 0, n, r),
				(o.fillStyle = i || `grey`),
				(o.globalAlpha = a.alpha || 1),
				(a.fill == null || a.fill) && o.fill(),
				(o.strokeStyle = a.outlineColor || `black`),
				(o.lineWidth = a.outlineWidth || 1),
				a.outline && o.stroke(),
				o.closePath(),
				o.restore();
		}
		drawText(e, t, n, r, i, a, o, s = 1, c = !1, l = 1, u = `#000000`) {
			let d = {};
			if (
				(r instanceof Object && (d = r),
				fY.beginPath(),
				(fY.font = d.font || r || `20px Arial`),
				(fY.textAlign = d.align || a || `default`),
				(fY.globalAlpha = s),
				(fY.textBaseline = d.baseline || o || `default`),
				c)
			) {
				(fY.fillStyle = u), (fY.lineWidth = 2);
				let r = l;
				fY.fillText(e, t + r, n + r);
			}
			(fY.fillStyle = d.color || i || `red`),
				fY.fillText(e, t, n),
				(fY.globalAlpha = 1),
				fY.closePath();
		}
	},
	pY = class extends wWe {
		id;
		width;
		height;
		lastMouseEvent = Date.now();
		eventButton;
		setWorldAndResolution(e, t) {
			(this.width = e), (this.height = t), this.initGui();
		}
		initGui() {}
		handleMouseInput(e = !1, t = !1) {
			let n = pz.x,
				r = pz.y,
				i = pz.event;
			if (pz.event != -1 && !t && !e)
				(this.eventButton = i), (this.lastMouseEvent = Date.now());
			else if (i != -1 && !e) this.eventButton = -1;
			else if (this.eventButton != -1 && this.lastMouseEvent > 0) {
				let e = Date.now() - this.lastMouseEvent;
				this.mouseClickMove(n, r, this.eventButton, e);
			}
		}
		drawHoveringText(e, t, n) {}
		getSlotAtIndex(e) {
			return null;
		}
		mouseClicked(e, t, n) {}
		mouseClickedReact(e, t, n) {}
		mouseClickMove(e, t, n, r) {}
		mouseClickMoveReact(e) {}
		mouseReleased(e, t, n) {}
		mouseReleasedReact(e, t, n) {}
		splitPickupReact(e, t) {}
		hotbarSwapReact(e, t) {}
		offhandSwapReact(e) {}
		dropHoveredReact(e, t) {}
		updateScreen() {}
		onGuiClosed() {}
		renderToolTip(e, t, n) {}
		drawDefaultBackground() {
			this.drawRectangle(0, 0, this.width, this.height, `rgba(0, 0, 0, 0.5)`);
		}
		drawScreen(e, t) {}
		drawBackground(e) {}
		onResize(e, t) {
			this.setWorldAndResolution(e, t);
		}
	},
	TWe = document.getElementById(`canvas-hud`).getContext(`2d`);
function mY() {
	return T.guiScale.value / 100;
}
var hY = class extends pY {
		inventorySlots;
		draggedStack;
		guiLeft;
		guiTop;
		xSize = 176 * TM;
		ySize = 166 * TM;
		hoverSlot;
		clickedSlot;
		isRightMouseClick;
		dragSplittingSlots = new Set();
		dragSplitting;
		dragSplittingLimit;
		dragSplittingButton;
		ignoreMouseUp;
		dragSplittingRemnant;
		lastClickTime;
		lastClickSlot;
		lastClickButton;
		doubleClick;
		shiftClickedSlot;
		constructor(e) {
			super(), (this.inventorySlots = e);
		}
		initGui() {
			super.initGui();
			let e = mY();
			(Z.openContainer = this.inventorySlots),
				(this.guiLeft = (this.width - this.xSize * e) / 2),
				(this.guiTop = (this.height - this.ySize * e) / 2);
		}
		drawScreen(e, t) {
			this.drawDefaultBackground(),
				this.drawGuiContainerBackgroundLayer(e, t),
				super.drawScreen(e, t),
				this.drawGuiContainerForegroundLayer(e, t);
			for (let n of this.inventorySlots.inventorySlots)
				if (this.isMouseOverSlot(n, e, t) && n.canBeHovered()) {
					this.hoverSlot = n;
					let e = mY(),
						t = this.guiLeft + n.xDisplayPosition * e,
						r = this.guiTop + n.yDisplayPosition * e,
						i = 16 * TM * e - 1;
					this.drawRectangle(t, r, i, i, `#C5C5C5`);
				}
			let n = Z.inventory,
				r = this.draggedStack == null ? n.getItemStack() : this.draggedStack;
			if (r != null) {
				let n = mY(),
					i = (8 * TM - 4) * n,
					a = this.draggedStack == null ? (8 * TM - 4) * n : (16 * TM - 4) * n;
				this.draggedStack != null && this.isRightMouseClick
					? ((r = r.clone()), (r.stackSize = Math.floor(r.stackSize / 2)))
					: this.dragSplitting &&
						this.dragSplittingSlots.size > 1 &&
						((r = r.clone()),
						(r.stackSize = this.dragSplittingRemnant),
						r.stackSize),
					this.drawItemStack(r, e - i, t - a, null);
			}
			if (
				n.getItemStack() == null &&
				this.hoverSlot != null &&
				this.hoverSlot.getHasStack()
			) {
				let n = this.hoverSlot.getStack();
				this.renderToolTip(n, e, t);
			}
		}
		drawItemStack(e, t, n, r) {
			let i = mY();
			e && aR(TWe, t, n, e, 24 * i);
		}
		updateDragSplitting() {
			let e = Z.inventory.getItemStack();
			if (e != null && this.dragSplitting) {
				this.dragSplittingRemnant = e.stackSize;
				for (let t of this.dragSplittingSlots) {
					let n = e.clone(),
						r = t.getStack() == null ? 0 : t.getStack().stackSize;
					_h.computeStackSize(
						this.dragSplittingSlots,
						this.dragSplittingLimit,
						n,
						r,
					),
						n.stackSize > n.getMaxStackSize() &&
							(n.stackSize = n.getMaxStackSize()),
						n.stackSize > t.getItemStackLimit(n) &&
							(n.stackSize = t.getItemStackLimit(n)),
						(this.dragSplittingRemnant -= n.stackSize - r);
				}
			}
		}
		getSlotAtPosition(e, t) {
			for (let n = 0; n < this.inventorySlots.inventorySlots.length; ++n) {
				let r = this.inventorySlots.inventorySlots[n];
				if (this.isMouseOverSlot(r, e, t)) return r;
			}
			return null;
		}
		getSlotAtIndex(e) {
			return this.inventorySlots.inventorySlots[e];
		}
		mouseClickedReact(e, t, n) {
			let r = t == 2,
				i = Date.now();
			if (
				((this.doubleClick =
					this.lastClickSlot &&
					!!e &&
					this.lastClickSlot.slotNumber == e.slotNumber &&
					i - this.lastClickTime < 250 &&
					this.lastClickButton == t),
				(this.ignoreMouseUp = !1),
				t == 0 || t == 1 || r)
			) {
				let r = -1;
				if (
					(e != null && (r = e.slotNumber),
					n && (r = -999),
					r != -1 && !this.dragSplitting)
				)
					if (Z.inventory.getItemStack() == null) {
						if (t == 2) this.handleMouseClick(e, r, t, 3);
						else {
							let n = r != -999 && $.info.shiftDown,
								i = 0;
							n
								? ((this.shiftClickedSlot =
										e != null && e.getHasStack() ? e.getStack() : null),
									(i = 1))
								: r == -999 && (i = 4),
								this.handleMouseClick(e, r, t, i);
						}
						this.ignoreMouseUp = !0;
					} else
						(this.dragSplitting = !0),
							(this.dragSplittingButton = t),
							this.dragSplittingSlots.clear(),
							t == 0
								? (this.dragSplittingLimit = 0)
								: t == 1
									? (this.dragSplittingLimit = 1)
									: t == 2 && (this.dragSplittingLimit = 2);
			}
			(this.lastClickSlot = e),
				(this.lastClickTime = i),
				(this.lastClickButton = t);
		}
		mouseClicked(e, t, n) {
			if (!$.info.altDown) return;
			super.mouseClicked(e, t, n);
			let r = n == 2,
				i = this.getSlotAtPosition(e, t),
				a = Date.now();
			if (
				((this.doubleClick =
					this.lastClickSlot &&
					i &&
					this.lastClickSlot.slotNumber == i.slotNumber &&
					a - this.lastClickTime < 250 &&
					this.lastClickButton == n),
				(this.ignoreMouseUp = !1),
				n == 0 || n == 1 || r)
			) {
				let r = this.guiLeft,
					a = this.guiTop,
					o =
						e < r ||
						t < a ||
						e >= r + this.xSize * mY() ||
						t >= a + this.ySize * mY(),
					s = -1;
				if (
					(i != null && (s = i.slotNumber),
					o && (s = -999),
					s != -1 && !this.dragSplitting)
				)
					if (Z.inventory.getItemStack() == null) {
						if (n == 2) this.handleMouseClick(i, s, n, 3);
						else {
							let e = s != -999 && $.info.shiftDown,
								t = 0;
							e
								? ((this.shiftClickedSlot =
										i != null && i.getHasStack() ? i.getStack() : null),
									(t = 1))
								: s == -999 && (t = 4),
								this.handleMouseClick(i, s, n, t);
						}
						this.ignoreMouseUp = !0;
					} else
						(this.dragSplitting = !0),
							(this.dragSplittingButton = n),
							this.dragSplittingSlots.clear(),
							n == 0
								? (this.dragSplittingLimit = 0)
								: n == 1
									? (this.dragSplittingLimit = 1)
									: n == 2 && (this.dragSplittingLimit = 2);
			}
			(this.lastClickSlot = i),
				(this.lastClickTime = a),
				(this.lastClickButton = n);
		}
		mouseClickMove(e, t, n, r) {
			let i = this.getSlotAtPosition(e, t),
				a = Z.inventory.getItemStack();
			this.dragSplitting &&
				i != null &&
				a != null &&
				a.stackSize > this.dragSplittingSlots.size &&
				_h.canAddItemToSlot(i, a, !0) &&
				i.isItemValid(a) &&
				this.inventorySlots.canDragIntoSlot(i) &&
				(this.dragSplittingSlots.add(i), this.updateDragSplitting());
		}
		mouseClickMoveReact(e) {
			let t = Z.inventory.getItemStack();
			this.dragSplitting &&
				e != null &&
				t != null &&
				t.stackSize > this.dragSplittingSlots.size &&
				_h.canAddItemToSlot(e, t, !0) &&
				e.isItemValid(t) &&
				this.inventorySlots.canDragIntoSlot(e) &&
				(this.dragSplittingSlots.add(e), this.updateDragSplitting());
		}
		mouseReleasedReact(e, t, n) {
			let r = -1;
			if (
				(e != null && (r = e.slotNumber),
				n && (r = -999),
				this.doubleClick &&
					e != null &&
					t == 0 &&
					this.inventorySlots.canMergeSlot(null, e))
			) {
				if (Ou(`shift`)) {
					if (e != null && e.inventory != null && this.shiftClickedSlot != null)
						for (let n of this.inventorySlots.inventorySlots)
							n != null &&
								n.canTakeStack(Z) &&
								n.getHasStack() &&
								n.inventory == e.inventory &&
								_h.canAddItemToSlot(n, this.shiftClickedSlot, !0) &&
								this.handleMouseClick(n, n.slotNumber, t, 1);
				} else this.handleMouseClick(e, r, t, 6);
				(this.doubleClick = !1), (this.lastClickTime = 0);
			} else {
				if (this.dragSplitting && this.dragSplittingButton != t) {
					(this.dragSplitting = !1),
						this.dragSplittingSlots.clear(),
						(this.ignoreMouseUp = !0);
					return;
				}
				if (this.ignoreMouseUp) {
					this.ignoreMouseUp = !1;
					return;
				}
				if (this.dragSplitting && this.dragSplittingSlots.size > 0) {
					this.handleMouseClick(
						null,
						-999,
						_h.getButtonType(0, this.dragSplittingLimit),
						5,
					);
					for (let e of this.dragSplittingSlots)
						this.handleMouseClick(
							e,
							e.slotNumber,
							_h.getButtonType(1, this.dragSplittingLimit),
							5,
						);
					this.handleMouseClick(
						null,
						-999,
						_h.getButtonType(2, this.dragSplittingLimit),
						5,
					);
				} else if (Z.inventory.getItemStack() != null)
					if (t == 2) this.handleMouseClick(e, r, t, 3);
					else {
						let n = r != -999 && Ou(`shift`);
						n &&
							(this.shiftClickedSlot =
								e != null && e.getHasStack() ? e.getStack() : null),
							this.handleMouseClick(e, r, t, +!!n);
					}
			}
			Z.inventory.getItemStack() ?? (this.lastClickTime = 0),
				(this.dragSplitting = !1);
		}
		mouseReleased(e, t, n) {
			let r = this.getSlotAtPosition(e, t),
				i = this.guiLeft,
				a = this.guiTop,
				o =
					e < i ||
					t < a ||
					e >= i + this.xSize * mY() ||
					t >= a + this.ySize * mY(),
				s = -1;
			if (
				(r != null && (s = r.slotNumber),
				o && (s = -999),
				this.doubleClick &&
					r != null &&
					n == 0 &&
					this.inventorySlots.canMergeSlot(null, r))
			) {
				if (Ou(`shift`)) {
					if (r != null && r.inventory != null && this.shiftClickedSlot != null)
						for (let e of this.inventorySlots.inventorySlots)
							e != null &&
								e.canTakeStack(Z) &&
								e.getHasStack() &&
								e.inventory == r.inventory &&
								_h.canAddItemToSlot(e, this.shiftClickedSlot, !0) &&
								this.handleMouseClick(e, e.slotNumber, n, 1);
				} else this.handleMouseClick(r, s, n, 6);
				(this.doubleClick = !1), (this.lastClickTime = 0);
			} else {
				if (this.dragSplitting && this.dragSplittingButton != n) {
					(this.dragSplitting = !1),
						this.dragSplittingSlots.clear(),
						(this.ignoreMouseUp = !0);
					return;
				}
				if (this.ignoreMouseUp) {
					this.ignoreMouseUp = !1;
					return;
				}
				if (this.dragSplitting && this.dragSplittingSlots.size > 0) {
					this.handleMouseClick(
						null,
						-999,
						_h.getButtonType(0, this.dragSplittingLimit),
						5,
					);
					for (let e of this.dragSplittingSlots)
						this.handleMouseClick(
							e,
							e.slotNumber,
							_h.getButtonType(1, this.dragSplittingLimit),
							5,
						);
					this.handleMouseClick(
						null,
						-999,
						_h.getButtonType(2, this.dragSplittingLimit),
						5,
					);
				} else if (Z.inventory.getItemStack() != null)
					if (n == 2) this.handleMouseClick(r, s, n, 3);
					else {
						let e = s != -999 && Ou(`shift`);
						e &&
							(this.shiftClickedSlot =
								r != null && r.getHasStack() ? r.getStack() : null),
							this.handleMouseClick(r, s, n, +!!e);
					}
			}
			Z.inventory.getItemStack() ?? (this.lastClickTime = 0),
				(this.dragSplitting = !1);
		}
		isMouseOverSlot(e, t, n) {
			let r = mY(),
				i = e.xDisplayPosition * r,
				a = e.yDisplayPosition * r,
				o = 16 * TM * r - 1;
			return this.isPointInRegion(i, a, o, o, t, n);
		}
		isPointInRegion(e, t, n, r, i, a) {
			return (
				(i -= this.guiLeft),
				(a -= this.guiTop),
				i >= e - 1 && i < e + n + 1 && a >= t - 1 && a < t + r + 1
			);
		}
		handleMouseClick(e, t, n, r) {
			e != null && (t = e.slotNumber),
				vJ.windowClick(this.inventorySlots.windowId, t, n, r, Z);
		}
		splitPickupReact(e, t) {
			e == null ||
				!e.getHasStack() ||
				!e.canTakePartial() ||
				Z.inventory.getItemStack() != null ||
				(this.handleMouseClick(e, e.slotNumber, t, 7),
				(this.lastClickTime = 0));
		}
		hotbarSwapReact(e, t) {
			e == null ||
				t < 0 ||
				t > 8 ||
				(Z.inventory.getItemStack() ??
					this.handleMouseClick(e, e.slotNumber, t, 2));
		}
		offhandSwapReact(e) {
			e != null &&
				Z.inventory.getItemStack() == null &&
				this.handleMouseClick(e, e.slotNumber, 40, 2);
		}
		dropHoveredReact(e, t) {
			e == null ||
				!e.getHasStack() ||
				!e.canTakeStack(Z) ||
				(Z.inventory.getItemStack() ??
					this.handleMouseClick(e, e.slotNumber, +!!t, 4));
		}
		onGuiClosed() {
			Z != null && this.inventorySlots.onContainerClosed(Z);
		}
		updateScreen() {
			super.updateScreen(), (Z.getHealth() <= 0 || Z.dead) && Z.closeScreen();
		}
	},
	EWe = class extends hY {
		id = `anvil`;
		container;
		constructor(e, t, n) {
			super(new $y(e, t, I.ORIGIN)), (this.container = this.inventorySlots);
		}
		renameItem(e) {
			this.container.updateItemName(e);
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		drawGuiContainerForegroundLayer(e, t) {}
	},
	DWe = document.getElementById(`canvas-hud`),
	OWe = class extends hY {
		id = `brewing_stand`;
		playerInventory;
		tileBrewingStand;
		constructor(e, t) {
			super(new zb(e, t)),
				(this.playerInventory = e),
				(this.tileBrewingStand = t);
		}
		drawGuiContainerForegroundLayer(e, t) {
			let n = mY(),
				r = n * 14;
			this.drawText(
				`Brewing Stand`,
				DWe.width / 2,
				this.guiTop + 6 * TM * n,
				`${r}px Miniblox-Regular`,
				`#404040`,
				`center`,
				`top`,
			);
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		getBrewProgressScaled(e) {
			let t = this.tileBrewingStand.getField(0);
			return t > 0
				? Math.floor((e * (Bb.BREW_TIME_TOTAL - t)) / Bb.BREW_TIME_TOTAL)
				: 0;
		}
	},
	gY = class extends hY {
		id = `chest`;
		upperChestInventory;
		lowerChestInventory;
		inventoryRows;
		constructor(e, t) {
			super(new yb(e, t, Z)),
				(this.upperChestInventory = e),
				(this.lowerChestInventory = t),
				(this.inventoryRows = t.getSizeInventory() / 9);
		}
		drawGuiContainerForegroundLayer(e, t) {}
		drawGuiContainerBackgroundLayer(e, t) {}
	},
	kWe = class extends hY {
		id = `crafting`;
		constructor(e, t, n = I.ORIGIN) {
			super(new tS(e, t, n));
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		drawGuiContainerForegroundLayer(e, t) {}
		createContainer(e, t) {
			return new tS(e, t.world, I.fromVector(t.pos));
		}
		getGuiID() {
			return `workbench`;
		}
		getName() {
			return `Workbench`;
		}
		hasCustomName() {
			return !1;
		}
	},
	_Y = class extends hY {
		id = `dispenser`;
		playerInventory;
		dispenserInventory;
		constructor(e, t) {
			super(new ix(e, t)),
				(this.playerInventory = e),
				(this.dispenserInventory = t);
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		drawGuiContainerForegroundLayer(e, t) {}
	},
	AWe = class extends _Y {
		id = `dropper`;
	},
	jWe = class extends hY {
		id = `enchantment`;
		playerInventory;
		container;
		field_147073_u;
		field_147071_v;
		field_147069_w;
		field_147082_x;
		field_147081_y;
		field_147080_z;
		field_147076_A;
		field_147077_B;
		constructor(e, t, n) {
			super(new fx(e, t)),
				(this.playerInventory = e),
				(this.container = this.inventorySlots);
		}
		drawGuiContainerForegroundLayer(e, t) {}
		updateScreen() {
			super.updateScreen();
		}
		mouseClicked(e, t, n) {
			super.mouseClicked(e, t, n);
			let r = (this.width - this.xSize) / 2,
				i = (this.height - this.ySize) / 2;
			for (let n = 0; n < 3; ++n) {
				let a = e - (r + 60),
					o = t - (i + 14 + 19 * n);
				a >= 0 &&
					o >= 0 &&
					a < 108 &&
					o < 19 &&
					this.container.enchantItem(Z, n);
			}
		}
		drawGuiContainerBackgroundLayer(e, t) {}
	},
	vY = document.getElementById(`canvas-hud`);
vY.getContext(`2d`);
var MWe = class extends hY {
		id = `furnace`;
		playerInventory;
		tileFurnace;
		constructor(e, t) {
			super(new vx(e, t)), (this.playerInventory = e), (this.tileFurnace = t);
		}
		drawGuiContainerForegroundLayer(e, t) {
			let n = mY(),
				r = n * 14;
			this.drawText(
				`Furnace`,
				vY.width / 2,
				this.guiTop + 6 * TM * n,
				`${r}px Miniblox-Regular`,
				`#404040`,
				`center`,
				`top`,
			);
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		getCookProgressScaled(e) {
			let t = this.tileFurnace.getField(2),
				n = this.tileFurnace.getField(3);
			return n != 0 && t != 0 ? (t * e) / n : 0;
		}
		getBurnLeftScaled(e) {
			let t = this.tileFurnace.getField(1);
			return t == 0 && (t = 200), (this.tileFurnace.getField(0) * e) / t;
		}
	},
	NWe = class extends hY {
		id = `hopper`;
		playerInventory;
		hopperInventory;
		constructor(e, t) {
			super(new lx(e, t)),
				(this.playerInventory = e),
				(this.hopperInventory = t);
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		drawGuiContainerForegroundLayer(e, t) {}
	},
	yY = 36,
	bY = class extends gh {
		canTakeStack(e) {
			return !1;
		}
		isItemValid(e) {
			return !1;
		}
	},
	PWe = class extends _h {
		constructor(e, t, n) {
			super(), (this.targetInventory = t), t.openInventory(n);
			for (let e = 0; e < 3; ++e)
				for (let n = 0; n < 9; ++n)
					this.addSlotToContainer(
						new bY(t, 9 + n + e * 9, 8 + n * 18, 18 + e * 18),
					);
			for (let e = 0; e < 9; ++e)
				this.addSlotToContainer(new bY(t, e, 8 + e * 18, 76));
			for (let t = 0; t < 3; ++t)
				for (let n = 0; n < 9; ++n)
					this.addSlotToContainer(
						new gh(e, n + t * 9 + 9, 8 + n * 18, 103 + t * 18),
					);
			for (let t = 0; t < 9; ++t)
				this.addSlotToContainer(new gh(e, t, 8 + t * 18, 161));
		}
		canInteractWith(e) {
			return !0;
		}
		getLowerChestInventory() {
			return this.targetInventory;
		}
		transferStackInSlot(e, t) {
			if (t < yY) return null;
			let n = yY;
			return this.transferStackByRegions(
				t,
				e,
				[{ from: n, to: 63, start: 63, end: 72, reverse: !1 }],
				{ start: n, end: 63 },
				!1,
			);
		}
		onContainerClosed(e) {
			super.onContainerClosed(e), this.targetInventory.closeInventory(e);
		}
	},
	FWe = class extends hY {
		id = `invsee`;
		targetInventory;
		constructor(e) {
			super(new PWe(Z.inventory, e, Z)), (this.targetInventory = e);
		}
		drawGuiContainerForegroundLayer(e, t) {}
		drawGuiContainerBackgroundLayer(e, t) {}
	},
	IWe = new Set([`storage`, `button`, `display`]);
function xY(e, t, n, r) {
	let i = Math.floor(Number(e));
	if (!Number.isFinite(i) || i < n || i > r)
		throw Error(`machine layout ${t} must be an integer ${n}..${r}`);
	return i;
}
function SY(e) {
	return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;
}
function CY(e) {
	return e < 1 ? 9 : Math.ceil(e / 9) * 9;
}
function LWe(e) {
	let t = Array(e.windowSize).fill(`padding`);
	for (let n of Object.values(e.regions))
		for (let e = 0; e < n.slotCount; e++) t[n.slotStart + e] = n.mode;
	return t;
}
function wY(e) {
	let t = xY(e.rows, `rows`, 1, e.maxRows),
		n = e.regionOrder ?? Object.keys(e.regions);
	if (n.length === 0) throw Error(`machine layout needs at least one region`);
	if (n.length > 32) throw Error(`machine layout: too many regions (max 32)`);
	let r = {},
		i = new Set(),
		a = 0;
	for (let o of n) {
		if (!/^[a-zA-Z_][a-zA-Z0-9_]{0,31}$/.test(o))
			throw Error(`machine region id "${o}" must be a short identifier`);
		let n = e.regions[o];
		if (typeof n != `object` || !n)
			throw Error(`machine region "${o}" is missing`);
		let s = xY(n.col, `${o}.col`, 0, 8),
			c = xY(n.row, `${o}.row`, 0, t - 1),
			l = xY(n.w ?? 1, `${o}.w`, 1, 9),
			u = xY(n.h ?? 1, `${o}.h`, 1, t);
		if (s + l > 9) throw Error(`machine region "${o}" extends past column 8`);
		if (c + u > t)
			throw Error(`machine region "${o}" extends past row ${t - 1}`);
		let d = n.mode ?? `button`;
		if (typeof d != `string` || !IWe.has(d))
			throw Error(
				`machine region "${o}".mode must be "storage", "button", or "display"`,
			);
		let f = d;
		for (let e = 0; e < u; e++)
			for (let t = 0; t < l; t++) {
				let n = `${c + e},${s + t}`;
				if (i.has(n))
					throw Error(
						`machine layout: overlapping regions at col ${s + t}, row ${c + e}`,
					);
				i.add(n);
			}
		let p = l * u;
		(r[o] = {
			col: s,
			row: c,
			w: l,
			h: u,
			mode: f,
			slotStart: a,
			slotCount: p,
		}),
			(a += p);
	}
	if (a > t * 9)
		throw Error(
			`machine layout: ${a} slots need more than ${t} row(s) (max ${t * 9})`,
		);
	let o = [],
		s = Array.isArray(e.bars) ? e.bars : [];
	if (s.length > 8) throw Error(`machine layout: too many bars (max 8)`);
	for (let e = 0; e < s.length; e++) {
		let n = s[e],
			r = typeof n?.id == `string` && n.id ? n.id : `bar${e}`,
			i =
				n?.kind === `fuel`
					? `fuel`
					: n?.kind === `progress`
						? `progress`
						: null;
		if (!i) throw Error(`machine bar "${r}".kind must be "progress" or "fuel"`);
		let a = xY(n.col, `bar ${r}.col`, 0, 8),
			c = xY(n.row, `bar ${r}.row`, 0, t - 1),
			l = n.w == null ? 2 : xY(n.w, `bar ${r}.w`, 1, 9);
		if (a + l > 9) throw Error(`machine bar "${r}" extends past column 8`);
		o.push({ id: r, kind: i, col: a, row: c, w: l });
	}
	let c = e.fuel != null || o.some((e) => e.kind === `fuel`);
	return {
		rows: t,
		windowSize: CY(Math.max(a, 1)),
		regions: r,
		bars: o,
		status: String(e.status ?? ``).slice(0, 128),
		showFuel: c,
		progress: SY(e.progress ?? 0),
		fuel: SY(e.fuel ?? 0),
	};
}
function RWe(e) {
	let t = Math.max(0, Math.floor(e.inputs)),
		n = Math.max(0, Math.floor(e.extras)),
		r = Math.max(0, Math.floor(e.outputs));
	if (t < 1) throw Error(`machine inputs must be at least 1`);
	if (t > 9) throw Error(`machine inputs max 9`);
	if (n > 3) throw Error(`machine extras max 3`);
	if (r < 1 || r > 3) throw Error(`machine outputs must be 1..3`);
	let i = t <= 1 ? 1 : t <= 2 || t <= 4 ? 2 : 3,
		a = Math.ceil(t / i),
		o = i,
		s = a;
	if (o * s < t) throw Error(`internal: furnace input grid too small`);
	let c = Math.min(Math.max(n, 1), 3),
		l = n > 0 ? Math.ceil(n / c) : 0,
		u = Math.min(r, 3),
		d = Math.ceil(r / u),
		f = s + l,
		p = Math.min(e.maxRows, Math.max(f, d, e.fuel == null ? 1 : 2)),
		m = { input: { col: 0, row: 0, w: o, h: s, mode: `storage` } },
		h = [`input`];
	n > 0 &&
		((m.extra = { col: 0, row: s, w: Math.min(n, c), h: l, mode: `storage` }),
		h.push(`extra`)),
		(m.output = { col: 7, row: 0, w: u, h: d, mode: `button` }),
		h.push(`output`);
	let g = [{ id: `progress`, kind: `progress`, col: 4, row: 0, w: 2 }];
	e.fuel != null &&
		g.push({ id: `fuel`, kind: `fuel`, col: 4, row: Math.min(1, p - 1), w: 2 });
	let _ = wY({
			rows: p,
			maxRows: e.maxRows,
			regions: m,
			bars: g,
			status: e.status,
			progress: e.progress,
			fuel: e.fuel,
			regionOrder: h,
		}),
		v = 0;
	return (
		(_.regions.input.slotStart = v),
		(_.regions.input.slotCount = t),
		(v += t),
		_.regions.extra &&
			((_.regions.extra.slotStart = v),
			(_.regions.extra.slotCount = n),
			(v += n)),
		(_.regions.output.slotStart = v),
		(_.regions.output.slotCount = r),
		(v += r),
		(_.windowSize = CY(v)),
		(_.furnace = { inputs: t, extras: n, outputs: r }),
		_
	);
}
function zWe(e, t) {
	if (
		e.regions != null &&
		typeof e.regions == `object` &&
		!Array.isArray(e.regions)
	) {
		let n = e.regions;
		return wY({
			rows: e.rows == null ? t : Number(e.rows),
			maxRows: t,
			regions: n,
			bars: Array.isArray(e.bars) ? e.bars : void 0,
			status: e.status == null ? void 0 : String(e.status),
			progress: e.progress == null ? void 0 : Number(e.progress),
			fuel: e.fuel == null ? void 0 : Number(e.fuel),
		});
	}
	return RWe({
		inputs: e.inputs == null ? 1 : Number(e.inputs),
		extras: e.extras == null ? 0 : Number(e.extras),
		outputs: e.outputs == null ? 1 : Number(e.outputs),
		maxRows: t,
		status: e.status == null ? void 0 : String(e.status),
		progress: e.progress == null ? void 0 : Number(e.progress),
		fuel: e.fuel == null ? void 0 : Number(e.fuel),
	});
}
var BWe = class extends yb {
		transferStackInSlot(e, t) {
			let n = $.info.machineGui,
				r = this.getLowerChestInventory().getSizeInventory();
			if (!n) return null;
			let i = LWe(n),
				a = t < r ? (i[t] ?? `padding`) : null;
			if (a === `button` || a === `display` || a === `padding`) return null;
			let o = [];
			for (let e = 0; e < r; e++) i[e] === `storage` && o.push(e);
			if (o.length === 0) return null;
			let s = o[0],
				c = o[o.length - 1] + 1;
			return this.transferStackByRegions(
				t,
				e,
				[
					{
						from: s,
						to: c,
						start: r,
						end: this.inventorySlots.length,
						reverse: !0,
					},
				],
				{ start: s, end: c },
				!1,
			);
		}
	},
	VWe = class extends hY {
		id = `script_machine`;
		upperChestInventory;
		lowerChestInventory;
		constructor(e, t) {
			super(new BWe(e, t, Z)),
				(this.upperChestInventory = e),
				(this.lowerChestInventory = t);
		}
		drawGuiContainerForegroundLayer(e, t) {}
		drawGuiContainerBackgroundLayer(e, t) {}
	},
	HWe = class {
		constructor(e, t) {
			(this.slots = [, , ,]),
				(this.currentRecipe = null),
				(this.currentRecipeIndex = 0),
				(this.player = e),
				(this.theMerchant = t);
		}
		getSizeInventory() {
			return this.slots.length;
		}
		getStackInSlot(e) {
			return this.slots[e];
		}
		decrStackSize(e, t) {
			if (e === 2 && this.slots[e] != null) return this.removeStackFromSlot(e);
			if (this.slots[e] != null)
				if (this.slots[e].stackSize <= t) {
					let t = this.slots[e];
					return (
						(this.slots[e] = null),
						this.inventoryResetNeededOnSlotChange(e) &&
							this.resetRecipeAndSlots(),
						t
					);
				} else {
					let n = this.slots[e].splitStack(t);
					return (
						this.slots[e].stackSize === 0 && (this.slots[e] = null),
						this.inventoryResetNeededOnSlotChange(e) &&
							this.resetRecipeAndSlots(),
						n
					);
				}
			return null;
		}
		removeStackFromSlot(e) {
			if (this.slots[e] != null) {
				let t = this.slots[e];
				return (this.slots[e] = null), t;
			}
			return null;
		}
		setInventorySlotContents(e, t) {
			(this.slots[e] = t),
				t != null &&
					t.stackSize > this.getInventoryStackLimit() &&
					(t.stackSize = this.getInventoryStackLimit()),
				this.inventoryResetNeededOnSlotChange(e) && this.resetRecipeAndSlots();
		}
		inventoryResetNeededOnSlotChange(e) {
			return e === 0 || e === 1;
		}
		getCurrentRecipe() {
			return this.currentRecipe;
		}
		setCurrentRecipeIndex(e) {
			(this.currentRecipeIndex = e), this.resetRecipeAndSlots();
		}
		resetRecipeAndSlots() {
			this.currentRecipe = null;
			let e = this.slots[0] ?? null,
				t = this.slots[1] ?? null,
				n = this.theMerchant.getRecipes(this.player);
			if (n != null) {
				let r = n.canRecipeBeUsed(e, t, this.currentRecipeIndex);
				r != null && !r.isRecipeDisabled()
					? ((this.currentRecipe = r),
						(this.slots[2] = r.getItemToSell().clone()))
					: (this.slots[2] = null);
			}
			this.theMerchant.verifySellingItem(this.slots[2] ?? null);
		}
		getName() {
			return `mob.villager`;
		}
		hasCustomName() {
			return !1;
		}
		getInventoryStackLimit() {
			return 64;
		}
		isUseableByPlayer(e) {
			return this.theMerchant.getCustomer() === e;
		}
		openInventory(e) {}
		closeInventory(e) {}
		isItemValidForSlot(e, t) {
			return !0;
		}
		markDirty() {
			this.resetRecipeAndSlots();
		}
		getField(e) {
			return 0;
		}
		setField(e, t) {}
		getFieldCount() {
			return 0;
		}
		clear() {
			for (let e = 0; e < this.slots.length; ++e) this.slots[e] = null;
		}
	},
	UWe = class extends gh {
		constructor(e, t, n, r, i, a) {
			super(n, r, i, a),
				(this.thePlayer = e),
				(this.theMerchant = t),
				(this.theMerchantInventory = n);
		}
		isItemValid(e) {
			return !1;
		}
		decrStackSize(e) {
			return this.inventory.decrStackSize(this.getSlotIndex(), e);
		}
		canTakePartial() {
			return !1;
		}
		onPickupFromSlot(e, t) {
			super.onPickupFromSlot(e, t);
			let n = this.theMerchantInventory.getCurrentRecipe();
			if (n != null) {
				let e = this.theMerchantInventory.getStackInSlot(0),
					t = this.theMerchantInventory.getStackInSlot(1);
				(this.doTrade(n, e, t) || this.doTrade(n, t, e)) &&
					(this.theMerchant.useRecipe(n),
					e != null &&
						e.stackSize <= 0 &&
						this.theMerchantInventory.setInventorySlotContents(0, null),
					t != null &&
						t.stackSize <= 0 &&
						this.theMerchantInventory.setInventorySlotContents(1, null));
			}
			this.theMerchantInventory.resetRecipeAndSlots();
		}
		doTrade(e, t, n) {
			let r = e.getItemToBuy(),
				i = e.getSecondItemToBuy();
			if (
				t != null &&
				t.getItem() === r.getItem() &&
				t.stackSize >= r.stackSize
			) {
				if (
					i != null &&
					n != null &&
					i.getItem() === n.getItem() &&
					n.stackSize >= i.stackSize
				)
					return (t.stackSize -= r.stackSize), (n.stackSize -= i.stackSize), !0;
				if (i == null && n == null) return (t.stackSize -= r.stackSize), !0;
			}
			return !1;
		}
	},
	WWe = class extends _h {
		constructor(e, t, n, r) {
			super(),
				(this.theMerchant = t),
				(this.theWorld = n),
				(this.merchantInventory = new HWe(r, t)),
				this.addSlotToContainer(new gh(this.merchantInventory, 0, 36, 53)),
				this.addSlotToContainer(new gh(this.merchantInventory, 1, 62, 53)),
				this.addSlotToContainer(
					new UWe(r, t, this.merchantInventory, 2, 120, 53),
				),
				this.addPlayerInventorySlots(e, 84);
		}
		getMerchantInventory() {
			return this.merchantInventory;
		}
		onCraftMatrixChanged(e) {
			this.merchantInventory.resetRecipeAndSlots(),
				super.onCraftMatrixChanged(e);
		}
		setCurrentRecipeIndex(e) {
			this.merchantInventory.setCurrentRecipeIndex(e);
		}
		canInteractWith(e) {
			return this.theMerchant.getCustomer() === e;
		}
		transferStackInSlot(e, t) {
			return this.transferStackByRegions(
				t,
				e,
				[{ from: 0, to: 3, start: 3, end: 39, reverse: !0 }],
				{ start: 0, end: 2 },
			);
		}
		onContainerClosed(e) {
			super.onContainerClosed(e), this.theMerchant.setCustomer(null);
			for (let t = 0; t < 2; ++t) {
				let n = this.merchantInventory.removeStackFromSlot(t);
				n != null &&
					!e.inventory.addItemStackToInventory(n) &&
					this.theWorld.isServer &&
					e.dropPlayerItemWithRandomChoice(n, !1);
			}
		}
	},
	TY = class extends hY {
		id = `villager`;
		theMerchant;
		title;
		selectedMerchantRecipe = 0;
		constructor(e, t, n, r = `Villager`) {
			super(new WWe(e, t, n, Z)), (this.theMerchant = t), (this.title = r);
		}
		getMerchant() {
			return this.theMerchant;
		}
		getRecipes() {
			return this.theMerchant.getRecipes(Z);
		}
		selectTrade(e) {
			let t = this.getRecipes();
			t == null ||
				e < 0 ||
				e >= t.length ||
				((this.selectedMerchantRecipe = e),
				this.inventorySlots.setCurrentRecipeIndex(e),
				X.sendPacket(
					new QH({ windowId: this.inventorySlots.windowId, index: e }),
				),
				$.info.touchInventory());
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		drawGuiContainerForegroundLayer(e, t) {}
	},
	EY = [
		`oak_log`,
		`spruce_log`,
		`birch_log`,
		`jungle_log`,
		`acacia_log`,
		`dark_oak_log`,
	],
	GWe = [`beef`, `porkchop`, `chicken`, `mutton`],
	KWe = [`cooked_beef`, `cooked_porkchop`, `cooked_chicken`, `cooked_mutton`],
	qWe = [
		`hellstone`,
		`hell_gold_ore`,
		`hell_marble_ore`,
		`soul_sand`,
		`glowstone`,
	],
	JWe = [`hell_gold_ore`, `hell_marble_ore`, `infernium_ore`],
	YWe = [`infernium_pickaxe`, `infernium_sword`, `infernium_axe`],
	DY = [`iron_helmet`, `iron_chestplate`, `iron_leggings`, `iron_boots`],
	XWe = [
		`diamond_helmet`,
		`diamond_chestplate`,
		`diamond_leggings`,
		`diamond_boots`,
	],
	ZWe = [
		`wooden_sword`,
		`stone_sword`,
		`iron_sword`,
		`golden_sword`,
		`diamond_sword`,
		`emerald_sword`,
		`infernium_sword`,
	],
	OY = [`cod`, `salmon`, `pufferfish`, `tropical_fish`],
	QWe = [
		{
			id: `main_story`,
			title: `Main Story`,
			icon: `📖`,
			description: `The road from your first log, through the mines and the Hell dimension, to infernium gear — and one day the Sky Leviathan. Completed in order.`,
			quests: [
				{
					id: `chop_wood`,
					title: `Timber!`,
					description: `Punch trees to gather wood — everything starts here.`,
					icon: `🌳`,
					hint: `Walk up to a tree and break its trunk with your hand. Each trunk block is one log.`,
					objectives: [
						{
							id: `chop_wood.logs`,
							description: `Break 4 logs`,
							trigger: { kind: `break_block`, blocks: EY },
							target: 4,
						},
					],
					reward: { items: [{ item: `apple`, count: 5 }] },
				},
				{
					id: `crafting_table`,
					title: `A Place to Craft`,
					description: `Turn your logs into planks and build a crafting table.`,
					icon: `🛠️`,
					hint: `Open your inventory, craft logs into planks, then 4 planks into a crafting table.`,
					requires: [`chop_wood`],
					objectives: [
						{
							id: `crafting_table.make`,
							description: `Craft a crafting table`,
							trigger: { kind: `obtain_item`, items: [`workbench`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `torch`, count: 16 }] },
				},
				{
					id: `first_pickaxe`,
					title: `First Pickaxe`,
					description: `Craft a wooden pickaxe so you can start mining.`,
					icon: `⛏️`,
					hint: `Place the table and open it. Craft planks into sticks, then 3 planks over 2 sticks.`,
					requires: [`crafting_table`],
					objectives: [
						{
							id: `first_pickaxe.make`,
							description: `Craft a wooden pickaxe`,
							trigger: { kind: `obtain_item`, items: [`wooden_pickaxe`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `bread`, count: 4 }] },
				},
				{
					id: `mine_stone`,
					title: `Stone Age`,
					description: `Mine stone — the backbone of every build and tool.`,
					icon: `🪨`,
					hint: `Dig down through the dirt or find a cliff. Stone only drops when mined with a pickaxe.`,
					requires: [`first_pickaxe`],
					objectives: [
						{
							id: `mine_stone.break`,
							description: `Mine 20 stone`,
							trigger: {
								kind: `break_block`,
								blocks: [`stone`, `cobblestone`],
							},
							target: 20,
						},
					],
					reward: { items: [{ item: `torch`, count: 8 }] },
				},
				{
					id: `stone_upgrade`,
					title: `Tools of Stone`,
					description: `Craft a stone pickaxe — faster, tougher, and able to mine iron ore.`,
					icon: `⛏️`,
					hint: `At the crafting table: 3 cobblestone over 2 sticks.`,
					requires: [`mine_stone`],
					objectives: [
						{
							id: `stone_upgrade.make`,
							description: `Craft a stone pickaxe`,
							trigger: { kind: `obtain_item`, items: [`stone_pickaxe`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `bread`, count: 3 }] },
				},
				{
					id: `mine_coal`,
					title: `Fuel the Fire`,
					description: `Mine coal — fuel for furnaces, and torches to hold back the dark.`,
					icon: `🕯️`,
					hint: `Look for stone with black specks on cliffs and in caves.`,
					requires: [`stone_upgrade`],
					objectives: [
						{
							id: `mine_coal.break`,
							description: `Mine 8 coal ore`,
							trigger: { kind: `break_block`, blocks: [`coal_ore`] },
							target: 8,
						},
					],
					reward: { items: [{ item: `cooked_beef`, count: 3 }] },
				},
				{
					id: `craft_furnace`,
					title: `Smelting 101`,
					description: `Build a furnace from cobblestone — you'll need it to smelt ore and cook food.`,
					icon: `🔥`,
					hint: `At the crafting table: a ring of 8 cobblestone.`,
					requires: [`mine_coal`],
					objectives: [
						{
							id: `craft_furnace.make`,
							description: `Craft a furnace`,
							trigger: { kind: `obtain_item`, items: [`furnace`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `coal`, count: 8 }] },
				},
				{
					id: `iron_age`,
					title: `Iron Age`,
					description: `Smelt iron ore into ingots — the key to stronger tools and armor.`,
					icon: `🔩`,
					hint: `Mine iron ore with a stone pickaxe, then smelt it in the furnace with coal as fuel.`,
					requires: [`craft_furnace`],
					objectives: [
						{
							id: `iron_age.ingots`,
							description: `Obtain 5 iron ingots`,
							trigger: { kind: `obtain_item`, items: [`iron_ingot`] },
							target: 5,
						},
					],
					reward: { items: [{ item: `bucket`, count: 1 }] },
				},
				{
					id: `iron_tools`,
					title: `The Sharpest Upgrade`,
					description: `Craft an iron pickaxe — the only tier below diamond that can mine diamond ore.`,
					icon: `⚒️`,
					hint: `At the crafting table: 3 iron ingots over 2 sticks.`,
					requires: [`iron_age`],
					objectives: [
						{
							id: `iron_tools.make`,
							description: `Craft an iron pickaxe`,
							trigger: { kind: `obtain_item`, items: [`iron_pickaxe`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `iron_ingot`, count: 3 }] },
				},
				{
					id: `strike_diamond`,
					title: `Diamonds!`,
					description: `Dig deep and mine your first diamond ore.`,
					icon: `💎`,
					hint: `Diamonds hide deep underground. Bring torches, food and an iron pickaxe.`,
					requires: [`iron_tools`],
					objectives: [
						{
							id: `strike_diamond.mine`,
							description: `Mine a diamond ore`,
							trigger: { kind: `break_block`, blocks: [`diamond_ore`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `diamond`, count: 3 }] },
				},
				{
					id: `diamond_gear`,
					title: `Best in Class`,
					description: `Craft a diamond pickaxe — the only tool that can mine obsidian.`,
					icon: `⚒️`,
					requires: [`strike_diamond`],
					objectives: [
						{
							id: `diamond_gear.make`,
							description: `Craft a diamond pickaxe`,
							trigger: { kind: `obtain_item`, items: [`diamond_pickaxe`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `golden_apple`, count: 2 }] },
				},
				{
					id: `mine_obsidian`,
					title: `Forged in Lava`,
					description: `Pour water over lava and mine the obsidian for a portal.`,
					icon: `🟪`,
					requires: [`diamond_gear`],
					objectives: [
						{
							id: `mine_obsidian.break`,
							description: `Mine 4 obsidian`,
							trigger: { kind: `break_block`, blocks: [`obsidian`] },
							target: 4,
						},
					],
					reward: { items: [{ item: `flint_and_steel`, count: 1 }] },
				},
				{
					id: `enter_hell`,
					title: `Into the Hell`,
					description: `Build an obsidian portal, light it, and mine your way through the Hell dimension.`,
					icon: `🔥`,
					requires: [`mine_obsidian`],
					objectives: [
						{
							id: `enter_hell.material`,
							description: `Bring back a Hell material`,
							trigger: { kind: `obtain_item`, items: qWe },
							target: 1,
						},
					],
					reward: { items: [{ item: `golden_apple`, count: 3 }] },
				},
				{
					id: `hell_riches`,
					title: `Hell's Riches`,
					description: `Hell's ore veins hold gold, marble, and the legendary infernium. Dig in — but watch the lava.`,
					icon: `🌋`,
					requires: [`enter_hell`],
					objectives: [
						{
							id: `hell_riches.mine`,
							description: `Mine 8 Hell ores`,
							trigger: { kind: `break_block`, blocks: JWe },
							target: 8,
						},
					],
					reward: { items: [{ item: `gold_ingot`, count: 4 }] },
				},
				{
					id: `infernium_age`,
					title: `The Infernium Age`,
					description: `Smelt infernium ore into ingots — the strongest metal in the game, found only in Hell.`,
					icon: `🔶`,
					requires: [`hell_riches`],
					objectives: [
						{
							id: `infernium_age.ingots`,
							description: `Obtain 3 infernium ingots`,
							trigger: { kind: `obtain_item`, items: [`infernium_ingot`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `enchanted_golden_apple`, count: 1 }] },
				},
				{
					id: `hell_forged`,
					title: `Hell-Forged`,
					description: `Forge a weapon or tool of pure infernium — the pinnacle of survival gear.`,
					icon: `🗡️`,
					requires: [`infernium_age`],
					objectives: [
						{
							id: `hell_forged.make`,
							description: `Craft an infernium tool`,
							trigger: { kind: `obtain_item`, items: YWe },
							target: 1,
						},
					],
					reward: { items: [{ item: `enchanted_golden_apple`, count: 2 }] },
				},
				{
					id: `reach_aether`,
					title: `The Aether`,
					description: `Build a glowstone portal, splash it with water, and ascend to the Aether, a realm of floating islands. Mine its glowing lumen ore and bring back a shard.`,
					icon: `☁️`,
					requires: [`hell_forged`],
					objectives: [
						{
							id: `reach_aether.lumen`,
							description: `Bring back a lumen shard`,
							trigger: { kind: `obtain_item`, items: [`lumen_shard`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `enchanted_golden_apple`, count: 2 }] },
				},
				{
					id: `slay_leviathan`,
					title: `Slay the Leviathan`,
					description: `Beat the Sunwarden in its Aether dungeon, blow the Sky Horn it guards to call the Sky Leviathan, and claim the beast's heart: the ultimate survival goal.`,
					icon: `🐋`,
					requires: [`reach_aether`],
					objectives: [
						{
							id: `slay_leviathan.heart`,
							description: `Claim the Leviathan's Heart`,
							trigger: { kind: `obtain_item`, items: [`leviathan_heart`] },
							target: 1,
						},
					],
					reward: {
						items: [
							{ item: `leviathan_head`, count: 1 },
							{ item: `enchanted_golden_apple`, count: 5 },
						],
					},
				},
			],
		},
		{
			id: `mining`,
			title: `Beneath the Surface`,
			icon: `⛏️`,
			description: `The deeper you dig, the rarer the finds — gold, redstone, lapis, and the elusive emerald. (Side quests — any order.)`,
			quests: [
				{
					id: `gold_rush`,
					title: `Gold Rush`,
					description: `Mine and smelt gold — soft for tools, but gleaming with other uses.`,
					icon: `🪙`,
					objectives: [
						{
							id: `gold_rush.ingots`,
							description: `Obtain 3 gold ingots`,
							trigger: { kind: `obtain_item`, items: [`gold_ingot`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `golden_carrot`, count: 4 }] },
				},
				{
					id: `redstone_power`,
					title: `Power Underfoot`,
					description: `Mine redstone ore — the dust that powers doors, traps, and contraptions.`,
					icon: `🟥`,
					objectives: [
						{
							id: `redstone_power.break`,
							description: `Mine 8 redstone ore`,
							trigger: { kind: `break_block`, blocks: [`redstone_ore`] },
							target: 8,
						},
					],
					reward: { items: [{ item: `redstone`, count: 16 }] },
				},
				{
					id: `deep_blue`,
					title: `Deep Blue`,
					description: `Mine lapis lazuli ore — every enchantment you'll ever cast is paid in lapis.`,
					icon: `🔵`,
					objectives: [
						{
							id: `deep_blue.break`,
							description: `Mine 4 lapis ore`,
							trigger: { kind: `break_block`, blocks: [`lapis_ore`] },
							target: 4,
						},
					],
					reward: { items: [{ item: `lapis_lazuli`, count: 8 }] },
				},
				{
					id: `emerald_rare`,
					title: `The Rarest Gem`,
					description: `Get your hands on an emerald — mine the rare ore, or earn one trading with a villager.`,
					icon: `💚`,
					objectives: [
						{
							id: `emerald_rare.get`,
							description: `Obtain an emerald`,
							trigger: { kind: `obtain_item`, items: [`emerald`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `emerald`, count: 2 }] },
				},
			],
		},
		{
			id: `farming`,
			title: `Farming`,
			icon: `🌾`,
			description: `Grow your own food so you never go hungry. (Side quests — any order.)`,
			quests: [
				{
					id: `gather_seeds`,
					title: `Sow the Seeds`,
					description: `Break tall grass to collect wheat seeds.`,
					icon: `🌱`,
					objectives: [
						{
							id: `gather_seeds.get`,
							description: `Collect wheat seeds`,
							trigger: { kind: `obtain_item`, items: [`wheat_seeds`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `apple`, count: 3 }] },
				},
				{
					id: `grow_wheat`,
					title: `Harvest Time`,
					description: `Plant your seeds on farmland and harvest the grown wheat.`,
					icon: `🌾`,
					objectives: [
						{
							id: `grow_wheat.get`,
							description: `Harvest 3 wheat`,
							trigger: { kind: `obtain_item`, items: [`wheat`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `bone_meal`, count: 8 }] },
				},
				{
					id: `bake_bread`,
					title: `Daily Bread`,
					description: `Craft bread from your wheat — a reliable food source.`,
					icon: `🍞`,
					objectives: [
						{
							id: `bake_bread.get`,
							description: `Bake bread`,
							trigger: { kind: `obtain_item`, items: [`bread`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `cake`, count: 1 }] },
				},
				{
					id: `root_cellar`,
					title: `Root Cellar`,
					description: `Get hold of a carrot or potato — zombies drop them, and village farms grow them. Plant it and it multiplies.`,
					icon: `🥕`,
					objectives: [
						{
							id: `root_cellar.get`,
							description: `Obtain a carrot or potato`,
							trigger: { kind: `obtain_item`, items: [`carrot`, `potato`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `bone_meal`, count: 8 }] },
				},
				{
					id: `piece_of_cake`,
					title: `Piece of Cake`,
					description: `Bake a cake — wheat, sugar, an egg, and a bucket of milk. The grandest dish in the game.`,
					icon: `🎂`,
					objectives: [
						{
							id: `piece_of_cake.get`,
							description: `Craft a cake`,
							trigger: { kind: `obtain_item`, items: [`cake`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `cookie`, count: 8 }] },
				},
			],
		},
		{
			id: `food`,
			title: `Getting Food`,
			icon: `🍗`,
			description: `Hunt, cook, and eat to keep your hunger bar full. (Side quests — any order.)`,
			quests: [
				{
					id: `hunt`,
					title: `On the Hunt`,
					description: `Hunt an animal for raw meat.`,
					icon: `🐄`,
					objectives: [
						{
							id: `hunt.get`,
							description: `Get raw meat`,
							trigger: { kind: `obtain_item`, items: GWe },
							target: 1,
						},
					],
					reward: { items: [{ item: `apple`, count: 3 }] },
				},
				{
					id: `cook_food`,
					title: `Fire It Up`,
					description: `Cook raw meat in a furnace — cooked food restores far more hunger.`,
					icon: `🔥`,
					objectives: [
						{
							id: `cook_food.get`,
							description: `Cook some meat`,
							trigger: { kind: `obtain_item`, items: KWe },
							target: 1,
						},
					],
					reward: { items: [{ item: `cooked_beef`, count: 5 }] },
				},
				{
					id: `got_milk`,
					title: `Got Milk?`,
					description: `Craft a bucket and milk a cow — milk cures poison, and bakes into cake.`,
					icon: `🥛`,
					objectives: [
						{
							id: `got_milk.get`,
							description: `Obtain a bucket of milk`,
							trigger: { kind: `obtain_item`, items: [`milk_bucket`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `cake`, count: 1 }] },
				},
				{
					id: `feast`,
					title: `Feast`,
					description: `Eat well to stay topped up and start regenerating health.`,
					icon: `🍖`,
					objectives: [
						{
							id: `feast.eat`,
							description: `Eat 5 food items`,
							trigger: { kind: `consume_food` },
							target: 5,
						},
					],
					reward: { items: [{ item: `golden_carrot`, count: 4 }] },
				},
			],
		},
		{
			id: `fishing`,
			title: `Gone Fishing`,
			icon: `🎣`,
			description: `Cast a line — fish are endless food, and the water hides treasure. (Side quests — any order.)`,
			quests: [
				{
					id: `craft_rod`,
					title: `Hook, Line and Sinker`,
					description: `Craft a fishing rod from sticks and string — spiders drop plenty of string.`,
					icon: `🎣`,
					objectives: [
						{
							id: `craft_rod.get`,
							description: `Craft a fishing rod`,
							trigger: { kind: `obtain_item`, items: [`fishing_rod`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `oak_boat`, count: 1 }] },
				},
				{
					id: `first_catch`,
					title: `Catch of the Day`,
					description: `Cast your line into open water and reel in your first fish.`,
					icon: `🐟`,
					objectives: [
						{
							id: `first_catch.get`,
							description: `Catch a fish`,
							trigger: { kind: `obtain_item`, items: OY },
							target: 1,
						},
					],
					reward: { items: [{ item: `cooked_cod`, count: 3 }] },
				},
				{
					id: `master_angler`,
					title: `Master Angler`,
					description: `Keep fishing — patience pays, and rare treasures lurk beneath the bobber.`,
					icon: `🏆`,
					objectives: [
						{
							id: `master_angler.get`,
							description: `Catch 10 fish`,
							trigger: { kind: `obtain_item`, items: OY },
							target: 10,
						},
					],
					reward: { items: [{ item: `name_tag`, count: 1 }] },
				},
			],
		},
		{
			id: `combat`,
			title: `Defending Yourself`,
			icon: `⚔️`,
			description: `Fight back — monsters come out at night, and each kind drops something you need. (Side quests — any order.)`,
			quests: [
				{
					id: `first_kill`,
					title: `Stand Your Ground`,
					description: `Defeat your first mob.`,
					icon: `🗡️`,
					objectives: [
						{
							id: `first_kill.kill`,
							description: `Defeat a mob`,
							trigger: { kind: `kill_mob` },
							target: 1,
						},
					],
					reward: { items: [{ item: `cooked_beef`, count: 4 }] },
				},
				{
					id: `bone_collector`,
					title: `Bone Collector`,
					description: `Hunt skeletons for bones and arrows — bone meal makes crops grow instantly.`,
					icon: `🦴`,
					objectives: [
						{
							id: `bone_collector.kill`,
							description: `Defeat 3 skeletons`,
							trigger: { kind: `kill_mob`, entities: [`skeleton`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `arrow`, count: 16 }] },
				},
				{
					id: `spider_slayer`,
					title: `Along Came a Spider`,
					description: `Hunt spiders for string — the key to bows, fishing rods, and wool.`,
					icon: `🕷️`,
					objectives: [
						{
							id: `spider_slayer.kill`,
							description: `Defeat 3 spiders`,
							trigger: { kind: `kill_mob`, entities: [`spider`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `string`, count: 8 }] },
				},
				{
					id: `creeper_sweeper`,
					title: `Creeper Sweeper`,
					description: `Take down creepers before they blow — their gunpowder is yours to keep.`,
					icon: `💥`,
					objectives: [
						{
							id: `creeper_sweeper.kill`,
							description: `Defeat 2 creepers`,
							trigger: { kind: `kill_mob`, entities: [`creeper`] },
							target: 2,
						},
					],
					reward: { items: [{ item: `gunpowder`, count: 5 }] },
				},
				{
					id: `monster_hunter`,
					title: `Monster Hunter`,
					description: `Thin out the local monster population.`,
					icon: `🛡️`,
					objectives: [
						{
							id: `monster_hunter.kill`,
							description: `Defeat 5 mobs`,
							trigger: { kind: `kill_mob` },
							target: 5,
						},
					],
					reward: { items: [{ item: `golden_apple`, count: 1 }] },
				},
				{
					id: `warrior`,
					title: `Seasoned Warrior`,
					description: `Become a true threat to anything that crosses you — and earn a weapon money can't buy.`,
					icon: `⚔️`,
					objectives: [
						{
							id: `warrior.kill`,
							description: `Defeat 10 mobs`,
							trigger: { kind: `kill_mob` },
							target: 10,
						},
					],
					reward: {
						items: [
							{ item: `iron_spear`, count: 1 },
							{ item: `golden_apple`, count: 1 },
						],
					},
				},
			],
		},
		{
			id: `gear`,
			title: `Gear & Armor`,
			icon: `🛡️`,
			description: `Kit yourself out for the dangers ahead. (Side quests — any order.)`,
			quests: [
				{
					id: `craft_sword`,
					title: `Sharp Edge`,
					description: `Craft a sword — your first real weapon against the dark.`,
					icon: `🗡️`,
					objectives: [
						{
							id: `craft_sword.get`,
							description: `Craft a sword`,
							trigger: { kind: `obtain_item`, items: ZWe },
							target: 1,
						},
					],
					reward: { items: [{ item: `coal`, count: 8 }] },
				},
				{
					id: `suit_up`,
					title: `Suit of Armor`,
					description: `Smith and equip a piece of iron armor.`,
					icon: `🥋`,
					objectives: [
						{
							id: `suit_up.get`,
							description: `Obtain iron armor`,
							trigger: { kind: `obtain_item`, items: DY },
							target: 1,
						},
					],
					reward: { items: [{ item: `iron_ingot`, count: 4 }] },
				},
				{
					id: `full_metal`,
					title: `Head to Toe`,
					description: `Complete the set — helmet, chestplate, leggings and boots of solid iron.`,
					icon: `🛡️`,
					objectives: [
						{
							id: `full_metal.get`,
							description: `Obtain 4 iron armor pieces`,
							trigger: { kind: `obtain_item`, items: DY },
							target: 4,
						},
					],
					reward: { items: [{ item: `golden_apple`, count: 1 }] },
				},
				{
					id: `diamond_knight`,
					title: `Shining Knight`,
					description: `Smith a piece of diamond armor — protection worthy of the Hell dimension.`,
					icon: `💠`,
					objectives: [
						{
							id: `diamond_knight.get`,
							description: `Obtain diamond armor`,
							trigger: { kind: `obtain_item`, items: XWe },
							target: 1,
						},
					],
					reward: { items: [{ item: `diamond`, count: 2 }] },
				},
				{
					id: `archery`,
					title: `Take Aim`,
					description: `Craft a bow for ranged attacks.`,
					icon: `🏹`,
					objectives: [
						{
							id: `archery.get`,
							description: `Craft a bow`,
							trigger: { kind: `obtain_item`, items: [`bow`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `arrow`, count: 32 }] },
				},
			],
		},
		{
			id: `shelter`,
			title: `Home & Shelter`,
			icon: `🏠`,
			description: `Carve out a safe base to call home. (Side quests — any order.)`,
			quests: [
				{
					id: `build_shelter`,
					title: `Four Walls`,
					description: `Place blocks to build yourself a shelter before nightfall.`,
					icon: `🧱`,
					objectives: [
						{
							id: `build_shelter.place`,
							description: `Place 30 blocks`,
							trigger: { kind: `place_block` },
							target: 30,
						},
					],
					reward: { items: [{ item: `torch`, count: 16 }] },
				},
				{
					id: `light_it_up`,
					title: `Light It Up`,
					description: `Craft a stock of torches and light your base — monsters can't spawn in the light.`,
					icon: `💡`,
					objectives: [
						{
							id: `light_it_up.get`,
							description: `Obtain 16 torches`,
							trigger: { kind: `obtain_item`, items: [`torch`] },
							target: 16,
						},
					],
					reward: { items: [{ item: `coal`, count: 16 }] },
				},
				{
					id: `shear_genius`,
					title: `Shear Genius`,
					description: `Craft shears and give your sheep a haircut — wool for beds, and the sheep grows it back.`,
					icon: `🐑`,
					objectives: [
						{
							id: `shear_genius.shears`,
							description: `Craft shears`,
							trigger: { kind: `obtain_item`, items: [`shears`] },
							target: 1,
						},
						{
							id: `shear_genius.wool`,
							description: `Collect 3 wool`,
							trigger: { kind: `obtain_item`, items: [`white_wool`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `item_frame`, count: 2 }] },
				},
				{
					id: `safe_haven`,
					title: `Good Night`,
					description: `Craft a bed so you can sleep through the night and set your spawn.`,
					icon: `🛏️`,
					objectives: [
						{
							id: `safe_haven.bed`,
							description: `Craft a bed`,
							trigger: {
								kind: `obtain_item`,
								items: [
									`white_bed`,
									`orange_bed`,
									`magenta_bed`,
									`light_blue_bed`,
									`yellow_bed`,
									`lime_bed`,
									`pink_bed`,
									`gray_bed`,
									`light_gray_bed`,
									`cyan_bed`,
									`purple_bed`,
									`blue_bed`,
									`brown_bed`,
									`green_bed`,
									`red_bed`,
									`black_bed`,
								],
							},
							target: 1,
						},
					],
					reward: { items: [{ item: `chest`, count: 2 }] },
				},
				{
					id: `glass_house`,
					title: `Room with a View`,
					description: `Smelt sand into glass and give your home some windows.`,
					icon: `🪟`,
					objectives: [
						{
							id: `glass_house.get`,
							description: `Obtain 8 glass`,
							trigger: { kind: `obtain_item`, items: [`glass`] },
							target: 8,
						},
					],
					reward: { items: [{ item: `ladder`, count: 8 }] },
				},
			],
		},
		{
			id: `enchanting`,
			title: `Enchanting`,
			icon: `✨`,
			description: `Trade lapis and experience for magic — sharper swords, tougher armor, luckier tools. (Side quests — any order.)`,
			quests: [
				{
					id: `book_smart`,
					title: `Book Smart`,
					description: `Craft a book from paper and leather — knowledge is the first ingredient of magic.`,
					icon: `📕`,
					objectives: [
						{
							id: `book_smart.get`,
							description: `Craft a book`,
							trigger: { kind: `obtain_item`, items: [`book`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `lapis_lazuli`, count: 4 }] },
				},
				{
					id: `library`,
					title: `Stock the Library`,
					description: `Craft bookshelves — surrounding an enchanting table with them unlocks stronger enchantments.`,
					icon: `📚`,
					objectives: [
						{
							id: `library.get`,
							description: `Craft 3 bookshelves`,
							trigger: { kind: `obtain_item`, items: [`bookshelf`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `lapis_lazuli`, count: 8 }] },
				},
				{
					id: `enchanter`,
					title: `The Enchanter`,
					description: `Craft an enchanting table — obsidian, diamonds, and a book. Spend lapis and levels to enchant your gear.`,
					icon: `✨`,
					objectives: [
						{
							id: `enchanter.get`,
							description: `Craft an enchanting table`,
							trigger: { kind: `obtain_item`, items: [`enchanting_table`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `experience_bottle`, count: 8 }] },
				},
				{
					id: `heavy_metal`,
					title: `Heavy Metal`,
					description: `Forge an anvil from solid iron — repair your gear and combine enchantments.`,
					icon: `🔨`,
					objectives: [
						{
							id: `heavy_metal.get`,
							description: `Craft an anvil`,
							trigger: { kind: `obtain_item`, items: [`anvil`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `experience_bottle`, count: 6 }] },
				},
			],
		},
		{
			id: `hell_frontier`,
			title: `The Hell Frontier`,
			icon: `🔥`,
			description: `Beyond the portal: ghosts, gold-hungry cowmen, and materials found nowhere else. (Side quests — any order.)`,
			quests: [
				{
					id: `ghost_hunter`,
					title: `Ghost Hunter`,
					description: `Shoot a ghost out of Hell's skies — its fiery essence is the heart of every brewing stand.`,
					icon: `👻`,
					objectives: [
						{
							id: `ghost_hunter.kill`,
							description: `Defeat a ghost`,
							trigger: { kind: `kill_mob`, entities: [`ghost`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `blaze_rod`, count: 2 }] },
				},
				{
					id: `strike_bargain`,
					title: `Strike a Bargain`,
					description: `Toss a gold ingot to a zombie cowman and it barters back treasure — with luck, ender pearls.`,
					icon: `🤝`,
					objectives: [
						{
							id: `strike_bargain.get`,
							description: `Obtain 2 ender pearls`,
							trigger: { kind: `obtain_item`, items: [`ender_pearl`] },
							target: 2,
						},
					],
					reward: { items: [{ item: `gold_ingot`, count: 4 }] },
				},
				{
					id: `glow_up`,
					title: `Glow Up`,
					description: `Harvest glowstone from Hell's ceilings — the brightest light you can bring home.`,
					icon: `🌟`,
					objectives: [
						{
							id: `glow_up.get`,
							description: `Obtain 8 glowstone`,
							trigger: {
								kind: `obtain_item`,
								items: [`glowstone`, `glowstone_dust`],
							},
							target: 8,
						},
					],
					reward: { items: [{ item: `glowstone`, count: 8 }] },
				},
				{
					id: `soul_search`,
					title: `Soul Searching`,
					description: `Dig through the slow, grasping soul sand — the soil where nether wart grows.`,
					icon: `🏜️`,
					objectives: [
						{
							id: `soul_search.break`,
							description: `Mine 8 soul sand`,
							trigger: { kind: `break_block`, blocks: [`soul_sand`] },
							target: 8,
						},
					],
					reward: { items: [{ item: `nether_wart`, count: 4 }] },
				},
			],
		},
		{
			id: `brewing`,
			title: `Brewing`,
			icon: `🧪`,
			description: `Master the brewing stand and bottle Hell's power into potions. (Side quests — any order.)`,
			quests: [
				{
					id: `bottle_up`,
					title: `Bottled Up`,
					description: `Blow glass into bottles — every potion starts with one.`,
					icon: `🍾`,
					objectives: [
						{
							id: `bottle_up.get`,
							description: `Craft 3 glass bottles`,
							trigger: { kind: `obtain_item`, items: [`glass_bottle`] },
							target: 3,
						},
					],
					reward: { items: [{ item: `sugar`, count: 4 }] },
				},
				{
					id: `brew_stand`,
					title: `Set Up the Stand`,
					description: `Craft a brewing stand from a blaze rod and cobblestone — ghost hunters know where blaze rods come from.`,
					icon: `⚗️`,
					objectives: [
						{
							id: `brew_stand.get`,
							description: `Craft a brewing stand`,
							trigger: { kind: `obtain_item`, items: [`brewing_stand`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `blaze_powder`, count: 2 }] },
				},
				{
					id: `first_brew`,
					title: `Bottoms Up`,
					description: `Fill a bottle with water and get brewing — nether wart makes the base, ingredients do the rest.`,
					icon: `🧪`,
					objectives: [
						{
							id: `first_brew.get`,
							description: `Obtain a potion`,
							trigger: { kind: `obtain_item`, items: [`potion`] },
							target: 1,
						},
					],
					reward: { items: [{ item: `glowstone_dust`, count: 4 }] },
				},
			],
		},
	],
	$We = [
		`oak_sapling`,
		`spruce_sapling`,
		`birch_sapling`,
		`jungle_sapling`,
		`acacia_sapling`,
		`dark_oak_sapling`,
	],
	eGe = [
		`pumpkin_seeds`,
		`melon_slice`,
		`spruce_sapling`,
		`birch_sapling`,
		`jungle_sapling`,
		`acacia_sapling`,
		`dark_oak_sapling`,
	],
	tGe = [`melon_seeds`, `pumpkin_seeds`, `wheat_seeds`, `melon_slice`],
	kY = [`pumpkin`, `melon`, `melon_slice`],
	AY = {
		survival: {
			id: `survival`,
			title: `Survival Guide`,
			noun: `survival`,
			tracks: QWe,
		},
		skyblock: {
			id: `skyblock`,
			title: `Skyblock Guide`,
			noun: `skyblock`,
			tracks: [
				{
					id: `sb_main_story`,
					title: `Main Story`,
					icon: `📖`,
					description: `The road from one tree and a bucket of lava to a thriving island. Completed in order.`,
					quests: [
						{
							id: `sb_timber`,
							title: `Timber!`,
							description: `Chop your island's only tree. Guard the wood — it's the rarest thing you own.`,
							icon: `🌳`,
							hint: `Break the trunk of your island's tree by hand. Leave the leaves: they drop saplings.`,
							objectives: [
								{
									id: `sb_timber.logs`,
									description: `Break 3 logs`,
									trigger: { kind: `break_block`, blocks: EY },
									target: 3,
								},
							],
							reward: { items: [{ item: `oak_sapling`, count: 2 }] },
						},
						{
							id: `sb_crafting_table`,
							title: `A Place to Craft`,
							description: `Turn your precious logs into planks and a crafting table.`,
							icon: `🛠️`,
							hint: `Open your inventory, craft logs into planks, then 4 planks into a crafting table.`,
							requires: [`sb_timber`],
							objectives: [
								{
									id: `sb_crafting_table.make`,
									description: `Craft a crafting table`,
									trigger: { kind: `obtain_item`, items: [`workbench`] },
									target: 1,
								},
							],
							reward: { items: [{ item: `torch`, count: 8 }] },
						},
						{
							id: `sb_renewable_wood`,
							title: `Never Run Out`,
							description: `Plant a sapling so your wood supply regrows — the single most important habit in skyblock.`,
							icon: `🌱`,
							requires: [`sb_crafting_table`],
							objectives: [
								{
									id: `sb_renewable_wood.plant`,
									description: `Plant a sapling`,
									trigger: { kind: `place_block`, blocks: $We },
									target: 1,
								},
							],
							reward: { items: [{ item: `bone_meal`, count: 8 }] },
						},
						{
							id: `sb_first_pickaxe`,
							title: `First Pickaxe`,
							description: `Craft a wooden pickaxe — you'll need it to mine the cobblestone you're about to make.`,
							icon: `⛏️`,
							requires: [`sb_renewable_wood`],
							objectives: [
								{
									id: `sb_first_pickaxe.make`,
									description: `Craft a wooden pickaxe`,
									trigger: { kind: `obtain_item`, items: [`wooden_pickaxe`] },
									target: 1,
								},
							],
							reward: { items: [{ item: `apple`, count: 3 }] },
						},
						{
							id: `sb_cobble_generator`,
							title: `The Cobblestone Generator`,
							description: `Pour your lava beside water (melt the ice!) — where they meet, cobblestone forms. Mine it for endless stone.`,
							icon: `🌋`,
							requires: [`sb_first_pickaxe`],
							objectives: [
								{
									id: `sb_cobble_generator.mine`,
									description: `Mine 16 cobblestone`,
									trigger: { kind: `break_block`, blocks: [`cobblestone`] },
									target: 16,
								},
							],
							reward: { items: [{ item: `bucket`, count: 1 }] },
						},
						{
							id: `sb_stone_age`,
							title: `Stone Age`,
							description: `Your generator never runs dry — craft a stone pickaxe and never look back.`,
							icon: `🪨`,
							requires: [`sb_cobble_generator`],
							objectives: [
								{
									id: `sb_stone_age.make`,
									description: `Craft a stone pickaxe`,
									trigger: { kind: `obtain_item`, items: [`stone_pickaxe`] },
									target: 1,
								},
							],
							reward: { items: [{ item: `coal`, count: 8 }] },
						},
						{
							id: `sb_smelting`,
							title: `Fire It Up`,
							description: `Build a furnace from cobblestone, then smelt cobble into stone — or logs into charcoal for endless torches.`,
							icon: `🔥`,
							requires: [`sb_stone_age`],
							objectives: [
								{
									id: `sb_smelting.smelt`,
									description: `Smelt stone or charcoal`,
									trigger: {
										kind: `obtain_item`,
										items: [`stone`, `charcoal`],
									},
									target: 1,
								},
							],
							reward: { items: [{ item: `torch`, count: 16 }] },
						},
						{
							id: `sb_expand_island`,
							title: `Room to Grow`,
							description: `Your island is tiny. Lay down cobblestone to expand it into a real base.`,
							icon: `🧱`,
							requires: [`sb_smelting`],
							objectives: [
								{
									id: `sb_expand_island.place`,
									description: `Place 40 cobblestone`,
									trigger: { kind: `place_block`, blocks: [`cobblestone`] },
									target: 40,
								},
							],
							reward: { items: [{ item: `dirt`, count: 16 }] },
						},
						{
							id: `sb_far_island`,
							title: `The Far Island`,
							description: `Bridge across the void to the distant sand island and raid its chest for seeds and saplings.`,
							icon: `🏝️`,
							requires: [`sb_expand_island`],
							objectives: [
								{
									id: `sb_far_island.loot`,
									description: `Loot the sand island's chest`,
									trigger: { kind: `obtain_item`, items: eGe },
									target: 1,
								},
							],
							reward: { items: [{ item: `glass`, count: 8 }] },
						},
					],
				},
				{
					id: `sb_farming`,
					title: `Farming`,
					icon: `🌾`,
					description: `Plant the seeds from the far island so you'll never go hungry. (Side quests — any order.)`,
					quests: [
						{
							id: `sb_seeds`,
							title: `Seeds of Life`,
							description: `Get your hands on crop seeds — melon or pumpkin from the sand island.`,
							icon: `🌱`,
							objectives: [
								{
									id: `sb_seeds.get`,
									description: `Obtain crop seeds`,
									trigger: { kind: `obtain_item`, items: tGe },
									target: 1,
								},
							],
							reward: { items: [{ item: `bone_meal`, count: 8 }] },
						},
						{
							id: `sb_harvest`,
							title: `First Harvest`,
							description: `Plant your seeds on farmland and harvest a melon or pumpkin.`,
							icon: `🍈`,
							objectives: [
								{
									id: `sb_harvest.get`,
									description: `Harvest a crop`,
									trigger: { kind: `obtain_item`, items: kY },
									target: 1,
								},
							],
							reward: { items: [{ item: `dirt`, count: 8 }] },
						},
						{
							id: `sb_plantation`,
							title: `Plantation`,
							description: `Scale up your farm into a steady food supply.`,
							icon: `🌾`,
							objectives: [
								{
									id: `sb_plantation.get`,
									description: `Harvest 12 crops`,
									trigger: { kind: `obtain_item`, items: kY },
									target: 12,
								},
							],
							reward: { items: [{ item: `golden_apple`, count: 1 }] },
						},
					],
				},
				{
					id: `sb_food`,
					title: `Getting Food`,
					icon: `🍗`,
					description: `Keep your hunger bar up with what the island gives you. (Side quests — any order.)`,
					quests: [
						{
							id: `sb_forage`,
							title: `Forage`,
							description: `Scrounge your first food — an apple from the leaves or a slice of melon.`,
							icon: `🍎`,
							objectives: [
								{
									id: `sb_forage.get`,
									description: `Obtain food`,
									trigger: {
										kind: `obtain_item`,
										items: [`apple`, `melon_slice`],
									},
									target: 1,
								},
							],
							reward: { items: [{ item: `apple`, count: 3 }] },
						},
						{
							id: `sb_first_meal`,
							title: `First Meal`,
							description: `Eat to keep your hunger up and start regenerating health.`,
							icon: `🍖`,
							objectives: [
								{
									id: `sb_first_meal.eat`,
									description: `Eat 3 food items`,
									trigger: { kind: `consume_food` },
									target: 3,
								},
							],
							reward: { items: [{ item: `melon_slice`, count: 5 }] },
						},
						{
							id: `sb_feast`,
							title: `Feast`,
							description: `Stay well fed for the long haul.`,
							icon: `🍗`,
							objectives: [
								{
									id: `sb_feast.eat`,
									description: `Eat 8 food items`,
									trigger: { kind: `consume_food` },
									target: 8,
								},
							],
							reward: { items: [{ item: `golden_apple`, count: 1 }] },
						},
					],
				},
				{
					id: `sb_combat`,
					title: `Defending Yourself`,
					icon: `⚔️`,
					description: `Monsters spawn in the dark — and their drops are your only string, bone and gunpowder. (Side quests — any order.)`,
					quests: [
						{
							id: `sb_first_kill`,
							title: `Stand Your Ground`,
							description: `Defeat your first monster.`,
							icon: `🗡️`,
							objectives: [
								{
									id: `sb_first_kill.kill`,
									description: `Defeat a mob`,
									trigger: { kind: `kill_mob` },
									target: 1,
								},
							],
							reward: { items: [{ item: `apple`, count: 3 }] },
						},
						{
							id: `sb_monster_hunter`,
							title: `Monster Hunter`,
							description: `Farm monsters for their precious drops.`,
							icon: `🛡️`,
							objectives: [
								{
									id: `sb_monster_hunter.kill`,
									description: `Defeat 5 mobs`,
									trigger: { kind: `kill_mob` },
									target: 5,
								},
							],
							reward: { items: [{ item: `golden_apple`, count: 1 }] },
						},
						{
							id: `sb_warrior`,
							title: `Seasoned Warrior`,
							description: `Become the apex predator of your little island.`,
							icon: `⚔️`,
							objectives: [
								{
									id: `sb_warrior.kill`,
									description: `Defeat 10 mobs`,
									trigger: { kind: `kill_mob` },
									target: 10,
								},
							],
							reward: { items: [{ item: `golden_apple`, count: 2 }] },
						},
					],
				},
				{
					id: `sb_gear`,
					title: `Gear & Tools`,
					icon: `🛠️`,
					description: `Kit yourself out from the only material you have plenty of — stone. (Side quests — any order.)`,
					quests: [
						{
							id: `sb_stone_sword`,
							title: `Sharp Edge`,
							description: `Craft a stone sword to fend off the monsters.`,
							icon: `🗡️`,
							objectives: [
								{
									id: `sb_stone_sword.get`,
									description: `Craft a stone sword`,
									trigger: { kind: `obtain_item`, items: [`stone_sword`] },
									target: 1,
								},
							],
							reward: { items: [{ item: `coal`, count: 8 }] },
						},
						{
							id: `sb_stone_axe`,
							title: `Timber, Faster`,
							description: `Craft a stone axe so replanting and chopping fly by.`,
							icon: `🪓`,
							objectives: [
								{
									id: `sb_stone_axe.get`,
									description: `Craft a stone axe`,
									trigger: { kind: `obtain_item`, items: [`stone_axe`] },
									target: 1,
								},
							],
							reward: { items: [{ item: `oak_sapling`, count: 1 }] },
						},
						{
							id: `sb_storage`,
							title: `Stash It`,
							description: `Craft a chest to store your hard-won resources safely.`,
							icon: `📦`,
							objectives: [
								{
									id: `sb_storage.get`,
									description: `Craft a chest`,
									trigger: { kind: `obtain_item`, items: [`chest`] },
									target: 1,
								},
							],
							reward: { items: [{ item: `chest`, count: 2 }] },
						},
					],
				},
				{
					id: `sb_building`,
					title: `Island & Home`,
					icon: `🏠`,
					description: `Shape your island into a home and keep the dark — and the mobs — at bay. (Side quests — any order.)`,
					quests: [
						{
							id: `sb_groundwork`,
							title: `Groundwork`,
							description: `Place blocks to start shaping your island into something to live on.`,
							icon: `🧱`,
							objectives: [
								{
									id: `sb_groundwork.place`,
									description: `Place 24 blocks`,
									trigger: { kind: `place_block` },
									target: 24,
								},
							],
							reward: { items: [{ item: `torch`, count: 16 }] },
						},
						{
							id: `sb_light_it_up`,
							title: `Light It Up`,
							description: `Stock up on torches and light your island so monsters can't spawn on it.`,
							icon: `💡`,
							objectives: [
								{
									id: `sb_light_it_up.get`,
									description: `Obtain 16 torches`,
									trigger: { kind: `obtain_item`, items: [`torch`] },
									target: 16,
								},
							],
							reward: { items: [{ item: `coal`, count: 16 }] },
						},
					],
				},
			],
		},
	};
function jY(e) {
	return (e != null && AY[e]) || AY.survival;
}
function nGe(e) {
	return (
		e ? jY(e).tracks : Object.values(AY).flatMap((e) => e.tracks)
	).flatMap((e) => e.quests);
}
function rGe(e, t) {
	return nGe(t).find((t) => t.id === e) ?? null;
}
function MY(e, t) {
	let n = t.counters ?? {},
		r = new Set(t.claimed ?? []),
		i = e.objectives.map((e) => ({
			id: e.id,
			done: Math.min(n[e.id] ?? 0, e.target),
			target: e.target,
		})),
		a = i.reduce((e, t) => e + t.target, 0),
		o = i.reduce((e, t) => e + t.done, 0),
		s = a > 0 ? o / a : 0,
		c = i.every((e) => e.done >= e.target),
		l = r.has(e.id),
		u = (e.requires ?? []).every((e) => r.has(e));
	return {
		objectives: i,
		fraction: s,
		complete: c,
		claimed: l,
		unlocked: u,
		claimable: c && u && !l && !e.comingSoon,
	};
}
function NY(e, t) {
	for (let n of e.tracks)
		for (let e of n.quests) if (MY(e, t).claimable) return e;
	return null;
}
function iGe(e, t) {
	let n = NY(e, t),
		r = n,
		i = null;
	if (!r)
		search: for (let n of e.tracks)
			for (let e of n.quests) {
				if (e.comingSoon) continue;
				let n = MY(e, t);
				if (!n.unlocked || n.claimed || n.claimable) continue;
				let a = n.objectives.findIndex((e) => e.done < e.target);
				if (!(a < 0)) {
					(r = e),
						(i = {
							description: e.objectives[a].description,
							done: n.objectives[a].done,
							target: n.objectives[a].target,
						});
					break search;
				}
			}
	if (!r)
		return {
			claimable: null,
			quest: null,
			track: null,
			step: 0,
			steps: 0,
			objective: null,
			next: null,
		};
	let a = e.tracks.find((e) => e.quests.includes(r)),
		o = a.quests.filter((e) => !e.comingSoon),
		s = o.indexOf(r);
	return {
		claimable: n,
		quest: r,
		track: a,
		step: s + 1,
		steps: o.length,
		objective: i,
		next: o[s + 1] ?? null,
	};
}
function aGe(e) {
	return e
		.split(`_`)
		.map((e) => e && e[0].toUpperCase() + e.slice(1))
		.join(` `);
}
var oGe = [`pvp`, `kitpvp`, `oitq`, `eggheist`, `safari`];
function PY(e) {
	return !oGe.includes(e ?? ``);
}
var FY = new Set([
	`inventory`,
	`crafting`,
	`chest`,
	`invsee`,
	`furnace`,
	`script_machine`,
	`dispenser`,
	`dropper`,
	`hopper`,
	`villager`,
	`enchantment`,
	`anvil`,
]);
function sGe(e) {
	return e.length === 0 ? [] : typeof e[0] == `number` ? [e] : e;
}
function cGe(e) {
	let t = Array(9).fill(null),
		n = (e, n) => {
			if (!n) return !0;
			let r = W.getItemById(n);
			return r ? ((t[e] = new U(r, 1)), !0) : !1;
		};
	if (e.inShape) {
		let t = sGe(e.inShape);
		if (t.length > 3) return null;
		for (let e = 0; e < t.length; e++) {
			if (t[e].length > 3) return null;
			for (let r = 0; r < t[e].length; r++)
				if (!n(e * 3 + r, t[e][r])) return null;
		}
	} else if (e.ingredients) {
		if (e.ingredients.length > 9) return null;
		for (let t = 0; t < e.ingredients.length; t++)
			if (!n(t, e.ingredients[t])) return null;
	} else return null;
	return t;
}
var IY = new (class {
		view = null;
		history = [];
		viewerPos = null;
		byOutput = null;
		byIngredient = null;
		builtAtVersion = -1;
		constructor() {
			hc(this, { byOutput: !1, byIngredient: !1 });
		}
		show(e, t) {
			e != null &&
				((this.view && this.view.item === e && this.view.mode === t) ||
					(this.view && this.history.push(this.view),
					(this.view = { item: e, mode: t })));
		}
		back() {
			this.view = this.history.pop() ?? null;
		}
		close() {
			(this.view = null), (this.history.length = 0);
		}
		setViewerPos(e) {
			this.viewerPos = e;
		}
		recipesFor(e) {
			return this.buildIndexes(), this.byOutput.get(e.id) ?? [];
		}
		usesOf(e) {
			return this.buildIndexes(), this.byIngredient.get(e.id) ?? [];
		}
		buildIndexes() {
			if (this.byOutput && this.builtAtVersion === Ph()) return;
			this.builtAtVersion = Ph();
			let e = new Map(),
				t = new Map(),
				n = (e, t, n) => {
					let r = e.get(t);
					r ? r.push(n) : e.set(t, [n]);
				},
				r = nh();
			for (let i in r)
				for (let a of r[i]) {
					let r = W.getItemById(a.result.id);
					if (!r) continue;
					let i = cGe(a);
					if (!i) continue;
					let o = {
						type: `crafting`,
						grid: i,
						output: new U(r, a.result.count),
					};
					n(e, r.id, o);
					let s = new Set();
					for (let e of i)
						e && !s.has(e.item.id) && (s.add(e.item.id), n(t, e.item.id, o));
				}
			for (let [r, i] of Oh.getSmeltingList()) {
				let a = W.getItemByName(r);
				if (!a || !i?.item) continue;
				let o = { type: `smelting`, input: new U(a, 1), output: i.clone() };
				n(e, i.item.id, o), n(t, a.id, o);
			}
			(this.byOutput = e), (this.byIngredient = t);
		}
	})(),
	LY = new (class {
		constructor() {}
		saveFile(e, t) {
			let n = document.createElement(`a`);
			typeof n.download == `string` &&
				(document.body.appendChild(n),
				(n.download = t),
				(n.href = e),
				n.click(),
				document.body.removeChild(n));
		}
		takeScreenshot(e = !1, t = `screenshot.png`) {
			let n = cY.captureDataURL(`image/png`);
			if (n) {
				if (e) {
					this.saveFile(n, t),
						$.chat.addChat({
							text: `Screenshot taken of the renderer`,
							color: `lime`,
						});
					return;
				}
				if (T.f1Mode.value) {
					this.saveFile(n, t),
						$.chat.addChat({
							text: `Screenshot successfully taken!`,
							color: `lime`,
						});
					return;
				}
				this.compositeFullScreen(n)
					.then((e) => {
						this.saveFile(e, t),
							$.chat.addChat({
								text: `Screenshot successfully taken!`,
								color: `lime`,
							});
					})
					.catch((e) => {
						$.chat.addChat({
							text: `Screenshot failed — see the console for details.`,
							color: `red`,
						}),
							console.error(`[screenshot] capture failed`, e);
					});
			}
		}
		captureScreenDataURL() {
			return ($.inGame() && cY.captureDataURL(`image/png`)) || null;
		}
		async compositeFullScreen(e, t = {}) {
			let { domToPng: n } = await Jr(async () => {
					let { domToPng: e } = await import(`./dist-A5XpAh2e.js`);
					return { domToPng: e };
				}, []),
				r = cY.renderer.domElement,
				i = r.parentElement ?? document.body,
				a = document.createElement(`img`);
			(a.src = e),
				(a.style.position = `absolute`),
				(a.style.left = `0`),
				(a.style.top = `0`),
				(a.style.width = `100%`),
				(a.style.height = `100%`),
				(a.style.pointerEvents = `none`),
				i.appendChild(a);
			let o = this.pinFixedElements();
			try {
				return await n(document.body, {
					scale: window.devicePixelRatio || 1,
					filter: (e) =>
						!(
							e === r ||
							(t.excludeModals &&
								e instanceof Element &&
								e.classList.contains(`chakra-portal`))
						),
				});
			} finally {
				o(), a.remove();
			}
		}
		pinFixedElements() {
			let e = [],
				t = [],
				n = [];
			document.querySelectorAll(`body *`).forEach((e) => {
				if (getComputedStyle(e).position !== `fixed`) return;
				let r = e.getBoundingClientRect();
				(r.width === 0 && r.height === 0) || (t.push(e), n.push(r));
			});
			let r = [
					`position`,
					`left`,
					`top`,
					`right`,
					`bottom`,
					`width`,
					`height`,
					`margin`,
					`box-sizing`,
				],
				i = (t) => {
					let n = r.map((e) => [
						e,
						t.style.getPropertyValue(e),
						t.style.getPropertyPriority(e),
					]);
					e.push(() => {
						for (let [e, r, i] of n)
							r ? t.style.setProperty(e, r, i) : t.style.removeProperty(e);
					});
				};
			for (let e = 0; e < t.length; e++) {
				let r = t[e],
					a = n[e];
				i(r),
					r.style.setProperty(`margin`, `0`, `important`),
					r.style.setProperty(`box-sizing`, `border-box`, `important`),
					r.style.setProperty(`width`, `${a.width}px`, `important`),
					r.style.setProperty(`height`, `${a.height}px`, `important`),
					r.style.setProperty(`right`, `auto`, `important`),
					r.style.setProperty(`bottom`, `auto`, `important`),
					r.style.setProperty(`left`, `0px`, `important`),
					r.style.setProperty(`top`, `0px`, `important`),
					r.style.setProperty(`position`, `absolute`, `important`);
			}
			for (let e = 0; e < t.length; e++) {
				let r = t[e],
					i = n[e],
					a = r.getBoundingClientRect();
				r.style.setProperty(`left`, `${i.left - a.left}px`, `important`),
					r.style.setProperty(`top`, `${i.top - a.top}px`, `important`);
			}
			return () => e.forEach((e) => e());
		}
	})(),
	RY = class extends hY {
		id = `inventory`;
		oldMouseX;
		oldMouseY;
		constructor(e) {
			super(e.inventoryContainer), Z.nJJfEZvqqbiMYs();
		}
		updateScreen() {}
		initGui() {
			Z.abilities.creative || super.initGui();
		}
		drawGuiContainerBackgroundLayer(e, t) {}
		drawGuiContainerForegroundLayer(e, t) {}
	};
function zY(e) {
	X.sendPacket(new IH({ text: `/emote ${e.key}` })), Z.beginEmoteLocally(e.id);
}
var BY = (function (e) {
		return (
			(e.PVP = `pvp`),
			(e.KITPVP = `kitpvp`),
			(e.OITQ = `oitq`),
			(e.EGGWARS_SOLO = `eggwars`),
			(e.EGGWARS_DOUBLES = `eggwars2`),
			(e.EGGWARS_TRIOS = `eggwars3`),
			(e.EGGWARS_QUADS = `eggwars4`),
			(e.PARKOUR = `parkour`),
			(e.SPLEEF = `spleef`),
			(e.DUELS_NORMAL = `duels_normal`),
			(e.DUELS_BOW = `duels_bow`),
			(e.DUELS_BRIDGE = `duels_bridge`),
			(e.SANDBOX = `sandbox`),
			(e.SKYWARS = `skywars`),
			(e.BLOCKHUNT = `blockhunt`),
			(e.MURDER = `murder`),
			(e.BLITZBUILD = `blitzbuild`),
			e
		);
	})({}),
	VY = (function (e) {
		return (
			(e.KILLS = `kills`),
			(e.DEATHS = `deaths`),
			(e.KILLSTREAK = `killstreak`),
			(e.WINS = `wins`),
			(e.LOSSES = `losses`),
			(e.EGGS_BROKEN = `eggs_broken`),
			(e.FINAL_KILLS = `final_kills`),
			(e.FINAL_DEATHS = `final_deaths`),
			(e.TIME = `time`),
			e
		);
	})({}),
	HY = new (class {
		uuids = new Set();
		constructor() {
			hc(this);
		}
		isFriend(e) {
			return e != null && this.uuids.has(e);
		}
		set(e) {
			let t = new Set();
			for (let n of e ?? []) n?.uuid && t.add(n.uuid);
			(t.size === this.uuids.size && [...t].every((e) => this.uuids.has(e))) ||
				(this.uuids = t);
		}
		clear() {
			this.uuids.size > 0 && (this.uuids = new Set());
		}
	})(),
	UY = new Map(),
	lGe = 15e3;
function WY(e) {
	return UY.get(e)?.data;
}
function GY(e, t, n = !1) {
	let r = UY.get(e) ?? {};
	if (!n) {
		if (r.promise) return r.promise;
		if (
			r.data !== void 0 &&
			r.fetchedAt !== void 0 &&
			Date.now() - r.fetchedAt < lGe
		)
			return Promise.resolve(r.data);
	}
	let i = t().then(
		(t) => (UY.set(e, { data: t, fetchedAt: Date.now() }), t),
		(t) => {
			throw (UY.set(e, { data: r.data, fetchedAt: r.fetchedAt }), t);
		},
	);
	return UY.set(e, { data: r.data, fetchedAt: r.fetchedAt, promise: i }), i;
}
var KY = `quests`,
	qY = (e = !1) => GY(KY, () => We.userRequest(`/quests`, {}), e),
	JY = () => WY(KY),
	YY = `badges`,
	XY = (e = !1) => GY(YY, () => We.userRequest(`/badges`, {}), e),
	uGe = () => WY(YY),
	ZY = `friends/status`;
function QY(e) {
	if (!Array.isArray(e)) return e;
	let t = new Map(),
		n = [];
	for (let r of e) {
		let e = r.uuid ? t.get(r.uuid) : void 0;
		if (e !== void 0) {
			r.favorite && !n[e].favorite && (n[e] = { ...n[e], favorite: !0 });
			continue;
		}
		r.uuid && t.set(r.uuid, n.length), n.push(r);
	}
	return n;
}
async function dGe() {
	let e = WY(ZY),
		t = await We.userRequest(`/friends/status`, e?.rev ? { rev: e.rev } : {});
	return t.unchanged && e
		? e
		: ((t.active = QY(t.active)),
			(t.out = QY(t.out)),
			(t.in = QY(t.in)),
			HY.set(t.active),
			t);
}
var $Y = (e = !1) => GY(ZY, dGe, e),
	eX = () => WY(ZY);
function fGe(e) {
	if (e) return eX()?.active?.find((t) => t.uuid === e)?.skin;
}
var pGe = 3e4,
	tX = new Set(),
	nX,
	rX = null;
function iX(e) {
	let t = e?.uuid ?? e?.userId ?? e?.username;
	return t == null ? null : String(t);
}
function aX(e) {
	let t = Array.isArray(e.in) ? e.in : [],
		n = new Set();
	for (let e of t) {
		let t = iX(e);
		t && n.add(t);
	}
	if (rX !== null) {
		let e = t.filter((e) => {
			let t = iX(e);
			return t != null && !rX.has(t);
		});
		e.length > 0 &&
			(kt.play(`random.orb`, 1, 1, void 0, `notifications`), mGe(e));
	}
	rX = n;
}
function mGe(e) {
	if (e.length === 1) {
		let t = e[0],
			n = t.username ?? `Someone`,
			r = DL(t.rank),
			i = t.rank ? x(t.rank) : `white`;
		$t({
			title: `${`${r ? r + ` ` : ``}\\${i}\\${n}\\reset\\`} sent you a friend request`,
			status: `info`,
		});
	} else $t({ title: `${e.length} new friend requests`, status: `info` });
}
function hGe() {
	(typeof document < `u` && document.hidden) ||
		$Y()
			.then((e) => {
				aX(e), tX.forEach((t) => t(e));
			})
			.catch(() => {});
}
function gGe(e) {
	return (
		tX.add(e),
		nX === void 0 && (nX = setInterval(hGe, pGe)),
		() => {
			tX.delete(e),
				tX.size === 0 && nX !== void 0 && (clearInterval(nX), (nX = void 0));
		}
	);
}
function oX(e) {
	return (
		e && rX !== null && rX.add(e),
		$Y(!0)
			.then((e) => {
				aX(e), tX.forEach((t) => t(e));
			})
			.catch(() => {})
	);
}
function sX(e, t) {
	let n = UY.get(ZY),
		r = n?.data;
	if (!r || !Array.isArray(r.active)) return;
	let i = !1,
		a = r.active.map((n) =>
			n.uuid === e && !!n.inParty !== t ? ((i = !0), { ...n, inParty: t }) : n,
		);
	if (!i) return;
	let o = { ...r, active: a };
	UY.set(ZY, { data: o, fetchedAt: n?.fetchedAt }), tX.forEach((e) => e(o));
}
var cX = (e) => `stats:${e}`,
	lX = (e, t = !1) =>
		GY(
			cX(e),
			() => We.userRequest(`/accounts/stats/username`, { username: e }),
			t,
		),
	uX = (e) => WY(cX(e)),
	dX = class extends Error {},
	fX = (e) => `publicProfile:${e.toLowerCase()}`,
	_Ge = (e, t = !1) =>
		GY(
			fX(e),
			async () => {
				let t = await We.publicRequest(`/players/profile`, { username: e });
				if (!t.found || !t.player) throw new dX(e);
				return t.player;
			},
			t,
		),
	pX = (e) => WY(fX(e)),
	mX = (e, t) => `leaderboards:${t ? `self` : `public`}:${e}`;
function hX(e, t, n, r = !1) {
	return GY(
		mX(e, n),
		() =>
			n
				? We.userRequest(`/leaderboards/with_self_rank`, { source: e, type: t })
				: We.publicRequest(`/leaderboards`, { source: e, type: t }),
		r,
	);
}
var vGe = (e, t) => WY(mX(e, t)),
	gX = `news`,
	_X = (e = !1) => GY(gX, () => We.publicRequest(`/news`, {}), e),
	yGe = () => WY(gX),
	vX = `miniblox:news:lastSeenId`,
	yX = (e) => e.reduce((e, t) => Math.max(e, t.id), 0);
function bX() {
	return Number(localStorage.getItem(vX) ?? `0`) || 0;
}
function bGe(e) {
	return yX(e) > bX();
}
function xGe(e) {
	let t = yX(e);
	t > bX() && localStorage.setItem(vX, String(t));
}
var xX = BY.KITPVP,
	SGe = VY.KILLS;
function CGe(e) {
	let t = () => {};
	_X().catch(t),
		hX(xX, SGe, e.loggedIn).catch(t),
		e.loggedIn &&
			($Y().catch(t),
			qY().catch(t),
			XY().catch(t),
			e.username && lX(e.username).catch(t));
}
var SX = null,
	CX = null;
function wX(e, t) {
	(SX = e), t !== void 0 && (CX = t);
}
function wGe(e) {
	CX = e;
}
function TGe() {
	(SX = null), (CX = null);
}
function EGe(e) {
	let t = SX ?? `menu`,
		n = CX;
	(SX = null),
		(CX = null),
		We.userRequest(`/metrics/record_entry`, {
			entryPath: t,
			source: n ?? void 0,
			mode: e ?? void 0,
		}).catch(() => {});
}
var TX = null;
function EX(e) {
	(TX = e), wGe(e);
}
function DGe() {
	TX = null;
}
function OGe(e) {
	let t = TX;
	(TX = null),
		!(t == null || e == null) &&
			We.userRequest(`/planets/record_source`, {
				planetId: e,
				source: t,
			}).catch(() => {});
}
var DX = !1;
function OX() {
	return DX;
}
function kX(e) {
	DX = !!e && typeof e == `object` && e.disableChat === !0;
}
var kGe = new Set([
		`msg`,
		`whisper`,
		`w`,
		`tell`,
		`reply`,
		`r`,
		`pc`,
		`shout`,
		`a`,
		`all`,
		`me`,
		`say`,
	]),
	AGe = new Set([`party`, `p`]),
	jGe = new Set([`chat`, `c`]);
function MGe(e, t) {
	let n = e.trim();
	if (!t && !n.startsWith(`/`)) return n.length > 0;
	n = n.replace(/^\/+/, ``);
	let [r = ``, i = ``] = n.toLowerCase().split(/\s+/);
	return kGe.has(r) ? !0 : AGe.has(r) && jGe.has(i);
}
var AX = new (class {
		loading = !1;
		loaded = !1;
		error = null;
		blocked = [];
		blockedUuids = new Set();
		epoch = 0;
		constructor() {
			hc(this);
		}
		isBlocked(e) {
			return e != null && this.blockedUuids.has(e);
		}
		apply(e) {
			(this.blocked = e),
				(this.blockedUuids = new Set(e.map((e) => e.uuid))),
				(this.loaded = !0),
				(this.error = null);
		}
		async refresh() {
			let e = ++this.epoch;
			if (!ot() && localStorage.getItem(`session_v1`) == null) {
				Us(() => this.apply([]));
				return;
			}
			this.loading = !0;
			try {
				let t = await We.userRequest(`/block/list`, {});
				if (e !== this.epoch) return;
				Us(() => this.apply(t.blocked));
			} catch (t) {
				if (e !== this.epoch) return;
				Us(() => {
					this.error = t;
				}),
					S.error(`Failed to load blocked players`, t);
			} finally {
				e === this.epoch && Us(() => (this.loading = !1));
			}
		}
		async block(e) {
			let t = await We.userRequest(`/block/add`, { target: e });
			return t.success && (await this.refresh()), t;
		}
		async unblock(e) {
			await We.userRequest(`/block/remove`, { uuid: e }), await this.refresh();
		}
		async unblockByUsername(e) {
			this.loaded || (await this.refresh());
			let t = e.toLowerCase(),
				n = this.blocked.find((e) => e.username.toLowerCase() === t);
			return n ? (await this.unblock(n.uuid), !0) : !1;
		}
		reset() {
			this.epoch++,
				(this.blocked = []),
				(this.blockedUuids = new Set()),
				(this.loaded = !1),
				(this.loading = !1),
				(this.error = null);
		}
	})(),
	jX = new (class {
		isOpen = !1;
		focusReportId = null;
		unread = 0;
		revision = 0;
		checkedFor = null;
		constructor() {
			hc(this);
		}
		open(e = null) {
			(this.focusReportId = e), (this.isOpen = !0);
		}
		close() {
			(this.isOpen = !1), (this.focusReportId = null);
		}
		setUnread(e) {
			this.unread = Math.max(0, e | 0);
		}
		async checkOnSignIn(e) {
			if (!e) {
				(this.checkedFor = null), this.setUnread(0);
				return;
			}
			if (this.checkedFor !== e) {
				this.checkedFor = e;
				try {
					let e = await We.userRequest(
						`/accounts/punishment/my_reports/unread`,
						{},
					);
					this.setUnread(e.unread),
						e.unread > 0 &&
							$t({
								title:
									e.unread === 1
										? `Staff replied about one of your reports`
										: `Staff replied about your reports (${e.unread})`,
								status: `info`,
								duration: 1e4,
								actions: [
									{ label: `View`, primary: !0, onClick: () => this.open() },
								],
							});
				} catch {}
			}
		}
		receive(e) {
			!e ||
				typeof e.reportId != `number` ||
				(this.revision++,
				(this.isOpen && this.focusReportId === e.reportId) || this.unread++,
				kt.play(`random.orb`, 1, 1, void 0, `notifications`),
				$t({
					title:
						e.kind === `resolved`
							? `Your report #${e.reportId} was resolved`
							: `Staff replied to your report #${e.reportId}`,
					status: e.kind === `resolved` ? `success` : `info`,
					duration: 1e4,
					actions: [
						{
							label: `View`,
							primary: !0,
							onClick: () => this.open(e.reportId),
						},
					],
				}));
		}
	})(),
	NGe = `report_update`,
	PGe = [
		`weapons`,
		`tools`,
		`mobs`,
		`building`,
		`minigame`,
		`utility`,
		`cosmetic`,
		`magic`,
	],
	FGe = 60 * 1024;
async function IGe(e, t, n) {
	let r = null;
	for (let i = 0; i < 2; i++)
		try {
			if (i > 0) {
				let t = await n();
				if (!t) break;
				e = t;
			}
			let a = await t(e);
			if (a?.session) return { kind: `session`, session: a.session };
			r = Error(`no session in response`);
		} catch (t) {
			if (t === `No game account found with this Crazygames account`)
				return { kind: `none`, token: e };
			r = t;
		}
	return { kind: `error`, error: r };
}
async function LGe(e) {
	if (!e.accountLinked || !e.sdkInitialized || e.sdkCode === `sdkDisabled`)
		return !1;
	try {
		return (await e.getUser()) == null;
	} catch {
		return !1;
	}
}
var MX = `miniblox:crazygames-account-switched`,
	NX = class e {
		static initialized = !1;
		static initPromise = null;
		static init() {
			return (e.initPromise ||= e.runInit()), e.initPromise;
		}
		static async runInit() {
			if (!(!Q.isCrazyGames || Q.isDiscordActivity))
				try {
					await window.CrazyGames.SDK.init();
					let t = window.CrazyGames.SDK.game;
					kX(t?.settings);
					try {
						t?.addSettingsChangeListener?.((e) => kX(e));
					} catch (e) {
						S.info(`CrazyGames addSettingsChangeListener failed`, e);
					}
					let n = null;
					try {
						n = (await e.getUser())?.username ?? null;
					} catch {
						n = null;
					}
					window.CrazyGames.SDK.user.addAuthListener(async () => {
						let t = null;
						try {
							t = (await e.getUser())?.username ?? null;
						} catch {
							t = null;
						}
						if (t === n) {
							S.info(
								`CrazyGames auth event for the current user; keeping the session`,
							);
							return;
						}
						let r = n == null && t != null;
						if (((n = t), r)) {
							S.info(
								`CrazyGames user signed in; switching accounts without a reload`,
							),
								await e.switchToCrazyGamesAccount();
							return;
						}
						S.info(`CrazyGames user changed`),
							localStorage.removeItem(pe),
							window.location.reload();
					}),
						(e.initialized = !0);
				} catch (e) {
					S.error(`CrazyGames SDK failed to initialize`, e);
				}
		}
		static ready() {
			return e.init();
		}
		static resume() {
			e.initialized && window.CrazyGames.SDK.game.gameplayStart();
		}
		static pause() {
			e.initialized && window.CrazyGames.SDK.game.gameplayStop();
		}
		static accountSwitch = null;
		static switchToCrazyGamesAccount() {
			return (
				(e.accountSwitch ||= (async () => {
					try {
						localStorage.removeItem(pe), await e.linkAccount(`load`);
					} catch (e) {
						S.error(`CrazyGames in-place account switch failed`, e);
					} finally {
						window.dispatchEvent(new Event(MX)), (e.accountSwitch = null);
					}
				})()),
				e.accountSwitch
			);
		}
		static signedOutOfLinkedAccount(t) {
			return LGe({
				accountLinked: t,
				sdkInitialized: e.initialized,
				sdkCode: window.CrazyGames?.SDK?.code,
				getUser: () => e.getUser(),
			});
		}
		static async getUser() {
			return await window.CrazyGames.SDK.user.getUser();
		}
		static async getToken() {
			let e = await window.CrazyGames.SDK.user.getUserToken(),
				t = { type: `crazygames`, token: e };
			return sessionStorage.setItem(`oauth`, JSON.stringify(t)), e;
		}
		static async signInWithCrazyGames() {
			if (!e.initialized) return;
			let t = null;
			try {
				t = await e.getUser();
			} catch {
				t = null;
			}
			t ? await e.switchToCrazyGamesAccount() : await e.showAuthPrompt();
		}
		static async showAuthPrompt() {
			if (e.initialized)
				try {
					await window.CrazyGames.SDK.user.showAuthPrompt(),
						e.accountSwitch ? await e.accountSwitch : await e.linkAccount();
				} catch (e) {
					S.info(
						`CrazyGames auth prompt closed or failed; keeping the session`,
						e,
					);
				}
		}
		static async linkAccount(t = `load`) {
			if (!e.initialized || window.CrazyGames.SDK.code === `sdkDisabled`)
				return S.info(`CrazyGames SDK not initialized`), Promise.resolve();
			let n = localStorage.getItem(pe) != null,
				r = null;
			try {
				r = await e.getUser();
			} catch (e) {
				S.info(`CrazyGames getUser failed; playing as a guest`, e);
			}
			let i = null;
			if (r)
				try {
					i = await e.getToken();
				} catch (e) {
					S.info(`CrazyGames getUserToken failed; playing as a guest`, e);
				}
			if (!r || !i)
				return (
					S.info(`CrazyGames user not found, playing as a guest.`),
					Promise.resolve()
				);
			if (n)
				try {
					let e = await We.userRequest(`/accounts/crazygames`, { token: i });
					e && typeof e == `object` && typeof e.session == `string`
						? (localStorage.setItem(pe, e.session),
							S.info(
								`Switched to the account linked to this CrazyGames profile`,
							))
						: S.info(`Linked CrazyGames account`, e);
				} catch (e) {
					S.warn(
						`Could not link CrazyGames profile to the signed-in account; keeping the session`,
						e,
					),
						t === `signin` &&
							$t({
								description: `Signed in. Your CrazyGames profile is linked to a different account, so it wasn't attached to this one.`,
								status: `info`,
							});
				}
			else {
				S.info(`CrazyGames user found, but not logged in.`);
				let t = await e.findLinkedSession(i);
				if (t.kind === `session`)
					localStorage.setItem(pe, t.session),
						S.info(`Logged in with CrazyGames account`);
				else if (t.kind === `error`)
					S.warn(
						`Could not check the CrazyGames profile's account; playing as a guest`,
						t.error,
					);
				else {
					S.info(
						`No game account found for CrazyGames user. Automatically creating a new account.`,
					);
					try {
						let e = await vQ.signUp({
							username: r.username,
							type: `crazygames`,
							token: t.token,
							inviteCode: sessionStorage.getItem(`inviteCode`),
						});
						sessionStorage.removeItem(`oauth`),
							localStorage.setItem(pe, e.session);
					} catch (e) {
						return (
							S.error(`Failed to create a new account`, e),
							$t({
								description: `Failed to create a new account: ${e}`,
								status: `error`,
							}),
							aB.navigate(`/signup/finish`),
							Promise.resolve()
						);
					}
				}
			}
			return Promise.resolve();
		}
		static findLinkedSession(t) {
			return IGe(
				t,
				(e) =>
					We.publicRequest(`/accounts/crazygames/no_game_account`, {
						token: e,
					}),
				() => e.getToken(),
			);
		}
		static getInviteLink(t, n) {
			return !e.initialized || !t
				? ``
				: window.CrazyGames.SDK.game.inviteLink(
						n ? { join: t, ref: n } : { join: t },
					);
		}
		static callGame(t, ...n) {
			let r = window.CrazyGames?.SDK?.game;
			if (!e.initialized || typeof r?.[t] != `function`) return !1;
			try {
				return (
					Promise.resolve(r[t](...n)).catch((e) =>
						S.info(`CrazyGames ${t} failed`, e),
					),
					!0
				);
			} catch (e) {
				return S.info(`CrazyGames ${t} threw`, e), !1;
			}
		}
		static updateRoom(t) {
			return e.callGame(`updateRoom`, t);
		}
		static leftRoom() {
			return e.callGame(`leftRoom`);
		}
		static addJoinRoomListener(t) {
			return e.callGame(`addJoinRoomListener`, t);
		}
		static getLaunchInviteParams() {
			return e.initialized
				? (window.CrazyGames?.SDK?.game?.inviteParams ?? null)
				: null;
		}
		static launchInviteHandled = !1;
		static isInstantMultiplayer() {
			if (!e.initialized || !window.CrazyGames?.SDK?.game) return !1;
			let t = window.CrazyGames.SDK.game;
			return t.isInstantMultiplayer === !0 || t.isInstantJoin === !0;
		}
	},
	RGe = 900 * 1e3,
	PX = [
		{ referrals: 5, renewal: 2, rank: `immortal` },
		{ referrals: 8, renewal: 3, rank: `eternus` },
	],
	FX = { referrals: 5, rank: `legend` },
	IX =
		/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
	LX = `join`,
	RX = `party`;
function zX(e, t) {
	return t && IX.test(t) ? { ...e, ref: t } : e;
}
function zGe(e) {
	return e.onServer && e.serverId && e.serverInviteCode
		? {
				roomId: `server-${e.serverId}`,
				isJoinable: !e.serverPrivate,
				inviteParams: zX({ [LX]: e.serverInviteCode }, e.inviterRef),
			}
		: e.inParty && e.partyCode
			? {
					roomId: `party-${e.partyCode.toUpperCase()}`,
					isJoinable: !e.partyFull,
					inviteParams: zX({ [RX]: e.partyCode.toUpperCase() }, e.inviterRef),
				}
			: null;
}
function BGe(e) {
	if (!e) return `none`;
	let t = Object.keys(e.inviteParams)
		.sort()
		.map((t) => `${t}=${e.inviteParams[t]}`)
		.join(`&`);
	return `${e.roomId}|${+!!e.isJoinable}|${t}`;
}
var BX = /^[A-Za-z0-9]{1,32}$/;
function VX(e) {
	if (!e || typeof e != `object`) return null;
	let t = e,
		n = t.ref,
		r = typeof n == `string` && IX.test(n) ? { ref: n.toLowerCase() } : {},
		i = t[LX];
	if (typeof i == `string` && BX.test(i))
		return { kind: `server`, code: i, ...r };
	let a = t[RX];
	return typeof a == `string` && BX.test(a)
		? { kind: `party`, code: a.toUpperCase(), ...r }
		: null;
}
var HX = null;
function VGe(e) {
	HX = e;
}
function HGe() {
	return HX;
}
var UX = null;
function UGe(e) {
	UX = e;
}
function WX() {
	return UX;
}
function GX(e) {
	let t = NX.getInviteLink(e, UX);
	if (t) return t;
	let n = new URLSearchParams();
	HX && n.set(`by`, HX), UX && n.set(`ref`, UX);
	let r = n.toString();
	return `${window.location.origin}/join/${e}${r ? `?${r}` : ``}`;
}
var KX = null;
function qX(e) {
	if (!Q.isCrazyGames || !NX.initialized) return;
	let t = zGe({
			onServer: e.state !== _M.TITLE_SCREEN,
			serverId: e.serverInfo.serverId,
			serverInviteCode: e.serverInfo.inviteCode,
			serverPrivate: e.serverInfo.accessControl === vM.PRIVATE,
			inParty: e.party.inParty,
			partyCode: e.party.code,
			partyFull: e.party.members.length >= 10,
			inviterRef: WX(),
		}),
		n = BGe(t);
	if (n !== KX) {
		if (t == null && KX == null) {
			KX = n;
			return;
		}
		(t ? NX.updateRoom(t) : NX.leftRoom()) && (KX = n);
	}
}
function JX(e, t) {
	if (t.kind === `server`) {
		if (e.state !== _M.TITLE_SCREEN && e.serverInfo.inviteCode === t.code)
			return;
		S.info(`CrazyGames invite: joining server`, t.code),
			wX(`invite`),
			Ri({ source: `cg_server`, ref: t.ref, code: t.code }),
			aB.navigate(`/connecting/Joining server`),
			e.connectWithCode(t.code);
		return;
	}
	(e.party.inParty && e.party.code.toUpperCase() === t.code) ||
		(S.info(`CrazyGames invite: joining party`, t.code),
		wX(`invite`),
		Ri({ source: `cg_party`, ref: t.ref, code: t.code }),
		WGe(e, t.code));
}
async function WGe(e, t) {
	await Promise.race([
		e.accountLoaded,
		new Promise((e) => setTimeout(e, 15e3)),
	]),
		GGe(e) ? await XGe(e, t) : await JGe(e, t);
}
function GGe(e) {
	return e.party.io != null;
}
var KGe = 3 * 6e4,
	qGe = 2e3;
async function JGe(e, t) {
	let n = Date.now() + KGe,
		r = !1;
	for (; Date.now() < n; ) {
		if (
			e.state !== _M.TITLE_SCREEN ||
			(r && !aB.location.startsWith(`/connecting`))
		)
			return;
		try {
			let n = await We.publicRequest(`/party/server`, { code: t });
			if (!n.exists) {
				$t({
					title: `That invite has expired. Ask your friend for a new one.`,
					status: `error`,
				}),
					r && aB.navigate(`/`);
				return;
			}
			if (n.serverId) {
				S.info(
					`CrazyGames invite (guest): following the party leader to`,
					n.serverId,
				),
					aB.navigate(`/connecting/Joining your friend`),
					e.connectToPartyGame(
						n.serverId,
						n.minigameId ?? null,
						n.minigameConfig ?? null,
					);
				return;
			}
		} catch (e) {
			S.info(`CrazyGames invite (guest): party lookup failed, retrying`, e);
		}
		r ||
			((r = !0),
			aB.navigate(`/connecting/Waiting for your friend to start a game`)),
			await new Promise((e) => setTimeout(e, qGe));
	}
	$t({
		title: `Your friend hasn't started a game yet. Try their invite again in a moment.`,
		status: `info`,
	}),
		aB.navigate(`/`);
}
var YGe = 2e4;
async function XGe(e, t) {
	let n = Date.now() + YGe;
	for (; !e.party.connected && Date.now() < n; )
		await new Promise((e) => setTimeout(e, 200));
	if (!e.party.connected) {
		S.warn(
			`CrazyGames invite: party socket never connected; can't join party`,
			t,
		),
			$t({
				title: `Couldn't join your friend's party — try again from the friends menu.`,
				status: `error`,
			});
		return;
	}
	e.party.joinParty(t);
}
function ZGe(e) {
	if (!(!Q.isCrazyGames || !NX.initialized)) {
		if (
			(NX.addJoinRoomListener((t) => {
				let n = VX(t);
				if (!n) {
					S.info(`CrazyGames join-room listener: unrecognised inviteParams`, t);
					return;
				}
				JX(e, n);
			}),
			!NX.launchInviteHandled)
		) {
			let t = VX(NX.getLaunchInviteParams());
			t && ((NX.launchInviteHandled = !0), JX(e, t));
		}
		qX(e);
	}
}
var YX = 200,
	QGe = 300 * 1e3,
	$Ge = 15 * 1e3,
	eKe = [
		`mousemove`,
		`mousedown`,
		`keydown`,
		`wheel`,
		`touchstart`,
		`pointerdown`,
		`scroll`,
	];
function tKe(e) {
	let t = DL(e.rank),
		n = e.rank ? x(e.rank) : `yellow`;
	return `\\lime\\Friends >\\reset\\ ${`${t ? t + ` ` : ``}\\${n}\\${e.username}\\reset\\`} is now online`;
}
function XX(e) {
	let t = DL(e.rank),
		n = e.rank ? x(e.rank) : `yellow`;
	return `${t ? t + ` ` : ``}\\${n}\\${e.username}\\reset\\`;
}
var ZX = new (class {
		away = !1;
		lastActivityAt = Date.now();
		started = !1;
		onChange = null;
		get isAway() {
			return this.away;
		}
		start(e) {
			if (((this.onChange = e), !(this.started || typeof window > `u`))) {
				this.started = !0;
				for (let e of eKe)
					window.addEventListener(e, this.markActive, { passive: !0 });
				setInterval(this.checkIdle, $Ge);
			}
		}
		markActive = () => {
			(this.lastActivityAt = Date.now()), this.away && this.setAway(!1);
		};
		checkIdle = () => {
			!this.away && Date.now() - this.lastActivityAt >= QGe && this.setAway(!0);
		};
		setAway(e) {
			this.away !== e && ((this.away = e), this.onChange?.(e));
		}
	})(),
	nKe = 22e4,
	rKe = class {
		io;
		connected = !1;
		inParty = !1;
		code = ``;
		isLeader = !1;
		members = [];
		messages = [];
		wantPartyThread = !1;
		heartbeatInterval = null;
		serverId = null;
		invitedFriends = new Set();
		connectedAt = 0;
		lastCloseCode = null;
		lastCloseClean = null;
		recycleTimer = null;
		inviteCode = null;
		gameInvite = null;
		friendRequest = null;
		inviteMembers = [];
		pendingDuel = null;
		joinInitiated = !1;
		pendingInvite = null;
		pendingUsernameInvite = null;
		constructor() {
			hc(this), ZX.start(() => this.reportAway());
		}
		reportAway() {
			!this.io ||
				!this.connected ||
				this.io.emit(`presence_away`, { away: ZX.isAway });
		}
		recycleConnection() {
			this.io && (this.io.disconnect(), this.io.connect());
		}
		initializeSocketConnection() {
			if ((S.info(`Initializing party socket connection`), this.io)) return;
			let e = ot(),
				t = e ? void 0 : localStorage.getItem(pe);
			if (!e && !t) {
				S.error(`No session token found, cannot connect to party server`);
				return;
			}
			let n = Q.isDiscordActivity
				? `https://966152754886225980.discordsays.com`
				: e
					? window.location.origin
					: Zt;
			(this.io = rW(n, {
				withCredentials: e,
				transports: [`websocket`],
				reconnection: !0,
				reconnectionAttempts: 1 / 0,
				reconnectionDelay: 1e3,
				reconnectionDelayMax: 5e3,
				auth: {
					token: t,
					instanceId: Q.isDiscordActivity ? xQ.discordSdk.instanceId : void 0,
					hidePresence: Qe === `development`,
				},
				path: Q.isDiscordActivity
					? `/.proxy/session/socket.io`
					: e
						? `/auth-api/socket.io`
						: `/socket.io`,
			})),
				this.io.connect(),
				this.io.on(`connect`, () => {
					S.info(`Connected to party socket server`),
						(this.connected = !0),
						(this.connectedAt = Date.now()),
						this.recycleTimer && clearTimeout(this.recycleTimer),
						(this.recycleTimer = setTimeout(
							() => this.recycleConnection(),
							nKe,
						)),
						this.io.io?.engine?.once?.(`close`, (e, t) => {
							let n = t?.context ?? t?.target ?? t;
							(this.lastCloseCode = n?.code ?? e ?? null),
								(this.lastCloseClean = n?.wasClean ?? null);
						}),
						ZX.isAway && this.reportAway(),
						this.heartbeat(),
						setTimeout(() => {
							if (Q.isDiscordActivity) {
								S.info(
									`Discord activity detected, attempting to join party instance`,
								);
								let e = xQ.discordSdk.instanceId;
								this.io.emit(`discord_party`, { instanceId: e });
							}
						}, 100);
				}),
				this.io.on(`disconnect`, (e, t) => {
					if (
						((this.connected = !1),
						(this.recycleTimer &&= (clearTimeout(this.recycleTimer), null)),
						e !== `io client disconnect`)
					) {
						let n = t?.context ?? t,
							r = this.lastCloseCode ?? n?.code ?? null,
							i = this.lastCloseClean ?? n?.wasClean ?? null,
							a = n?.reason || null,
							o = this.connectedAt ? Date.now() - this.connectedAt : -1;
						S.info(`Disconnected from party socket server`, e, {
							lifetimeMs: o,
							closeCode: r,
							wasClean: i,
							closeReason: a,
						});
					}
					(this.lastCloseCode = null), (this.lastCloseClean = null);
				}),
				this.io.on(`party_state`, (e) => {
					if (!this.inParty) return;
					let t = e.members || [],
						n = t.find((e) => e.uuid === $.player.profile.uuid);
					if (!n) {
						this.resetClientPartyState(),
							$t({
								title: `You have been kicked from the party`,
								status: `info`,
							});
						return;
					}
					this.members = t;
					let r = n?.isLeader ?? !1;
					if (
						(!this.isLeader &&
							r &&
							(kt.play(`random.orb`, 1, 1, void 0, `notifications`),
							$t({ title: `You are now the party leader`, status: `info` })),
						(this.isLeader = r),
						qX($),
						e.serverId)
					) {
						if (this.serverId === e.serverId || this.isLeader) return;
						(this.serverId = e.serverId),
							$.connectToPartyGame(e.serverId, e.minigameId, e.minigameConfig);
					} else this.serverId = null;
				}),
				this.io.on(`party_created`, (e) => {
					if (
						((this.inParty = !0),
						(this.code = e.code.toUpperCase()),
						(this.members = e.members),
						(this.isLeader = !0),
						this.startHeartbeat(),
						qX($),
						this.pendingInvite)
					) {
						let e = this.pendingInvite;
						(this.pendingInvite = null), this.invitePlayer(e);
					}
					if (this.pendingUsernameInvite) {
						let e = this.pendingUsernameInvite;
						(this.pendingUsernameInvite = null),
							this.io.emit(`party_invite_username`, { username: e });
					}
				}),
				this.io.on(`party_error`, (e) => {
					if (e?.code === `already_in_party` && e.uuid) {
						sX(e.uuid, !0),
							$t({
								title: `They're already in a party — you can join theirs instead`,
								status: `info`,
							});
						return;
					}
					if (e?.code === `target_not_in_party` && e.uuid) {
						sX(e.uuid, !1),
							$t({ title: `They just left their party`, status: `info` });
						return;
					}
					(this.joinInitiated = !1),
						S.error(`Party error:`, e.message),
						$t({ title: `Error: ` + e.message, status: `error` });
				}),
				this.io.on(`party_join_success`, (e) => {
					let t = this.joinInitiated,
						n = this.serverId;
					if (
						((this.members = e.members),
						(this.code = e.code),
						(this.serverId = e.serverId),
						(this.inParty = !0),
						this.joinInitiated)
					) {
						this.joinInitiated = !1;
						let e = this.members.find((e) => e.isLeader);
						kt.play(`random.orb`, 1, 1, void 0, `notifications`),
							$t({ title: `Joined ${e?.username}'s party`, status: `success` });
					}
					this.startHeartbeat();
					let r = this.members.find((e) => e.uuid === $.player.profile.uuid);
					(this.isLeader = r?.isLeader ?? !1),
						t &&
							!this.isLeader &&
							e.serverId &&
							e.serverId !== n &&
							$.connectToPartyGame(e.serverId, e.minigameId, e.minigameConfig),
						qX($);
				}),
				this.io.on(`party_chat`, (e) => {
					e?.text &&
						($.chat.addChat({ text: e.text, from: e.from }),
						this.addPartyMessage(e.text, e.from));
				}),
				this.io.on(`friend_whisper`, (e) => {
					$.whispers.receive(e);
				}),
				this.io.on(`friend_reaction`, (e) => {
					$.whispers.receiveReaction(e);
				}),
				this.io.on(NGe, (e) => {
					jX.receive(e);
				}),
				this.io.on(`friend_whisper_error`, (e) => {
					$.whispers.error(e);
				}),
				this.io.on(`party_invite`, (e) => {
					let { code: t, members: n } = e;
					if (t !== this.code && t !== this.inviteCode) {
						(this.inviteCode = t),
							(this.inviteMembers = n),
							S.info(`Received party invite`, t, n);
						let e = n.find((e) => e.isLeader);
						kt.play(`random.orb`, 1, 1, void 0, `notifications`),
							$t({
								title: `${e.username} has invited you to their party`,
								status: `info`,
							});
					}
				}),
				this.io.on(`party_disbanded`, () => {
					this.inParty &&
						(this.resetClientPartyState(),
						kt.play(`random.orb`, 1, 1, void 0, `notifications`),
						$.chat.addChat({
							text: `\\aqua\\Party >\\reset\\ \\red\\The party has been disbanded.`,
						}));
				}),
				this.io.on(`friend_party`, (e) => {
					e?.uuid && sX(e.uuid, e.inParty === !0);
				}),
				this.io.on(`friend_online`, (e) => {
					e?.username &&
						($.chat.addChat({ text: tKe(e), from: e.uuid }),
						rZ.noteCameOnline(e.uuid));
				}),
				this.io.on(`friend_request`, (e) => {
					if (!e?.uuid || !e?.username || AX.isBlocked(e.uuid)) return;
					let t = e.uuid,
						n = e.username;
					(this.friendRequest = {
						uuid: t,
						username: n,
						receivedAt: Date.now(),
					}),
						kt.play(`random.orb`, 1, 1, void 0, `notifications`),
						$t({
							title: `${XX(e)} sent you a friend request`,
							status: `info`,
							duration: 1e4,
							actions: [
								{
									label: `Accept`,
									primary: !0,
									onClick: () => void this.acceptFriendRequest(t, n),
								},
							],
						}),
						$.chat.addChat({
							text: `\\lime\\Friends >\\reset\\ ${XX(e)} sent you a friend request. \\green\\\\cmd:/friendaccept\\[Accept]\\reset\\ \\gray\\(or /friendaccept)`,
							from: t,
						}),
						oX(t);
				}),
				this.io.on(`friend_accepted`, (e) => {
					!e?.uuid ||
						!e?.username ||
						(kt.play(`random.orb`, 1, 1, void 0, `notifications`),
						$t({
							title: `You are now friends with ${XX(e)}`,
							status: `success`,
						}),
						$.chat.addChat({
							text: `\\lime\\Friends >\\reset\\ You are now friends with ${XX(e)}`,
							from: e.uuid,
						}),
						oX());
				}),
				this.io.on(`friends_changed`, () => {
					oX();
				}),
				this.io.on(`game_invite`, (e) => {
					if (
						!e?.uuid ||
						!e?.username ||
						!e?.serverId ||
						AX.isBlocked(e.uuid) ||
						($.inGame() && $.serverInfo.serverId === e.serverId)
					)
						return;
					this.gameInvite = {
						uuid: e.uuid,
						username: e.username,
						rank: e.rank,
						serverId: e.serverId,
						serverName: e.serverName,
						receivedAt: Date.now(),
					};
					let t = e.serverName?.replace(/\\/g, ``).trim(),
						n = t ? ` in \\aqua\\${t}\\reset\\` : ``;
					kt.play(`random.orb`, 1, 1, void 0, `notifications`),
						$t({
							title: `${XX(e)} invited you to play${n}`,
							status: `info`,
							duration: 15e3,
							actions: [
								{
									label: `Join`,
									primary: !0,
									onClick: () => this.acceptGameInvite(),
								},
							],
						}),
						$.whispers.showAlert({
							kind: `invite`,
							uuid: e.uuid,
							username: e.username,
							rank: e.rank ?? null,
							text: t ?? ``,
						}),
						$.chat.addChat({
							text: `\\lime\\Friends >\\reset\\ ${XX(e)} invited you to play${n}. \\green\\\\cmd:/joininvite\\[Join]\\reset\\ \\gray\\(or /joininvite)`,
							from: e.uuid,
						});
				}),
				this.io.on(`duel_request`, (e) => {
					!e?.challengerUuid ||
						!e?.challengerUsername ||
						((this.pendingDuel = {
							challengerUuid: e.challengerUuid,
							challengerUsername: e.challengerUsername,
							type: e.type ?? `bridge`,
							minigameId: e.minigameId ?? `duels_bridge`,
						}),
						kt.play(`random.orb`, 1, 1, void 0, `notifications`),
						$t({
							title: `${e.challengerUsername} challenged you to a ${e.type ?? `bridge`} duel`,
							status: `info`,
						}),
						$.chat.addChat({
							text: `\\lime\\Duel >\\reset\\ \\yellow\\${e.challengerUsername}\\green\\ has challenged you to a ${e.type ?? `bridge`} duel. \\green\\\\cmd:/duelaccept\\[Accept]\\reset\\ \\gray\\| \\red\\\\cmd:/dueldecline\\[Decline]\\reset\\ \\gray\\(or /duelaccept / /dueldecline)`,
						}));
				}),
				this.io.on(`duel_start`, (e) => {
					if (!e?.serverId) return;
					this.pendingDuel = null;
					let t =
						typeof e.minigameId == `string` ? e.minigameId : `duels_bridge`;
					$t({
						title: e.opponentUsername
							? `Duel starting vs ${e.opponentUsername}`
							: `Duel starting…`,
						status: `success`,
					}),
						$.connect(e.serverId, !1, !0, {
							minigame: { minigameId: t, minigameConfig: {} },
						});
				}),
				this.io.on(`duel_chat`, (e) => {
					e?.text && $.chat.addChat({ text: e.text });
				}),
				this.io.on(`duel_error`, (e) => {
					let t = e?.message ?? `Duel error`;
					$t({ title: t, status: `error` }),
						$.chat.addChat({ text: `\\lime\\Duel >\\reset\\ \\red\\${t}` });
				}),
				this.io.on(`duel_declined`, (e) => {
					e?.username &&
						$t({ title: `${e.username} declined your duel`, status: `info` });
				});
		}
		async updateSession(e) {
			this.io && this.io.emit(`update_session`, { token: e });
		}
		async joinParty(e) {
			S.info(`Attempting to join party with code`, e),
				(this.joinInitiated = !0),
				this.io.emit(`party_join`, { code: e }),
				(this.code = e.toUpperCase());
		}
		async createParty() {
			S.info(`Requesting to create a party`), this.io.emit(`party_create`);
		}
		async leaveParty() {
			this.io.emit(`party_leave`),
				$t({ title: `You have left the party`, status: `info` }),
				this.resetClientPartyState();
		}
		async resetClientPartyState() {
			(this.inParty = !1),
				(this.code = ``),
				(this.isLeader = !1),
				(this.members = []),
				(this.serverId = null),
				this.stopHeartbeat(),
				$.chat.ensureChannelAvailable(),
				qX($);
		}
		async kickMember(e) {
			this.io.emit(`party_kick`, { uuid: e.uuid });
		}
		async promoteMember(e) {
			this.io.emit(`party_promote`, { uuid: e.uuid });
		}
		async heartbeat() {
			if (!this.inParty || !this.code || !this.io || !this.connected) return;
			let e = Q.isDiscordActivity ? xQ.discordSdk.instanceId : void 0;
			this.io.emit(`party_heartbeat`, { instanceId: e, code: this.code });
		}
		startHeartbeat() {
			this.stopHeartbeat(),
				(this.heartbeatInterval = setInterval(() => this.heartbeat(), 1e3));
		}
		stopHeartbeat() {
			this.heartbeatInterval &&= (clearInterval(this.heartbeatInterval), null);
		}
		joinGame(e, t) {
			this.io.emit(`party_join_game`, {
				serverId: e,
				minigameId: t?.minigameId ?? null,
				minigameConfig: t?.minigameConfig ?? null,
			});
		}
		leaveGame() {
			(this.serverId = null),
				!(!this.io || !this.connected) && this.io.emit(`party_leave_game`);
		}
		addPartyMessage(e, t) {
			(t && AX.isBlocked(t)) ||
				(t && OX() && t !== $.player?.profile?.uuid) ||
				(this.messages.push({
					text: e,
					from: t,
					ts: Date.now(),
					code: this.code,
				}),
				this.messages.length > YX &&
					this.messages.splice(0, this.messages.length - YX));
		}
		get currentChat() {
			return this.code ? this.messages.filter((e) => e.code === this.code) : [];
		}
		requestPartyThread() {
			this.wantPartyThread = !0;
		}
		consumePartyThreadRequest() {
			return this.wantPartyThread ? ((this.wantPartyThread = !1), !0) : !1;
		}
		sendChat(e) {
			let t = e.trim();
			if (t) {
				if (OX()) {
					$.chat.addChat({
						text: `\\red\\Chat is turned off in your CrazyGames settings.`,
					});
					return;
				}
				if (!this.inParty) {
					$.chat.addChat({ text: `\\red\\You are not in a party.` });
					return;
				}
				if (!this.io || !this.connected) {
					$.chat.addChat({ text: `\\red\\Not connected to the party server.` });
					return;
				}
				this.io.emit(`party_chat`, { message: t });
			}
		}
		sendWhisper(e, t) {
			let n = t.trim();
			if (!(!n || !e)) {
				if (OX()) {
					$.chat.addChat({
						text: `\\red\\Chat is turned off in your CrazyGames settings.`,
					});
					return;
				}
				if (!this.io || !this.connected) {
					$.chat.addChat({
						text: `\\red\\Not connected to the messaging server.`,
					});
					return;
				}
				this.io.emit(`friend_whisper`, { targetUuid: e, message: n });
			}
		}
		sendReaction(e, t, n) {
			OX() ||
				!this.io ||
				!this.connected ||
				this.io.emit(`friend_reaction`, { targetUuid: e, ts: t, reaction: n });
		}
		acceptLatestFriendRequest() {
			let e = this.friendRequest;
			if (
				((this.friendRequest = null), !e || Date.now() - e.receivedAt > 6e5)
			) {
				$.chat.addChat({
					text: `\\lime\\Friends >\\reset\\ \\red\\You have no new friend request to accept. Open Social to see pending requests.`,
				});
				return;
			}
			this.acceptFriendRequest(e.uuid, e.username);
		}
		async acceptFriendRequest(e, t) {
			try {
				await We.userRequest(`/friends/accept`, { friendId: e }),
					$t({ title: `You are now friends with ${t}`, status: `success` }),
					await oX();
			} catch {
				$t({
					title: `Couldn't accept the friend request. Try again from Social.`,
					status: `error`,
				});
			}
		}
		inviteToGame(e) {
			if (e.uuid) {
				if (!this.io || !this.connected) {
					$t({ title: `Not connected to the party server.`, status: `error` });
					return;
				}
				this.io.timeout(5e3).emit(`game_invite`, { uuid: e.uuid }, (t, n) => {
					if (t) {
						$t({
							title: `Couldn't send the invite. Try again.`,
							status: `error`,
						});
						return;
					}
					n?.ok
						? $t({
								title: n.message ?? `Invited ${e.username} to your game`,
								status: `success`,
							})
						: $t({
								title: n?.message ?? `Couldn't send the invite.`,
								status: `warning`,
							});
				});
			}
		}
		acceptGameInvite() {
			let e = this.gameInvite;
			if (!e || Date.now() - e.receivedAt > 3e5) {
				(this.gameInvite = null),
					$.chat.addChat({
						text: `\\lime\\Friends >\\reset\\ \\red\\You have no game invite to accept.`,
					});
				return;
			}
			(this.gameInvite = null),
				!($.inGame() && $.serverInfo.serverId === e.serverId) &&
					($t({ title: `Joining ${e.username}...`, status: `info` }),
					$.connect(e.serverId));
		}
		isInvited(e) {
			return this.invitedFriends.has(e);
		}
		addToParty(e) {
			if (e.uuid) {
				if (this.inParty) {
					this.invitePlayer(e);
					return;
				}
				(this.pendingInvite = e), this.createParty();
			}
		}
		joinPartyByUser(e) {
			if (e.uuid) {
				if (!this.io || !this.connected) {
					$.chat.addChat({ text: `\\red\\Not connected to the party server.` });
					return;
				}
				(this.joinInitiated = !0),
					this.io.emit(`party_join_user`, { uuid: e.uuid });
			}
		}
		invitePlayer(e) {
			if (!e.uuid) return;
			let t = e.uuid;
			this.invitedFriends.add(t),
				setTimeout(() => this.invitedFriends.delete(t), 6e4),
				$t({ title: `Invited ${e.username} to the party`, status: `info` }),
				this.io.emit(`party_invite`, { uuid: e.uuid });
		}
		invitePlayerToParty(e) {
			if (e.uuid) {
				if (!this.io || !this.connected) {
					$t({ title: `Not connected to the party server.`, status: `error` });
					return;
				}
				this.io
					.timeout(5e3)
					.emit(`party_check_online`, { uuid: e.uuid }, (t, n) => {
						if (t) {
							$t({
								title: `Couldn't reach the party server — try again.`,
								status: `error`,
							});
							return;
						}
						n?.online
							? this.addToParty(e)
							: $t({ title: `${e.username} is not online`, status: `warning` });
					});
			}
		}
		invitePlayerByUsername(e) {
			let t = e.trim();
			if (t) {
				if (!this.io || !this.connected) {
					$.chat.addChat({ text: `\\red\\Not connected to the party server.` });
					return;
				}
				this.inParty
					? this.io.emit(`party_invite_username`, { username: t })
					: ((this.pendingUsernameInvite = t), this.createParty());
			}
		}
		disbandParty() {
			if (this.inParty) {
				if (!this.io || !this.connected) {
					$.chat.addChat({ text: `\\red\\Not connected to the party server.` });
					return;
				}
				this.io.emit(`party_disband`);
			}
		}
		acceptPartyInvite() {
			this.inviteCode &&
				(this.joinParty(this.inviteCode),
				(this.inviteCode = null),
				(this.inviteMembers = []));
		}
		declinePartyInvite() {
			this.inviteCode &&
				this.io.emit(`party_decline`, { code: this.inviteCode }),
				(this.inviteCode = null),
				(this.inviteMembers = []);
		}
		inviteToDuel(e, t) {
			let n = e.trim();
			if (n) {
				if (!this.io || !this.connected) {
					$.chat.addChat({
						text: `\\lime\\Duel >\\reset\\ \\red\\Not connected to the party server.`,
					});
					return;
				}
				this.io.emit(`duel_invite`, { username: n, type: t?.trim() || void 0 });
			}
		}
		acceptDuel() {
			!this.io ||
				!this.connected ||
				(this.io.emit(`duel_accept`), (this.pendingDuel = null));
		}
		declineDuel() {
			!this.io ||
				!this.connected ||
				(this.io.emit(`duel_decline`), (this.pendingDuel = null));
		}
	},
	QX = {
		gg: {
			de: `gg`,
			en: `gg`,
			es: `gg`,
			fr: `gg`,
			hi: `gg`,
			id: `gg`,
			ja: `gg`,
			ko: `gg`,
			"pt-BR": `gg`,
			ru: `gg`,
			th: `gg`,
			tr: `gg`,
			vi: `gg`,
			"zh-CN": `gg`,
		},
		nice: {
			de: `Stark!`,
			en: `Nice!`,
			es: `¡Bien!`,
			fr: `Bien joué !`,
			hi: `बढ़िया!`,
			id: `Mantap!`,
			ja: `ナイス！`,
			ko: `나이스!`,
			"pt-BR": `Boa!`,
			ru: `Круто!`,
			th: `เยี่ยม!`,
			tr: `Süper!`,
			vi: `Hay quá!`,
			"zh-CN": `漂亮！`,
		},
		lol: {
			de: `lol`,
			en: `lol`,
			es: `jaja`,
			fr: `mdr`,
			hi: `lol`,
			id: `wkwk`,
			ja: `草`,
			ko: `ㅋㅋ`,
			"pt-BR": `kkk`,
			ru: `лол`,
			th: `555`,
			tr: `lol`,
			vi: `haha`,
			"zh-CN": `哈哈`,
		},
		join: {
			de: `Komm zu mir!`,
			en: `Join me!`,
			es: `¡Únete!`,
			fr: `Rejoins-moi !`,
			hi: `मेरे साथ आओ!`,
			id: `Gabung sini!`,
			ja: `一緒にやろう！`,
			ko: `같이 하자!`,
			"pt-BR": `Vem jogar!`,
			ru: `Заходи ко мне!`,
			th: `มาเล่นด้วยกัน!`,
			tr: `Yanıma gel!`,
			vi: `Vào chơi với mình!`,
			"zh-CN": `来和我玩！`,
		},
		omw: {
			de: `Bin unterwegs!`,
			en: `On my way!`,
			es: `¡Voy!`,
			fr: `J'arrive !`,
			hi: `आ रहा हूँ!`,
			id: `Otw!`,
			ja: `今行く！`,
			ko: `가는 중!`,
			"pt-BR": `Tô indo!`,
			ru: `Уже иду!`,
			th: `กำลังไป!`,
			tr: `Geliyorum!`,
			vi: `Đang tới!`,
			"zh-CN": `马上来！`,
		},
		sec: {
			de: `Moment`,
			en: `One sec`,
			es: `Un segundo`,
			fr: `Une seconde`,
			hi: `एक सेकंड`,
			id: `Sebentar`,
			ja: `ちょっと待って`,
			ko: `잠깐만`,
			"pt-BR": `Um segundo`,
			ru: `Секунду`,
			th: `แป๊บนึง`,
			tr: `Bir saniye`,
			vi: `Chờ chút`,
			"zh-CN": `等一下`,
		},
		cant: {
			de: `Gerade nicht`,
			en: `Can't right now`,
			es: `Ahora no puedo`,
			fr: `Pas maintenant`,
			hi: `अभी नहीं`,
			id: `Nggak bisa sekarang`,
			ja: `今は無理`,
			ko: `지금은 안 돼`,
			"pt-BR": `Agora não dá`,
			ru: `Сейчас не могу`,
			th: `ตอนนี้ไม่ได้`,
			tr: `Şimdi olmaz`,
			vi: `Giờ chưa được`,
			"zh-CN": `现在不行`,
		},
		ty: {
			de: `Danke!`,
			en: `Thanks!`,
			es: `¡Gracias!`,
			fr: `Merci !`,
			hi: `धन्यवाद!`,
			id: `Makasih!`,
			ja: `ありがとう！`,
			ko: `고마워!`,
			"pt-BR": `Valeu!`,
			ru: `Спасибо!`,
			th: `ขอบคุณ!`,
			tr: `Teşekkürler!`,
			vi: `Cảm ơn!`,
			"zh-CN": `谢谢！`,
		},
		hi: {
			de: `Hi!`,
			en: `Hi!`,
			es: `¡Hola!`,
			fr: `Salut !`,
			hi: `हाय!`,
			id: `Hai!`,
			ja: `やあ！`,
			ko: `안녕!`,
			"pt-BR": `Oi!`,
			ru: `Привет!`,
			th: `หวัดดี!`,
			tr: `Selam!`,
			vi: `Chào!`,
			"zh-CN": `嗨！`,
		},
		again: {
			de: `Nochmal?`,
			en: `Play again?`,
			es: `¿Otra?`,
			fr: `On rejoue ?`,
			hi: `फिर से खेलें?`,
			id: `Main lagi?`,
			ja: `もう一回？`,
			ko: `한 판 더?`,
			"pt-BR": `De novo?`,
			ru: `Ещё раз?`,
			th: `เล่นอีกรอบไหม?`,
			tr: `Bir daha?`,
			vi: `Chơi lại không?`,
			"zh-CN": `再来一局？`,
		},
	},
	iKe = Object.keys(QX),
	aKe = `👋`;
function oKe(e) {
	let t = QX.gg;
	if (e && e in t) return e;
	let n = e?.split(`-`)[0];
	return n && n in t ? n : `en`;
}
function $X(e, t) {
	return QX[e][oKe(t)];
}
function sKe(e, t) {
	return $X(e, t) + `⁣`;
}
var eZ = null;
function cKe() {
	if (eZ) return eZ;
	eZ = new Map();
	for (let e of iKe)
		for (let t of Object.values(QX[e])) eZ.set(t.toLowerCase(), e);
	return eZ;
}
function tZ(e) {
	return e.endsWith(`⁣`)
		? (cKe().get(e.slice(0, -1).trim().toLowerCase()) ?? null)
		: null;
}
function nZ(e, t) {
	if (!e.includes(`⁣`)) return e;
	let n = tZ(e);
	return n ? $X(n, t) : e.split(`⁣`).join(``);
}
var lKe = [`gg`, `nice`, `lol`, `sec`, `hi`];
function uKe(e, t) {
	return [...new Set(e)].slice(0, t);
}
function dKe(e, t = 5) {
	let n = !!(e.invitePending || e.canJoin),
		r = [];
	return (
		e.invitePending || e.lastIncoming === `join`
			? (r = [`omw`, `sec`, `cant`])
			: e.lastIncoming === `omw` || e.lastIncoming === `sec`
				? (r = [`nice`, `ty`])
				: e.lastIncoming === `again`
					? (r = [`omw`, `sec`, `cant`])
					: e.lastIncoming === `gg`
						? (r = [`gg`, `again`, `nice`])
						: e.lastIncoming === `ty`
							? (r = [`nice`, `gg`])
							: e.lastIncoming === `hi`
								? (r = [`hi`, `join`])
								: e.matchJustEnded
									? (r = [`gg`, `again`, `nice`])
									: e.justCameOnline
										? (r = [`hi`, `join`])
										: e.canJoin && (r = [`sec`, `cant`]),
		{ join: n, phrases: uKe([...r, ...lKe], t) }
	);
}
function fKe(e) {
	return e ? [`gg`, `nice`] : [];
}
var pKe = 9e4,
	mKe = 12e4,
	hKe = 2e4,
	gKe = 6e4,
	rZ = new (class {
		matchEndedAt = 0;
		cameOnlineAt = new Map();
		presenceAt = 0;
		presenceRequestedAt = 0;
		constructor() {
			hc(this);
		}
		noteMatchEnded() {
			this.matchEndedAt = Date.now();
		}
		noteCameOnline(e) {
			e && this.cameOnlineAt.set(e, Date.now());
		}
		get matchJustEnded() {
			return Date.now() - this.matchEndedAt < pKe;
		}
		refreshPresence() {
			let e = Date.now();
			e - this.presenceRequestedAt < hKe ||
				((this.presenceRequestedAt = e),
				$Y(!0)
					.then(() => {
						this.presenceAt = Date.now();
					})
					.catch(() => {}));
		}
		joinableServer(e) {
			if (Date.now() - this.presenceAt > gKe) return null;
			let t = eX()?.active?.find((t) => t?.uuid === e);
			return !t?.liveServerId ||
				!t.liveServerName ||
				!t.joinable ||
				t.liveServerId === `lobby` ||
				t.liveServerId === $.serverInfo.serverId
				? null
				: t.liveServerId;
		}
		invitePending(e) {
			let t = $.party.gameInvite;
			return !!t && t.uuid === e && Date.now() - t.receivedAt < 3e5;
		}
		suggestionsFor(e, t) {
			let n = $.whispers.conversations.get(e),
				r = n?.messages[n.messages.length - 1],
				i = this.cameOnlineAt.get(e) ?? 0;
			return dKe(
				{
					invitePending: this.invitePending(e),
					canJoin: !!this.joinableServer(e),
					lastIncoming:
						r?.kind === `msg` && !r.outgoing ? (r.quick ?? null) : null,
					matchJustEnded: this.matchJustEnded,
					justCameOnline: Date.now() - i < mKe,
				},
				t,
			);
		}
		publicSuggestions() {
			return fKe(this.matchJustEnded);
		}
		sendQuick(e, t) {
			$.whispers.send(e, sKe(t, Be.language));
		}
		label(e) {
			return $X(e, Be.language);
		}
		joinFriend(e) {
			if (this.invitePending(e)) {
				$.party.acceptGameInvite();
				return;
			}
			let t = this.joinableServer(e);
			t && (EX(`friend_dm`), $.connect(t));
		}
	})();
function iZ() {
	let e = $.whispers.alert;
	if (!e) return [];
	let t = e.uuid,
		{ join: n, phrases: r } = rZ.suggestionsFor(t, 4),
		i = [];
	n &&
		i.push({
			id: `join`,
			label: Be.t(`messages.joinGame`),
			join: !0,
			run: () => {
				$.whispers.dismissAlert(), rZ.joinFriend(t);
			},
		});
	for (let e of n ? r.filter((e) => e !== `omw`) : r) {
		if (i.length >= 3) break;
		i.push({
			id: e,
			label: rZ.label(e),
			join: !1,
			run: () => {
				$.whispers.dismissAlert(), rZ.sendQuick(t, e);
			},
		});
	}
	return i;
}
var aZ = { held: !1, used: !1 };
function oZ() {
	let e = $.whispers.quickReplyPeer;
	return e
		? ($.whispers.openConversation({
				uuid: e.uuid,
				username: e.username,
				rank: e.rank,
			}),
			$.chat.setChannel(`dm:${e.uuid}`),
			$.chat.openInput(),
			!0)
		: !1;
}
function sZ(e) {
	return Ou(e) && Q.isActive(!1);
}
function cZ(e, t) {
	Du(e, t, { handler: `keydown`, preventDefault: !1 });
}
function lZ() {
	let e = document.activeElement;
	return (
		!!e &&
		(e.tagName === `INPUT` || e.tagName === `TEXTAREA` || e.isContentEditable)
	);
}
function _Ke() {
	return !!document.activeElement?.closest(`[data-chat-ui]`);
}
function uZ() {
	return $.inGame() && !Q.isChatting() && Q.hasMenuOpen();
}
cZ(`space`, (e) => {
	e.repeat;
}),
	cZ([`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`], (e) => {
		let t = parseInt(Tu[e.code]) - 1;
		if ($.info.menus.isOpen(`inventory`) && !lZ()) {
			let e = uY.hoveredSlot;
			e != null &&
				dY.currentScreen != null &&
				dY.currentScreen.hotbarSwapReact(e, t);
			return;
		}
		if (Q.isActive()) {
			if (aZ.held) {
				let n = iZ()[t];
				if (n) {
					e.repeat || n.run(), (aZ.used = !0);
					return;
				}
			}
			Z.isSpectatingOtherPlayer() ||
				((Z.inventory.currentItem = t),
				($.info.selectedSlot = Z.inventory.currentItem));
		}
	}),
	(() => {
		try {
			return window.self === window.top;
		} catch {
			return !1;
		}
	})() &&
		`keyboard` in navigator &&
		navigator.keyboard &&
		`lock` in navigator.keyboard &&
		document.addEventListener(`fullscreenchange`, async () => {
			try {
				if (document.fullscreenElement) {
					await navigator.keyboard.lock([`Escape`]);
					return;
				}
				navigator.keyboard.unlock();
			} catch {}
		}),
	Du(
		`esc`,
		(e) => {
			e.preventDefault(), $.unfocus();
		},
		{ preventDefault: !0, handler: `keyup` },
	),
	cZ(`p`, () => {
		Q.isActive() && $.unfocus();
	}),
	cZ(`m`, (e) => {
		e.repeat ||
			($.inGame() &&
				(Q.isChatting() ||
					lZ() ||
					($.info.menus.isOpen(`messages`)
						? ($.info.menus.closeMany([`messages`, `social`, `escapeMenu`]),
							TB())
						: (EB(), $.info.menus.open(`messages`), e.preventDefault()))));
	}),
	cZ(`e`, (e) => {
		if (Z.sleeping) {
			X.sendPacket(new zw({ id: Z.id, stopSleeping: !0 }));
			return;
		}
		Q.isChatting() ||
			e.repeat ||
			Z.getHealth() <= 0 ||
			(Q.hasMenuOpen() && !$.info.menus.isOpen(`inventory`)) ||
			Z.isSpectatingOtherPlayer() ||
			(Q.isActive()
				? ($.info.menus.open(`inventory`, `inventory`),
					dY.displayGuiScreen(new RY(Z)))
				: !lZ() && aB.location == `/play` && Z.closeScreen());
	}),
	document.addEventListener(`keydown`, (e) => {
		(e.ctrlKey || e.metaKey) &&
			e.key != `r` &&
			[`w`, `d`, `s`].includes(e.key) &&
			e.preventDefault(),
			e.ctrlKey &&
				Q.isActive() &&
				(Q.isFullscreen() ||
					Q.isCrazyGames ||
					$.info.menus.open(`fullscreenSuggestion`));
	}),
	cZ(`x`, (e) => {
		Q.isActive() &&
			(e.repeat || (T.zoomLevel.reset(), (T.enableZoom.value = !0)));
	}),
	Du(
		`x`,
		() => {
			T.enableZoom.value = !1;
		},
		{ preventDefault: !1, handler: `keyup` },
	),
	cZ(`minimapZoomIn`, () => {
		Q.isActive() && (T.minimapZoom.value += 1);
	}),
	cZ(`minimapZoomOut`, () => {
		Q.isActive() && --T.minimapZoom.value;
	}),
	cZ(`q`, (e) => {
		if ($.info.menus.isOpen(`inventory`) && !lZ()) {
			let t = uY.hoveredSlot;
			t != null &&
				dY.currentScreen != null &&
				dY.currentScreen.dropHoveredReact(t, e.shiftKey);
			return;
		}
		Q.isActive() && vJ.dropItem(e.shiftKey);
	}),
	cZ(`f`, () => {
		if ($.info.menus.isOpen(`inventory`) && !lZ()) {
			let e = uY.hoveredSlot;
			e != null &&
				dY.currentScreen != null &&
				dY.currentScreen.offhandSwapReact(e);
			return;
		}
		Q.isActive() && vJ.swapOffhand();
	}),
	window.addEventListener(`keydown`, (e) => {
		if (e.repeat || !Q.isActive()) return;
		let t = document.activeElement;
		if (
			t &&
			(t.tagName === `INPUT` || t.tagName === `TEXTAREA` || t.isContentEditable)
		)
			return;
		let n = new Set();
		for (let t of Rh()) {
			if (t.key !== e.code || n.has(t.channel)) continue;
			n.add(t.channel);
			let r = !(Z.abilityChannels[t.channel] ?? t.initial ?? !1);
			(Z.abilityChannels[t.channel] = r),
				X.sendPacket(
					new zw({ id: Z.id, abilityChannels: [{ key: t.channel, value: r }] }),
				);
		}
	}),
	cZ(`slash`, (e) => {
		e.repeat ||
			Q.isChatting() ||
			lZ() ||
			((Q.isActive() || uZ()) && ($.chat.openInput(!0), e.preventDefault()));
	}),
	cZ(`enter`, (e) => {
		if (!e.repeat) {
			if (Q.isChatting()) {
				if (_Ke()) return;
				e.preventDefault(), $.chat.submit($);
				return;
			}
			lZ() ||
				((Q.isActive() || uZ()) && (e.preventDefault(), $.chat.openInput()));
		}
	}),
	cZ(`b`, (e) => {
		if (!e.repeat && !lZ()) {
			if ($.info.menus.isOpen(`plotsDashboard`)) {
				$.info.menus.close(`plotsDashboard`);
				return;
			}
			$.info.menus.isOpen(`inventory`)
				? document.activeElement?.id !== `search-input` &&
					aB.location == `/play` &&
					Z.closeScreen()
				: Q.isActive() &&
					($.info.inPlotsWorld
						? $.info.menus.open(`plotsDashboard`)
						: Z.openShop());
		}
	}),
	cZ(`v`, (e) => {
		e.repeat ||
			Q.isChatting() ||
			lZ() ||
			(Q.isActive() &&
				Z.getHealth() > 0 &&
				EP.show(!1, Z.profile?.cosmetics?.emotes));
	}),
	Du(
		`v`,
		() => {
			if (!EP.open || EP.tapMode) return;
			let e = EP.selected;
			EP.hide(), e != null && zY(e);
		},
		{ preventDefault: !1, handler: `keyup` },
	),
	cZ(`g`, (e) => {
		if (e.repeat || lZ()) return;
		if ($.info.menus.isOpen(`guide`)) {
			$.info.menus.close(`guide`);
			return;
		}
		let t = $.info.guideData;
		if (!t) return;
		if ($.info.menus.isOpen(`escapeMenu`)) {
			$.info.menus.close(`escapeMenu`), $.info.menus.open(`guide`);
			return;
		}
		if ($.info.menus.blocksGameplay) return;
		let n = NY(jY(t.guide), {
			counters: t.counters ?? {},
			claimed: t.claimed ?? [],
		});
		if (n) {
			qr(Gr),
				X.sendPacket(
					new UH({ json: JSON.stringify({ action: `claim`, questId: n.id }) }),
				);
			return;
		}
		$.info.menus.open(`guide`);
	});
function dZ(e, t) {
	if (
		e.repeat ||
		lZ() ||
		(!T.jei.value && !$.info.gamemode.isCreative()) ||
		$.info.gamemode === Wh.ADVENTURE
	)
		return;
	let n = $.info.menus.payload(`inventory`);
	if (typeof n != `string` || !FY.has(n)) return;
	let r = uY.hoveredItemStack;
	r instanceof U && IY.show(r.item, t);
}
cZ(`r`, (e) => {
	if (Q.isActive() && !lZ()) {
		if (e.repeat) return;
		$.whispers.quickReplyPeer && ((aZ.held = !0), (aZ.used = !1));
		return;
	}
	dZ(e, `recipes`);
}),
	Du(
		`r`,
		() => {
			let e = aZ.held;
			(aZ.held = !1), !(!e || aZ.used) && (!Q.isActive() || lZ() || oZ());
		},
		{ handler: `keyup`, preventDefault: !1 },
	),
	cZ(`u`, (e) => dZ(e, `uses`)),
	cZ(`n`, (e) => {
		if (
			e.repeat ||
			Q.isChatting() ||
			lZ() ||
			!$.inGame() ||
			!PY($.serverInfo.serverCategory)
		)
			return;
		let t = $.info.menus.isOpen(`gameSummary`);
		(!Q.isActive() && !t) ||
			($.requestQueue(), t && $.info.menus.close(`gameSummary`));
	}),
	Du(
		`tab`,
		(e) => {
			Q.isActive() && (e.preventDefault(), ($.info.displayPlayerTab = !0));
		},
		{ handler: `keydown`, preventDefault: !1 },
	),
	Du(
		`tab`,
		(e) => {
			Q.isActive() && (e.preventDefault(), ($.info.displayPlayerTab = !1));
		},
		{ handler: `keyup`, preventDefault: !1 },
	),
	Du(
		`f1`,
		(e) => {
			Q.isChatting() ||
				lZ() ||
				(e.preventDefault(), (T.f1Mode.value = !T.f1Mode.value));
		},
		{ preventDefault: !1 },
	),
	Du(
		`f2`,
		(e) => {
			Q.isActive(!1) && (e.preventDefault(), LY.takeScreenshot());
		},
		{ preventDefault: !1 },
	),
	Du(
		`f3`,
		(e) => {
			Q.isActive() &&
				(e.preventDefault(),
				(T.debug.value = !T.debug.value),
				T.debug.value
					? $t({
							description: `Debug mode enabled`,
							status: `success`,
							duration: 1500,
						})
					: $t({
							description: `Debug mode disabled`,
							status: `error`,
							duration: 1500,
						}));
		},
		{ preventDefault: !1 },
	),
	Du(
		`f5`,
		(e) => {
			Q.isActive() &&
				(e.preventDefault(),
				!Z.isSpectatingOtherPlayer() &&
					(jie() ||
						((Z.perspective = (Z.perspective + 1) % 3),
						Z.toggleCameraPerspective())));
		},
		{ preventDefault: !1 },
	),
	cZ(`f8`, (e) => {
		Q.isActive() &&
			((T.cinematicMode = !T.cinematicMode),
			T.cinematicMode
				? $t({
						description: `Cinematic mode enabled`,
						status: `success`,
						duration: 1500,
					})
				: $t({
						description: `Cinematic mode disabled`,
						status: `error`,
						duration: 1500,
					}));
	}),
	cZ(`f9`, (e) => {
		Q.isActive() &&
			((T.streamerMode.value = !T.streamerMode.value),
			T.streamerMode.value
				? $t({
						description: `Streamer mode enabled`,
						status: `success`,
						duration: 1500,
					})
				: $t({
						description: `Streamer mode disabled`,
						status: `error`,
						duration: 1500,
					}));
	}),
	window.addEventListener(`keydown`, (e) => {
		[`ArrowUp`, `ArrowDown`].includes(e.key) && e.preventDefault();
	});
var vKe = 16 / 9,
	yKe = Math.PI / 180,
	bKe = 180 / Math.PI;
function xKe(e, t) {
	if (!isFinite(t) || t <= 0 || t <= 1.7777777777777777) return e;
	let n = Math.tan((e / 2) * yKe);
	return 2 * Math.atan((n * vKe) / t) * bKe;
}
var SKe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketRespawn`;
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
	},
	CKe = 120 * 1e3,
	wKe = new Set([`eggwars`]);
function fZ(e) {
	return e != null && wKe.has(e);
}
var pZ = `Rejoin Match`;
function TKe() {
	try {
		let e = localStorage.getItem(pZ);
		if (!e) return null;
		let t = JSON.parse(e);
		return typeof t?.serverId != `string` ||
			typeof t?.category != `string` ||
			typeof t?.expiresAt != `number`
			? null
			: t;
	} catch {
		return null;
	}
}
function mZ(e) {
	try {
		e
			? localStorage.setItem(pZ, JSON.stringify(e))
			: localStorage.removeItem(pZ);
	} catch {}
}
var hZ = new (class {
	offer = TKe();
	lastLiveAt = 0;
	constructor() {
		hc(this, { lastLiveAt: !1 });
	}
	noteGamemode(e, t, n = Date.now()) {
		fZ(e) && t === Wh.SURVIVAL && (this.lastLiveAt = n);
	}
	noteLeft(e, t, n, r = Date.now()) {
		let i = n === Wh.SURVIVAL || r - this.lastLiveAt <= 12e3;
		(this.lastLiveAt = 0),
			!(!e || !fZ(t) || !i) &&
				((this.offer = { serverId: e, category: t, expiresAt: r + CKe }),
				mZ(this.offer));
	}
	current(e = Date.now()) {
		let t = this.offer;
		return t && e < t.expiresAt ? t : null;
	}
	clear() {
		this.offer && ((this.offer = null), mZ(null));
	}
})();
function gZ(e) {
	switch (e) {
		case `eggwars`:
			return `EggWars`;
		default:
			return `match`;
	}
}
var _Z = xt();
function EKe(e) {
	return {
		pos: e.pos.clone(),
		motion: e.motion.clone(),
		onGround: e.onGround,
		jumpTicks: e.jumpTicks ?? 0,
		fallDistance: e.fallDistance,
		inWater: e.inWater,
		inLava: e.inLava,
		inWeb: e.inWeb,
		inCloud: e.inCloud ?? !1,
		isCollidedHorizontally: e.isCollidedHorizontally,
		isCollidedVertically: e.isCollidedVertically,
	};
}
var DKe = new Set([
	`eggwars`,
	`skywars`,
	`kitpvp`,
	`pvp`,
	`eggheist`,
	`safari`,
]);
function vZ(e) {
	return e != null && DKe.has(e);
}
function yZ(e, t, n, r) {
	let i = e.width / 2,
		a = Math.floor(e.posX) >> 4,
		o = Math.floor(e.posZ) >> 4;
	for (let s of [n - i, n + i]) {
		let n = r ? Math.floor(t) >> 4 : Math.floor(s) >> 4,
			i = r ? Math.floor(s) >> 4 : Math.floor(t) >> 4;
		if (!(n === a && i === o) && !e.isLoaded(n, i)) return !1;
	}
	return !0;
}
function OKe(e, t, n, r) {
	let i = e.width / 2;
	return (
		e.isLoaded(Math.floor(e.posX) >> 4, Math.floor(e.posZ) >> 4) || (n = 0),
		t !== 0 && !yZ(e, e.posX + t + Math.sign(t) * i, e.posZ, !0) && (t = 0),
		r !== 0 && !yZ(e, e.posZ + r + Math.sign(r) * i, e.posX, !1) && (r = 0),
		{ x: t, y: n, z: r }
	);
}
var kKe = 200,
	AKe = 0.55,
	bZ = 1.5,
	jKe = class extends pg {
		flyToggleTimer = 0;
		sprintToggleTimer = 0;
		sprintingTicksLeft = 0;
		sprintKeyWasDown = !1;
		sprintToggled = !1;
		emoteMoveLatch = !1;
		endEmoteLocally(e = !1) {}
		currentInput = null;
		inputSequenceNumber = 0;
		pendingInputs = [];
		serverDistance = 0;
		lastServerAckId = 0;
		predictedStates = new Map();
		static loggedBuild = !1;
		sentInputThisTick = !1;
		renderOffset = new E();
		renderPos = new E();
		constructor() {
			let e = new eI();
			(e.uuid = ``), e.setUsername(``), super(e);
		}
		reset() {
			(this.inputSequenceNumber = 0),
				(this.pendingInputs = []),
				this.predictedStates.clear();
		}
		VAzREJTovTFwiVOLGLkuEu() {
			(this.pendingInputs = []), this.predictedStates.clear();
		}
		serverUsesInputMovement() {
			let e = $.serverInfo.serverCategory;
			return e == null || Se.includes(e);
		}
		serverUsesPosLookMovement() {
			let e = $.serverInfo.serverCategory;
			return (
				e == null ||
				!Se.includes(e) ||
				this.abilities.mayFly ||
				this.mode.isSpectator()
			);
		}
		isHungerFree() {
			return vZ($.serverInfo.serverCategory);
		}
		updatePlayerMoveState() {
			(this.sentInputThisTick = !1),
				(this.pFyGAwuiQx = 0),
				(this.EGuzgfDgrXt = 0);
			let e = Z.isSpectatingOtherPlayer(),
				t = DP,
				n = !e && (sZ(`d`) || sZ(`right`) || CB.direction.x > 0 || t.right),
				r = !e && (sZ(`a`) || sZ(`left`) || CB.direction.x < 0 || t.left),
				i = !e && (sZ(`w`) || sZ(`up`) || CB.direction.y > 0 || t.up),
				a = !e && (sZ(`s`) || sZ(`down`) || CB.direction.y < 0 || t.down),
				o = !e && (CB.jumping || sZ(`space`) || t.jump);
			if (this.emote !== 0) {
				let e = n || r || i || a || o;
				this.emoteMoveLatch
					? e
						? (n = r = i = a = o = !1)
						: (this.emoteMoveLatch = !1)
					: e && this.endEmoteLocally(!0);
			}
			if (
				!o &&
				i &&
				Q.isMobile &&
				T.autoJump.value &&
				this.onGround &&
				!this.abilities.flying
			) {
				let e = this.world.getCollidingBoundingBoxes(
						this,
						this.getEntityBoundingBox()
							.clone()
							.expandByVector(new E(0.15, -0.1, 0.15)),
					),
					t = this.world.getCollidingBoundingBoxes(
						this,
						this.getEntityBoundingBox()
							.clone()
							.translate(new E(0, 1, 0))
							.expandByVector(new E(0.15, -0.1, 0.15)),
					);
				e.length > 0 && t.length <= 0 && (o = !0);
			}
			(this.jumping = o),
				this.inputSequenceNumber++,
				(this.currentInput = new zH({
					sequenceNumber: this.inputSequenceNumber,
					left: r,
					right: n,
					up: i,
					down: a,
					yaw: this.yaw,
					pitch: this.pitch,
					jump: this.jumping,
					sneak: this.sneak,
					sprint: this.isSprinting(),
					pos: new lf({ x: this.pos.x, y: this.pos.y, z: this.pos.z }),
					ackId: this.lastServerAckId > 0 ? this.lastServerAckId : void 0,
					onGround: this.onGround,
					usingItem: this.isUsingItem() && !this.isRiding(),
				}));
			let s = this.serverUsesInputMovement();
			s &&
				(this.pendingInputs.push(this.currentInput),
				X.sendPacket(this.currentInput)),
				this.applyInput(this.currentInput),
				(this.sentInputThisTick = s);
		}
		vLXaPPZcElTFDRqIs() {
			if (
				this.sentInputThisTick &&
				(this.predictedStates.set(this.inputSequenceNumber, EKe(this)),
				this.predictedStates.size > kKe)
			) {
				let e = this.predictedStates.keys().next().value;
				e !== void 0 && this.predictedStates.delete(e);
			}
		}
		WNnHZGqjsFPZUEDF(e, t, n) {
			(this.renderOffset.x += e - this.pos.x),
				(this.renderOffset.y += t - this.pos.y),
				(this.renderOffset.z += n - this.pos.z);
			let r = this.renderOffset.length();
			r > bZ && this.renderOffset.multiplyScalar(bZ / r);
		}
		QgILaZnnsNAXYcrqZxQuRbr(e) {
			if (
				(e.ackId != null &&
					(e.ackId > this.lastServerAckId ||
						e.ackId < this.lastServerAckId - 256) &&
					(this.lastServerAckId = e.ackId),
				e.reset)
			) {
				let t = this.pos.x,
					n = this.pos.y,
					r = this.pos.z;
				this.setPosition(e.x, e.y, e.z),
					this.WNnHZGqjsFPZUEDF(t, n, r),
					this.motion.set(0, 0, 0),
					e.onGround != null && (this.onGround = e.onGround),
					(this.jumpTicks = 0),
					(this.fallDistance = 0),
					this.reset();
				return;
			}
			let t = e.lastProcessedInput ?? 0;
			for (let e of this.predictedStates.keys())
				if (e < t) this.predictedStates.delete(e);
				else break;
			this.pendingInputs = this.pendingInputs.filter(
				(e) => e.sequenceNumber > t,
			);
			let n = this.predictedStates.get(t);
			this.serverDistance = n
				? Math.hypot(e.x - n.pos.x, e.y - n.pos.y, e.z - n.pos.z)
				: 0;
		}
		setSprinting(e) {
			super.setSprinting(e), (this.sprintingTicksLeft = e ? 600 : 0);
		}
		isWallExempt() {
			return (
				this.mode.isSpectator() ||
				this.abilities.flying ||
				this.pos.y < 0 ||
				this.pos.y >= 256
			);
		}
		moveEntity(e, t, n) {
			if (!this.isWallExempt()) {
				let r = OKe(
					{
						posX: this.pos.x,
						posZ: this.pos.z,
						width: this.width,
						isLoaded: (e, t) => this.world.chunkProvider.isLoaded(e, t),
					},
					e,
					t,
					n,
				);
				r.x !== e && (this.motion.x = 0),
					r.y !== t && (this.motion.y = 0),
					r.z !== n && (this.motion.z = 0),
					(e = r.x),
					(t = r.y),
					(n = r.z);
			}
			super.moveEntity(e, t, n);
		}
		onLivingUpdate() {
			let e = this.pos.x >> 4,
				t = this.pos.z >> 4;
			($.info.inLoadedChunk =
				this.world.chunkProvider.isLoaded(e, t) ||
				this.pos.y < 0 ||
				this.pos.y >= 256),
				(this.noPhysics = this.mode.isSpectator()),
				this.mode.isSpectator() &&
					((this.abilities.flying = !0), (this.onGround = !1)),
				this.sprintingTicksLeft > 0 &&
					(--this.sprintingTicksLeft,
					this.sprintingTicksLeft == 0 && this.setSprinting(!1)),
				this.sprintToggleTimer > 0 && --this.sprintToggleTimer;
			let n = this.jumping,
				r = this.sneak,
				i = -0.8,
				a = this.EGuzgfDgrXt <= i;
			this.isUsingItem() &&
				!this.isRiding() &&
				this.isSprinting() &&
				this.setSprinting(!1),
				this.updatePlayerMoveState(),
				this.isUsingItem() && !this.isRiding() && (this.sprintToggleTimer = 0);
			let o = this.width * 0.35;
			this.umrxAHidgpMavNu(
				this.pos.x - o,
				this.getEntityBoundingBox().min.y + 0.5,
				this.pos.z + o,
			),
				this.umrxAHidgpMavNu(
					this.pos.x - o,
					this.getEntityBoundingBox().min.y + 0.5,
					this.pos.z - o,
				),
				this.umrxAHidgpMavNu(
					this.pos.x + o,
					this.getEntityBoundingBox().min.y + 0.5,
					this.pos.z - o,
				),
				this.umrxAHidgpMavNu(
					this.pos.x + o,
					this.getEntityBoundingBox().min.y + 0.5,
					this.pos.z + o,
				),
				this.vLXaPPZcElTFDRqIs();
			let s =
					this.getFoodStats().getFoodLevel() > 6 ||
					this.abilities.mayFly ||
					this.isHungerFree(),
				c = sZ(`shift`),
				l = c;
			T.toggleSprint.value &&
				(c &&
					!this.sprintKeyWasDown &&
					(this.sprintToggled = !this.sprintToggled),
				a && this.EGuzgfDgrXt > i && (this.sprintToggled = !1),
				(l = this.sprintToggled)),
				(this.sprintKeyWasDown = c);
			let u = l || CB.sprinting || DP.sprint;
			this.onGround &&
				!r &&
				!a &&
				this.EGuzgfDgrXt <= i &&
				!this.isSprinting() &&
				s &&
				!this.isUsingItem() &&
				(this.sprintToggleTimer <= 0 && !u
					? (this.sprintToggleTimer = 7)
					: this.setSprinting(!0)),
				!this.isSprinting() &&
					this.EGuzgfDgrXt <= i &&
					s &&
					!this.isUsingItem() &&
					u &&
					this.setSprinting(!0),
				this.isSprinting() &&
					(this.EGuzgfDgrXt > i || this.isCollidedHorizontally || !s) &&
					this.setSprinting(!1),
				this.flyToggleTimer > 0 && this.flyToggleTimer--,
				this.abilities.mayFly &&
					!this.mode.isSpectator() &&
					!n &&
					this.jumping &&
					(this.flyToggleTimer == 0
						? (this.flyToggleTimer = 7)
						: ((this.abilities.flying = !this.abilities.flying),
							(this.flyToggleTimer = 0))),
				this.abilities.flying &&
					((sZ(`space`) || CB.jumping || DP.jump) &&
						(this.motion.y += this.flySpeed * 3),
					this.sneak && (this.motion.y -= this.flySpeed * 3)),
				super.onLivingUpdate(),
				$.info.inLoadedChunk && Q.isMobile && CB.initialLoad && CB.onJoinGame(),
				this.abilities.flying &&
					this.onGround &&
					!this.mode.isSpectator() &&
					(this.abilities.flying = !1);
		}
		umrxAHidgpMavNu(e, t, n) {
			return this.noPhysics || $.serverInfo.serverCategory === `blockhunt`
				? !1
				: super.umrxAHidgpMavNu(e, t, n);
		}
		updateFallState(e, t, n, r) {
			this.inWater || this.ilzCjbqjQmjdMtvBZSl(),
				super.updateFallState(e, t, n, r);
		}
		xLjYfLlXkjQfcHBl() {
			Z.headInBlock = null;
			let e = I.fromVector(OP.WeAdpY),
				t = $.world.getBlockState(e),
				n = t.getBlock();
			n.setBlockBoundsBasedOnState($.world, e),
				n.isFullCube(t) &&
					((n.blocksMovement()
						? n.getCollisionBoundingBox($.world, e, t)
						: null
					)?.containsPoint(e.toVec3()) && (Z.headInBlock = n),
					(Z.lastHeadInBlock = n));
		}
		dacJyHwbHfzZkz() {
			let e = 1;
			this.abilities.flying && (e *= 1.1);
			let t = this.getEntityAttribute(Af.LsGnEkwZXokWp);
			if (
				((e *= (t.getAttributeValue() / this.abilities.nKPCjaLwDfvu() + 1) / 2),
				(isNaN(e) || !isFinite(e)) && (e = 1),
				this.isUsingItem() && this.FHCZqNmzuioa().getItem() == W.bow)
			) {
				let t = this.PWgiapTRXTyefRLgkkcx() / 20;
				t > 1 ? (t = 1) : (t *= t), (e *= 1 - t * 0.15);
			}
			return Math.min(e, 2);
		}
		fixedUpdate() {
			!$.inGame() ||
				this.getHealth() <= 0 ||
				$.info.awaitingRespawn ||
				(mJ.eZZoaQrCImopryYIMaZ(),
				this.DBBXNdruCcXliW(),
				this.onLivingUpdate(),
				this.xLjYfLlXkjQfcHBl(),
				this.renderOffset.multiplyScalar(AKe),
				this.renderOffset.lengthSq() < 1e-6 && this.renderOffset.set(0, 0, 0),
				this.renderPos.copy(this.pos).add(this.renderOffset),
				OP.fixedUpdate(this.renderPos),
				$.world
					.getPlayerById(this.id)
					?.setPositionAndRotation2(
						this.renderPos.x,
						this.renderPos.y,
						this.renderPos.z,
						this.yaw,
						this.pitch,
						1,
					));
		}
	},
	xZ = r({
		ClientEntityPlayer: () => RZ,
		SHADOW_ONLY_MATERIAL: () => LZ,
		default: () => Z,
	}),
	SZ = (function (e) {
		return (
			(e[(e.FIRST_PERSON = 0)] = `FIRST_PERSON`),
			(e[(e.THIRD_PERSON = 1)] = `THIRD_PERSON`),
			(e[(e.THIRD_PERSON_FRONT = 2)] = `THIRD_PERSON_FRONT`),
			e
		);
	})(SZ || {}),
	MKe = new E(),
	NKe = new E(),
	PKe = new E(),
	CZ = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0 },
	wZ = new E(),
	TZ = new E(),
	EZ = new wn(),
	DZ = new Wn(),
	OZ = new Vn(),
	FKe = new Vn(),
	IKe = new E(),
	LKe = new E(1, 1, 1),
	RKe = 30,
	zKe = 30,
	kZ = new E(),
	AZ = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0 },
	jZ = 3.2,
	BKe = 2.4,
	MZ = 0.5,
	VKe = 6,
	NZ = 4,
	PZ = new E(),
	FZ = new E(),
	IZ = new E(),
	HKe = new E(),
	LZ = new kn({ colorWrite: !1, depthWrite: !1 }),
	RZ = class e extends jKe {
		static Perspective = SZ;
		perspective = e.Perspective.FIRST_PERSON;
		deltaFov = Vw(0, 150);
		spectatingEntityId = null;
		spectateCamPos = new E();
		spectateCamYaw = 0;
		spectateCamPitch = 0;
		spectateCamAttached = !1;
		spectateStream = new gHe();
		spectateSavedHeldSlot = null;
		portalTint = new Sr(16391446);
		emoteCameraAutoSwitched = !1;
		deathCameraActive = !1;
		scriptCamPrevPerspective = null;
		deathPrevPerspective = 0;
		deathYaw = 0;
		deathCamPos = new E();
		deathCamFocus = new E();
		deathSpot = new E();
		selectBox;
		headInBlock;
		lastHeadInBlock;
		biome = `WIP`;
		lastReportedPos = new E();
		uVUHGzHPuPcyDQY;
		lastReportedPitch;
		serverSneakState;
		serverSprintState;
		serverPunchState;
		serverBlockState;
		serverFlyState;
		serverMoveStrafe;
		serverMoveForward;
		lastItemUseTime = 0;
		showDeathScreen;
		currentTile;
		prevInventory;
		prevDefencePoints = 0;
		game;
		positionUpdateTicks = 0;
		lastjump = 0;
		constructor() {
			super(),
				(this.itemInUse = null),
				(this.prevInventory = this.inventory.clone());
		}
		init(e, t) {
			(this.world = this.game.world),
				(this.socketId = e),
				(this.name = t.name),
				this.setGamemode(Wh.fromId(t.gamemode ?? `survival`)),
				this.profile.adoptWireCosmetics(t.cosmetics),
				(this.profile.rank = t.rank ?? ``),
				JR.update(!0),
				(this.abilities.flying = !1),
				this.respawn(),
				(this.effects = new HN(this.game.world, this)),
				(this.mesh = new PL(this)),
				(this.dimension = t.dimension ?? 0),
				(this.game.world.dimensionId = this.dimension);
		}
		sgksJvVftByWiFPqFZDp(e = !1) {
			if (!(this.openContainer instanceof Eh) && !e) return;
			let t = !1,
				n = !1;
			for (let e = 0; e < 4; e++) {
				let n = this.inventory.armor[e];
				n &&
					!n.equals(this.prevInventory.armor[e]) &&
					((this.prevInventory.armor[e] = n.clone()), (t = !0)),
					!n &&
						this.prevInventory.armor[e] &&
						((this.prevInventory.armor[e] = null), (t = !0));
			}
			for (let e = 0; e < 36; e++) {
				let t = this.inventory.main[e];
				t &&
					!t.equals(this.prevInventory.main[e]) &&
					((this.prevInventory.main[e] = t.clone()), (n = !0)),
					!t &&
						this.prevInventory.main[e] &&
						((this.prevInventory.main[e] = null), (n = !0));
			}
			let r = 0;
			for (let e of Z.inventory.armor)
				e && e.item instanceof Cf && (r += e.item.damageReduceAmount || 0);
			let i = this.world.getPlayerById(this.id);
			r !== this.prevDefencePoints &&
				((this.prevDefencePoints = r), (this.game.info.armor = r), (t = !0)),
				t && i?.mesh.updateArmor(),
				this.updateModGauge(),
				i?.mesh.renderHand(Z.getActiveItemStack()),
				i?.mesh.renderOffHand(Z.getOffhandItem()),
				i?.mesh.renderBackpack(Z.inventory.getExtraSlot(`curios:backpack`)),
				(t || n) && this.game.info.touchInventory();
		}
		updateModGauge() {
			let e = this.inventory.armor[1],
				t = e ? Bh(e.item) : null,
				n = t?.hud?.gauge,
				r = null;
			if (e && n) {
				let i = t?.stats?.[n.max ?? `capacity`] ?? 0,
					a = e.data?.[n.value ?? `fuel`];
				i > 0 &&
					(r = {
						value:
							typeof a == `number` && Number.isFinite(a)
								? Math.max(0, Math.min(a, i))
								: i,
						max: i,
						color: n.color ?? `yellow`,
						label: n.label ?? ``,
					});
			}
			let i = this.game.info.modGauge;
			(r == null && i == null) ||
				(r &&
					i &&
					r.value === i.value &&
					r.max === i.max &&
					r.color === i.color &&
					r.label === i.label) ||
				(this.game.info.modGauge = r);
		}
		setHealth(e) {
			let t = this.getHealth();
			super.setHealth(e),
				(this.game.info.health = e),
				this.showDeathScreen && e > 0
					? ((this.showDeathScreen = !1),
						(this.game.info.showDeathScreen = !1),
						this.endDeathCamera())
					: !this.showDeathScreen && e <= 0
						? ((this.showDeathScreen = !0),
							(this.game.info.showDeathScreen = !0),
							this.game.info.menus.close(`commandBlockEditor`),
							this.game.info.menus.close(`signEditor`),
							this.game.info.menus.close(`bookScreen`),
							EB(),
							Vt.death(),
							this.beginDeathCamera())
						: e > 0 && e < t && Vt.hurt(),
				this.zECRounuTYazcFVtECGc();
		}
		lowHealthPulse = null;
		static LOW_HEALTH = 6;
		zECRounuTYazcFVtECGc() {
			let t = this.getHealth(),
				n = t > 0 && t <= e.LOW_HEALTH;
			n && this.lowHealthPulse == null
				? (this.lowHealthPulse = setInterval(() => {
						let t = this.getHealth();
						if (!this.game.inGame() || t <= 0 || t > e.LOW_HEALTH) {
							this.zECRounuTYazcFVtECGc();
							return;
						}
						Vt.lowHealth();
					}, 1500))
				: !n &&
					this.lowHealthPulse != null &&
					(clearInterval(this.lowHealthPulse), (this.lowHealthPulse = null));
		}
		wmXNzrjblCMGwwMFgLJ(e) {
			e == 17 && (this.game.info.absorption = this.EBOQScuEAWIAxXupKCH());
		}
		setGamemode(e) {
			return (
				this.reset(),
				super.setGamemode(e),
				(this.game.info.gamemode = e),
				hZ.noteGamemode(this.game.serverInfo?.serverCategory, e),
				Z.toggleCameraPerspective(),
				!0
			);
		}
		zYNhxVseaRCElPbbX(e = !1) {
			(this.pos.x = (this.boundingBox.min.x + this.boundingBox.max.x) / 2),
				(this.pos.y = this.boundingBox.min.y),
				(this.pos.z = (this.boundingBox.min.z + this.boundingBox.max.z) / 2),
				e &&
					OP.camera.position.set(
						this.pos.x,
						this.pos.y + this.getEyeHeight(),
						this.pos.z,
					);
		}
		zLfOwCaXElAt() {
			if (this.selectBox) return;
			let e = new rr(new E(), new E(1, 1, 1));
			(this.selectBox = new Bee(e, new Sr(`white`))),
				(this.selectBox.name = `wireframe`),
				this.game.gameScene.scene.add(this.selectBox);
		}
		PhqCMqCKHmpgr() {
			return !0;
		}
		onFootstep(e) {
			qF(this, e, this.isSprinting());
		}
		onFallImpact(e, t) {
			JF(this, e, t);
		}
		respawn(e) {
			(!e || !e.notDeath) &&
				(this.setHealth(this.getMaxHealth()), this.BAWTAofSVUCufH()),
				this.game.world.getPlayerById(this.id)?.GLOHEbkSQZBIepFrqOOE();
		}
		sendRespawnPacket() {
			X.sendPacket(new SKe());
		}
		setPosition(e, t, n) {
			super.setPosition(e, t, n),
				this.zYNhxVseaRCElPbbX(!0),
				(this.fallDistance = 0);
		}
		DAEglSIgTOgtpYt() {
			let e = this.game.gameScene.camera,
				t;
			T.dynamicFOV.value
				? ((this.deltaFov.value = T.fov.value * this.dacJyHwbHfzZkz()),
					(t = this.deltaFov.value))
				: (t = T.fov.value);
			let n = Nie();
			n > 0 && (t = n),
				(t *= az.adsFovMul),
				(t = xKe(t, e.aspect)),
				e.fov !== t && ((e.fov = t), e.updateProjectionMatrix());
		}
		rBkaeCfQtSZAyOeLyIAKIZC(e) {}
		isSpectatingOtherPlayer() {
			return this.spectatingEntityId != null;
		}
		spectateTargetEntity() {
			return this.spectatingEntityId == null
				? null
				: this.game.world.getPlayerById(this.spectatingEntityId);
		}
		pushSpectateSample(e, t, n, r, i) {
			this.spectateStream.push(performance.now(), e, t, n, r, i);
		}
		startSpectating(t) {
			(this.spectatingEntityId = t),
				(this.spectateCamAttached = !1),
				this.spectateStream.clear(),
				uJ.begin(t),
				(this.spectateSavedHeldSlot ??= this.inventory.currentItem),
				(this.game.info.spectating = !0),
				(this.perspective = e.Perspective.FIRST_PERSON),
				this.toggleCameraPerspective();
		}
		stopSpectating() {
			this.spectatingEntityId != null &&
				((this.spectatingEntityId = null),
				(this.spectateCamAttached = !1),
				this.spectateStream.clear(),
				uJ.end(),
				(this.game.info.spectating = !1),
				this.spectateSavedHeldSlot != null &&
					((this.inventory.currentItem = this.spectateSavedHeldSlot),
					(this.game.info.selectedSlot = this.spectateSavedHeldSlot),
					(this.spectateSavedHeldSlot = null)),
				(OP.yawObject.rotation.y = OP.yaw),
				(OP.pitchObject.rotation.x = OP.pitch),
				this.toggleCameraPerspective());
		}
		reset() {
			super.reset(), this.stopSpectating(), this.endDeathCamera();
		}
		renderSpectateCamera(e) {
			if (this.spectatingEntityId == null) return !1;
			uJ.pump();
			let t = this.spectateTargetEntity();
			if (!t)
				return (this.spectateCamAttached = !1), this.spectateStream.clear(), !1;
			if (
				(this.spectateStream.sample(e * 1e3, AZ) ||
					((AZ.x = t.pos.x),
					(AZ.y = t.pos.y),
					(AZ.z = t.pos.z),
					(AZ.yaw = t.yaw),
					(AZ.pitch = t.pitch)),
				kZ.set(AZ.x, AZ.y + t.getEyeHeight(), AZ.z),
				!this.spectateCamAttached ||
					this.spectateCamPos.distanceToSquared(kZ) > 256)
			)
				this.spectateCamPos.copy(kZ),
					(this.spectateCamYaw = AZ.yaw),
					(this.spectateCamPitch = AZ.pitch),
					(this.spectateCamAttached = !0);
			else {
				let t = 1 - Math.exp(-e * RKe),
					n = 1 - Math.exp(-e * zKe);
				this.spectateCamPos.lerp(kZ, t),
					(this.spectateCamYaw += lJ(this.spectateCamYaw, AZ.yaw) * n),
					(this.spectateCamPitch += lJ(this.spectateCamPitch, AZ.pitch) * n);
			}
			return (
				OP.camera.position.copy(this.spectateCamPos),
				(OP.yawObject.rotation.y = this.spectateCamYaw),
				(OP.pitchObject.rotation.x = this.spectateCamPitch),
				!0
			);
		}
		beginDeathCamera() {
			if (this.spectatingEntityId != null) return;
			(this.deathCameraActive = !0), (this.deathYaw = OP.yaw);
			let e = OP.WeAdpY,
				t = Math.cos(OP.pitch);
			this.deathCamPos.copy(e),
				this.deathCamFocus.set(
					e.x - Math.sin(OP.yaw) * t * NZ,
					e.y + Math.sin(OP.pitch) * NZ,
					e.z - Math.cos(OP.yaw) * t * NZ,
				),
				this.deathSpot.set(this.pos.x, this.pos.y + MZ, this.pos.z),
				(this.deathPrevPerspective = this.perspective),
				(this.perspective = 0),
				this.toggleCameraPerspective();
		}
		endDeathCamera() {
			this.deathCameraActive &&
				((this.deathCameraActive = !1),
				(OP.yawObject.rotation.y = OP.yaw),
				(OP.pitchObject.rotation.x = OP.pitch),
				(this.perspective = this.deathPrevPerspective),
				this.toggleCameraPerspective());
		}
		renderDeathCamera(e) {
			if (this.spectatingEntityId != null) return;
			let t = ZP.getCorpsePosition(this.id);
			t ? PZ.set(t.x, t.y + MZ, t.z) : PZ.copy(this.deathSpot);
			let n = Math.sin(this.deathYaw),
				r = Math.cos(this.deathYaw);
			FZ.set(PZ.x + n * jZ, PZ.y + BKe, PZ.z + r * jZ), IZ.copy(FZ).sub(PZ);
			let i = IZ.length();
			if (i > 0.001) {
				IZ.multiplyScalar(1 / i);
				let e = Kf(
					PZ,
					HKe.copy(PZ).addScaledVector(IZ, i),
					!1,
					!0,
					!0,
					this.game.world,
				);
				if (e) {
					let t = Math.max(0.5, PZ.distanceTo(e.hitVec) - 0.3);
					FZ.copy(PZ).addScaledVector(IZ, t);
				}
			}
			let a = 1 - Math.exp(-e * VKe);
			this.deathCamFocus.lerp(PZ, a), this.deathCamPos.lerp(FZ, a);
			let o = this.deathCamFocus.x - this.deathCamPos.x,
				s = this.deathCamFocus.y - this.deathCamPos.y,
				c = this.deathCamFocus.z - this.deathCamPos.z,
				l = Math.hypot(o, c),
				u = Math.atan2(-o, -c),
				d = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, Math.atan2(s, l)));
			OP.camera.position.copy(this.deathCamPos),
				(OP.yawObject.rotation.y = u),
				(OP.pitchObject.rotation.x = d);
		}
		TeMYLoZtASBF(e) {
			if (
				(this.DAEglSIgTOgtpYt(),
				!this.renderSpectateCamera(e) &&
					(OP.update(), !this.renderScriptCamera()))
			) {
				if (
					(Math.abs(this.game.gameScene.camera.rotation.z) > 0.1
						? (this.game.gameScene.camera.rotation.z -=
								Math.sign(this.game.gameScene.camera.rotation.z) * e * 1.5)
						: (this.game.gameScene.camera.rotation.z = 0),
					this.isPlayerSleeping())
				) {
					let e = new I(this.pos.x, this.pos.y, this.pos.z),
						t = this.game.world.getBlockState(e);
					if (t.getBlock() instanceof Xm) {
						let e = t.getProp(`facing`).getHorizontalIndex();
						(OP.yawObject.rotation.y = (e * 90 * Math.PI) / 180 + Math.PI),
							(OP.pitchObject.rotation.x = 0);
					}
				} else if (this.perspective > 0) {
					let e = this.perspective == 1 ? 1 : -1;
					this.game.gameScene.camera.position.set(0, 0, 8 * e),
						this.game.gameScene.camera.getWorldPosition(MKe);
					let t = NKe;
					this.game.gameScene.camera.getWorldDirection(t), t.negate();
					let n = OP.WeAdpY,
						r = Kf(
							n,
							PKe.copy(OP.WeAdpY).add(t.multiplyScalar(8)),
							!1,
							!0,
							!0,
							this.game.world,
						);
					if (r) {
						let t = n.distanceTo(r.hitVec);
						(this.game.gameScene.camera.position.z = (t - 1) * e),
							(this.game.gameScene.camera.position.y = 0);
					}
				}
			}
		}
		renderScriptCamera() {
			let e = OP.WeAdpY;
			(CZ.x = e.x),
				(CZ.y = e.y),
				(CZ.z = e.z),
				(CZ.yaw = OP.yaw),
				(CZ.pitch = OP.pitch);
			let t = Fie(performance.now(), {
				eye: CZ,
				target: this.scriptCameraTarget(),
				clampToTerrain: (e, t) => {
					wZ.set(e.x, e.y, e.z), TZ.set(t.x, t.y, t.z);
					let n = Kf(wZ, TZ, !1, !0, !0, this.game.world);
					if (!n) return t;
					let r = wZ.distanceTo(TZ),
						i = Math.max(0.3, wZ.distanceTo(n.hitVec) - 0.3);
					return r > 0.001
						? TZ.sub(wZ)
								.multiplyScalar(i / r)
								.add(wZ)
						: t;
				},
			});
			if (!t)
				return (
					this.scriptCamPrevPerspective != null &&
						((this.perspective = this.scriptCamPrevPerspective),
						(this.scriptCamPrevPerspective = null),
						this.toggleCameraPerspective()),
					!1
				);
			this.scriptCamPrevPerspective ??
				((this.scriptCamPrevPerspective = this.perspective),
				(this.perspective = 1),
				this.toggleCameraPerspective());
			let n = this.game.gameScene.camera,
				r = n.parent;
			return (
				r && r.updateMatrixWorld(!0),
				EZ.set(t.pitch, t.yaw, 0, `YXZ`),
				DZ.setFromEuler(EZ),
				OZ.compose(TZ.set(t.x, t.y, t.z), DZ, LKe),
				r && OZ.premultiply(FKe.copy(r.matrixWorld).invert()),
				OZ.decompose(n.position, n.quaternion, IKe),
				!0
			);
		}
		scriptCameraTarget() {
			let e = Mie();
			if (!e || e === this.id) return null;
			let t = this.game.world.getEntityIncludingQueued(e);
			if (!t) return null;
			let n = t.mesh?.position ?? t.pos;
			return {
				x: n.x,
				y: n.y + t.getEyeHeight(),
				z: n.z,
				yaw: t.yaw,
				pitch: t.pitch,
			};
		}
		toggleCameraPerspective() {
			this.game.gameScene.camera.position.set(0, 0, 0),
				this.game.gameScene.camera.rotation.set(0, 0, 0);
			let e = this.game.world.getPlayerById(this.id);
			e != null &&
				((e.mesh.visible = !1),
				this.perspective == 1
					? (e.mesh.visible = !0)
					: this.perspective == 2 &&
						((this.game.gameScene.camera.rotation.y = Math.PI),
						(e.mesh.visible = !0)),
				(JR.currentActiveItem = null));
		}
		applyServerEmote(e) {
			if (e === 0) {
				this.endEmoteLocally();
				return;
			}
			(e === this.emote && CP(this.emote, this.emoteStartMs, Date.now())) ||
				this.beginEmoteLocally(e);
		}
		beginEmoteLocally(e) {
			(this.emote = e),
				(this.emoteStartMs = Date.now()),
				(this.emoteMoveLatch = !0),
				this.perspective === 0 &&
					!this.sleeping &&
					!this.isSpectatingOtherPlayer() &&
					this.getHealth() > 0 &&
					((this.emoteCameraAutoSwitched = !0),
					(this.perspective = 2),
					this.toggleCameraPerspective());
		}
		endEmoteLocally(e = !1) {
			let t = this.emote !== 0;
			(this.emote = 0),
				(this.emoteMoveLatch = !1),
				this.emoteCameraAutoSwitched &&
					((this.emoteCameraAutoSwitched = !1),
					this.perspective === 2 &&
						((this.perspective = 0), this.toggleCameraPerspective())),
				e && t && X.sendPacket(new IH({ text: `/emote stop` }));
		}
		tickLocalEmote() {
			this.emote !== 0 &&
				(this.punching || !CP(this.emote, this.emoteStartMs, Date.now())) &&
				this.endEmoteLocally();
		}
		iXbTAkJGyGIhLsDqzSmlBCL() {
			let e = 0;
			if (T.dynamicLighting.value && T.lighting.value !== `Classic`) {
				let t = this.CayvFXpYrMneWt();
				t > 0 && (e = EM + (1 - EM) * (t / 15));
			}
			aN(
				JR,
				this.world,
				this.pos.x,
				this.pos.y + this.getEyeHeight(),
				this.pos.z,
				e,
			);
		}
		CayvFXpYrMneWt() {
			return Math.max(
				JN(this.getActiveItemStack()?.item),
				JN(this.getOffhandItem()?.item),
			);
		}
		LWnfkGOglZgFiuBo() {
			let e = this.game.world.getPlayerById(this.id);
			if (!e?.mesh) return;
			let t = this.perspective === 0,
				n = T.shadowsEnabled() && this.hasDaylightSky(),
				r = t && n,
				i =
					this.game.serverInfo.serverCategory === `blockhunt` &&
					this.isPotionActive(gp.invisibility);
			(e.mesh.visible = (!t || n) && !i),
				e.mesh.traverse((e) => {
					let t = e.material;
					if (t)
						if (e.isMesh)
							(e.castShadow = !0),
								r
									? e.material !== LZ &&
										((e.__realMaterial = e.material), (e.material = LZ))
									: (e.__realMaterial &&=
											((e.material = e.__realMaterial), void 0));
						else {
							let e = (e) => {
								e.__origColorWrite === void 0 &&
									((e.__origColorWrite = e.colorWrite),
									(e.__origDepthWrite = e.depthWrite)),
									(e.colorWrite = r ? !1 : e.__origColorWrite),
									(e.depthWrite = r ? !1 : e.__origDepthWrite);
							};
							Array.isArray(t) ? t.forEach(e) : e(t);
						}
				});
		}
		nXVqEaeTDJFAKJpn() {
			(this.punching = (Date.now() - JR.lastPunch) / 120 < 1),
				(this.yaw = OP.yaw),
				(this.pitch = OP.pitch);
			let e = sZ(`ctrl`) && Tu.ControlLeft === `ctrl` && Q.isFullscreen();
			this.sneak =
				sZ(`alt`) ||
				e ||
				(sZ(`ctrl`) && Tu.ControlLeft != `ctrl`) ||
				CB.sneaking ||
				DP.sneak;
		}
		SYuBtgovipGTpNXEUFwxybJ() {
			if (!this.serverUsesPosLookMovement()) return;
			let e = this.pos.x - this.lastReportedPos.x,
				t = this.getEntityBoundingBox().min.y - this.lastReportedPos.y,
				n = this.pos.z - this.lastReportedPos.z,
				r = e * e + t * t + n * n > 9e-4,
				i =
					this.yaw - this.uVUHGzHPuPcyDQY !== 0 ||
					this.pitch - this.lastReportedPitch !== 0;
			if (
				!r &&
				!i &&
				this.onGround &&
				!this.isUsingItem() &&
				this.positionUpdateTicks < 20
			) {
				++this.positionUpdateTicks;
				return;
			}
			this.positionUpdateTicks = 0;
			let a = { onGround: this.onGround, gliding: this.isElytraFlying() };
			r &&
				((a.pos = {
					x: this.pos.x,
					y: this.getEntityBoundingBox().min.y,
					z: this.pos.z,
				}),
				(this.lastReportedPos.x = this.pos.x),
				(this.lastReportedPos.y = this.getEntityBoundingBox().min.y),
				(this.lastReportedPos.z = this.pos.z)),
				i &&
					((a.yaw = Z.yaw),
					(a.pitch = Z.pitch),
					(this.uVUHGzHPuPcyDQY = this.yaw),
					(this.lastReportedPitch = this.pitch)),
				X.sendPacket(new BH(a));
		}
		tmSJnyhYDaH() {
			let e = { id: Z.id, abilityChannels: [] },
				t = !1;
			Z.sneak !== Z.serverSneakState &&
				((Z.serverSneakState = Z.sneak), (e.sneak = Z.sneak), (t = !0)),
				Z.isSprinting() !== Z.serverSprintState &&
					((Z.serverSprintState = Z.isSprinting()),
					(e.sprinting = Z.isSprinting()),
					(t = !0)),
				Z.punching !== Z.serverPunchState &&
					((Z.serverPunchState = Z.punching),
					(e.punching = Z.punching),
					(t = !0)),
				Z.pFyGAwuiQx !== Z.serverMoveStrafe &&
					((Z.serverMoveStrafe = Z.pFyGAwuiQx),
					(e.pFyGAwuiQx = Z.pFyGAwuiQx),
					(t = !0)),
				Z.EGuzgfDgrXt !== Z.serverMoveForward &&
					((Z.serverMoveForward = Z.EGuzgfDgrXt),
					(e.EGuzgfDgrXt = Z.EGuzgfDgrXt),
					(t = !0)),
				t && X.sendPacket(new zw(e));
		}
		IFHKItazptGfX() {
			let e = {};
			Z.abilities.flying != Z.serverFlyState &&
				((Z.serverFlyState = Z.abilities.flying),
				(e.isFlying = Z.abilities.flying)),
				Object.keys(e).length && X.sendPacket(new RH(e));
		}
		GcdrCCTBbWBKWJwNqEizC() {
			this.SYuBtgovipGTpNXEUFwxybJ(), this.IFHKItazptGfX();
		}
		fixedUpdate() {
			super.fixedUpdate(),
				vJ.update(),
				this.scEmSvAtsbJDbOu(),
				this.isRiding()
					? this.serverUsesPosLookMovement() &&
						X.sendPacket(
							new BH({
								pos: { x: this.pos.x, y: this.pos.y, z: this.pos.z },
								yaw: this.yaw,
								pitch: this.pitch,
								onGround: this.onGround,
							}),
						)
					: this.GcdrCCTBbWBKWJwNqEizC(),
				this.tmSJnyhYDaH(),
				this.tickLocalEmote(),
				this.effects.update(this.perspective !== e.Perspective.FIRST_PERSON);
			let t = I.fromVector(this.pos),
				n = this.world.getBlock(t),
				r = n instanceof qpe,
				i = n instanceof Gy;
			r || i
				? (i
						? this.portalTint.setRGB(0.35, 0.65, 1)
						: this.portalTint.setRGB(0.98, 0.12, 0.09),
					this.timeInPortal++,
					this.timeInPortal === 1
						? Vt.light()
						: this.timeInPortal === 40
							? Vt.medium()
							: this.timeInPortal === 80 && Vt.heavy())
				: (this.timeInPortal = Math.max(0, this.timeInPortal - 8));
		}
		tAfYQisWrsUy() {
			this.ridingEntity != null &&
				(this.motion.set(0, 0, 0),
				(this.fallDistance = 0),
				this.ridingEntity.fwAkKQSQNgwbmLMmnZR(),
				OP.fixedUpdate(this.pos),
				this.xLjYfLlXkjQfcHBl(),
				this.game.world
					.getPlayerById(this.id)
					?.setPositionAndRotation2(
						this.pos.x,
						this.pos.y,
						this.pos.z,
						this.yaw,
						this.pitch,
						1,
					));
		}
		VmgVUrSYnlQMKxEk(e) {
			let t = this.pFyGAwuiQx,
				n = this.EGuzgfDgrXt,
				r = t * t + n * n;
			if (r >= 1e-4) {
				(r = Math.sqrt(r)), r < 1 && (r = 1), (r = 1 / r), (t *= r), (n *= r);
				let i = Math.cos(this.yaw) * e,
					a = -Math.sin(this.yaw) * e;
				return new E(t * i - n * a, 0, n * i + t * a);
			}
			return new E(0, 0, 0);
		}
		fXMsURxOlhfY(e) {
			if (this.getHealth() <= 0) {
				this.deathCameraActive && this.renderDeathCamera(e);
				return;
			}
			vJ.render(),
				AM.update(),
				kM.update(),
				JR.update(),
				this.iXbTAkJGyGIhLsDqzSmlBCL(),
				this.TeMYLoZtASBF(e),
				this.nXVqEaeTDJFAKJpn(),
				this.wTMDIdZRwUVFOcHbPrkeqL(),
				this.sgksJvVftByWiFPqFZDp(),
				this.LWnfkGOglZgFiuBo();
		}
		soundCtx = void 0;
		soundFramesSinceSend = 0;
		soundX = NaN;
		soundY = NaN;
		soundZ = NaN;
		soundYaw = NaN;
		wTMDIdZRwUVFOcHbPrkeqL() {
			let e = OP.WeAdpY,
				t = _Z.Howler.ctx,
				n = t !== this.soundCtx || ++this.soundFramesSinceSend >= 60,
				r = OP.yaw;
			(!n &&
				e.x === this.soundX &&
				e.y === this.soundY &&
				e.z === this.soundZ &&
				r === this.soundYaw) ||
				((this.soundCtx = t),
				(this.soundFramesSinceSend = 0),
				(this.soundX = e.x),
				(this.soundY = e.y),
				(this.soundZ = e.z),
				(this.soundYaw = r),
				isFinite(e.x) &&
					isFinite(e.y) &&
					isFinite(e.z) &&
					_Z.Howler.pos(e.x, e.y, e.z),
				_Z.Howler.orientation(
					-Math.cos(OP.yaw),
					0,
					-Math.sin(OP.yaw),
					0,
					1,
					0,
				));
		}
		ozXtBGKQa() {
			return OP.WeAdpY;
		}
		attackEntityFrom(e, t) {
			if (e === hg.FALL && this.mode.isSurvival() && this.getHealth() > 0) {
				let n = this.DnXVJFmJLWEjrnAgcOkCKoHYyUJMZ(e, t);
				n = Math.max(0, n - this.EBOQScuEAWIAxXupKCH());
				let r = this.getHealth() - n;
				n > 0 && r > 0 && this.setHealth(r);
			}
			return !1;
		}
		openEditSign(e) {
			(this.currentTile = e), this.game.info.menus.open(`signEditor`, e.pos);
		}
		openBook(e, t) {
			this.game.info.menus.open(`bookScreen`, {
				slot: this.inventory.currentItem,
				writable: t,
			});
		}
		displayGUIChest(e) {
			let t = e.createContainer === void 0 ? `container` : e.getGuiID();
			t === `chest`
				? dY.displayGuiScreen(new gY(this.inventory, e))
				: t === `furnace`
					? dY.displayGuiScreen(new MWe(this.inventory, e))
					: t === `dispenser`
						? dY.displayGuiScreen(new _Y(this.inventory, e))
						: t === `dropper`
							? dY.displayGuiScreen(new AWe(this.inventory, e))
							: t === `hopper`
								? dY.displayGuiScreen(new NWe(this.inventory, e))
								: t === `brewing_stand`
									? dY.displayGuiScreen(new OWe(this.inventory, e))
									: t === `script_machine`
										? dY.displayGuiScreen(new VWe(this.inventory, e))
										: dY.displayGuiScreen(new gY(this.inventory, e));
		}
		nxEPTPKquKJrl(e) {
			dY.displayGuiScreen(new FWe(e));
		}
		displayVillagerTradeGui(e, t = `Villager`) {
			dY.displayGuiScreen(new TY(this.inventory, e, this.world, t));
		}
		displayGui(e) {
			let t = e.getGuiID();
			t === `workbench`
				? dY.displayGuiScreen(new kWe(this.inventory, this.world))
				: t === `enchanting_table`
					? dY.displayGuiScreen(new jWe(this.inventory, this.world, e))
					: t === `anvil` &&
						dY.displayGuiScreen(new EWe(this.inventory, this.world, e));
		}
		closeScreen() {
			X.sendPacket(new NH({ windowId: this.openContainer.windowId })),
				this.BZqFKOarjPzDmDsBkGJPwxA(),
				this.nJJfEZvqqbiMYs();
		}
		nJJfEZvqqbiMYs() {
			this.game && this.game.info.touchInventory();
		}
		BZqFKOarjPzDmDsBkGJPwxA() {
			this.inventory.setItemStack(null),
				this.game &&
					((this.game.info.machineGui = null),
					(this.game.info.machineProgress = 0),
					(this.game.info.machineFuel = 0)),
				super.closeScreen(),
				dY.displayGuiScreen(null);
		}
		setItemInUse(e, t) {
			(this.lastItemUseTime = performance.now()), super.setItemInUse(e, t);
		}
		VRgbQlZYmtfqE(e) {
			this.game.gameScene.effectRenderer.emitParticleAtEntity(
				this.game.world,
				e,
				L.CRIT,
			);
		}
		mcwJMKyEfPsMxPxCHdBZD(e) {
			this.game.gameScene.effectRenderer.emitParticleAtEntity(
				this.game.world,
				e,
				L.CRIT_MAGIC,
			),
				Vt.strong();
		}
		xpInitialized = !1;
		ymyiVZjJXq(e, t, n) {
			let r = this.experienceLevel;
			(this.experience = e),
				(this.experienceTotal = t),
				(this.experienceLevel = n),
				this.xpInitialized && n > r && Vt.levelUp(),
				(this.xpInitialized = !0);
		}
		openShop() {
			X.sendPacket(new JH({}));
		}
		ftJipWYQOWTuwxvfCQuC(e) {
			if (this.game.serverInfo.serverCategory === `creative`) return;
			let t = e.getPosition(),
				n = this.world.getTileEntity(t);
			n && (this.currentTile = n),
				this.game.info.menus.open(`commandBlockEditor`, t);
		}
		QkHIUCWQVFdPos() {
			for (let e of this.world.playersIterator())
				if (e.id === this.id) return e.mesh;
		}
	},
	Z = new RZ(),
	UKe = 0.3,
	WKe = 128,
	zZ = new Map();
function GKe(e) {
	let t = Y.spritesheetPixels;
	if (!t) return null;
	let n = eN(e);
	if (n.size <= 0) return null;
	let r = Y.atlasTilePx,
		i = Y.atlasWidth,
		a = Math.round(n.x * r),
		o = Math.round(n.y * r),
		s = 0,
		c = 0,
		l = 0,
		u = 0;
	for (let e = 0; e < r; e++) {
		let n = ((o + e) * i + a) * 4;
		for (let e = 0; e < r; e++) {
			let r = n + e * 4;
			t[r + 3] < WKe || ((s += t[r]), (c += t[r + 1]), (l += t[r + 2]), u++);
		}
	}
	return u === 0
		? { r: 0, g: 0, b: 0, coverage: 0 }
		: { r: s / u, g: c / u, b: l / u, coverage: u / (r * r) };
}
function KKe(e) {
	let t = e.block,
		n;
	try {
		n = t.getModelCached(e).faces;
	} catch {
		return null;
	}
	if (!Array.isArray(n) || n.length === 0) return null;
	let r = -1;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (t.texture && t.dir && t.dir[1] > 0.7) {
			r = e;
			break;
		}
	}
	if (r < 0) {
		for (let e = 0; e < n.length; e++)
			if (n[e].texture) {
				r = e;
				break;
			}
	}
	if (r < 0) return null;
	let i = GKe(n[r].texture);
	if (!i) return null;
	if (i.coverage < UKe) return 0;
	let { r: a, g: o, b: s } = i;
	try {
		let n = t.colorMultiplier(e, void 0, r);
		n &&
			(n.r !== 255 || n.g !== 255 || n.b !== 255) &&
			((a = (a * n.r) / 255), (o = (o * n.g) / 255), (s = (s * n.b) / 255));
	} catch {}
	let c = (Math.round(a) << 16) | (Math.round(o) << 8) | Math.round(s);
	return c === 0 ? 1 : c;
}
function qKe(e) {
	let t = e.block;
	if (t.isAir()) return 0;
	let n = zZ.get(e.id);
	if (n !== void 0) return n;
	if (!Y.spritesheetPixels) return t.getMaterial().materialMapColor;
	let r = KKe(e) ?? t.getMaterial().materialMapColor;
	return zZ.set(e.id, r), r;
}
function JKe() {
	zZ.clear();
}
function YKe(e) {
	return new Worker(`/assets/atlasBuildWorker-CMXgKmEw.js`, {
		type: `module`,
		name: e?.name,
	});
}
var XKe = 64,
	BZ = null;
function ZKe() {
	if (BZ != null) return BZ;
	let e = 4096;
	try {
		let t =
			document.createElement(`canvas`).getContext(`webgl2`) ||
			document.createElement(`canvas`).getContext(`webgl`);
		t && (e = t.getParameter(t.MAX_TEXTURE_SIZE));
	} catch {}
	return (BZ = e), e;
}
function QKe() {
	let e = Math.max(CR, wR);
	return Math.max(1, Math.min(Math.floor(ZKe() / e), XKe / 16));
}
async function $Ke(e) {
	return createImageBitmap(new Blob([e.slice()], { type: `image/png` }));
}
async function VZ(e) {
	let t = new Map(),
		n = [];
	return (
		await Promise.all(
			[...e].map(async ([e, r]) => {
				if (TR()[`${e}.png`])
					try {
						let i = await $Ke(r);
						t.set(e, i), n.push({ name: e, width: i.width });
					} catch {}
			}),
		),
		{ bitmaps: t, sizes: n }
	);
}
function HZ(e) {
	let t = qPe(e),
		n = t / 16,
		r = QKe();
	return (
		n > r &&
			(S.warn(
				`Texture pack is ${t}px; capping to ${r * 16}px for this device.`,
			),
			(n = r)),
		{ scale: n, resolution: n * 16 }
	);
}
async function eqe(e, t) {
	let { bitmaps: n, sizes: r } = await VZ(e),
		{ scale: i, resolution: a } = HZ(r),
		o = document.createElement(`canvas`);
	(o.width = CR * i), (o.height = wR * i);
	let s = o.getContext(`2d`);
	if (!s) throw Error(`could not create 2d context for atlas build`);
	JPe(s, n, t, i);
	for (let e of n.values()) e.close();
	return { canvas: o, resolution: a };
}
function tqe(e, t, n) {
	return new Promise((r, i) => {
		let a = new YKe();
		(a.onmessage = ({ data: e }) => {
			a.terminate(),
				e?.error
					? i(Error(e.error))
					: e?.blob
						? r(e.blob)
						: i(Error(`atlas worker returned no blob`));
		}),
			(a.onerror = (e) => {
				a.terminate(), i(Error(e.message || `atlas worker error`));
			});
		let o = [t, ...e.values()];
		a.postMessage(
			{
				bitmaps: e,
				fallbackBitmap: t,
				scale: n,
				width: CR * n,
				height: wR * n,
			},
			o,
		);
	});
}
async function nqe(e, t) {
	if ($P && typeof Worker < `u`)
		try {
			let { bitmaps: n, sizes: r } = await VZ(e),
				{ scale: i, resolution: a } = HZ(r);
			return {
				blob: await tqe(n, await createImageBitmap(t), i),
				resolution: a,
			};
		} catch (e) {
			S.warn(
				`Off-thread atlas build failed; falling back to the main thread.`,
				e,
			);
		}
	let { canvas: n, resolution: r } = await eqe(e, t);
	return { blob: await rqe(n), resolution: r };
}
function rqe(e) {
	return new Promise((t, n) => {
		e.toBlob(
			(e) => (e ? t(e) : n(Error(`failed to encode atlas`))),
			`image/png`,
		);
	});
}
var iqe = 128,
	aqe = 64,
	oqe = 64;
function UZ(e, t, n, r, i) {
	return {
		down: [e + i, t, n, i],
		up: [e + i + n, t, n, i],
		west: [e, t + i, i, r],
		north: [e + i, t + i, n, r],
		east: [e + i + n, t + i, i, r],
		south: [e + i + n + i, t + i, n, r],
	};
}
var sqe = [
		{ v: 0, H: 5, D: 14, fullW: 30, halfW: 15 },
		{ v: 19, H: 10, D: 14, fullW: 30, halfW: 15 },
		{ v: 0, H: 4, D: 1, fullW: 2, halfW: 1 },
	],
	cqe = [`down`, `up`, `north`, `south`];
function WZ(e) {
	return createImageBitmap(new Blob([e.slice()], { type: `image/png` }));
}
function lqe(e) {
	return new Promise((t, n) => {
		e.toBlob((e) => {
			if (!e) return n(Error(`failed to encode composited normal_double`));
			e.arrayBuffer().then((e) => t(new Uint8Array(e)), n);
		}, `image/png`);
	});
}
async function uqe(e, t) {
	let [n, r] = await Promise.all([WZ(e), WZ(t)]);
	try {
		let e = Math.max(1, Math.round(n.width / oqe)),
			t = document.createElement(`canvas`);
		(t.width = iqe * e), (t.height = aqe * e);
		let i = t.getContext(`2d`);
		if (!i) throw Error(`could not create 2d context for chest composite`);
		i.imageSmoothingEnabled = !1;
		for (let t of sqe) {
			let a = UZ(0, t.v, t.fullW, t.H, t.D),
				o = UZ(0, t.v, t.halfW, t.H, t.D);
			for (let s of cqe) {
				let c = s === `south` ? n : r,
					l = s === `south` ? r : n,
					[u, d] = a[s],
					[f, p, , m] = o[s];
				i.drawImage(
					c,
					f * e,
					p * e,
					t.halfW * e,
					m * e,
					u * e,
					d * e,
					t.halfW * e,
					m * e,
				),
					i.drawImage(
						l,
						f * e,
						p * e,
						t.halfW * e,
						m * e,
						(u + t.halfW) * e,
						d * e,
						t.halfW * e,
						m * e,
					);
			}
			let [s, c, , l] = a.west,
				[u, d] = o.west;
			i.drawImage(
				r,
				u * e,
				d * e,
				t.D * e,
				l * e,
				s * e,
				c * e,
				t.D * e,
				l * e,
			);
			let [f, p, , m] = a.east,
				[h, g] = o.east;
			i.drawImage(
				n,
				h * e,
				g * e,
				t.D * e,
				m * e,
				f * e,
				p * e,
				t.D * e,
				m * e,
			);
		}
		return await lqe(t);
	} finally {
		n.close(), r.close();
	}
}
var dqe = 101010256,
	fqe = 33639248,
	pqe = 65535;
function mqe(e) {
	let t = e.byteLength,
		n = Math.max(0, t - pqe - 22);
	for (let r = t - 22; r >= n; r--) if (e.getUint32(r, !0) === dqe) return r;
	throw Error(`not a valid zip file (no end-of-central-directory record)`);
}
function hqe(e) {
	let t = new Uint8Array(e),
		n = new DataView(e),
		r = mqe(n),
		i = n.getUint16(r + 10, !0),
		a = n.getUint32(r + 16, !0),
		o = new Map(),
		s = new TextDecoder();
	for (let e = 0; e < i && n.getUint32(a, !0) === fqe; e++) {
		let e = n.getUint16(a + 10, !0),
			r = n.getUint32(a + 20, !0),
			i = n.getUint16(a + 28, !0),
			c = n.getUint16(a + 30, !0),
			l = n.getUint16(a + 32, !0),
			u = n.getUint32(a + 42, !0),
			d = s.decode(t.subarray(a + 46, a + 46 + i));
		if (((a += 46 + i + c + l), d.endsWith(`/`))) continue;
		let f = n.getUint16(u + 26, !0),
			p = n.getUint16(u + 28, !0),
			m = u + 30 + f + p,
			h = t.subarray(m, m + r),
			g;
		if (e === 0) g = h;
		else if (e === 8) g = XVe(h);
		else throw Error(`unsupported zip compression method ${e} for "${d}"`);
		o.set(d, g);
	}
	return o;
}
var gqe = new Set([`orange`]),
	GZ = null;
function KZ() {
	if (GZ == null) {
		let e = Object.keys(GM());
		if (e.length === 0) return [];
		GZ = e.map((e) => e.replace(/\.png$/i, ``)).filter((e) => !gqe.has(e));
	}
	return GZ;
}
var qZ = lL.flatMap((e) => uL.map((t) => pL(e, t))),
	JZ = mL.map((e) => hL(e.folder, e.name)),
	_qe = {
		grass: [`short_grass`],
		grass_path_side: [`dirt_path_side`],
		grass_path_top: [`dirt_path_top`],
		muck_side: [`mycelium_side`],
		muck_top: [`mycelium_top`],
	};
function YZ(e) {
	let t = [];
	for (let n of e.keys()) {
		let e = n.toLowerCase();
		if (!e.endsWith(`.png`)) continue;
		let r = e.match(/(?:^|\/)assets\/minecraft\/textures\/(.+)\.png$/);
		r && t.push({ rel: r[1], path: n });
	}
	return t;
}
function vqe(e) {
	let t = e.split(`/`)[0].toLowerCase();
	return t === `block` || t === `blocks`
		? 0
		: t === `item` || t === `items`
			? 1
			: 2;
}
function yqe(e) {
	let t = YZ(e),
		n = new Map();
	for (let r of KZ()) {
		let i = r.toLowerCase(),
			a = [i, ...(_qe[i] ?? [])],
			o = null,
			s = 2 ** 53 - 1;
		for (let e of t) {
			if (!a.some((t) => e.rel === t || e.rel.endsWith(`/` + t))) continue;
			let t = vqe(e.rel);
			t < s && ((s = t), (o = e));
		}
		if (o) {
			let t = e.get(o.path);
			t && n.set(r, t);
		}
	}
	return n;
}
function bqe(e) {
	let t = new Map();
	for (let { rel: n, path: r } of YZ(e)) t.has(n) || t.set(n, r);
	let n = (e, t) =>
			t === 1
				? [`entity/equipment/humanoid/${e}`, `models/armor/${e}_layer_1`]
				: [
						`entity/equipment/humanoid_leggings/${e}`,
						`models/armor/${e}_layer_2`,
					],
		r = new Map();
	for (let i of lL)
		for (let a of uL) {
			let o = n(i, a)
					.map((e) => t.get(e))
					.find(Boolean),
				s = o ? e.get(o) : void 0;
			s && r.set(pL(i, a), s);
		}
	return r;
}
function xqe(e) {
	let t = new Map();
	for (let { rel: n, path: r } of YZ(e)) t.has(n) || t.set(n, r);
	let n = new Map();
	for (let r of mL) {
		let i = [
				`entity/${r.folder}/${r.name}`,
				...(r.src ?? []).map((e) => `entity/${e}`),
			]
				.map((e) => t.get(e))
				.find(Boolean),
			a = i ? e.get(i) : void 0;
		a && n.set(hL(r.folder, r.name), a);
	}
	return n;
}
function Sqe(e) {
	let t = new Map();
	for (let { rel: n, path: r } of YZ(e)) t.has(n) || t.set(n, r);
	let n = t.get(`entity/chest/normal_left`),
		r = t.get(`entity/chest/normal_right`);
	if (!n || !r) return null;
	let i = e.get(n),
		a = e.get(r);
	return i && a ? { left: i, right: a } : null;
}
var Cqe = {
	farmer: [`farmer`],
	librarian: [`librarian`, `cartographer`],
	priest: [`cleric`],
	smith: [`armorer`, `weaponsmith`, `toolsmith`],
	butcher: [`butcher`, `leatherworker`],
};
function wqe(e) {
	let t = new Map();
	for (let { rel: n, path: r } of YZ(e)) t.has(n) || t.set(n, r);
	let n = t.get(`entity/villager/villager`),
		r = n ? e.get(n) : void 0;
	if (!r) return null;
	let i = new Map();
	for (let [n, r] of Object.entries(Cqe)) {
		if (t.has(`entity/villager/${n}`)) continue;
		let a = r
				.map((e) => t.get(`entity/villager/profession/${e}`))
				.find(Boolean),
			o = a ? e.get(a) : void 0;
		o && i.set(n, o);
	}
	if (i.size === 0) return null;
	let a = t.get(`entity/villager/type/plains`);
	return { base: r, biomeType: a ? e.get(a) : void 0, overlays: i };
}
function Tqe(e, t) {
	let n = new Set([...t.overlays.keys()].map((e) => hL(`villager`, e)));
	return e.filter((e) => !n.has(e));
}
function Eqe(e) {
	let t = e.get(`pack.mcmeta`) ?? XZ(e, `/pack.mcmeta`);
	if (t)
		try {
			let e = JSON.parse(new TextDecoder().decode(t))?.pack?.description;
			if (typeof e == `string`) return e;
		} catch {}
}
function XZ(e, t) {
	for (let [n, r] of e) if (n.endsWith(t)) return r;
}
function Dqe(e) {
	let t = hqe(e),
		n = yqe(t),
		r = bqe(t),
		i = xqe(t),
		a = i.has(`chest/normal_double`) ? null : Sqe(t),
		o = wqe(t);
	if (n.size === 0 && r.size === 0 && i.size === 0 && !a && !o)
		throw Error(
			`no usable textures found — expected assets/minecraft/textures/<block|item|...>/*.png`,
		);
	let s = Oqe(n, r, i);
	return (
		a &&
			(s.entities.missing = s.entities.missing.filter(
				(e) => e !== `chest/normal_double`,
			)),
		o && (s.entities.missing = Tqe(s.entities.missing, o)),
		{
			textures: n,
			armor: r,
			entities: i,
			chestDoubleHalves: a ?? void 0,
			villagerProfessions: o ?? void 0,
			coverage: s,
			description: Eqe(t),
			icon: t.get(`pack.png`) ?? XZ(t, `/pack.png`),
		}
	);
}
function Oqe(e, t, n) {
	let r = (e, t) => e.filter((e) => !t.has(e)).sort();
	return {
		textures: { total: KZ().length, missing: r(KZ(), e) },
		armor: { total: qZ.length, missing: r(qZ, t) },
		entities: { total: JZ.length, missing: r(JZ, n) },
	};
}
function kqe(e) {
	return createImageBitmap(new Blob([e.slice()], { type: `image/png` }));
}
function Aqe(e) {
	return new Promise((t, n) => {
		e.toBlob((e) => {
			if (!e)
				return n(Error(`failed to encode composited villager profession`));
			e.arrayBuffer().then((e) => t(new Uint8Array(e)), n);
		}, `image/png`);
	});
}
async function jqe(e, t, n) {
	let r = [e, n, t].filter((e) => e != null),
		i = await Promise.all(r.map(kqe));
	try {
		let e = Math.max(...i.map((e) => Math.max(e.width, e.height))),
			t = document.createElement(`canvas`);
		(t.width = e), (t.height = e);
		let n = t.getContext(`2d`);
		if (!n) throw Error(`could not create 2d context for villager composite`);
		n.imageSmoothingEnabled = !1;
		for (let t of i) n.drawImage(t, 0, 0, e, e);
		return await Aqe(t);
	} finally {
		for (let e of i) e.close();
	}
}
var ZZ = It[we].atlasImage,
	Mqe = class {
		packs = new Map();
		activeId = we;
		epoch = 0;
		activeBlobUrl = null;
		activeArmorBlobUrls = [];
		activeEntityBlobUrls = [];
		defaultImage = null;
		defaultsReady = Promise.resolve();
		userUuid = null;
		suppressOptionChange = !1;
		applying = !1;
		pending = null;
		constructor() {
			for (let e of Object.values(It)) this.packs.set(e.id, e);
			pc(this, { epoch: Jo, bumpEpoch: Vs });
		}
		listPacks() {
			let e = { builtin: 0, default: 1, user: 2 };
			return [...this.packs.values()].sort(
				(t, n) => e[t.source] - e[n.source] || t.name.localeCompare(n.name),
			);
		}
		getPack(e) {
			return (e && this.packs.get(e)) || Ae(`default`);
		}
		init() {
			let e = this.packs.get(T.texturePack.value);
			e && e.source === `builtin`
				? ((Y.atlasUrl = e.atlasImage ?? ZZ), (this.activeId = e.id))
				: ((Y.atlasUrl = ZZ), (this.activeId = we)),
				T.texturePack.onChange((e) => {
					this.suppressOptionChange || this.applyPack(e);
				}),
				(this.defaultsReady = this.refreshDefaultPacks());
		}
		async reconcileInitialLoad() {
			Y.atlasFellBackToDefault &&
				(S.warn(`Selected texture pack failed to load; using "${we}".`),
				this.clearActiveBlobUrl(),
				(this.activeId = we),
				this.setOption(we)),
				await this.defaultsReady,
				await this.applySelectedIfReady(),
				this.bumpEpoch();
		}
		async refreshDefaultPacks() {
			try {
				let e = await fetch(FNe);
				if (!e.ok) return;
				let t = await e.json();
				if (!Array.isArray(t)) return;
				for (let e of t)
					this.packs.get(e.id)?.source !== `builtin` &&
						this.packs.set(
							e.id,
							this.remoteMeta(e, `default`, INe(e.id, e.version)),
						);
				this.bumpEpoch();
			} catch {}
		}
		async refreshUserPacks(e) {
			this.userUuid = e;
			try {
				let t = await We.userRequest(`/accounts/texture_pack/list`, {});
				for (let [e, t] of this.packs)
					t.source === `user` && this.packs.delete(e);
				for (let n of t.packs)
					this.packs.set(
						n.id,
						this.remoteMeta(n, `user`, xL(e, n.id, n.version)),
					);
				this.bumpEpoch(), await this.applySelectedIfReady();
			} catch {}
		}
		async applyPack(e, t = !1) {
			let n = this.getPack(e);
			if (!(n.id === this.activeId && !t)) {
				if (this.applying) {
					this.pending = n.id;
					return;
				}
				this.applying = !0;
				try {
					await this.loadAndSwap(n);
				} finally {
					this.applying = !1;
					let e = this.pending;
					(this.pending = null), e && e !== this.activeId && this.applyPack(e);
				}
			}
		}
		async importResourcePack(e, t) {
			let n = Dqe(await e.arrayBuffer());
			if (n.chestDoubleHalves)
				try {
					n.entities.set(
						`chest/normal_double`,
						await uqe(n.chestDoubleHalves.left, n.chestDoubleHalves.right),
					);
				} catch (e) {
					S.warn(
						`Failed to stitch split chest textures into normal_double.`,
						e,
					);
				}
			if (n.villagerProfessions) {
				let { base: e, biomeType: t, overlays: r } = n.villagerProfessions;
				for (let [i, a] of r)
					try {
						n.entities.set(hL(`villager`, i), await jqe(e, a, t));
					} catch (e) {
						S.warn(
							`Failed to composite the "${i}" villager profession texture.`,
							e,
						);
					}
			}
			let { blob: r, resolution: i } = await nqe(
				n.textures,
				await this.getDefaultImage(),
			);
			if (r.size > 25165824)
				throw Error(
					`That pack builds an atlas that's too large to upload — try a smaller pack.`,
				);
			let a = PNe(e.name, n.description),
				o = await We.userRequest(`/accounts/texture_pack/upload`, {
					name: a,
					resolution: i,
					atlas: await Nqe(r),
					armor: Pqe(n.armor),
					entities: Iqe(n.entities),
				});
			this.userUuid = t;
			let s = this.remoteMeta(o.pack, `user`, xL(t, o.pack.id, o.pack.version));
			this.packs.set(s.id, s), this.setOption(s.id);
			let c = Fqe(n.armor, new Set(s.armor ?? [])),
				l = Lqe(n.entities, new Set(s.entities ?? []));
			return (
				await this.applyLocalBlob(s, r, {
					armor: c.overrides,
					armorUrls: c.urls,
					entities: l.overrides,
					entityUrls: l.urls,
				}),
				this.bumpEpoch(),
				{ pack: s, coverage: n.coverage }
			);
		}
		async deletePack(e) {
			let t = this.packs.get(e);
			!t ||
				t.source !== `user` ||
				(await We.userRequest(`/accounts/texture_pack/delete`, { id: e }),
				this.packs.delete(e),
				this.activeId === e &&
					(this.setOption(we), await this.applyPack(we, !0)),
				this.bumpEpoch());
		}
		remoteMeta(e, t, n) {
			return {
				id: e.id,
				name: e.name,
				resolution: e.resolution,
				fallback: we,
				source: t,
				version: e.version,
				atlasUrl: n,
				armor: e.armor,
				entities: e.entities,
			};
		}
		armorOverridesForPack(e) {
			let t = new Map();
			if (!e.armor?.length || (e.source === `user` && !this.userUuid)) return t;
			let n =
				e.source === `user`
					? (t) => RNe(this.userUuid, e.id, t, e.version)
					: (t) => LNe(e.id, t, e.version);
			for (let r of e.armor) {
				let e = QZ(r);
				if (!e) continue;
				let i = t.get(e.material) ?? {};
				e.layer === 1 ? (i.layer1 = n(r)) : (i.layer2 = n(r)),
					t.set(e.material, i);
			}
			return t;
		}
		async applyArmorForPack(e, t, n) {
			this.clearActiveArmorBlobUrls();
			let r = t ?? this.armorOverridesForPack(e);
			n?.length && (this.activeArmorBlobUrls = n);
			try {
				await Y.skinManager.lbmUCPOSohbuyTeYmPn(r), eQ();
			} catch (e) {
				S.warn(`Failed to apply texture pack armor.`, e);
			}
		}
		entityOverridesForPack(e) {
			let t = new Map();
			if (!e.entities?.length || (e.source === `user` && !this.userUuid))
				return t;
			for (let n of e.entities) {
				let r = NNe(n);
				r &&
					t.set(
						n,
						e.source === `user`
							? BNe(this.userUuid, e.id, r.folder, r.name, e.version)
							: zNe(e.id, r.folder, r.name, e.version),
					);
			}
			return t;
		}
		async applyEntitiesForPack(e, t, n) {
			this.clearActiveEntityBlobUrls();
			let r = t ?? this.entityOverridesForPack(e);
			n?.length && (this.activeEntityBlobUrls = n);
			try {
				await Y.skinManager.RYsyNVeZiwXNAOsdvhvS(r);
			} catch (e) {
				S.warn(`Failed to apply texture pack entity textures.`, e);
			}
		}
		async applySelectedIfReady() {
			let e = T.texturePack.value;
			e !== this.activeId && this.packs.has(e) && (await this.applyPack(e, !0));
		}
		async loadAndSwap(e) {
			try {
				let t = e.source === `builtin` ? (e.atlasImage ?? ZZ) : e.atlasUrl,
					n = await Y.createAtlasTexture(t);
				(Y.atlasUrl = t),
					Y.swapAtlas(n),
					this.clearActiveBlobUrl(),
					(this.activeId = e.id),
					this.invalidateCaches(),
					await this.applyArmorForPack(e),
					await this.applyEntitiesForPack(e);
			} catch (t) {
				S.warn(`Texture pack "${e.name}" failed to load.`, t);
				let n = e.fallback ? this.getPack(e.fallback) : null;
				n &&
					n.id !== e.id &&
					(S.warn(`Falling back to "${n.name}".`),
					this.setOption(n.id),
					await this.loadAndSwap(n));
			}
		}
		async applyLocalBlob(e, t, n) {
			let r = URL.createObjectURL(t);
			try {
				let t = await Y.createAtlasTexture(r);
				(Y.atlasUrl = r),
					Y.swapAtlas(t),
					this.activeBlobUrl &&
						this.activeBlobUrl !== r &&
						URL.revokeObjectURL(this.activeBlobUrl),
					(this.activeBlobUrl = r),
					(this.activeId = e.id),
					this.invalidateCaches(),
					await this.applyArmorForPack(e, n?.armor, n?.armorUrls),
					await this.applyEntitiesForPack(e, n?.entities, n?.entityUrls);
			} catch (e) {
				URL.revokeObjectURL(r);
				for (let e of [...(n?.armorUrls ?? []), ...(n?.entityUrls ?? [])])
					URL.revokeObjectURL(e);
				throw e;
			}
		}
		getDefaultImage() {
			return (
				(this.defaultImage ||= new Promise((e, t) => {
					let n = new Image();
					(n.onload = () => e(n)),
						(n.onerror = () =>
							t(Error(`failed to load the default atlas image`))),
						(n.src = ZZ);
				})),
				this.defaultImage
			);
		}
		clearActiveBlobUrl() {
			this.activeBlobUrl && URL.revokeObjectURL(this.activeBlobUrl),
				(this.activeBlobUrl = null);
		}
		clearActiveArmorBlobUrls() {
			for (let e of this.activeArmorBlobUrls) URL.revokeObjectURL(e);
			this.activeArmorBlobUrls = [];
		}
		clearActiveEntityBlobUrls() {
			for (let e of this.activeEntityBlobUrls) URL.revokeObjectURL(e);
			this.activeEntityBlobUrls = [];
		}
		invalidateCaches() {
			rWe(), JKe(), $L(), pR(), nR(), uR(), this.bumpEpoch();
		}
		bumpEpoch() {
			this.epoch++;
		}
		setOption(e) {
			(this.suppressOptionChange = !0),
				(T.texturePack.value = e),
				(this.suppressOptionChange = !1);
		}
	};
function Nqe(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		(r.onerror = () => n(r.error)),
			(r.onload = () => t(r.result.split(`,`)[1] ?? ``)),
			r.readAsDataURL(e);
	});
}
function QZ(e) {
	let t = /^(.+)_layer_([12])$/.exec(e);
	return t ? { material: t[1], layer: t[2] === `1` ? 1 : 2 } : null;
}
function Pqe(e) {
	let t = [];
	for (let [n, r] of e)
		r.length === 0 || r.length > 1048576 || t.push({ id: n, data: $Z(r) });
	return t;
}
function Fqe(e, t) {
	let n = new Map(),
		r = [];
	for (let [i, a] of e) {
		if (!t.has(i)) continue;
		let e = QZ(i);
		if (!e) continue;
		let o = URL.createObjectURL(new Blob([a.slice()], { type: `image/png` }));
		r.push(o);
		let s = n.get(e.material) ?? {};
		e.layer === 1 ? (s.layer1 = o) : (s.layer2 = o), n.set(e.material, s);
	}
	return { overrides: n, urls: r };
}
function Iqe(e) {
	let t = [];
	for (let [n, r] of e)
		r.length === 0 || r.length > 524288 || t.push({ id: n, data: $Z(r) });
	return t;
}
function Lqe(e, t) {
	let n = new Map(),
		r = [];
	for (let [i, a] of e) {
		if (!t.has(i)) continue;
		let e = URL.createObjectURL(new Blob([a.slice()], { type: `image/png` }));
		r.push(e), n.set(i, e);
	}
	return { overrides: n, urls: r };
}
function $Z(e) {
	let t = ``,
		n = 32768;
	for (let r = 0; r < e.length; r += n)
		t += String.fromCharCode(...e.subarray(r, r + n));
	return btoa(t);
}
async function eQ() {
	try {
		let [{ default: e }, { default: t }] = await Promise.all([
				Jr(() => Promise.resolve().then(() => Z9), void 0),
				Jr(() => Promise.resolve().then(() => xZ), void 0),
			]),
			n = e?.world;
		if (n) {
			for (let e of n.playersIterator()) e?.mesh?.updateArmor?.();
			n.entities.forEach((e) => e?.mesh?.updateArmor?.());
		}
		t?.mesh?.updateArmor?.();
	} catch {}
}
async function Rqe() {
	try {
		let [{ default: e }, { default: t }, { default: n }] = await Promise.all([
				Jr(() => Promise.resolve().then(() => Z9), void 0),
				Jr(() => Promise.resolve().then(() => xZ), void 0),
				Jr(() => Promise.resolve().then(() => QPe), void 0),
			]),
			r = (e) => {
				let t = e?.lastActiveItem;
				!t ||
					typeof e.renderHand != `function` ||
					((e.lastActiveItem = null), e.renderHand(t));
			},
			i = e?.world;
		if (i) {
			for (let e of i.playersIterator()) r(e?.mesh);
			i.entities.forEach((e) => r(e?.mesh));
		}
		r(t?.mesh), n.invalidateHeldItem();
	} catch {}
}
var tQ = new Mqe(),
	zqe = `0x4AAAAAADvChbpQYBHNFBZf`,
	Bqe = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`,
	Vqe = `Could not load Cloudflare's verification script (challenges.cloudflare.com). It may be blocked by your network or a browser extension — try another network or browser.`,
	nQ = null;
function Hqe() {
	return (
		nQ ||
		((nQ = new Promise((e, t) => {
			if (window.turnstile) return e();
			let n = document.createElement(`script`);
			(n.src = Bqe),
				(n.async = !0),
				(n.onload = () => e()),
				(n.onerror = () => {
					(nQ = null), aQ(`script-load`, `blocked`, 0), t(Error(Vqe));
				}),
				document.head.appendChild(n);
		})),
		nQ)
	);
}
var Uqe = 6e4,
	Wqe = /^(105|110[1-5]|2000|2001|400)/;
function rQ(e) {
	return !Wqe.test(e);
}
var Gqe = 1500;
function iQ(e, t) {
	return rQ(e)
		? `Verification failed (Cloudflare error ${e} after ${t} attempt${t === 1 ? `` : `s`}). Please try again — if it keeps happening, try another browser or network.`
		: `Verification isn't available on this site right now (Cloudflare error ${e}). Please try again later.`;
}
function aQ(e, t, n) {
	let r = typeof window < `u` ? window.location.host : ``;
	S.warn(`Turnstile ${e}: code ${t} after ${n} attempt(s) on ${r}`);
	try {
		yO(`Turnstile ${e}: ${t}`, {
			level: `warning`,
			tags: { turnstile_kind: e, turnstile_code: t, turnstile_host: r },
			extra: { attempts: n },
			fingerprint: [`turnstile`, e, t],
		});
	} catch {}
}
var oQ = null,
	sQ = new Set();
function cQ(e) {
	if (e !== oQ) {
		oQ = e;
		for (let e of [...sQ]) e();
	}
}
async function lQ() {
	await Hqe();
	let e = window.turnstile;
	return new Promise((t, n) => {
		let r =
				oQ && oQ.isConnected && oQ.getBoundingClientRect().width > 0
					? oQ
					: null,
			i = document.createElement(`div`);
		r
			? r.appendChild(i)
			: ((i.style.cssText = `position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;pointer-events:auto`),
				document.body.appendChild(i));
		let a,
			o = !1,
			s,
			c,
			l,
			u = 0,
			d = () => {
				if (!o) {
					(o = !0),
						s !== void 0 && clearTimeout(s),
						c !== void 0 && clearTimeout(c),
						l && sQ.delete(l);
					try {
						a !== void 0 && e.remove(a);
					} catch {}
					i.remove();
				}
			},
			f = (e, t, r) => {
				o || (aQ(e, t, u), d(), n(Error(r)));
			},
			p = (t, n) =>
				o
					? !0
					: u <= 2 && rQ(n)
						? (u++,
							S.warn(`Turnstile ${t}: code ${n}, retrying (run ${u} of 3)`),
							(c = setTimeout(() => {
								if (((c = void 0), !o))
									try {
										e.reset(a);
									} catch {
										f(`reset-failed`, n, iQ(n, u));
									}
							}, Gqe)),
							!0)
						: (f(t, n, iQ(n, u)), !0);
		r &&
			((l = () => {
				d(), n(Error(`Turnstile verification cancelled`));
			}),
			sQ.add(l)),
			(s = setTimeout(
				() => f(`timeout`, `backstop`, `Turnstile timed out`),
				Uqe,
			));
		try {
			(u = 1),
				(a = e.render(i, {
					sitekey: zqe,
					appearance: `interaction-only`,
					retry: `never`,
					callback: (e) => {
						d(), t(e);
					},
					"error-callback": (e) => p(`error`, String(e ?? `unknown`)),
					"timeout-callback": () => p(`challenge-expired`, `110620`),
					"unsupported-callback": () =>
						f(
							`unsupported`,
							`browser`,
							`Your browser isn't supported by Cloudflare's verification service. Please try another browser.`,
						),
				}));
		} catch (e) {
			let t = e instanceof Error ? e.message : String(e);
			f(`render-throw`, t, t);
		}
	});
}
var Kqe = 300 * 1e3,
	uQ = 5e3,
	dQ = `guest_play_ms`,
	qqe = class {
		accumulatedMs = this.readAccumulated();
		lastTick = null;
		promotion = null;
		start() {
			setInterval(() => this.tick(), uQ);
		}
		promoteForSignup() {
			return this.promotion
				? this.promotion
				: this.isEphemeralGuestInGame()
					? ((this.promotion = this.promote(!0)), this.promotion)
					: Promise.resolve(!1);
		}
		suppressAutoPromotion() {
			this.promotion ||= Promise.resolve(!1);
		}
		readAccumulated() {
			try {
				return parseInt(localStorage.getItem(dQ) ?? `0`) || 0;
			} catch {
				return 0;
			}
		}
		persistAccumulated() {
			try {
				localStorage.setItem(dQ, Math.floor(this.accumulatedMs).toString());
			} catch {}
		}
		isEphemeralGuestInGame() {
			return !$.inGame() || $.joinedWithCredential || (!ot() && Jqe())
				? !1
				: !Z.profile.verified && !Z.profile.isGuest;
		}
		tick() {
			if (!this.isEphemeralGuestInGame()) {
				this.lastTick = null;
				return;
			}
			let e = Date.now();
			this.lastTick != null &&
				((this.accumulatedMs += Math.min(e - this.lastTick, uQ * 3)),
				this.persistAccumulated()),
				(this.lastTick = e),
				!this.promotion &&
					this.accumulatedMs >= Kqe &&
					(this.promotion = this.promote(!1));
		}
		async promote(e) {
			try {
				let { default: t } = await Jr(async () => {
					let { default: e } = await import(`./fp.esm-DxHnaIk5.js`);
					return { default: e };
				}, []);
				window.__fpjs_d_m = !0;
				let n = await (await t.load({})).get(),
					r = await We.publicRequest(`/accounts/guest`, {
						username: Z.name,
						skin: Z.profile.cosmetics?.skin,
						nonce: n.visitorId,
						ctree: n.confidence.score.toString(),
					});
				ot() || localStorage.setItem(pe, r.session);
				try {
					$.party.updateSession(r.session);
				} catch {}
				try {
					$.inGame() && X.sendPacket(new KH({ session: r.session }));
				} catch {}
				return (
					S.info(
						`Guest promoted to a persistent account; credential stored for the next join.`,
					),
					e ||
						$t({
							title: `Your progress is now being saved!`,
							status: `success`,
						}),
					window.dispatchEvent(new Event(ba)),
					!0
				);
			} catch (e) {
				return S.info(`Guest promotion skipped: ${e}`), !1;
			}
		}
	};
function Jqe() {
	try {
		return localStorage.getItem(pe) != null;
	} catch {
		return !1;
	}
}
var fQ = new qqe();
function Yqe(e) {
	return typeof e == `string`
		? e.startsWith(`Invalid login session`) ||
				e.startsWith(`Your session has expired`) ||
				e === `Invalid format`
		: !1;
}
function Xqe() {
	let [e, t] = (0, k.useState)(null),
		[n, r] = (0, k.useState)(!0);
	return {
		planets: e,
		planetsLoading: n,
		planetsRefresh: async () => {
			try {
				t((await We.userRequest(`/worlds/list`, {}, r)).worlds);
			} catch (e) {
				nn.showError(e);
			}
		},
	};
}
var Zqe = 1280,
	Qqe = 0.82,
	$qe = 0.8,
	eJe = 2797228,
	tJe = `${zt}/world-splash`;
function nJe(e, t) {
	let n = `${tJe}/${e}.jpg`;
	return t ? `${n}?v=${encodeURIComponent(t)}` : n;
}
function rJe(e) {
	let t = e.toDataURL(`image/webp`, $qe);
	return t.startsWith(`data:image/webp`) ? t : e.toDataURL(`image/jpeg`, Qqe);
}
function pQ(e) {
	return new Promise((t, n) => {
		let r = new Image();
		(r.onload = () => {
			let e = Math.min(1, Zqe / Math.max(1, r.width, r.height)),
				i = Math.max(1, Math.round(r.width * e)),
				a = Math.max(1, Math.round(r.height * e)),
				o = document.createElement(`canvas`);
			(o.width = i), (o.height = a);
			let s = o.getContext(`2d`);
			if (!s) return n(Error(`2D context unavailable`));
			s.drawImage(r, 0, 0, i, a), t(rJe(o));
		}),
			(r.onerror = () => n(Error(`failed to decode image`))),
			(r.src = e);
	});
}
function mQ(e) {
	let t = e.indexOf(`,`);
	return { base64: t === -1 ? e : e.slice(t + 1), previewUrl: e };
}
function iJe() {
	return $.inGame();
}
async function hQ() {
	if (!$.inGame()) return null;
	let e = jR.scene.visible,
		t;
	try {
		(jR.scene.visible = !1), (t = cY.captureDataURL(`image/png`));
	} finally {
		jR.scene.visible = e;
	}
	return t ? mQ(await pQ(t)) : null;
}
async function aJe(e) {
	if (!e.type.startsWith(`image/`)) throw Error(`Please choose an image file`);
	return mQ(
		await pQ(
			await new Promise((t, n) => {
				let r = new FileReader();
				(r.onload = () => t(r.result)),
					(r.onerror = () => n(Error(`failed to read file`))),
					r.readAsDataURL(e);
			}),
		),
	);
}
var oJe = 2500;
function sJe(e, t) {
	let n = (0, k.useRef)(e);
	n.current = e;
	let r = (0, k.useRef)(t);
	(r.current = t),
		(0, k.useEffect)(
			() =>
				$.onEnterWorld(() => {
					let e = $.pendingAutoCover;
					if (e == null || e.serverId !== $.serverInfo.serverId) return;
					$.pendingAutoCover = null;
					let t = e.worldId,
						i = n.current?.find((e) => e.id === t);
					(i && (i.isOwner === !1 || i.splashArtUrl)) ||
						window.setTimeout(async () => {
							try {
								let e = await hQ();
								if (!e) return;
								await We.userRequest(`/worlds/set_splash_art`, {
									id: t,
									image: e.base64,
									auto: !0,
								}),
									r.current();
							} catch (e) {
								S.info(`Auto cover-art capture failed for planet ${t}: ${e}`);
							}
						}, oJe);
				}),
			[],
		);
}
var cJe = 600 * 1e3,
	gQ = null;
function lJe(e) {
	gQ = { rank: e, startedAt: Date.now() };
}
function uJe() {
	return gQ && Date.now() - gQ.startedAt > cJe && (gQ = null), gQ;
}
function _Q() {
	gQ = null;
}
var vQ = class {
		static signUp = async (e) => {
			let { default: t } = await Jr(async () => {
				let { default: e } = await import(`./fp.esm-DxHnaIk5.js`);
				return { default: e };
			}, []);
			window.__fpjs_d_m = !0;
			let n = await (await t.load({})).get(),
				r = n.confidence.score.toString(),
				i = n.visitorId;
			return await We.publicRequest(`/accounts/signup`, {
				...e,
				nonce: i,
				ctree: r,
			}).then((e) => (fQ.suppressAutoPromotion(), e));
		};
		static signIn = async (e) => {
			let t;
			if (Q.isDiscordActivity) {
				let { default: e } = await Jr(
					async () => {
						let { default: e } = await Promise.resolve().then(() => pJe);
						return { default: e };
					},
					void 0,
				);
				t = { discordActivityToken: e.discord_access_token };
			} else t = { turnstile: await lQ() };
			let n = await We.publicRequest(`/accounts/signin`, { ...e, ...t });
			$.party.updateSession(n.session),
				ot() || localStorage.setItem(pe, n.session),
				fQ.suppressAutoPromotion(),
				S.info(`Signed in.`);
		};
		static upgradeGuest = async (e) => {
			let t = await We.userRequest(`/accounts/guest/upgrade`, e);
			return (
				$.party.updateSession(t.session),
				ot() || localStorage.setItem(pe, t.session),
				fQ.suppressAutoPromotion(),
				S.info(`Guest account converted to a full account.`),
				t
			);
		};
	},
	dJe = 6e3,
	yQ = (0, k.createContext)(null);
function fJe(e) {
	let [t, n] = (0, k.useState)(!0),
		[r, i] = (0, k.useState)(!1),
		[a, o] = (0, k.useState)(null);
	(0, k.useEffect)(() => {
		VGe(a && !a.isGuest ? a.username : null), UGe(a?.uuid || null);
	}, [a]);
	let [s, c] = (0, k.useState)(null),
		[l, u] = (0, k.useState)(!1),
		[d, f] = (0, k.useState)(!0),
		[p, m] = (0, k.useState)([]),
		h = (0, k.useRef)(!1),
		g = (0, k.useRef)(!1),
		[_, v] = (0, k.useState)(!1),
		y = (0, k.useRef)();
	function b() {
		kt.play(`random.levelup`, 0.7),
			v(!0),
			y.current && clearTimeout(y.current),
			(y.current = setTimeout(() => v(!1), dJe));
	}
	(0, k.useEffect)(() => () => clearTimeout(y.current), []);
	function ee() {
		if (!ot() && localStorage.getItem(`session_v1`) == null) {
			n(!1), e.markAccountLoaded(), ne(!1);
			return;
		}
		return We.userRequest(`/accounts/me`, {}, n)
			.then(async (t) => {
				let n = new eI(t);
				if (
					Q.isCrazyGames &&
					!g.current &&
					(await NX.signedOutOfLinkedAccount(n.crazyGamesLinked))
				) {
					te();
					return;
				}
				o(n),
					(Z.profile = n),
					e.whispers.hydrate(n.uuid),
					T.applyRenderDistanceCap(n.rank),
					Xe(n.rank) && tQ.refreshUserPacks(n.uuid),
					e.party.initializeSocketConnection(),
					AX.refresh(),
					$Y().catch(() => {}),
					i(!1),
					Te(n),
					ne(!0);
			})
			.catch((e) => {
				ot()
					? (o(null),
						i(!1),
						S.info(`Not signed in (no session cookie)`),
						ne(!1))
					: Yqe(e)
						? (S.warn(
								`Stored session rejected (${e}); dropping it and continuing as a guest`,
							),
							localStorage.removeItem(pe),
							o(null),
							i(!1),
							(Z.profile = new eI()),
							Q.isCrazyGames ? NX.switchToCrazyGamesAccount() : ne(!1))
						: (i(e), o(null), S.error(`Failed to load account: ${e}`));
			})
			.finally(() => e.markAccountLoaded());
	}
	function te() {
		S.info(
			`CrazyGames reports no signed-in user; dropping the CrazyGames-linked session`,
		);
		let e = localStorage.getItem(pe);
		localStorage.removeItem(pe),
			We.publicRequest(`/accounts/logout`, e ? { token: e } : {}).catch(
				() => {},
			),
			o(null),
			i(!1),
			n(!1),
			(Z.profile = new eI()),
			T.applyRenderDistanceCap(),
			ne(!1);
	}
	function ne(t) {
		!Q.isCrazyGames ||
			!NX.isInstantMultiplayer() ||
			NX.launchInviteHandled ||
			h.current ||
			e.inGame() ||
			((h.current = !0),
			S.info(
				`Instant multiplayer enabled, joining a lobby (${t ? `account` : `guest`})`,
			),
			re(t));
	}
	async function re(t) {
		if (!t) {
			x();
			return;
		}
		let n = 0;
		for (; !e.party.connected && n < 5e3; )
			await new Promise((e) => setTimeout(e, 100)), (n += 100);
		if (!e.party.connected) {
			S.warn(
				`Party socket not connected; joining a lobby for instant multiplayer without a party`,
			),
				x();
			return;
		}
		e.party.inParty ||
			(S.info(`Creating party for instant multiplayer`),
			e.party.createParty(),
			await new Promise((t) => {
				let n = setInterval(() => {
					e.party.inParty && e.party.code && (clearInterval(n), t());
				}, 100);
				setTimeout(() => {
					clearInterval(n), t();
				}, 3e3);
			})),
			x();
	}
	function x() {
		e.inGame() ||
			(S.info(
				`Queueing for public lobby (peaceful survival) for instant multiplayer`,
			),
			wX(`instant_mp`),
			e.queue(`survival`, { difficulty: `peaceful` }));
	}
	function ie() {
		We.userRequest(`/accounts/inventory`, {}, f)
			.then((e) => {
				m(e.map((e) => e.type + `.` + e.name));
			})
			.catch((e) => {
				S.error(`Failed to load inventory: ${e}`);
			});
	}
	let ae = async (e, t = {}) => {
			n(!0);
			try {
				await vQ.signIn(e),
					(g.current = !0),
					NX.linkAccount(`signin`)
						.then(ee)
						.catch((e) => {
							S.error(`CrazyGames.linkAccount failed after sign-in`, e);
						}),
					t.onSuccess?.();
			} catch (e) {
				n(!1),
					e.toString().includes(`sign up now`)
						? t.onNeedsSignup?.()
						: (c(e instanceof Error ? e.message : String(e)), t.onError?.(e));
			}
		},
		oe = async (t) => {
			n(!0);
			try {
				let e = localStorage.getItem(pe);
				await We.publicRequest(`/accounts/logout`, e ? { token: e } : {});
			} catch {}
			localStorage.removeItem(pe),
				o(null),
				i(!1),
				n(!1),
				AX.reset(),
				HY.clear(),
				e.whispers.reset(),
				e.info.menus.close(`messages`),
				(Z.profile = new eI()),
				T.applyRenderDistanceCap(),
				t(`/`);
		},
		[se, ce] = (0, k.useState)(!1),
		[le, ue] = (0, k.useState)(null),
		[de, fe] = (0, k.useState)(null),
		[me, he] = (0, k.useState)(null),
		[ge, _e] = (0, k.useState)(null),
		[ve, ye] = (0, k.useState)(new Set()),
		be = !t && a != null,
		xe = async () => {
			if (be)
				try {
					let e = await We.userRequest(`/planets/your_planets`, {});
					_e(e.planets),
						ye(
							new Set(
								e.planets.filter((e) => e.followed).map((e) => e.planetId),
							),
						);
				} catch (e) {
					S.error(`Failed to load your planets: ${e}`);
				}
		},
		Se = (e) => {
			if (!be) {
				$t({
					status: `info`,
					position: `top-right`,
					title: `Create a free account to follow planets!`,
				});
				return;
			}
			let t = ve.has(e),
				n = (t) =>
					ye((n) => {
						let r = new Set(n);
						return t ? r.add(e) : r.delete(e), r;
					});
			n(!t),
				We.userRequest(t ? `/planets/unfollow` : `/planets/follow`, {
					planetId: e,
				})
					.then((e) => {
						if (!e.success) {
							n(t),
								e.message &&
									$t({
										status: `error`,
										position: `top-right`,
										title: e.message,
									});
							return;
						}
						t ||
							$t({
								status: `success`,
								position: `top-right`,
								title: `Planet followed`,
							}),
							xe();
					})
					.catch((r) => {
						n(t),
							S.error(
								`Failed to ${t ? `unfollow` : `follow`} planet ${e}: ${r}`,
							);
					});
		};
	(0, k.useEffect)(() => {
		be ? xe() : (_e(null), ye(new Set()));
	}, [be]);
	let Ce = async () => {
		ce(!0);
		try {
			if (be) {
				let e = await We.userRequest(`/launch/server_list`, {}, ce);
				ue(ta(e.servers, ea())),
					fe(e.modeTrending ?? null),
					he(e.modePlays ?? null);
			} else {
				let e = await We.publicRequest(
					`/launch/server_list/no_account`,
					{},
					ce,
				);
				ue(ta(e.servers, ea())),
					fe(e.modeTrending ?? null),
					he(e.modePlays ?? null);
			}
		} catch (e) {
			nn.showError(e);
		}
		ce(!1);
	};
	(0, k.useEffect)(() => {
		NX.ready()
			.then(() => NX.linkAccount(`load`))
			.catch((e) => {
				S.error(`CrazyGames.linkAccount failed on page load`, e);
			})
			.then(ee)
			.catch((t) => {
				S.error(`Profile load failed on page load`, t), e.markAccountLoaded();
			});
	}, []),
		(0, k.useEffect)(() => {
			let e = () => ee();
			return (
				window.addEventListener(ba, e),
				window.addEventListener(MX, e),
				() => {
					window.removeEventListener(ba, e), window.removeEventListener(MX, e);
				}
			);
		}, []),
		(0, k.useEffect)(() => {
			let e = !1,
				t = (t, n = {}) => {
					if (e) return;
					e = !0;
					let r = 0,
						i = async () => {
							r++;
							try {
								let i = new eI(await We.userRequest(`/accounts/me`, {})),
									a = !t || i.rank === t;
								if (a || r >= 10) {
									(e = !1),
										a
											? (_Q(),
												ee(),
												b(),
												$t({
													status: `success`,
													position: `top-right`,
													title: t
														? `${t.toUpperCase()} rank activated!`
														: `Purchase complete!`,
												}))
											: n.silentIfUnchanged ||
												(ee(),
												$t({
													status: `success`,
													position: `top-right`,
													title: `Thanks for your purchase! Your rank will appear shortly.`,
												}));
									return;
								}
							} catch (e) {
								S.error(`Failed to refresh account after purchase: ${e}`);
							}
							r < 10 ? setTimeout(i, 1500) : (e = !1);
						};
					i();
				},
				n;
			try {
				(n = new BroadcastChannel(`miniblox-purchase`)),
					(n.onmessage = (e) => {
						e.data?.type === `purchase_success` && (_Q(), t(e.data.rank));
					});
			} catch {}
			let r = () => {
				if (document.visibilityState !== `visible`) return;
				let e = uJe();
				e && t(e.rank, { silentIfUnchanged: !0 });
			};
			return (
				window.addEventListener(`focus`, r),
				document.addEventListener(`visibilitychange`, r),
				() => {
					n?.close(),
						window.removeEventListener(`focus`, r),
						document.removeEventListener(`visibilitychange`, r);
				}
			);
		}, []);
	let we = Xqe();
	sJe(we.planets, we.planetsRefresh);
	let Te = (e) => {
		if (e.isGuest) {
			u(!1);
			return;
		}
		if (!e.loginBonusLastClaim) {
			u(!0);
			return;
		}
		u(Date.now() - new Date(e.loginBonusLastClaim).valueOf() > YF);
	};
	return {
		hasAccount: be,
		loading: t,
		error: r,
		setError: i,
		profile: a,
		signout: oe,
		updateProfile: async () => {
			await ee();
		},
		updateInventory: () => ie(),
		signin: ae,
		signInError: s,
		setSignInError: c,
		servers: le,
		modeTrending: de,
		modePlays: me,
		loadingServers: se,
		refreshServers: Ce,
		canClaimLoginBonus: l,
		inventoryLoading: d,
		inventory: p,
		yourPlanets: ge,
		refreshYourPlanets: xe,
		followedPlanetIds: ve,
		toggleFollowPlanet: Se,
		rankCelebration: _,
		...we,
	};
}
var pJe = r({ DISCORD_CLIENT_ID: () => bQ, default: () => xQ }),
	bQ = `966152754886225980`,
	xQ = class {
		static discord_access_token = ``;
		static discord_code = ``;
		static suggested_username = ``;
		static isAuthenticated = !1;
		static isSignedIn = !1;
		static isSignedUp = !1;
		static discordSdk;
		static startTime = Date.now();
		static async setupDiscordSdk() {
			let e, t;
			try {
				({ DiscordSDK: e, patchUrlMappings: t } = await Jr(
					() => import(`./output-r7sBpCFS.js`),
					__vite__mapDeps([7, 1]),
				));
			} catch (e) {
				S.error(`Failed to load the Discord SDK; skipping Discord setup`, e);
				return;
			}
			if (((this.discordSdk = new e(bQ)), this.isAuthenticated)) {
				S.info(`Discord SDK is already authenticated. Skipping setup.`);
				return;
			}
			S.info(`Initializing Discord SDK authentication...`);
			try {
				S.info(`Patching URL mappings...`),
					t([
						{ prefix: `/session`, target: `session.coolmathblox.ca` },
						{ prefix: `/unleash`, target: `unleash.coolmathblox.ca` },
						{ prefix: `/local`, target: `wiki-h-lay-lawn.trycloudflare.com` },
					]),
					S.info(`Patched URL mappings`),
					await this.discordSdk.ready(),
					S.info(`Discord SDK is ready`);
				let { enabled: e } =
					await this.discordSdk.commands.encourageHardwareAcceleration();
				S.info(`Hardware acceleration is ${e ? `enabled` : `disabled`}`);
				let n = await this.acquireDiscordAccessToken();
				await this.setDiscordActivity(), n || this.attemptDiscordSignin();
			} catch (e) {
				S.error(`Discord SDK authentication failed:`, e.message || e);
			} finally {
				S.info(`Discord SDK authentication process completed.`);
			}
		}
		static async acquireDiscordAccessToken() {
			if (!this.discordSdk) throw Error(`Discord SDK is not initialized`);
			if (!this.discord_access_token) {
				await this.discordSdk.ready();
				let e = await this.discordSdk.commands.authorize({
					client_id: bQ,
					response_type: `code`,
					state: ``,
					prompt: `none`,
					scope: [`identify`, `guilds`, `email`, `rpc.activities.write`],
				});
				if (!e || !e.code)
					throw Error(`Authorization failed: No authorization code returned`);
				this.discord_code = e.code;
				let t = await We.publicRequest(`/discord_login`, {
					code: this.discord_code,
				});
				if (!t || !t.access_token)
					throw Error(`Failed to retrieve access token from server`);
				if (
					((this.discord_access_token = t.access_token),
					(this.suggested_username = t.suggested_username || ``),
					!this.isSignedIn)
				) {
					if (
						(S.info(
							`User is not signed in. Attempting to authenticate with Discord...`,
						),
						!(await this.discordSdk.commands.authenticate({
							access_token: this.discord_access_token,
						})))
					)
						throw Error(`Failed to authenticate with Discord`);
					this.isSignedIn = !0;
				}
				(this.isAuthenticated = !0),
					t.session_token && !ot() && localStorage.setItem(pe, t.session_token);
			}
			return localStorage.getItem(pe) != null;
		}
		static async setDiscordActivity(e = `In the title screen`, t) {
			this.discordSdk &&
				(await this.discordSdk.commands.setActivity({
					activity: {
						type: 0,
						details: e,
						state: t,
						assets: { large_image: `embedded_background` },
						timestamps: { start: this.startTime },
					},
				}));
		}
		static async attemptDiscordSignin() {
			try {
				if (
					(S.info(`Attempting Discord sign-in...`),
					localStorage.getItem(`session_v1`) != null)
				) {
					S.info(`User is already logged in.`);
					return;
				}
				if (await this.acquireDiscordAccessToken()) {
					S.info(`Signed in via Discord (existing miniblox session).`);
					return;
				}
				try {
					await vQ.signIn({
						type: `discord`,
						token: this.discord_access_token,
					});
				} catch {
					S.info(
						`Failed to sign in with Discord. Prompting user to sign up...`,
					),
						($.info.showDiscordSignup = this.suggested_username);
				}
			} catch (e) {
				S.error(`Failed during Discord sign-in process:`, e.message || e);
			}
		}
		static async attemptSignup(e) {
			if (!this.discord_access_token)
				throw Error(`Discord access token is required for signup.`);
			let t = await vQ.signUp({
				username: e,
				type: `discord`,
				token: this.discord_access_token,
			});
			ot() || localStorage.setItem(pe, t.session),
				(this.isSignedUp = !0),
				S.info(`User ${e} successfully signed up via Discord.`),
				$t({
					description: `Successfully created a new account!`,
					status: `success`,
				});
		}
	},
	mJe = class {
		serverId;
		serverVersion;
		serverName;
		serverCategory;
		worldType;
		permissionLevel = yM.NONE;
		accessControl = vM.PRIVATE;
		cheats = xM.DISABLED;
		inviteCode = null;
		pvpEnabled = !1;
		commandBlocksEnabled = !0;
		scriptingEnabled = !1;
		scriptPermission = SM.DISABLED;
		doDaylightCycle = !0;
		fallDamage = !0;
		combatLogging = !1;
		survivalGuide = !0;
		difficulty = `normal`;
		enableRedstone = !0;
		savePlayerData = !0;
		alwaysStayOn = !1;
		anyoneCanOpen = !1;
		allowGuestChat = !1;
		keepInventory = !1;
		enableHunger = !0;
		doMobSpawning = !0;
		mobGriefing = !0;
		tntExplodes = !0;
		showDeathMessages = !0;
		sendCommandFeedback = !0;
		doWeatherCycle = !0;
		randomTickSpeed = 3;
		enablePlayerCollision = !0;
		worldStartTime = 0;
		startTime;
		playerPermissionEntries = [];
		recentPlayers = [];
		metadata = {};
		frameDictHash = null;
		constructor() {
			hc(this);
		}
		handlePacket(e) {
			(this.serverId = e.serverId),
				(this.serverName = e.serverName),
				(this.serverVersion = e.serverVersion),
				(this.serverCategory = e.serverCategory),
				(this.worldType = e.worldType),
				(this.accessControl = e.accessControl),
				(this.inviteCode = e.inviteCode ?? null),
				(this.cheats = e.cheats),
				(this.pvpEnabled = e.pvpEnabled ?? !1),
				(this.commandBlocksEnabled = e.commandBlocksEnabled ?? !1),
				(this.scriptingEnabled = e.scriptingEnabled ?? !1),
				(this.scriptPermission = e.scriptPermission ?? SM.DISABLED),
				(this.doDaylightCycle = e.doDaylightCycle ?? !0),
				(this.fallDamage = e.fallDamage ?? !0),
				(this.combatLogging = e.combatLogging ?? !1),
				(this.survivalGuide = e.survivalGuide ?? !0),
				(this.difficulty = e.difficulty ?? `normal`),
				(this.enableRedstone = e.enableRedstone ?? !0),
				(this.savePlayerData = e.savePlayerData ?? !0),
				(this.alwaysStayOn = e.alwaysStayOn ?? !1),
				(this.anyoneCanOpen = e.anyoneCanOpen ?? !1),
				(this.allowGuestChat = e.allowGuestChat ?? !1),
				(this.keepInventory = e.keepInventory ?? !1),
				(this.enableHunger = e.enableHunger ?? !0),
				(this.doMobSpawning = e.doMobSpawning ?? !0),
				(this.mobGriefing = e.mobGriefing ?? !0),
				(this.tntExplodes = e.tntExplodes ?? !0),
				(this.showDeathMessages = e.showDeathMessages ?? !0),
				(this.sendCommandFeedback = e.sendCommandFeedback ?? !0),
				(this.doWeatherCycle = e.doWeatherCycle ?? !0),
				(this.randomTickSpeed = e.randomTickSpeed ?? 3),
				(this.enablePlayerCollision = e.enablePlayerCollision ?? !0),
				(this.worldStartTime = Number(e.worldStartTime ?? 0n)),
				(this.startTime = Number(e.startTime) || null),
				(this.playerPermissionEntries = e.playerPermissionEntries),
				this.playerPermissionEntries.sort(
					(e, t) => e.permissionLevel - t.permissionLevel,
				),
				(this.recentPlayers = e.recentPlayers),
				(this.metadata = JSON.parse(e.metadata || `{}`)),
				(this.frameDictHash = e.frameDictHash ?? null);
			let t =
				bM.byteLength > 0 &&
				this.frameDictHash != null &&
				this.frameDictHash === `d90f920f3a399b27`;
			iJ(t),
				sJ(t && e.framePrimeEnabled === !0),
				xQ.setDiscordActivity(`Playing on ${this.serverName.slice(0, 128)}`);
		}
		handleMetadataUpdate(e) {
			this.metadata = JSON.parse(e.metadata || `{}`);
		}
		get worldCacheKey() {
			return this.metadata?.worldKey || this.serverId;
		}
		get hardcore() {
			let e = this.metadata?.hardcore;
			return e === !0 || e === `true`;
		}
		get planetOwnerUuid() {
			let e = this.metadata?.ownerUuid;
			return typeof e == `string` && e.length > 0 ? e : null;
		}
		get enchantingRequiresLapis() {
			let e = this.metadata?.enchantingRequiresLapis;
			return e !== !1 && e !== `false`;
		}
		get combatLogSupported() {
			let e = this.metadata?.combatLogSupported;
			return e === !0 || e === `true`;
		}
		get planetWorldId() {
			let e = this.metadata?.worldId;
			if (e == null) return null;
			let t = Number(e);
			return Number.isFinite(t) ? t : null;
		}
	},
	hJe = i((e, t) => {
		function n() {}
		(n.prototype = {
			on: function (e, t, n) {
				var r = (this.e ||= {});
				return (r[e] || (r[e] = [])).push({ fn: t, ctx: n }), this;
			},
			once: function (e, t, n) {
				var r = this;
				function i() {
					r.off(e, i), t.apply(n, arguments);
				}
				return (i._ = t), this.on(e, i, n);
			},
			emit: function (e) {
				for (
					var t = [].slice.call(arguments, 1),
						n = ((this.e ||= {})[e] || []).slice(),
						r = 0,
						i = n.length;
					r < i;
					r++
				)
					n[r].fn.apply(n[r].ctx, t);
				return this;
			},
			off: function (e, t) {
				var n = (this.e ||= {}),
					r = n[e],
					i = [];
				if (r && t)
					for (var a = 0, o = r.length; a < o; a++)
						r[a].fn !== t && r[a].fn._ !== t && i.push(r[a]);
				return i.length ? (n[e] = i) : delete n[e], this;
			},
		}),
			(t.exports = n),
			(t.exports.TinyEmitter = n);
	}),
	SQ = i((e) => {
		Object.defineProperty(e, "__esModule", { value: !0 }),
			(e.urlWithContextAsQuery = e.notNullOrUndefined = void 0),
			(e.notNullOrUndefined = function (e) {
				return e[1] != null;
			}),
			(e.urlWithContextAsQuery = function (t, n) {
				var r = new URL(t.toString());
				return (
					Object.entries(n)
						.filter(e.notNullOrUndefined)
						.forEach(function (t) {
							var n = t[0],
								i = t[1];
							n === `properties` && i
								? Object.entries(i)
										.filter(e.notNullOrUndefined)
										.forEach(function (e) {
											var t = e[0],
												n = e[1];
											return r.searchParams.append(`properties[${t}]`, n);
										})
								: r.searchParams.append(n, i);
						}),
					r
				);
			});
	}),
	gJe = i((e) => {
		var t =
				(e && e.__assign) ||
				function () {
					return (
						(t =
							Object.assign ||
							function (e) {
								for (var t, n = 1, r = arguments.length; n < r; n++)
									for (var i in ((t = arguments[n]), t))
										Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
								return e;
							}),
						t.apply(this, arguments)
					);
				},
			n =
				(e && e.__awaiter) ||
				function (e, t, n, r) {
					function i(e) {
						return e instanceof n
							? e
							: new n(function (t) {
									t(e);
								});
					}
					return new (n ||= Promise)(function (n, a) {
						function o(e) {
							try {
								c(r.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								c(r.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function c(e) {
							e.done ? n(e.value) : i(e.value).then(o, s);
						}
						c((r = r.apply(e, t || [])).next());
					});
				},
			r =
				(e && e.__generator) ||
				function (e, t) {
					var n = {
							label: 0,
							sent: function () {
								if (a[0] & 1) throw a[1];
								return a[1];
							},
							trys: [],
							ops: [],
						},
						r,
						i,
						a,
						o;
					return (
						(o = { next: s(0), throw: s(1), return: s(2) }),
						typeof Symbol == `function` &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(e) {
						return function (t) {
							return c([e, t]);
						};
					}
					function c(o) {
						if (r) throw TypeError(`Generator is already executing.`);
						for (; n; )
							try {
								if (
									((r = 1),
									i &&
										(a =
											o[0] & 2
												? i.return
												: o[0]
													? i.throw || ((a = i.return) && a.call(i), 0)
													: i.next) &&
										!(a = a.call(i, o[1])).done)
								)
									return a;
								switch (((i = 0), a && (o = [o[0] & 2, a.value]), o[0])) {
									case 0:
									case 1:
										a = o;
										break;
									case 4:
										return n.label++, { value: o[1], done: !1 };
									case 5:
										n.label++, (i = o[1]), (o = [0]);
										continue;
									case 7:
										(o = n.ops.pop()), n.trys.pop();
										continue;
									default:
										if (
											((a = n.trys), !(a = a.length > 0 && a[a.length - 1])) &&
											(o[0] === 6 || o[0] === 2)
										) {
											n = 0;
											continue;
										}
										if (o[0] === 3 && (!a || (o[1] > a[0] && o[1] < a[3]))) {
											n.label = o[1];
											break;
										}
										if (o[0] === 6 && n.label < a[1]) {
											(n.label = a[1]), (a = o);
											break;
										}
										if (a && n.label < a[2]) {
											(n.label = a[2]), n.ops.push(o);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								o = t.call(e, n);
							} catch (e) {
								(o = [6, e]), (i = 0);
							} finally {
								r = a = 0;
							}
						if (o[0] & 5) throw o[1];
						return { value: o[0] ? o[1] : void 0, done: !0 };
					}
				};
		Object.defineProperty(e, "__esModule", { value: !0 });
		var i = SQ(),
			a = function () {};
		e.default = (function () {
			function e(e) {
				var t = e.onError,
					n = e.onSent,
					r = e.appName,
					i = e.metricsInterval,
					o = e.disableMetrics,
					s = o === void 0 ? !1 : o,
					c = e.url,
					l = e.clientKey,
					u = e.fetch,
					d = e.headerName,
					f = e.customHeaders,
					p = f === void 0 ? {} : f;
				(this.onError = t),
					(this.onSent = n || a),
					(this.disabled = s),
					(this.metricsInterval = i * 1e3),
					(this.appName = r),
					(this.url = c instanceof URL ? c : new URL(c)),
					(this.clientKey = l),
					(this.bucket = this.createEmptyBucket()),
					(this.fetch = u),
					(this.headerName = d),
					(this.customHeaders = p);
			}
			return (
				(e.prototype.start = function () {
					var e = this;
					if (this.disabled) return !1;
					typeof this.metricsInterval == `number` &&
						this.metricsInterval > 0 &&
						setTimeout(function () {
							e.startTimer(), e.sendMetrics();
						}, 2e3);
				}),
				(e.prototype.stop = function () {
					this.timer && (clearTimeout(this.timer), delete this.timer);
				}),
				(e.prototype.createEmptyBucket = function () {
					return { start: new Date(), stop: null, toggles: {} };
				}),
				(e.prototype.getHeaders = function () {
					var e,
						t =
							((e = {}),
							(e[this.headerName] = this.clientKey),
							(e.Accept = `application/json`),
							(e[`Content-Type`] = `application/json`),
							e);
					return (
						Object.entries(this.customHeaders)
							.filter(i.notNullOrUndefined)
							.forEach(function (e) {
								var n = e[0];
								return (t[n] = e[1]);
							}),
						t
					);
				}),
				(e.prototype.sendMetrics = function () {
					return n(this, void 0, void 0, function () {
						var e, t, n;
						return r(this, function (r) {
							switch (r.label) {
								case 0:
									if (
										((e = `${this.url}/client/metrics`),
										(t = this.getPayload()),
										this.bucketIsEmpty(t))
									)
										return [2];
									r.label = 1;
								case 1:
									return (
										r.trys.push([1, 3, , 4]),
										[
											4,
											this.fetch(e, {
												cache: `no-cache`,
												method: `POST`,
												headers: this.getHeaders(),
												body: JSON.stringify(t),
											}),
										]
									);
								case 2:
									return r.sent(), this.onSent(t), [3, 4];
								case 3:
									return (
										(n = r.sent()),
										console.error(`Unleash: unable to send feature metrics`, n),
										this.onError(n),
										[3, 4]
									);
								case 4:
									return [2];
							}
						});
					});
				}),
				(e.prototype.count = function (e, t) {
					return this.disabled || !this.bucket
						? !1
						: (this.assertBucket(e),
							this.bucket.toggles[e][t ? `yes` : `no`]++,
							!0);
				}),
				(e.prototype.countVariant = function (e, t) {
					return this.disabled || !this.bucket
						? !1
						: (this.assertBucket(e),
							this.bucket.toggles[e].variants[t]
								? (this.bucket.toggles[e].variants[t] += 1)
								: (this.bucket.toggles[e].variants[t] = 1),
							!0);
				}),
				(e.prototype.assertBucket = function (e) {
					if (this.disabled || !this.bucket) return !1;
					this.bucket.toggles[e] ||
						(this.bucket.toggles[e] = { yes: 0, no: 0, variants: {} });
				}),
				(e.prototype.startTimer = function () {
					var e = this;
					this.timer = setInterval(function () {
						e.sendMetrics();
					}, this.metricsInterval);
				}),
				(e.prototype.bucketIsEmpty = function (e) {
					return Object.keys(e.bucket.toggles).length === 0;
				}),
				(e.prototype.getPayload = function () {
					var e = t(t({}, this.bucket), { stop: new Date() });
					return (
						(this.bucket = this.createEmptyBucket()),
						{ bucket: e, appName: this.appName, instanceId: `browser` }
					);
				}),
				e
			);
		})();
	}),
	_Je = i((e) => {
		var t =
				(e && e.__awaiter) ||
				function (e, t, n, r) {
					function i(e) {
						return e instanceof n
							? e
							: new n(function (t) {
									t(e);
								});
					}
					return new (n ||= Promise)(function (n, a) {
						function o(e) {
							try {
								c(r.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								c(r.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function c(e) {
							e.done ? n(e.value) : i(e.value).then(o, s);
						}
						c((r = r.apply(e, t || [])).next());
					});
				},
			n =
				(e && e.__generator) ||
				function (e, t) {
					var n = {
							label: 0,
							sent: function () {
								if (a[0] & 1) throw a[1];
								return a[1];
							},
							trys: [],
							ops: [],
						},
						r,
						i,
						a,
						o;
					return (
						(o = { next: s(0), throw: s(1), return: s(2) }),
						typeof Symbol == `function` &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(e) {
						return function (t) {
							return c([e, t]);
						};
					}
					function c(o) {
						if (r) throw TypeError(`Generator is already executing.`);
						for (; n; )
							try {
								if (
									((r = 1),
									i &&
										(a =
											o[0] & 2
												? i.return
												: o[0]
													? i.throw || ((a = i.return) && a.call(i), 0)
													: i.next) &&
										!(a = a.call(i, o[1])).done)
								)
									return a;
								switch (((i = 0), a && (o = [o[0] & 2, a.value]), o[0])) {
									case 0:
									case 1:
										a = o;
										break;
									case 4:
										return n.label++, { value: o[1], done: !1 };
									case 5:
										n.label++, (i = o[1]), (o = [0]);
										continue;
									case 7:
										(o = n.ops.pop()), n.trys.pop();
										continue;
									default:
										if (
											((a = n.trys), !(a = a.length > 0 && a[a.length - 1])) &&
											(o[0] === 6 || o[0] === 2)
										) {
											n = 0;
											continue;
										}
										if (o[0] === 3 && (!a || (o[1] > a[0] && o[1] < a[3]))) {
											n.label = o[1];
											break;
										}
										if (o[0] === 6 && n.label < a[1]) {
											(n.label = a[1]), (a = o);
											break;
										}
										if (a && n.label < a[2]) {
											(n.label = a[2]), n.ops.push(o);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								o = t.call(e, n);
							} catch (e) {
								(o = [6, e]), (i = 0);
							} finally {
								r = a = 0;
							}
						if (o[0] & 5) throw o[1];
						return { value: o[0] ? o[1] : void 0, done: !0 };
					}
				};
		Object.defineProperty(e, "__esModule", { value: !0 }),
			(e.default = (function () {
				function e() {
					this.store = new Map();
				}
				return (
					(e.prototype.save = function (e, r) {
						return t(this, void 0, void 0, function () {
							return n(this, function (t) {
								return this.store.set(e, r), [2];
							});
						});
					}),
					(e.prototype.get = function (e) {
						return t(this, void 0, void 0, function () {
							return n(this, function (t) {
								return [2, this.store.get(e)];
							});
						});
					}),
					e
				);
			})());
	}),
	vJe = i((e) => {
		var t =
				(e && e.__awaiter) ||
				function (e, t, n, r) {
					function i(e) {
						return e instanceof n
							? e
							: new n(function (t) {
									t(e);
								});
					}
					return new (n ||= Promise)(function (n, a) {
						function o(e) {
							try {
								c(r.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								c(r.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function c(e) {
							e.done ? n(e.value) : i(e.value).then(o, s);
						}
						c((r = r.apply(e, t || [])).next());
					});
				},
			n =
				(e && e.__generator) ||
				function (e, t) {
					var n = {
							label: 0,
							sent: function () {
								if (a[0] & 1) throw a[1];
								return a[1];
							},
							trys: [],
							ops: [],
						},
						r,
						i,
						a,
						o;
					return (
						(o = { next: s(0), throw: s(1), return: s(2) }),
						typeof Symbol == `function` &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(e) {
						return function (t) {
							return c([e, t]);
						};
					}
					function c(o) {
						if (r) throw TypeError(`Generator is already executing.`);
						for (; n; )
							try {
								if (
									((r = 1),
									i &&
										(a =
											o[0] & 2
												? i.return
												: o[0]
													? i.throw || ((a = i.return) && a.call(i), 0)
													: i.next) &&
										!(a = a.call(i, o[1])).done)
								)
									return a;
								switch (((i = 0), a && (o = [o[0] & 2, a.value]), o[0])) {
									case 0:
									case 1:
										a = o;
										break;
									case 4:
										return n.label++, { value: o[1], done: !1 };
									case 5:
										n.label++, (i = o[1]), (o = [0]);
										continue;
									case 7:
										(o = n.ops.pop()), n.trys.pop();
										continue;
									default:
										if (
											((a = n.trys), !(a = a.length > 0 && a[a.length - 1])) &&
											(o[0] === 6 || o[0] === 2)
										) {
											n = 0;
											continue;
										}
										if (o[0] === 3 && (!a || (o[1] > a[0] && o[1] < a[3]))) {
											n.label = o[1];
											break;
										}
										if (o[0] === 6 && n.label < a[1]) {
											(n.label = a[1]), (a = o);
											break;
										}
										if (a && n.label < a[2]) {
											(n.label = a[2]), n.ops.push(o);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								o = t.call(e, n);
							} catch (e) {
								(o = [6, e]), (i = 0);
							} finally {
								r = a = 0;
							}
						if (o[0] & 5) throw o[1];
						return { value: o[0] ? o[1] : void 0, done: !0 };
					}
				};
		Object.defineProperty(e, "__esModule", { value: !0 }),
			(e.default = (function () {
				function e() {
					this.prefix = `unleash:repository`;
				}
				return (
					(e.prototype.save = function (e, r) {
						return t(this, void 0, void 0, function () {
							var t, i;
							return n(this, function (n) {
								(t = JSON.stringify(r)), (i = `${this.prefix}:${e}`);
								try {
									window.localStorage.setItem(i, t);
								} catch (e) {
									console.error(e);
								}
								return [2];
							});
						});
					}),
					(e.prototype.get = function (e) {
						try {
							var t = `${this.prefix}:${e}`,
								n = window.localStorage.getItem(t);
							return n ? JSON.parse(n) : void 0;
						} catch (e) {
							console.error(e);
						}
					}),
					e
				);
			})());
	});
function CQ() {
	if (
		!wQ &&
		((wQ =
			(typeof crypto < `u` &&
				crypto.getRandomValues &&
				crypto.getRandomValues.bind(crypto)) ||
			(typeof msCrypto < `u` &&
				typeof msCrypto.getRandomValues == `function` &&
				msCrypto.getRandomValues.bind(msCrypto))),
		!wQ)
	)
		throw Error(
			`crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported`,
		);
	return wQ(TQ);
}
var wQ,
	TQ,
	EQ = n(() => {
		TQ = new Uint8Array(16);
	}),
	DQ,
	yJe = n(() => {
		DQ =
			/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
	});
function OQ(e) {
	return typeof e == `string` && DQ.test(e);
}
var kQ = n(() => {
	yJe();
});
function AQ(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
		n = (
			jQ[e[t + 0]] +
			jQ[e[t + 1]] +
			jQ[e[t + 2]] +
			jQ[e[t + 3]] +
			`-` +
			jQ[e[t + 4]] +
			jQ[e[t + 5]] +
			`-` +
			jQ[e[t + 6]] +
			jQ[e[t + 7]] +
			`-` +
			jQ[e[t + 8]] +
			jQ[e[t + 9]] +
			`-` +
			jQ[e[t + 10]] +
			jQ[e[t + 11]] +
			jQ[e[t + 12]] +
			jQ[e[t + 13]] +
			jQ[e[t + 14]] +
			jQ[e[t + 15]]
		).toLowerCase();
	if (!OQ(n)) throw TypeError(`Stringified UUID is invalid`);
	return n;
}
var jQ,
	MQ,
	NQ = n(() => {
		for (kQ(), jQ = [], MQ = 0; MQ < 256; ++MQ)
			jQ.push((MQ + 256).toString(16).substr(1));
	});
function bJe(e, t, n) {
	var r = (t && n) || 0,
		i = t || Array(16);
	e ||= {};
	var a = e.node || PQ,
		o = e.clockseq === void 0 ? FQ : e.clockseq;
	if (a == null || o == null) {
		var s = e.random || (e.rng || CQ)();
		(a ??= PQ = [s[0] | 1, s[1], s[2], s[3], s[4], s[5]]),
			(o ??= FQ = ((s[6] << 8) | s[7]) & 16383);
	}
	var c = e.msecs === void 0 ? Date.now() : e.msecs,
		l = e.nsecs === void 0 ? LQ + 1 : e.nsecs,
		u = c - IQ + (l - LQ) / 1e4;
	if (
		(u < 0 && e.clockseq === void 0 && (o = (o + 1) & 16383),
		(u < 0 || c > IQ) && e.nsecs === void 0 && (l = 0),
		l >= 1e4)
	)
		throw Error(`uuid.v1(): Can't create more than 10M uuids/sec`);
	(IQ = c), (LQ = l), (FQ = o), (c += 0xb1d069b5400);
	var d = ((c & 268435455) * 1e4 + l) % 4294967296;
	(i[r++] = (d >>> 24) & 255),
		(i[r++] = (d >>> 16) & 255),
		(i[r++] = (d >>> 8) & 255),
		(i[r++] = d & 255);
	var f = ((c / 4294967296) * 1e4) & 268435455;
	(i[r++] = (f >>> 8) & 255),
		(i[r++] = f & 255),
		(i[r++] = ((f >>> 24) & 15) | 16),
		(i[r++] = (f >>> 16) & 255),
		(i[r++] = (o >>> 8) | 128),
		(i[r++] = o & 255);
	for (var p = 0; p < 6; ++p) i[r + p] = a[p];
	return t || AQ(i);
}
var PQ,
	FQ,
	IQ,
	LQ,
	xJe = n(() => {
		EQ(), NQ(), (IQ = 0), (LQ = 0);
	});
function RQ(e) {
	if (!OQ(e)) throw TypeError(`Invalid UUID`);
	var t,
		n = new Uint8Array(16);
	return (
		(n[0] = (t = parseInt(e.slice(0, 8), 16)) >>> 24),
		(n[1] = (t >>> 16) & 255),
		(n[2] = (t >>> 8) & 255),
		(n[3] = t & 255),
		(n[4] = (t = parseInt(e.slice(9, 13), 16)) >>> 8),
		(n[5] = t & 255),
		(n[6] = (t = parseInt(e.slice(14, 18), 16)) >>> 8),
		(n[7] = t & 255),
		(n[8] = (t = parseInt(e.slice(19, 23), 16)) >>> 8),
		(n[9] = t & 255),
		(n[10] = ((t = parseInt(e.slice(24, 36), 16)) / 1099511627776) & 255),
		(n[11] = (t / 4294967296) & 255),
		(n[12] = (t >>> 24) & 255),
		(n[13] = (t >>> 16) & 255),
		(n[14] = (t >>> 8) & 255),
		(n[15] = t & 255),
		n
	);
}
var zQ = n(() => {
	kQ();
});
function SJe(e) {
	e = unescape(encodeURIComponent(e));
	for (var t = [], n = 0; n < e.length; ++n) t.push(e.charCodeAt(n));
	return t;
}
function BQ(e, t, n) {
	function r(e, r, i, a) {
		if (
			(typeof e == `string` && (e = SJe(e)),
			typeof r == `string` && (r = RQ(r)),
			r.length !== 16)
		)
			throw TypeError(
				`Namespace must be array-like (16 iterable integer values, 0-255)`,
			);
		var o = new Uint8Array(16 + e.length);
		if (
			(o.set(r),
			o.set(e, r.length),
			(o = n(o)),
			(o[6] = (o[6] & 15) | t),
			(o[8] = (o[8] & 63) | 128),
			i)
		) {
			a ||= 0;
			for (var s = 0; s < 16; ++s) i[a + s] = o[s];
			return i;
		}
		return AQ(o);
	}
	try {
		r.name = e;
	} catch {}
	return (r.DNS = VQ), (r.URL = HQ), r;
}
var VQ,
	HQ,
	UQ = n(() => {
		NQ(),
			zQ(),
			(VQ = `6ba7b810-9dad-11d1-80b4-00c04fd430c8`),
			(HQ = `6ba7b811-9dad-11d1-80b4-00c04fd430c8`);
	});
function CJe(e) {
	if (typeof e == `string`) {
		var t = unescape(encodeURIComponent(e));
		e = new Uint8Array(t.length);
		for (var n = 0; n < t.length; ++n) e[n] = t.charCodeAt(n);
	}
	return wJe(TJe(EJe(e), e.length * 8));
}
function wJe(e) {
	for (
		var t = [], n = e.length * 32, r = `0123456789abcdef`, i = 0;
		i < n;
		i += 8
	) {
		var a = (e[i >> 5] >>> (i % 32)) & 255,
			o = parseInt(r.charAt((a >>> 4) & 15) + r.charAt(a & 15), 16);
		t.push(o);
	}
	return t;
}
function WQ(e) {
	return (((e + 64) >>> 9) << 4) + 14 + 1;
}
function TJe(e, t) {
	(e[t >> 5] |= 128 << (t % 32)), (e[WQ(t) - 1] = t);
	for (
		var n = 1732584193, r = -271733879, i = -1732584194, a = 271733878, o = 0;
		o < e.length;
		o += 16
	) {
		var s = n,
			c = r,
			l = i,
			u = a;
		(n = qQ(n, r, i, a, e[o], 7, -680876936)),
			(a = qQ(a, n, r, i, e[o + 1], 12, -389564586)),
			(i = qQ(i, a, n, r, e[o + 2], 17, 606105819)),
			(r = qQ(r, i, a, n, e[o + 3], 22, -1044525330)),
			(n = qQ(n, r, i, a, e[o + 4], 7, -176418897)),
			(a = qQ(a, n, r, i, e[o + 5], 12, 1200080426)),
			(i = qQ(i, a, n, r, e[o + 6], 17, -1473231341)),
			(r = qQ(r, i, a, n, e[o + 7], 22, -45705983)),
			(n = qQ(n, r, i, a, e[o + 8], 7, 1770035416)),
			(a = qQ(a, n, r, i, e[o + 9], 12, -1958414417)),
			(i = qQ(i, a, n, r, e[o + 10], 17, -42063)),
			(r = qQ(r, i, a, n, e[o + 11], 22, -1990404162)),
			(n = qQ(n, r, i, a, e[o + 12], 7, 1804603682)),
			(a = qQ(a, n, r, i, e[o + 13], 12, -40341101)),
			(i = qQ(i, a, n, r, e[o + 14], 17, -1502002290)),
			(r = qQ(r, i, a, n, e[o + 15], 22, 1236535329)),
			(n = JQ(n, r, i, a, e[o + 1], 5, -165796510)),
			(a = JQ(a, n, r, i, e[o + 6], 9, -1069501632)),
			(i = JQ(i, a, n, r, e[o + 11], 14, 643717713)),
			(r = JQ(r, i, a, n, e[o], 20, -373897302)),
			(n = JQ(n, r, i, a, e[o + 5], 5, -701558691)),
			(a = JQ(a, n, r, i, e[o + 10], 9, 38016083)),
			(i = JQ(i, a, n, r, e[o + 15], 14, -660478335)),
			(r = JQ(r, i, a, n, e[o + 4], 20, -405537848)),
			(n = JQ(n, r, i, a, e[o + 9], 5, 568446438)),
			(a = JQ(a, n, r, i, e[o + 14], 9, -1019803690)),
			(i = JQ(i, a, n, r, e[o + 3], 14, -187363961)),
			(r = JQ(r, i, a, n, e[o + 8], 20, 1163531501)),
			(n = JQ(n, r, i, a, e[o + 13], 5, -1444681467)),
			(a = JQ(a, n, r, i, e[o + 2], 9, -51403784)),
			(i = JQ(i, a, n, r, e[o + 7], 14, 1735328473)),
			(r = JQ(r, i, a, n, e[o + 12], 20, -1926607734)),
			(n = YQ(n, r, i, a, e[o + 5], 4, -378558)),
			(a = YQ(a, n, r, i, e[o + 8], 11, -2022574463)),
			(i = YQ(i, a, n, r, e[o + 11], 16, 1839030562)),
			(r = YQ(r, i, a, n, e[o + 14], 23, -35309556)),
			(n = YQ(n, r, i, a, e[o + 1], 4, -1530992060)),
			(a = YQ(a, n, r, i, e[o + 4], 11, 1272893353)),
			(i = YQ(i, a, n, r, e[o + 7], 16, -155497632)),
			(r = YQ(r, i, a, n, e[o + 10], 23, -1094730640)),
			(n = YQ(n, r, i, a, e[o + 13], 4, 681279174)),
			(a = YQ(a, n, r, i, e[o], 11, -358537222)),
			(i = YQ(i, a, n, r, e[o + 3], 16, -722521979)),
			(r = YQ(r, i, a, n, e[o + 6], 23, 76029189)),
			(n = YQ(n, r, i, a, e[o + 9], 4, -640364487)),
			(a = YQ(a, n, r, i, e[o + 12], 11, -421815835)),
			(i = YQ(i, a, n, r, e[o + 15], 16, 530742520)),
			(r = YQ(r, i, a, n, e[o + 2], 23, -995338651)),
			(n = XQ(n, r, i, a, e[o], 6, -198630844)),
			(a = XQ(a, n, r, i, e[o + 7], 10, 1126891415)),
			(i = XQ(i, a, n, r, e[o + 14], 15, -1416354905)),
			(r = XQ(r, i, a, n, e[o + 5], 21, -57434055)),
			(n = XQ(n, r, i, a, e[o + 12], 6, 1700485571)),
			(a = XQ(a, n, r, i, e[o + 3], 10, -1894986606)),
			(i = XQ(i, a, n, r, e[o + 10], 15, -1051523)),
			(r = XQ(r, i, a, n, e[o + 1], 21, -2054922799)),
			(n = XQ(n, r, i, a, e[o + 8], 6, 1873313359)),
			(a = XQ(a, n, r, i, e[o + 15], 10, -30611744)),
			(i = XQ(i, a, n, r, e[o + 6], 15, -1560198380)),
			(r = XQ(r, i, a, n, e[o + 13], 21, 1309151649)),
			(n = XQ(n, r, i, a, e[o + 4], 6, -145523070)),
			(a = XQ(a, n, r, i, e[o + 11], 10, -1120210379)),
			(i = XQ(i, a, n, r, e[o + 2], 15, 718787259)),
			(r = XQ(r, i, a, n, e[o + 9], 21, -343485551)),
			(n = GQ(n, s)),
			(r = GQ(r, c)),
			(i = GQ(i, l)),
			(a = GQ(a, u));
	}
	return [n, r, i, a];
}
function EJe(e) {
	if (e.length === 0) return [];
	for (var t = e.length * 8, n = new Uint32Array(WQ(t)), r = 0; r < t; r += 8)
		n[r >> 5] |= (e[r / 8] & 255) << (r % 32);
	return n;
}
function GQ(e, t) {
	var n = (e & 65535) + (t & 65535);
	return (((e >> 16) + (t >> 16) + (n >> 16)) << 16) | (n & 65535);
}
function DJe(e, t) {
	return (e << t) | (e >>> (32 - t));
}
function KQ(e, t, n, r, i, a) {
	return GQ(DJe(GQ(GQ(t, e), GQ(r, a)), i), n);
}
function qQ(e, t, n, r, i, a, o) {
	return KQ((t & n) | (~t & r), e, t, i, a, o);
}
function JQ(e, t, n, r, i, a, o) {
	return KQ((t & r) | (n & ~r), e, t, i, a, o);
}
function YQ(e, t, n, r, i, a, o) {
	return KQ(t ^ n ^ r, e, t, i, a, o);
}
function XQ(e, t, n, r, i, a, o) {
	return KQ(n ^ (t | ~r), e, t, i, a, o);
}
var OJe = n(() => {}),
	ZQ,
	kJe = n(() => {
		UQ(), OJe(), (ZQ = BQ(`v3`, 48, CJe));
	});
function AJe(e, t, n) {
	e ||= {};
	var r = e.random || (e.rng || CQ)();
	if (((r[6] = (r[6] & 15) | 64), (r[8] = (r[8] & 63) | 128), t)) {
		n ||= 0;
		for (var i = 0; i < 16; ++i) t[n + i] = r[i];
		return t;
	}
	return AQ(r);
}
var jJe = n(() => {
	EQ(), NQ();
});
function MJe(e, t, n, r) {
	switch (e) {
		case 0:
			return (t & n) ^ (~t & r);
		case 1:
			return t ^ n ^ r;
		case 2:
			return (t & n) ^ (t & r) ^ (n & r);
		case 3:
			return t ^ n ^ r;
	}
}
function QQ(e, t) {
	return (e << t) | (e >>> (32 - t));
}
function NJe(e) {
	var t = [1518500249, 1859775393, 2400959708, 3395469782],
		n = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
	if (typeof e == `string`) {
		var r = unescape(encodeURIComponent(e));
		e = [];
		for (var i = 0; i < r.length; ++i) e.push(r.charCodeAt(i));
	} else Array.isArray(e) || (e = Array.prototype.slice.call(e));
	e.push(128);
	for (
		var a = e.length / 4 + 2, o = Math.ceil(a / 16), s = Array(o), c = 0;
		c < o;
		++c
	) {
		for (var l = new Uint32Array(16), u = 0; u < 16; ++u)
			l[u] =
				(e[c * 64 + u * 4] << 24) |
				(e[c * 64 + u * 4 + 1] << 16) |
				(e[c * 64 + u * 4 + 2] << 8) |
				e[c * 64 + u * 4 + 3];
		s[c] = l;
	}
	(s[o - 1][14] = ((e.length - 1) * 8) / 2 ** 32),
		(s[o - 1][14] = Math.floor(s[o - 1][14])),
		(s[o - 1][15] = ((e.length - 1) * 8) & 4294967295);
	for (var d = 0; d < o; ++d) {
		for (var f = new Uint32Array(80), p = 0; p < 16; ++p) f[p] = s[d][p];
		for (var m = 16; m < 80; ++m)
			f[m] = QQ(f[m - 3] ^ f[m - 8] ^ f[m - 14] ^ f[m - 16], 1);
		for (
			var h = n[0], g = n[1], _ = n[2], v = n[3], y = n[4], b = 0;
			b < 80;
			++b
		) {
			var ee = Math.floor(b / 20),
				te = (QQ(h, 5) + MJe(ee, g, _, v) + y + t[ee] + f[b]) >>> 0;
			(y = v), (v = _), (_ = QQ(g, 30) >>> 0), (g = h), (h = te);
		}
		(n[0] = (n[0] + h) >>> 0),
			(n[1] = (n[1] + g) >>> 0),
			(n[2] = (n[2] + _) >>> 0),
			(n[3] = (n[3] + v) >>> 0),
			(n[4] = (n[4] + y) >>> 0);
	}
	return [
		(n[0] >> 24) & 255,
		(n[0] >> 16) & 255,
		(n[0] >> 8) & 255,
		n[0] & 255,
		(n[1] >> 24) & 255,
		(n[1] >> 16) & 255,
		(n[1] >> 8) & 255,
		n[1] & 255,
		(n[2] >> 24) & 255,
		(n[2] >> 16) & 255,
		(n[2] >> 8) & 255,
		n[2] & 255,
		(n[3] >> 24) & 255,
		(n[3] >> 16) & 255,
		(n[3] >> 8) & 255,
		n[3] & 255,
		(n[4] >> 24) & 255,
		(n[4] >> 16) & 255,
		(n[4] >> 8) & 255,
		n[4] & 255,
	];
}
var PJe = n(() => {}),
	$Q,
	FJe = n(() => {
		UQ(), PJe(), ($Q = BQ(`v5`, 80, NJe));
	}),
	e$,
	IJe = n(() => {
		e$ = `00000000-0000-0000-0000-000000000000`;
	});
function LJe(e) {
	if (!OQ(e)) throw TypeError(`Invalid UUID`);
	return parseInt(e.substr(14, 1), 16);
}
var RJe = n(() => {
		kQ();
	}),
	zJe = r({
		NIL: () => e$,
		parse: () => RQ,
		stringify: () => AQ,
		v1: () => bJe,
		v3: () => ZQ,
		v4: () => AJe,
		v5: () => $Q,
		validate: () => OQ,
		version: () => LJe,
	}),
	BJe = n(() => {
		xJe(), kJe(), jJe(), FJe(), IJe(), RJe(), kQ(), NQ(), zQ();
	}),
	VJe = i((e) => {
		var n =
			(e && e.__assign) ||
			function () {
				return (
					(n =
						Object.assign ||
						function (e) {
							for (var t, n = 1, r = arguments.length; n < r; n++)
								for (var i in ((t = arguments[n]), t))
									Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
							return e;
						}),
					n.apply(this, arguments)
				);
			};
		Object.defineProperty(e, "__esModule", { value: !0 });
		var r = (BJe(), t(zJe));
		e.default = (function () {
			function e() {}
			return (
				(e.prototype.generateEventId = function () {
					return (0, r.v4)();
				}),
				(e.prototype.createImpressionEvent = function (e, t, r, i, a, o) {
					var s = this.createBaseEvent(e, t, r, i, a);
					return o ? n(n({}, s), { variant: o }) : s;
				}),
				(e.prototype.createBaseEvent = function (e, t, n, r, i) {
					return {
						eventType: r,
						eventId: this.generateEventId(),
						context: e,
						enabled: t,
						featureName: n,
						impressionData: i,
					};
				}),
				e
			);
		})();
	}),
	t$ = i((e) => {
		var t =
				(e && e.__extends) ||
				(function () {
					var e = function (t, n) {
						return (
							(e =
								Object.setPrototypeOf ||
								({ __proto__: [] } instanceof Array &&
									function (e, t) {
										e.__proto__ = t;
									}) ||
								function (e, t) {
									for (var n in t)
										Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
								}),
							e(t, n)
						);
					};
					return function (t, n) {
						if (typeof n != `function` && n !== null)
							throw TypeError(
								`Class extends value ` +
									String(n) +
									` is not a constructor or null`,
							);
						e(t, n);
						function r() {
							this.constructor = t;
						}
						t.prototype =
							n === null
								? Object.create(n)
								: ((r.prototype = n.prototype), new r());
					};
				})(),
			n =
				(e && e.__assign) ||
				function () {
					return (
						(n =
							Object.assign ||
							function (e) {
								for (var t, n = 1, r = arguments.length; n < r; n++)
									for (var i in ((t = arguments[n]), t))
										Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
								return e;
							}),
						n.apply(this, arguments)
					);
				},
			r =
				(e && e.__awaiter) ||
				function (e, t, n, r) {
					function i(e) {
						return e instanceof n
							? e
							: new n(function (t) {
									t(e);
								});
					}
					return new (n ||= Promise)(function (n, a) {
						function o(e) {
							try {
								c(r.next(e));
							} catch (e) {
								a(e);
							}
						}
						function s(e) {
							try {
								c(r.throw(e));
							} catch (e) {
								a(e);
							}
						}
						function c(e) {
							e.done ? n(e.value) : i(e.value).then(o, s);
						}
						c((r = r.apply(e, t || [])).next());
					});
				},
			i =
				(e && e.__generator) ||
				function (e, t) {
					var n = {
							label: 0,
							sent: function () {
								if (a[0] & 1) throw a[1];
								return a[1];
							},
							trys: [],
							ops: [],
						},
						r,
						i,
						a,
						o;
					return (
						(o = { next: s(0), throw: s(1), return: s(2) }),
						typeof Symbol == `function` &&
							(o[Symbol.iterator] = function () {
								return this;
							}),
						o
					);
					function s(e) {
						return function (t) {
							return c([e, t]);
						};
					}
					function c(o) {
						if (r) throw TypeError(`Generator is already executing.`);
						for (; n; )
							try {
								if (
									((r = 1),
									i &&
										(a =
											o[0] & 2
												? i.return
												: o[0]
													? i.throw || ((a = i.return) && a.call(i), 0)
													: i.next) &&
										!(a = a.call(i, o[1])).done)
								)
									return a;
								switch (((i = 0), a && (o = [o[0] & 2, a.value]), o[0])) {
									case 0:
									case 1:
										a = o;
										break;
									case 4:
										return n.label++, { value: o[1], done: !1 };
									case 5:
										n.label++, (i = o[1]), (o = [0]);
										continue;
									case 7:
										(o = n.ops.pop()), n.trys.pop();
										continue;
									default:
										if (
											((a = n.trys), !(a = a.length > 0 && a[a.length - 1])) &&
											(o[0] === 6 || o[0] === 2)
										) {
											n = 0;
											continue;
										}
										if (o[0] === 3 && (!a || (o[1] > a[0] && o[1] < a[3]))) {
											n.label = o[1];
											break;
										}
										if (o[0] === 6 && n.label < a[1]) {
											(n.label = a[1]), (a = o);
											break;
										}
										if (a && n.label < a[2]) {
											(n.label = a[2]), n.ops.push(o);
											break;
										}
										a[2] && n.ops.pop(), n.trys.pop();
										continue;
								}
								o = t.call(e, n);
							} catch (e) {
								(o = [6, e]), (i = 0);
							} finally {
								r = a = 0;
							}
						if (o[0] & 5) throw o[1];
						return { value: o[0] ? o[1] : void 0, done: !0 };
					}
				},
			a =
				(e && e.__spreadArray) ||
				function (e, t, n) {
					if (n || arguments.length === 2)
						for (var r = 0, i = t.length, a; r < i; r++)
							(a || !(r in t)) &&
								((a ||= Array.prototype.slice.call(t, 0, r)), (a[r] = t[r]));
					return e.concat(a || Array.prototype.slice.call(t));
				};
		Object.defineProperty(e, "__esModule", { value: !0 }),
			(e.InMemoryStorageProvider =
				e.LocalStorageProvider =
				e.UnleashClient =
				e.resolveFetch =
				e.EVENTS =
					void 0);
		var o = hJe(),
			s = gJe(),
			c = _Je();
		e.InMemoryStorageProvider = c.default;
		var l = vJe();
		e.LocalStorageProvider = l.default;
		var u = VJe(),
			d = SQ(),
			f = [`userId`, `sessionId`, `remoteAddress`];
		e.EVENTS = {
			INIT: `initialized`,
			ERROR: `error`,
			READY: `ready`,
			UPDATE: `update`,
			IMPRESSION: `impression`,
			SENT: `sent`,
		};
		var p = { IS_ENABLED: `isEnabled`, GET_VARIANT: `getVariant` },
			m = { name: `disabled`, enabled: !1 },
			h = `repo`;
		(e.resolveFetch = function () {
			try {
				if (typeof window < `u` && `fetch` in window) return fetch.bind(window);
				if (`fetch` in globalThis) return fetch.bind(globalThis);
			} catch (e) {
				console.error(`Unleash failed to resolve "fetch"`, e);
			}
		}),
			(e.UnleashClient = (function (o) {
				t(g, o);
				function g(t) {
					var r = t.storageProvider,
						i = t.url,
						a = t.clientKey,
						d = t.disableRefresh,
						f = d === void 0 ? !1 : d,
						p = t.refreshInterval,
						m = p === void 0 ? 30 : p,
						h = t.metricsInterval,
						g = h === void 0 ? 30 : h,
						_ = t.disableMetrics,
						v = _ === void 0 ? !1 : _,
						y = t.appName,
						b = t.environment,
						ee = b === void 0 ? `default` : b,
						te = t.context,
						ne = t.fetch,
						re = ne === void 0 ? (0, e.resolveFetch)() : ne,
						x = t.bootstrap,
						ie = t.bootstrapOverride,
						ae = ie === void 0 ? !0 : ie,
						oe = t.headerName,
						se = oe === void 0 ? `Authorization` : oe,
						ce = t.customHeaders,
						le = ce === void 0 ? {} : ce,
						ue = t.impressionDataAll,
						de = ue === void 0 ? !1 : ue,
						fe = t.usePOSTrequests,
						pe = fe === void 0 ? !1 : fe,
						me = o.call(this) || this;
					if (
						((me.toggles = []),
						(me.etag = ``),
						(me.readyEventEmitted = !1),
						(me.usePOSTrequests = !1),
						(me.started = !1),
						!i)
					)
						throw Error(`url is required`);
					if (!a) throw Error(`clientKey is required`);
					if (!y) throw Error(`appName is required.`);
					return (
						(me.eventsHandler = new u.default()),
						(me.impressionDataAll = de),
						(me.toggles = x && x.length > 0 ? x : []),
						(me.url = i instanceof URL ? i : new URL(i)),
						(me.clientKey = a),
						(me.headerName = se),
						(me.customHeaders = le),
						(me.storage =
							r || (typeof window < `u` ? new l.default() : new c.default())),
						(me.refreshInterval = f ? 0 : m * 1e3),
						(me.context = n({ appName: y, environment: ee }, te)),
						(me.usePOSTrequests = pe),
						(me.ready = new Promise(function (t) {
							me.init()
								.then(t)
								.catch(function (n) {
									console.error(n), me.emit(e.EVENTS.ERROR, n), t();
								});
						})),
						re ||
							console.error(
								`Unleash: You must either provide your own "fetch" implementation or run in an environment where "fetch" is available.`,
							),
						(me.fetch = re),
						(me.bootstrap = x && x.length > 0 ? x : void 0),
						(me.bootstrapOverride = ae),
						(me.metrics = new s.default({
							onError: me.emit.bind(me, e.EVENTS.ERROR),
							onSent: me.emit.bind(me, e.EVENTS.SENT),
							appName: y,
							metricsInterval: g,
							disableMetrics: v,
							url: me.url,
							clientKey: a,
							fetch: re,
							headerName: se,
							customHeaders: le,
						})),
						me
					);
				}
				return (
					(g.prototype.getAllToggles = function () {
						return a([], this.toggles, !0);
					}),
					(g.prototype.isEnabled = function (t) {
						var n = this.toggles.find(function (e) {
								return e.name === t;
							}),
							r = n ? n.enabled : !1;
						if (
							(this.metrics.count(t, r),
							n?.impressionData || this.impressionDataAll)
						) {
							var i = this.eventsHandler.createImpressionEvent(
								this.context,
								r,
								t,
								p.IS_ENABLED,
								n?.impressionData ?? void 0,
							);
							this.emit(e.EVENTS.IMPRESSION, i);
						}
						return r;
					}),
					(g.prototype.fjbDoLijCt = function (t) {
						var n = this.toggles.find(function (e) {
								return e.name === t;
							}),
							r = n?.enabled || !1,
							i = n ? n.variant : m;
						if (
							(i.name && this.metrics.countVariant(t, i.name),
							this.metrics.count(t, r),
							n?.impressionData || this.impressionDataAll)
						) {
							var a = this.eventsHandler.createImpressionEvent(
								this.context,
								r,
								t,
								p.GET_VARIANT,
								n?.impressionData ?? void 0,
								i.name,
							);
							this.emit(e.EVENTS.IMPRESSION, a);
						}
						return i;
					}),
					(g.prototype.updateContext = function (t) {
						return r(this, void 0, void 0, function () {
							var r,
								a = this;
							return i(this, function (i) {
								switch (i.label) {
									case 0:
										return (
											(t.appName || t.environment) &&
												console.warn(
													`appName and environment are static. They can't be updated with updateContext.`,
												),
											(r = {
												environment: this.context.environment,
												appName: this.context.appName,
												sessionId: this.context.sessionId,
											}),
											(this.context = n(n({}, r), t)),
											this.timerRef || this.readyEventEmitted
												? [4, this.fetchToggles()]
												: [3, 2]
										);
									case 1:
										return i.sent(), [3, 4];
									case 2:
										return this.started
											? [
													4,
													new Promise(function (t) {
														var n = function () {
															a.fetchToggles().then(function () {
																a.off(e.EVENTS.READY, n), t();
															});
														};
														a.once(e.EVENTS.READY, n);
													}),
												]
											: [3, 4];
									case 3:
										i.sent(), (i.label = 4);
									case 4:
										return [2];
								}
							});
						});
					}),
					(g.prototype.getContext = function () {
						return n({}, this.context);
					}),
					(g.prototype.setContextField = function (e, t) {
						var r, i;
						if (f.includes(e))
							this.context = n(n({}, this.context), ((r = {}), (r[e] = t), r));
						else {
							var a = n(
								n({}, this.context.properties),
								((i = {}), (i[e] = t), i),
							);
							this.context = n(n({}, this.context), { properties: a });
						}
						this.timerRef && this.fetchToggles();
					}),
					(g.prototype.init = function () {
						return r(this, void 0, void 0, function () {
							var t, r;
							return i(this, function (i) {
								switch (i.label) {
									case 0:
										return [4, this.resolveSessionId()];
									case 1:
										return (
											(t = i.sent()),
											(this.context = n({ sessionId: t }, this.context)),
											(r = this),
											[4, this.storage.get(h)]
										);
									case 2:
										return (
											(r.toggles = i.sent() || []),
											this.bootstrap &&
											(this.bootstrapOverride || this.toggles.length === 0)
												? [4, this.storage.save(h, this.bootstrap)]
												: [3, 4]
										);
									case 3:
										i.sent(),
											(this.toggles = this.bootstrap),
											this.emit(e.EVENTS.READY),
											(i.label = 4);
									case 4:
										return this.emit(e.EVENTS.INIT), [2];
								}
							});
						});
					}),
					(g.prototype.start = function () {
						return r(this, void 0, void 0, function () {
							var e,
								t = this;
							return i(this, function (n) {
								switch (n.label) {
									case 0:
										return (
											(this.started = !0),
											this.timerRef
												? (console.error(
														`Unleash SDK has already started, if you want to restart the SDK you should call client.stop() before starting again.`,
													),
													[2])
												: [4, this.ready]
										);
									case 1:
										return (
											n.sent(),
											this.metrics.start(),
											(e = this.refreshInterval),
											[4, this.fetchToggles()]
										);
									case 2:
										return (
											n.sent(),
											e > 0 &&
												(this.timerRef = setInterval(function () {
													return t.fetchToggles();
												}, e)),
											[2]
										);
								}
							});
						});
					}),
					(g.prototype.stop = function () {
						(this.timerRef &&= (clearInterval(this.timerRef), void 0)),
							this.metrics.stop();
					}),
					(g.prototype.resolveSessionId = function () {
						return r(this, void 0, void 0, function () {
							var e;
							return i(this, function (t) {
								switch (t.label) {
									case 0:
										return this.context.sessionId
											? [2, this.context.sessionId]
											: [3, 1];
									case 1:
										return [4, this.storage.get(`sessionId`)];
									case 2:
										return (
											(e = t.sent()),
											e
												? [3, 4]
												: ((e = Math.floor(Math.random() * 1e9)),
													[4, this.storage.save(`sessionId`, e)])
										);
									case 3:
										t.sent(), (t.label = 4);
									case 4:
										return [2, e];
								}
							});
						});
					}),
					(g.prototype.getHeaders = function () {
						var e,
							t =
								((e = {}),
								(e[this.headerName] = this.clientKey),
								(e.Accept = `application/json`),
								(e[`Content-Type`] = `application/json`),
								(e[`If-None-Match`] = this.etag),
								e);
						return (
							Object.entries(this.customHeaders)
								.filter(d.notNullOrUndefined)
								.forEach(function (e) {
									var n = e[0];
									return (t[n] = e[1]);
								}),
							t
						);
					}),
					(g.prototype.storeToggles = function (t) {
						return r(this, void 0, void 0, function () {
							return i(this, function (n) {
								switch (n.label) {
									case 0:
										return (
											(this.toggles = t),
											this.emit(e.EVENTS.UPDATE),
											[4, this.storage.save(h, t)]
										);
									case 1:
										return n.sent(), [2];
								}
							});
						});
					}),
					(g.prototype.fetchToggles = function () {
						return r(this, void 0, void 0, function () {
							var t, n, r, a, o, s, c;
							return i(this, function (i) {
								switch (i.label) {
									case 0:
										if (!this.fetch) return [3, 8];
										i.label = 1;
									case 1:
										return (
											i.trys.push([1, 7, , 8]),
											(t = this.usePOSTrequests),
											(n = t
												? this.url
												: (0, d.urlWithContextAsQuery)(this.url, this.context)),
											(r = t ? `POST` : `GET`),
											(a = t
												? JSON.stringify({ context: this.context })
												: void 0),
											[
												4,
												this.fetch(n.toString(), {
													method: r,
													cache: `no-cache`,
													headers: this.getHeaders(),
													body: a,
												}),
											]
										);
									case 2:
										return (
											(o = i.sent()),
											o.ok && o.status !== 304
												? ((this.etag = o.headers.get(`ETag`) || ``),
													[4, o.json()])
												: [3, 5]
										);
									case 3:
										return (s = i.sent()), [4, this.storeToggles(s.toggles)];
									case 4:
										return (
											i.sent(),
											!this.bootstrap &&
												!this.readyEventEmitted &&
												(this.emit(e.EVENTS.READY),
												(this.readyEventEmitted = !0)),
											[3, 6]
										);
									case 5:
										!o.ok &&
											o.status !== 304 &&
											(console.error(
												`Unleash: Fetching feature toggles did not have an ok response`,
											),
											this.emit(e.EVENTS.ERROR, {
												type: `HttpError`,
												code: o.status,
											})),
											(i.label = 6);
									case 6:
										return [3, 8];
									case 7:
										return (
											(c = i.sent()),
											console.error(
												`Unleash: unable to fetch feature toggles`,
												c,
											),
											this.emit(e.EVENTS.ERROR, c),
											[3, 8]
										);
									case 8:
										return [2];
								}
							});
						});
					}),
					g
				);
			})(o.TinyEmitter));
	}),
	HJe = t$(),
	UJe = `adblock-detector`,
	WJe = `guest-rewarded-ads-off`,
	GJe = () => `https://unleash.${l}/api/frontend`,
	KJe = () =>
		`*:production.79100a6984348870a017b17512833dc33326e4a41541cfc1ad4d911e`,
	qJe = class extends HJe.UnleashClient {
		firstSettle;
		fetched = !1;
		firstFetch;
		constructor() {
			super({
				url: GJe(),
				clientKey: KJe(),
				refreshInterval: 180,
				appName: `default`,
				metricsInterval: 600,
			}),
				(this.firstSettle = new Promise((e) => {
					this.on(`ready`, () => e()), this.on(`error`, () => e());
				})),
				(this.firstFetch = new Promise((e) => {
					this.on(`ready`, () => {
						(this.fetched = !0), e();
					});
				}));
		}
		whenReady() {
			return this.firstSettle;
		}
		hasFetchedFlags() {
			return this.fetched;
		}
		whenFlagsFetched() {
			return this.firstFetch;
		}
	},
	n$ = 0;
function JJe() {
	n$++;
}
function r$() {
	return n$;
}
var YJe = { id: `banner-container`, width: 320, height: 50 },
	i$ = `title-banner-container`,
	XJe = { id: i$, width: 320, height: 50 },
	a$ = { id: i$, width: 728, height: 90 },
	o$ = Promise.resolve();
function ZJe(e) {
	o$ = e.catch(() => {});
}
function QJe() {
	return o$;
}
var s$ = class e {
		static initialized = !1;
		static active = !1;
		static platformId = `mock`;
		static get bridge() {
			return (typeof window < `u` && window.bridge) || null;
		}
		static BRIDGE_SRC =
			`https://bridge.playgama.com/v1/stable/playgama-bridge.js`;
		static bridgeScriptPromise;
		static loadBridgeScript() {
			return typeof document > `u`
				? Promise.resolve(!1)
				: window.bridge
					? Promise.resolve(!0)
					: (e.bridgeScriptPromise ??= new Promise((t) => {
							let n = document.createElement(`script`);
							(n.src = e.BRIDGE_SRC),
								(n.async = !0),
								(n.onload = () => t(!0)),
								(n.onerror = () => t(!1)),
								document.head.appendChild(n);
						}));
		}
		static async init() {
			if (Q.isCrazyGames || Q.isDiscordActivity || Q.isPoki) return;
			await e.loadBridgeScript();
			let t = e.bridge;
			if (!t) {
				S.info(`Playgama bridge script not loaded, skipping initialization`);
				return;
			}
			try {
				await t.initialize(),
					(e.initialized = !0),
					(e.platformId = t.platform.id),
					(e.active = t.platform.id !== `mock`),
					S.info(`Playgama bridge initialized`, {
						platform: t.platform.id,
						language: t.platform.language,
						storage: t.storage.defaultType,
					}),
					e.registerLifecycleHandlers();
			} catch (e) {
				S.error(`Playgama bridge failed to initialize`, e);
			}
		}
		static registerLifecycleHandlers() {
			let t = e.bridge;
			t &&
				(t.platform.on(t.EVENT_NAME.AUDIO_STATE_CHANGED, (e) => {
					kt.mute(!e);
				}),
				t.platform.isAudioEnabled || kt.mute(!0));
		}
		static gameReady() {
			e.initialized &&
				e.bridge?.platform
					.sendMessage(`game_ready`)
					.catch((e) => S.warn(`Playgama game_ready failed`, e));
		}
		static sendMessage(t, n) {
			e.initialized && e.bridge?.platform.sendMessage(t, n).catch(() => {});
		}
		static get language() {
			return e.bridge?.platform.language ?? null;
		}
		static get isInterstitialSupported() {
			return e.active && !!e.bridge?.advertisement.isInterstitialSupported;
		}
		static get isRewardedSupported() {
			return e.active && !!e.bridge?.advertisement.isRewardedSupported;
		}
		static get isBannerSupported() {
			return e.active && !!e.bridge?.advertisement.isBannerSupported;
		}
		static showInterstitial(t) {
			let n = e.bridge;
			return !n || !e.active || !n.advertisement.isInterstitialSupported
				? Promise.resolve()
				: new Promise((e) => {
						n.advertisement.on(n.EVENT_NAME.INTERSTITIAL_STATE_CHANGED, (t) => {
							(t === `closed` || t === `failed`) && e();
						});
						try {
							n.advertisement.showInterstitial(t);
						} catch (t) {
							S.warn(`Playgama interstitial failed`, t), e();
						}
					});
		}
		static showRewarded(t) {
			let n = e.bridge;
			return !n || !e.active || !n.advertisement.isRewardedSupported
				? Promise.resolve(!1)
				: new Promise((e) => {
						let r = !1;
						n.advertisement.on(n.EVENT_NAME.REWARDED_STATE_CHANGED, (t) => {
							t === `rewarded`
								? (r = !0)
								: (t === `closed` || t === `failed`) && e(r);
						});
						try {
							n.advertisement.showRewarded(t);
						} catch (t) {
							S.warn(`Playgama rewarded failed`, t), e(!1);
						}
					});
		}
		static showBanner(t = `bottom`, n) {
			if (e.isBannerSupported)
				try {
					e.bridge?.advertisement.showBanner(t, n);
				} catch (e) {
					S.warn(`Playgama banner failed`, e);
				}
		}
		static hideBanner() {
			e.isBannerSupported && e.bridge?.advertisement.hideBanner();
		}
		static async storageGet(t) {
			let n = e.bridge;
			if (!n || !e.initialized) return null;
			try {
				return await n.storage.get(t);
			} catch (e) {
				return S.warn(`Playgama storage get failed`, e), null;
			}
		}
		static async storageSet(t, n) {
			let r = e.bridge;
			if (!r || !e.initialized) return !1;
			try {
				return await r.storage.set(t, n), !0;
			} catch (e) {
				return S.warn(`Playgama storage set failed`, e), !1;
			}
		}
		static async storageDelete(t) {
			let n = e.bridge;
			if (!n || !e.initialized) return !1;
			try {
				return await n.storage.delete(t), !0;
			} catch (e) {
				return S.warn(`Playgama storage delete failed`, e), !1;
			}
		}
		static get isAuthorizationSupported() {
			return e.active && !!e.bridge?.player.isAuthorizationSupported;
		}
		static get isAuthorized() {
			return !!e.bridge?.player.isAuthorized;
		}
		static get playerId() {
			return e.bridge?.player.id ?? null;
		}
		static get playerName() {
			return e.bridge?.player.name ?? null;
		}
		static async authorize(t = {}) {
			let n = e.bridge;
			if (!n || !e.isAuthorizationSupported) return !1;
			try {
				return await n.player.authorize(t), !0;
			} catch (e) {
				return S.info(`Playgama authorization failed`, e), !1;
			}
		}
	},
	$Je = {
		site: `miniblox.io`,
		preroll: `miniblox.io_preroll`,
		prerollFb: `miniblox.io_preroll-fb`,
		rewarded: `miniblox.io_video_reward`,
	},
	eYe = {},
	c$ = 1e4,
	tYe = 35e3,
	l$ = `vm-player`;
function nYe(e) {
	try {
		return window.localStorage.getItem(e);
	} catch {
		return null;
	}
}
function u$(e = window.location.hostname) {
	let t = nYe(`adProvider`);
	return t === `aiptag`
		? null
		: (eYe[e.replace(/^www\./, ``)] ?? null) || (t === `prosper` ? $Je : null);
}
function d$(e) {
	let t = window;
	(t.__VM = t.__VM || []), t.__VM.push(e);
}
function rYe(e) {
	let t = document.getElementById(`${l$}-container`);
	if (!t) {
		(t = document.createElement(`div`)), (t.id = `${l$}-container`);
		let e = document.createElement(`div`);
		(e.id = l$), t.appendChild(e), document.body.appendChild(t);
	}
	let n = document.getElementById(l$);
	return (
		(t.style.position = `fixed`),
		(t.style.zIndex = `10000`),
		(t.style.display = `flex`),
		(t.style.alignItems = `center`),
		(t.style.justifyContent = `center`),
		e
			? ((t.style.inset = `0`),
				(t.style.width = ``),
				(t.style.height = ``),
				(t.style.background = `rgba(0, 0, 0, 0.8)`),
				(n.style.width = `min(960px, 100vw)`),
				(n.style.height = `min(540px, 56.25vw)`))
			: ((t.style.inset = ``),
				(t.style.top = `0`),
				(t.style.right = `0`),
				(t.style.left = ``),
				(t.style.bottom = ``),
				(t.style.width = `240px`),
				(t.style.height = `135px`),
				(t.style.background = `transparent`),
				(n.style.width = `100%`),
				(n.style.height = `100%`)),
		(t.style.visibility = `visible`),
		t
	);
}
function iYe() {
	let e = document.getElementById(`${l$}-container`);
	e && (e.style.visibility = `hidden`);
}
function f$(e) {
	d$((t) => {
		Array.from(t.placements ?? []).forEach((n) => {
			n.anyName === e && t.removePlacement(n);
		});
	});
}
function aYe(e, t) {
	return new Promise((n) => {
		let r = !1,
			i,
			a,
			o = (e) => {
				r || ((r = !0), clearTimeout(i), clearTimeout(a), iYe(), n(e));
			},
			s = (e, n) => {
				clearTimeout(i);
				let r = () => {
					clearTimeout(i),
						f$(e),
						n
							? (S.info(`[prosper] ${e} had no ad; trying ${n}`), s(n, void 0))
							: (S.info(`[prosper] no video ad available`), o(!1));
				};
				(i = setTimeout(r, c$)),
					d$((n, s) => {
						let c = s.Placement.PLACEMENT_EVENTS;
						rYe(t.fullscreen),
							s.Config.get(e)
								.activate(l$)
								.videoApi((n) => {
									let s = n.placement(),
										l = (t) => {
											m(), f$(e), o(t);
										},
										u = () => {
											clearTimeout(i),
												(a = setTimeout(() => {
													S.warn(
														`[prosper] failsafe: video never completed, closing player`,
													),
														l(!0);
												}, tYe)),
												t.onShown?.();
										},
										d = () => {
											t.onCompleted?.(), l(!0);
										},
										f = () => l(t.grantOnSkip),
										p = () => {
											m(), r();
										},
										m = () => {
											s.off(c.SLOT_VIDEO_AD_STARTED, u),
												s.off(c.SLOT_VIDEO_ALL_ADS_COMPLETE, d),
												s.off(c.SLOT_VIDEO_AD_SKIPPED, f),
												s.off(c.SLOT_VIDEO_AD_ERROR, p);
										};
									s.on(c.SLOT_VIDEO_AD_STARTED, u),
										s.on(c.SLOT_VIDEO_ALL_ADS_COMPLETE, d),
										s.on(c.SLOT_VIDEO_AD_SKIPPED, f),
										s.on(c.SLOT_VIDEO_AD_ERROR, p);
								});
					});
			};
		s(e.preroll, e.prerollFb);
	});
}
function oYe(e, t = {}) {
	let n = e.rewarded;
	return n
		? new Promise((e) => {
				let r = !1,
					i,
					a = (t) => {
						r || ((r = !0), clearTimeout(i), e(t));
					};
				(i = setTimeout(() => {
					S.info(`[prosper] rewarded ad not ready in time`), a(!1);
				}, c$)),
					d$((e, r) => {
						let o = `${n}-known`;
						r.Config.get(n).display({ body: !0 }).setKnown(o),
							r.Config.getKnown(o).rewardedApi((e) => {
								e.on(`ready`, () => {
									clearTimeout(i), t.onShown?.(), e.show();
								}),
									e.on(`empty`, () => {
										e.clear(), a(!1);
									}),
									e.on(`rewarded`, () => {
										e.clear(), t.onCompleted?.(), a(!0);
									}),
									e.on(`closed`, () => {
										e.clear(), a(!1);
									});
							});
					});
			})
		: Promise.resolve(!1);
}
var p$ = class e {
	game;
	static AD_COOLDOWN_MS = 3 * 6e4;
	static AD_WATCHDOG_MS = 6e4;
	static shouldPlay = !0;
	static FIRST_LOOP_AD_DELAY_MS = 6e4;
	static LOOP_MARGIN_MS = 1e4;
	static NEW_PLAYER_GRACE_MS = e.FIRST_LOOP_AD_DELAY_MS;
	static MOBILE_CRAZYGAMES_LOOP = !0;
	static isLandscape() {
		try {
			return window.matchMedia(`(orientation: landscape)`).matches;
		} catch {
			return !1;
		}
	}
	static smallPlayerOnMobile(e) {
		return e && Q.isMobile && Q.isCrazyGames;
	}
	static loopPeriodMs() {
		return e.AD_COOLDOWN_MS + e.LOOP_MARGIN_MS;
	}
	static firstLoopAdDelayMs(t = Date.now()) {
		let n = e.loopPeriodMs(),
			r = parseInt(localStorage.getItem(`lastAd`) ?? ``, 10),
			i = Number.isFinite(r) ? r + e.cooldownMs + 1e3 - t : 0;
		return Math.min(Math.max(e.FIRST_LOOP_AD_DELAY_MS, i), n);
	}
	static cooldownMs = e.AD_COOLDOWN_MS;
	static adArm = null;
	static applyCadenceConfig(t) {
		if (!t || !Array.isArray(t.arms) || t.arms.length === 0) return;
		let n = (localStorage.getItem(`metrics_id`) ?? ``) + `:` + t.testId,
			r = 0;
		for (let e = 0; e < n.length; e++) r = (r * 31 + n.charCodeAt(e)) | 0;
		let i = Math.abs(r) % 100,
			a = 0;
		for (let n of t.arms)
			if (((a += n.share), i < a)) {
				(e.adArm = n.name),
					(e.cooldownMs = Math.min(
						Math.max(n.cooldownSecs * 1e3, 6e4),
						30 * 6e4,
					)),
					S.info(
						`Ad cadence arm: ${n.name} (cooldown ${Math.round(e.cooldownMs / 1e3)}s)`,
					);
				return;
			}
	}
	constructor(t) {
		(this.game = t),
			We.publicRequest(`/update_status`, void 0)
				.then((t) => {
					(e.shouldPlay = t.status), e.applyCadenceConfig(t.adCadence);
				})
				.catch((e) => {
					S.warn(`Failed to fetch ad status`, e);
				});
	}
	reportAd(t, n) {
		We.publicRequest(
			`/metrics/ad_event`,
			{ kind: t, phase: n, arm: e.adArm ?? void 0 },
			void 0,
			We.optionalAuthToken(),
		).catch(() => {});
	}
	playRewardedAd() {
		return s$.isRewardedSupported
			? (this.reportAd(`rewarded`, `shown`),
				s$
					.showRewarded(`rewarded`)
					.then((e) => (e && this.reportAd(`rewarded`, `completed`), e)))
			: Q.isCrazyGames
				? new Promise((e, t) => {
						let n = {
								adFinished: () => {
									S.info(`Finished rewarded ad`),
										this.reportAd(`rewarded`, `completed`),
										e(!0);
								},
								adError: (t) => {
									S.info(`Error rewarded ad`, t), e(!1);
								},
								adStarted: () => {
									S.info(`Started rewarded ad`),
										this.reportAd(`rewarded`, `shown`);
								},
							},
							r = window.CrazyGames?.SDK;
						if (!r?.ad) {
							S.info(`CrazyGames SDK unavailable for rewarded ad`), e(!1);
							return;
						}
						Promise.resolve(r.ad.requestAd(`rewarded`, n)).catch(() => {});
					})
				: this.playVideoAd(!0, !0, !1, `rewarded`);
	}
	playCrazyGamesAd(e, t) {
		let n = !1,
			r = () => {
				if (!n) {
					n = !0;
					try {
						t?.();
					} catch {}
				}
			},
			i = {
				adFinished: () => {
					S.info(`Finished midgame ad`),
						this.reportAd(`interstitial`, `completed`),
						e(!0);
				},
				adError: (t) => {
					S.info(`Error midgame ad`, t), r(), e(!1);
				},
				adStarted: () => {
					S.info(`Started midgame ad`),
						(n = !0),
						this.reportAd(`interstitial`, `shown`);
				},
			},
			a = window.CrazyGames?.SDK;
		if (!a?.ad) {
			S.info(`CrazyGames SDK unavailable for midgame ad`), r(), e(!1);
			return;
		}
		Promise.resolve(a.ad.requestAd(`midgame`, i)).catch(() => {});
	}
	static async showCrazyGamesBanner(e, t = YJe) {
		if (!Q.isCrazyGames || (await QJe(), !document.getElementById(t.id)))
			return;
		let n = `shown`;
		try {
			await window.CrazyGames.SDK.banner.requestBanner({
				id: t.id,
				width: t.width,
				height: t.height,
			});
		} catch (e) {
			S.error(`Banner request error`, e);
			let t = !0;
			try {
				t = !!window.CrazyGames?.SDK?.banner;
			} catch {}
			n = t ? UDe(e) : `no_sdk`;
		}
		try {
			WDe(e, n);
		} catch {}
	}
	playAdinplayAd(e, t = !1, n = !1, r = `interstitial`) {
		if (Q.isCrazyGames && !n) {
			this.playCrazyGamesAd(e);
			return;
		}
		let i = u$();
		if (i) {
			if (r === `rewarded` && i.rewarded) {
				oYe(i, {
					onShown: () => this.reportAd(`rewarded`, `shown`),
					onCompleted: () => this.reportAd(`rewarded`, `completed`),
				}).then(e);
				return;
			}
			aYe(i, {
				fullscreen: t,
				grantOnSkip: r !== `rewarded`,
				onShown: () => this.reportAd(r, `shown`),
				onCompleted: () => this.reportAd(r, `completed`),
			}).then(e);
			return;
		}
		if (r === `interstitial` && !t && !this.loopPrefersPreroll()) {
			this.playAiptagSlider(e);
			return;
		}
		let a = window.aiptag;
		if (a.adplayer === void 0 || a.adplayer.aipConfig == null) {
			S.warn(`Video ad could not be loaded`), e(!1);
			return;
		}
		this.playAiptagPreroll(a, e, t, r);
	}
	loopPrefersPreroll() {
		let t =
			!!this.game.unleash?.isEnabled(`loop-preroll-arm`) ||
			e.isLoopPrerollArm(
				localStorage.getItem(`metrics_id`),
				e.LOOP_PREROLL_SHARE_PCT,
			);
		return t && e.adArm == null && (e.adArm = `loop-preroll`), t;
	}
	static LOOP_PREROLL_SHARE_PCT = 100;
	static isLoopPrerollArm(e, t) {
		if (t >= 100) return !0;
		if (!e || t <= 0) return !1;
		let n = e + `:loop-preroll`,
			r = 0;
		for (let e = 0; e < n.length; e++) r = (r * 31 + n.charCodeAt(e)) | 0;
		return Math.abs(r) % 100 < t;
	}
	static SLIDER_PLACEMENT = `miniblox.io_preroll`;
	playAiptagSlider(e) {
		if (!this.sliderAvailable()) {
			S.warn(`Slider ad could not be loaded`), e(!1);
			return;
		}
		S.info(`Playing slider ad`);
		try {
			this.requestSlider(), this.reportAd(`interstitial`, `shown`);
		} catch (e) {
			S.warn(`Slider ad failed to start`, e);
		}
		e(!0);
	}
	sliderAvailable() {
		let e = window;
		return (
			typeof e.aipDisplayTag?.display == `function` &&
			typeof e.aiptag?.cmd?.display?.push == `function`
		);
	}
	sliderLive = !1;
	requestSlider() {
		if (!this.sliderAvailable()) return !1;
		let t = window;
		t.aiptag.cmd.display.push(() => {
			try {
				t.aipDisplayTag.destroySlot?.(e.SLIDER_PLACEMENT);
			} catch {}
			t.aipDisplayTag.display(e.SLIDER_PLACEMENT);
		}),
			(this.sliderLive = !0);
		try {
			oM(aM({ isEmbed: Ai(), hostname: window.location.hostname }), `slider`);
		} catch {}
		return !0;
	}
	clearSlider() {
		if (!this.sliderLive) return;
		this.sliderLive = !1;
		let t = window;
		typeof t.aipDisplayTag?.destroySlot != `function` ||
			typeof t.aiptag?.cmd?.display?.push != `function` ||
			t.aiptag.cmd.display.push(() => {
				try {
					t.aipDisplayTag.destroySlot(e.SLIDER_PLACEMENT);
				} catch {}
			});
	}
	static SLIDER_ON_EMPTY_PREROLL = !0;
	static EMPTY_RETRY_DELAY_MS = 6e4;
	static EMPTY_RETRY_MAX = 1;
	emptyRetryTimer = null;
	emptyRetriesUsed = 0;
	retryContext = null;
	cancelEmptyRetry() {
		this.emptyRetryTimer != null && clearTimeout(this.emptyRetryTimer),
			(this.emptyRetryTimer = null);
	}
	scheduleEmptyRetry() {
		if ((this.cancelEmptyRetry(), this.emptyRetriesUsed >= e.EMPTY_RETRY_MAX))
			return;
		let t = localStorage.getItem(`lastAd`);
		this.emptyRetryTimer = setTimeout(() => {
			this.emptyRetryTimer = null;
			try {
				this.retryEmptyLoopPreroll(t);
			} catch (e) {
				S.warn(`Empty-preroll retry failed to start`, e);
			}
		}, e.EMPTY_RETRY_DELAY_MS);
	}
	retryEmptyLoopPreroll(e) {
		if (
			localStorage.getItem(`lastAd`) === e &&
			this.shouldPlayVideoAd(Z.profile, !1, !0)
		) {
			this.emptyRetriesUsed++,
				S.info(`Retrying the loop preroll after an empty one`),
				(this.retryContext = { restoreStamp: e });
			try {
				this.playVideoAd(!1, !0, !0);
			} finally {
				this.retryContext = null;
			}
		}
	}
	playAiptagPreroll(t, n, r, i) {
		let a = i === `interstitial` && !r,
			o = e.smallPlayerOnMobile(a),
			s = document.getElementById(`preroll`);
		s && (s.style.left = o ? `env(safe-area-inset-left, 0px)` : `0px`),
			S.info(`Playing video ad (fullscreen: ${r})`);
		try {
			this.clearSlider();
		} catch {}
		let c = e.SLIDER_ON_EMPTY_PREROLL && a && !o,
			l = a ? this.retryContext : null;
		this.cancelEmptyRetry(),
			a && !l && (this.emptyRetriesUsed = 0),
			(t.adplayer.aipConfig.AD_FULLSCREEN = r),
			(t.adplayer.aipConfig.AD_MOBILEFSOFF = o),
			t.cmd.player.push(() => {
				this.reportAd(i, `shown`), t.adplayer.startPreRoll();
			}),
			(t.adplayer.aipConfig.AIP_COMPLETE = (e) => {
				document.activeElement?.blur();
				let t = e === `video-ad-completed`;
				try {
					oM(
						aM({ isEmbed: Ai(), hostname: window.location.hostname }),
						HDe(String(e)),
					);
				} catch {}
				if (
					((i !== `rewarded` || t) && this.reportAd(i, `completed`),
					c && e === `video-ad-empty`)
				)
					try {
						this.requestSlider() &&
							S.info(`Preroll came back empty; requested the slider instead`);
					} catch (e) {
						S.warn(`Slider fallback failed to start`, e);
					}
				try {
					this.settleLoopRetry(a, l, String(e));
				} catch (e) {
					S.warn(`Empty-preroll retry bookkeeping failed`, e);
				}
				n(i === `rewarded` ? t : !0);
			});
	}
	settleLoopRetry(e, t, n) {
		if (!e) return;
		let r = n === `video-ad-empty`;
		if (t) {
			let e = n === `video-ad-completed` || n === `video-ad-skipped`;
			try {
				oM(
					aM({ isEmbed: Ai(), hostname: window.location.hostname }),
					e ? `retry_filled` : `retry_empty`,
				);
			} catch {}
			r
				? t.restoreStamp != null &&
					localStorage.setItem(`lastAd`, t.restoreStamp)
				: this.game?.startRecurringAdLoop?.();
		}
		r && this.scheduleEmptyRetry();
	}
	async playVideoAd(t = !1, n = !1, r = !1, i = `interstitial`) {
		return new Promise((a) => {
			let o = !1,
				s,
				c = (e) => {
					o || ((o = !0), clearTimeout(s), a(e));
				};
			if (
				((s = setTimeout(() => {
					S.warn(
						`Video ad did not settle within ${e.AD_WATCHDOG_MS}ms; releasing the caller`,
					),
						c(!1);
				}, e.AD_WATCHDOG_MS)),
				!n && !this.shouldPlayVideoAd(Z.profile, t))
			) {
				!t && i === `interstitial` && this.reportLoopSkip(), c(!0);
				return;
			}
			let l = localStorage.getItem(`lastAd`),
				u = Date.now().toString();
			localStorage.setItem(`lastAd`, u),
				JJe(),
				s$.isInterstitialSupported && t
					? (this.reportAd(i, `shown`),
						s$.showInterstitial(`midgame`).finally(() => {
							this.reportAd(i, `completed`), c(!0);
						}))
					: Q.isCrazyGames && !r
						? this.playCrazyGamesAd(c, () => {
								localStorage.getItem(`lastAd`) === u &&
									(l == null
										? localStorage.removeItem(`lastAd`)
										: localStorage.setItem(`lastAd`, l));
							})
						: this.playAdinplayAd(c, t, r, i);
		});
	}
	skipReason = null;
	skip(e) {
		return (this.skipReason = e), !1;
	}
	reportLoopSkip() {
		let e = this.skipReason,
			t =
				e === `rank`
					? `skip_rank`
					: e === `cooldown`
						? `skip_cooldown`
						: e === `adblock`
							? `skip_adblock`
							: e === `mobile`
								? `skip_mobile`
								: `skip_other`;
		try {
			oM(aM({ isEmbed: Ai(), hostname: window.location.hostname }), t);
		} catch {}
	}
	shouldPlayVideoAd(t, n, r = !1) {
		if (((this.skipReason = null), !t)) return !0;
		if (this.game.unleash.isEnabled(`disable-ads`))
			return S.info(`Skipping video ad because of ads flag`), this.skip(`flag`);
		if (t && t.rank != null && t.rank != ``)
			return S.info(`Skipping video ad because of rank`), this.skip(`rank`);
		if (!e.shouldPlay) return this.skip(`off`);
		if ((s$.isInterstitialSupported && n) || (Q.isCrazyGames && n)) return !0;
		if (!Q.isCrazyGames && !u$()) {
			let e = window.aiptag;
			if (e && e.adplayer == null)
				return (
					S.info(
						`Skipping video ad because player could not be loaded (probably adblock)`,
					),
					this.skip(`adblock`)
				);
		}
		let i = localStorage.getItem(`lastAd`);
		if ((S.info(i), !r)) {
			if (i == null) {
				if (n)
					return (
						localStorage.setItem(
							`lastAd`,
							(Date.now() - e.cooldownMs + e.NEW_PLAYER_GRACE_MS).toString(),
						),
						S.info(`Skipping video ad because last ad was not set`),
						this.skip(`grace`)
					);
			} else if (Date.now() - parseInt(i) < e.cooldownMs)
				return (
					S.info(`Skipping video ad because last ad was played too recently`),
					this.skip(`cooldown`)
				);
		}
		return Q.isMobile &&
			Q.isCrazyGames &&
			!n &&
			!(
				e.MOBILE_CRAZYGAMES_LOOP &&
				this.game.inGame?.() === !0 &&
				e.isLandscape()
			)
			? this.skip(`mobile`)
			: !0;
	}
};
function sYe(e, t, n) {
	let r = null,
		i = null,
		a = () => {
			i = setInterval(e, t);
		};
	return (
		n != null && Number.isFinite(n) && n < t
			? (r = setTimeout(
					() => {
						(r = null), a(), e();
					},
					Math.max(0, n),
				))
			: a(),
		() => {
			r != null && clearTimeout(r),
				i != null && clearInterval(i),
				(r = null),
				(i = null);
		}
	);
}
var cYe = class e extends A {
		constructor(e) {
			super(), j.util.initPartial(e, this);
		}
		static {
			this.runtime = j;
		}
		static {
			this.typeName = `SPacketTabComplete`;
		}
		static {
			this.fields = j.util.newFieldList(() => [
				{ no: 1, name: `message`, kind: `scalar`, T: 9 },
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
	lYe = `\\lime\\Duel >\\reset\\ `;
function uYe(e) {
	$.chat.addChat({ text: lYe + e });
}
function m$(e) {
	$.chat.addChat({ text: `\\lime\\Duel >\\reset\\ \\red\\` + e });
}
var h$ = class {
		static tryExecute(e, t) {
			let n = e.trim().split(/\s+/),
				r = (n[0] ?? ``).toLowerCase();
			if (r === `duelaccept` || r === `da`) return this.accept(), !0;
			if (r === `dueldecline` || r === `dd`) return this.decline(), !0;
			if (r !== `duel`) return !1;
			let i = (n[1] ?? ``).toLowerCase();
			return i === `accept` || i === `acc`
				? (this.accept(), !0)
				: i === `decline` || i === `deny` || i === `reject`
					? (this.decline(), !0)
					: i === `help` || i === `?` || i === `h` || i === ``
						? (this.help(), !0)
						: (this.challenge(n[1], n[2]), !0);
		}
		static help() {
			for (let e of [
				`\\lime\\\\bold\\Duel Commands`,
				`\\yellow\\/duel <player> [bridge]\\gray\\ - Challenge an online player`,
				`\\yellow\\/duelaccept\\gray\\ (or \\yellow\\/da\\gray\\) - Accept a pending duel`,
				`\\yellow\\/dueldecline\\gray\\ (or \\yellow\\/dd\\gray\\) - Decline a pending duel`,
				`\\gray\\Duel requests also include clickable \\green\\Accept\\gray\\ / \\red\\Decline\\gray\\ links.`,
				`\\gray\\Default type is \\yellow\\bridge\\gray\\ (Bridge Duels). Sword Duels are temporarily unavailable.`,
			])
				$.chat.addChat({ text: e });
		}
		static challenge(e, t) {
			if (!e) {
				m$(`Usage: /duel <player> [bridge]`);
				return;
			}
			if (t && t.trim().toLowerCase() === `normal`) {
				m$(`Sword Duels (normal) are temporarily unavailable. Use bridge.`);
				return;
			}
			if (!$.party.connected) {
				m$(`Not connected to the party server.`);
				return;
			}
			$.party.inviteToDuel(e, t);
		}
		static accept() {
			if (!$.party.connected) {
				m$(`Not connected to the party server.`);
				return;
			}
			if (!$.party.pendingDuel) {
				m$(`You have no pending duel request.`);
				return;
			}
			$.party.acceptDuel(), uYe(`Accepting duel…`);
		}
		static decline() {
			if (!$.party.connected) {
				m$(`Not connected to the party server.`);
				return;
			}
			if (!$.party.pendingDuel) {
				m$(`You have no pending duel request.`);
				return;
			}
			$.party.declineDuel();
		}
	},
	dYe = `\\aqua\\Party >\\reset\\ `,
	g$ = `\\aqua\\-----------------------------------------------------`;
function _$(e) {
	$.chat.addChat({ text: dYe + e });
}
function v$(e) {
	$.chat.addChat({ text: `\\aqua\\Party >\\reset\\ \\red\\` + e });
}
var y$ = class {
		static get party() {
			return $.party;
		}
		static tryExecute(e, t) {
			let n = e.trim().split(/\s+/),
				r = (n[0] ?? ``).toLowerCase();
			if (r === `pc`) return this.chat(n.slice(1).join(` `)), !0;
			if (r === `joininvite`) return t.party.acceptGameInvite(), !0;
			if (r === `friendaccept`) return t.party.acceptLatestFriendRequest(), !0;
			if (r !== `party` && r !== `p`) return !1;
			let i = (n[1] ?? ``).toLowerCase(),
				a = n.slice(2);
			switch (i) {
				case ``:
				case `help`:
				case `?`:
				case `h`:
					this.help();
					break;
				case `create`:
					this.create();
					break;
				case `invite`:
				case `inv`:
					this.invite(a[0]);
					break;
				case `accept`:
				case `acc`:
					this.accept();
					break;
				case `join`:
					this.join(a[0]);
					break;
				case `leave`:
				case `quit`:
				case `exit`:
					this.leave();
					break;
				case `disband`:
					this.disband();
					break;
				case `list`:
				case `members`:
					this.list();
					break;
				case `kick`:
				case `remove`:
					this.kick(a[0]);
					break;
				case `promote`:
				case `leader`:
				case `transfer`:
					this.promote(a[0]);
					break;
				case `warp`:
					this.warp(t);
					break;
				case `chat`:
				case `c`:
					this.chat(a.join(` `));
					break;
				default:
					this.invite(n[1]);
					break;
			}
			return !0;
		}
		static help() {
			let e = [
				g$,
				`\\aqua\\\\bold\\Party Commands`,
				`\\yellow\\/party invite <player>\\gray\\ - Invite a player to your party`,
				`\\yellow\\/party accept\\gray\\ - Accept a pending party invite`,
				`\\yellow\\/party join <code>\\gray\\ - Join a party using its code`,
				`\\yellow\\/party leave\\gray\\ - Leave your current party`,
				`\\yellow\\/party list\\gray\\ - List the members of your party`,
				`\\yellow\\/party kick <player>\\gray\\ - Remove a player (leader only)`,
				`\\yellow\\/party promote <player>\\gray\\ - Make a player the leader`,
				`\\yellow\\/party warp\\gray\\ - Pull the party to your game (leader only)`,
				`\\yellow\\/party disband\\gray\\ - Disband the party (leader only)`,
				`\\yellow\\/party chat <msg>\\gray\\ (or \\yellow\\/pc <msg>\\gray\\) - Message the party`,
				g$,
			];
			for (let t of e) $.chat.addChat({ text: t });
		}
		static create() {
			if (this.party.inParty) {
				v$(`You are already in a party.`);
				return;
			}
			this.party.createParty();
		}
		static invite(e) {
			if (!e) {
				v$(`Usage: /party invite <player>`);
				return;
			}
			this.party.invitePlayerByUsername(e);
		}
		static accept() {
			if (this.party.inParty) {
				v$(`You are already in a party. Leave it first with /party leave.`);
				return;
			}
			if (!this.party.inviteCode) {
				v$(`You don't have a pending party invite.`);
				return;
			}
			this.party.acceptPartyInvite();
		}
		static join(e) {
			if (!e) {
				v$(`Usage: /party join <code>`);
				return;
			}
			if (this.party.inParty) {
				v$(`You are already in a party. Leave it first with /party leave.`);
				return;
			}
			this.party.joinParty(e);
		}
		static leave() {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			this.party.leaveParty();
		}
		static disband() {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to disband the party.`);
				return;
			}
			this.party.disbandParty();
		}
		static list() {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			let e = this.party.members,
				t = e.find((e) => e.isLeader),
				n = e.filter((e) => !e.isLeader);
			$.chat.addChat({ text: g$ }),
				$.chat.addChat({ text: `\\aqua\\Party Members (${e.length})` }),
				t &&
					$.chat.addChat({
						text: `\\aqua\\Party Leader: \\yellow\\${t.username}`,
					}),
				n.length &&
					$.chat.addChat({
						text: `\\aqua\\Party Members: \\white\\${n.map((e) => e.username).join(`, `)}`,
					}),
				$.chat.addChat({ text: g$ });
		}
		static kick(e) {
			if (!e) {
				v$(`Usage: /party kick <player>`);
				return;
			}
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to kick players.`);
				return;
			}
			let t = this.findMember(e);
			if (!t) {
				v$(`${e} is not in your party.`);
				return;
			}
			if (t.uuid === $.player?.profile?.uuid) {
				v$(`You can't kick yourself. Use /party leave instead.`);
				return;
			}
			this.party.kickMember(t),
				_$(`\\yellow\\${t.username}\\aqua\\ has been removed from the party.`);
		}
		static promote(e) {
			if (!e) {
				v$(`Usage: /party promote <player>`);
				return;
			}
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to promote players.`);
				return;
			}
			let t = this.findMember(e);
			if (!t) {
				v$(`${e} is not in your party.`);
				return;
			}
			if (t.isLeader) {
				v$(`${t.username} is already the party leader.`);
				return;
			}
			this.party.promoteMember(t),
				_$(`\\yellow\\${t.username}\\aqua\\ is now the party leader.`);
		}
		static warp(e) {
			if (!this.party.inParty) {
				v$(`You are not in a party.`);
				return;
			}
			if (!this.party.isLeader) {
				v$(`You must be the party leader to warp the party.`);
				return;
			}
			if (!e.inGame()) {
				v$(`You can only warp the party while you are in a game.`);
				return;
			}
			let t = e.serverInfo?.serverId;
			if (!t) {
				v$(`Couldn't determine your current game.`);
				return;
			}
			this.party.joinGame(t), _$(`Warping the party to your game...`);
		}
		static chat(e) {
			let t = e.trim();
			if (!t) {
				v$(`Usage: /party chat <message>`);
				return;
			}
			this.party.sendChat(t);
		}
		static findMember(e) {
			let t = e.toLowerCase();
			return this.party.members.find((e) => e.username.toLowerCase() === t);
		}
	},
	fYe = new Set([`msg`, `whisper`, `w`, `tell`]),
	pYe = new Set([`reply`, `r`]);
function b$(e) {
	$.chat.addChat({ text: `\\hotpink\\Whisper >\\reset\\ \\red\\` + e });
}
var x$ = class e {
		static tryExecute(t, n) {
			let r = t.trim().match(/^(\S+)(?:\s+([\s\S]+))?$/);
			if (!r) return !1;
			let i = r[1].toLowerCase(),
				a = r[2] ?? ``;
			if (pYe.has(i)) return e.reply(a), !0;
			if (fYe.has(i)) {
				let t = a.match(/^(\S+)(?:\s+([\s\S]+))?$/);
				return e.send(t?.[1], t?.[2] ?? ``), !0;
			}
			return !1;
		}
		static async reply(e) {
			let t = e.trim();
			if (!t) {
				b$(`Usage: /r <message>`);
				return;
			}
			let n = $.whispers.replyTarget;
			if (!n) {
				b$(
					`You have no one to reply to. Message a friend first with /msg <player> <message>.`,
				);
				return;
			}
			$.whispers.openConversation({
				uuid: n.uuid,
				username: n.username,
				rank: n.rank,
				skin: n.skin,
			}),
				$.whispers.send(n.uuid, t);
		}
		static async send(t, n) {
			let r = n.trim();
			if (!t || !r) {
				b$(`Usage: /msg <player> <message>`);
				return;
			}
			let i = $.player?.profile?.username;
			if (i && i.toLowerCase() === t.toLowerCase()) {
				b$(`You can't message yourself.`);
				return;
			}
			let a = await e.resolveFriend(t);
			if (!a?.uuid) {
				b$(
					`You can only message your friends. Add ${t} as a friend to message them.`,
				);
				return;
			}
			$.whispers.openConversation({
				uuid: a.uuid,
				username: a.username,
				rank: a.rank ?? null,
				skin: a.skin,
			}),
				$.whispers.send(a.uuid, r);
		}
		static async resolveFriend(e) {
			let t = e.toLowerCase(),
				n = eX()?.active;
			if (!n)
				try {
					n = (await $Y()).active;
				} catch {
					n = void 0;
				}
			return n?.find((e) => e?.username?.toLowerCase() === t);
		}
	},
	S$ = class e {
		static tryExecuteClientside(t, n) {
			let r = t.removeExtraSpaces().split(` `);
			if (r[0] == `reload`)
				return n.chunkRenderManager.reload(), HL.ssDRxNOzGjtCPZ(), !0;
			if (r[0] == `screenshot` || r[0] == `ss`) {
				let e = r[1];
				return (
					!e || e == `all`
						? LY.takeScreenshot()
						: e == `renderer` && LY.takeScreenshot(!0),
					!0
				);
			} else if (r[0] == `play`) return n.cubicBezier.playVideoAd(), !0;
			else if (r[0] == `register`)
				return (window.location = window.location + `?path=/signup/start`), !0;
			else if (r[0] == `bots`)
				return (
					Z.isAdmin()
						? n.info.menus.open(`botManager`)
						: $t({
								title: `You don't have permission to manage bots.`,
								status: `error`,
								position: `top-right`,
							}),
					!0
				);
			else if (r[0] == `block` || r[0] == `unblock`)
				return e.handleBlockCommand(r[0], r[1]), !0;
			else r[0] == `aura` || r[0];
			return !!(
				x$.tryExecute(t, n) ||
				y$.tryExecute(t, n) ||
				h$.tryExecute(t, n)
			);
		}
		static handleEffectCommand(e, t, n) {
			let r = (t) =>
					e.chat.addChat({ text: `\\purple\\Effects >\\reset\\ ` + t }),
				i = (t) =>
					e.chat.addChat({ text: `\\purple\\Effects >\\reset\\ \\red\\` + t }),
				a = t === `aura` ? IN : LN,
				o = Z?.profile?.effects,
				s = Object.keys(a).join(`, `);
			if (!o) {
				i(`Join a world first to preview effects.`);
				return;
			}
			if (!n || n == `list`) {
				r(`Available ${t}s: \\yellow\\${s}\\reset\\ (or "off").`);
				return;
			}
			if (n == `off` || n == `none` || n == `clear`) {
				(o[t] = void 0), r(`Cleared ${t}.`);
				return;
			}
			let c = n.toLowerCase();
			if (a[c] == null) {
				i(`Unknown ${t} "${n}". Try: ${s}`);
				return;
			}
			(o[t] = c), r(`${t} set to \\yellow\\${a[c].name}\\reset\\.`);
		}
		static async handleBlockCommand(e, t) {
			if (!t) {
				$t({
					title: `Usage: /${e} <player>`,
					status: `info`,
					position: `top-right`,
				});
				return;
			}
			try {
				if (e == `block`) {
					let e = await AX.block(t);
					e.success && $Y(!0),
						$t({
							title: e.success
								? `Blocked ${t}`
								: (e.message ?? `Couldn't block that player`),
							status: e.success ? `success` : `error`,
							position: `top-right`,
						});
				} else {
					let e = await AX.unblockByUsername(t);
					$t({
						title: e ? `Unblocked ${t}` : `${t} is not blocked`,
						status: e ? `success` : `info`,
						position: `top-right`,
					});
				}
			} catch {
				$t({
					title: `Couldn't ${e} that player`,
					status: `error`,
					position: `top-right`,
				});
			}
		}
	},
	C$ = {
		grinning: `😀`,
		smiley: `😃`,
		smile: `😄`,
		grin: `😁`,
		laughing: `😆`,
		satisfied: `😆`,
		sweat_smile: `😅`,
		rofl: `🤣`,
		rolling_on_the_floor_laughing: `🤣`,
		joy: `😂`,
		slightly_smiling_face: `🙂`,
		upside_down_face: `🙃`,
		wink: `😉`,
		blush: `😊`,
		innocent: `😇`,
		smiling_face_with_three_hearts: `🥰`,
		heart_eyes: `😍`,
		star_struck: `🤩`,
		kissing_heart: `😘`,
		kissing: `😗`,
		relaxed: `☺️`,
		kissing_smiling_eyes: `😙`,
		kissing_closed_eyes: `😚`,
		yum: `😋`,
		stuck_out_tongue: `😛`,
		stuck_out_tongue_winking_eye: `😜`,
		zany_face: `🤪`,
		stuck_out_tongue_closed_eyes: `😝`,
		money_mouth_face: `🤑`,
		hugs: `🤗`,
		hand_over_mouth: `🤭`,
		shushing_face: `🤫`,
		thinking: `🤔`,
		zipper_mouth_face: `🤐`,
		raised_eyebrow: `🤨`,
		neutral_face: `😐`,
		expressionless: `😑`,
		no_mouth: `😶`,
		smirk: `😏`,
		unamused: `😒`,
		roll_eyes: `🙄`,
		grimacing: `😬`,
		lying_face: `🤥`,
		relieved: `😌`,
		pensive: `😔`,
		sleepy: `😪`,
		drooling_face: `🤤`,
		sleeping: `😴`,
		mask: `😷`,
		face_with_thermometer: `🤒`,
		face_with_head_bandage: `🤕`,
		nauseated_face: `🤢`,
		vomiting_face: `🤮`,
		sneezing_face: `🤧`,
		hot_face: `🥵`,
		cold_face: `🥶`,
		woozy_face: `🥴`,
		dizzy_face: `😵`,
		exploding_head: `🤯`,
		cowboy_hat_face: `🤠`,
		partying_face: `🥳`,
		sunglasses: `😎`,
		nerd_face: `🤓`,
		monocle_face: `🧐`,
		confused: `😕`,
		worried: `😟`,
		slightly_frowning_face: `🙁`,
		frowning_face: `☹️`,
		open_mouth: `😮`,
		hushed: `😯`,
		astonished: `😲`,
		flushed: `😳`,
		pleading_face: `🥺`,
		frowning: `😦`,
		anguished: `😧`,
		fearful: `😨`,
		cold_sweat: `😰`,
		disappointed_relieved: `😥`,
		cry: `😢`,
		sob: `😭`,
		scream: `😱`,
		confounded: `😖`,
		persevere: `😣`,
		disappointed: `😞`,
		sweat: `😓`,
		weary: `😩`,
		tired_face: `😫`,
		yawning_face: `🥱`,
		triumph: `😤`,
		rage: `😡`,
		pout: `😡`,
		angry: `😠`,
		cursing_face: `🤬`,
		smiling_imp: `😈`,
		imp: `👿`,
		skull: `💀`,
		skull_and_crossbones: `☠️`,
		poop: `💩`,
		hankey: `💩`,
		shit: `💩`,
		clown_face: `🤡`,
		japanese_ogre: `👹`,
		japanese_goblin: `👺`,
		ghost: `👻`,
		alien: `👽`,
		space_invader: `👾`,
		robot: `🤖`,
		jack_o_lantern: `🎃`,
		smiley_cat: `😺`,
		smile_cat: `😸`,
		joy_cat: `😹`,
		heart_eyes_cat: `😻`,
		smirk_cat: `😼`,
		kissing_cat: `😽`,
		scream_cat: `🙀`,
		crying_cat_face: `😿`,
		pouting_cat: `😾`,
		wave: `👋`,
		raised_back_of_hand: `🤚`,
		raised_hand: `✋`,
		vulcan_salute: `🖖`,
		ok_hand: `👌`,
		pinched_fingers: `🤌`,
		pinching_hand: `🤏`,
		v: `✌️`,
		crossed_fingers: `🤞`,
		love_you_gesture: `🤟`,
		metal: `🤘`,
		call_me_hand: `🤙`,
		point_left: `👈`,
		point_right: `👉`,
		point_up_2: `👆`,
		middle_finger: `🖕`,
		fu: `🖕`,
		point_down: `👇`,
		point_up: `☝️`,
		"+1": `👍`,
		thumbsup: `👍`,
		thumbup: `👍`,
		"-1": `👎`,
		thumbsdown: `👎`,
		thumbdown: `👎`,
		fist_raised: `✊`,
		fist: `✊`,
		fist_oncoming: `👊`,
		facepunch: `👊`,
		punch: `👊`,
		fist_left: `🤛`,
		fist_right: `🤜`,
		clap: `👏`,
		raised_hands: `🙌`,
		open_hands: `👐`,
		palms_up_together: `🤲`,
		handshake: `🤝`,
		pray: `🙏`,
		writing_hand: `✍️`,
		nail_care: `💅`,
		selfie: `🤳`,
		muscle: `💪`,
		leg: `🦵`,
		foot: `🦶`,
		ear: `👂`,
		nose: `👃`,
		brain: `🧠`,
		tooth: `🦷`,
		bone: `🦴`,
		eyes: `👀`,
		eye: `👁️`,
		tongue: `👅`,
		lips: `👄`,
		baby: `👶`,
		child: `🧒`,
		boy: `👦`,
		girl: `👧`,
		man: `👨`,
		woman: `👩`,
		older_man: `👴`,
		older_woman: `👵`,
		cop: `👮`,
		guard: `💂`,
		construction_worker: `👷`,
		prince: `🤴`,
		princess: `👸`,
		santa: `🎅`,
		mrs_claus: `🤶`,
		superhero: `🦸`,
		supervillain: `🦹`,
		mage: `🧙`,
		fairy: `🧚`,
		vampire: `🧛`,
		merperson: `🧜`,
		elf: `🧝`,
		angel: `👼`,
		bride_with_veil: `👰`,
		person_with_crown: `🫅`,
		ninja: `🥷`,
		kiss: `💋`,
		kiss_mark: `💋`,
		cupid: `💘`,
		gift_heart: `💝`,
		sparkling_heart: `💖`,
		heartpulse: `💗`,
		heartbeat: `💓`,
		revolving_hearts: `💞`,
		two_hearts: `💕`,
		heart_decoration: `💟`,
		heavy_heart_exclamation: `❣️`,
		broken_heart: `💔`,
		heart: `❤️`,
		orange_heart: `🧡`,
		yellow_heart: `💛`,
		green_heart: `💚`,
		blue_heart: `💙`,
		purple_heart: `💜`,
		brown_heart: `🤎`,
		black_heart: `🖤`,
		white_heart: `🤍`,
		heart_on_fire: `❤️‍🔥`,
		anger: `💢`,
		boom: `💥`,
		collision: `💥`,
		dizzy: `💫`,
		sweat_drops: `💦`,
		dash: `💨`,
		hole: `🕳️`,
		bomb: `💣`,
		speech_balloon: `💬`,
		thought_balloon: `💭`,
		zzz: `💤`,
		100: `💯`,
		anger_right: `💢`,
		dog: `🐶`,
		cat: `🐱`,
		mouse: `🐭`,
		hamster: `🐹`,
		rabbit: `🐰`,
		fox_face: `🦊`,
		fox: `🦊`,
		bear: `🐻`,
		polar_bear: `🐻‍❄️`,
		panda_face: `🐼`,
		koala: `🐨`,
		tiger: `🐯`,
		lion: `🦁`,
		cow: `🐮`,
		pig: `🐷`,
		pig_nose: `🐽`,
		frog: `🐸`,
		monkey_face: `🐵`,
		see_no_evil: `🙈`,
		hear_no_evil: `🙉`,
		speak_no_evil: `🙊`,
		monkey: `🐒`,
		gorilla: `🦍`,
		chicken: `🐔`,
		rooster: `🐓`,
		hatching_chick: `🐣`,
		baby_chick: `🐤`,
		hatched_chick: `🐥`,
		penguin: `🐧`,
		bird: `🐦`,
		duck: `🦆`,
		eagle: `🦅`,
		owl: `🦉`,
		bat: `🦇`,
		wolf: `🐺`,
		boar: `🐗`,
		horse: `🐴`,
		unicorn: `🦄`,
		honeybee: `🐝`,
		bee: `🐝`,
		bug: `🐛`,
		butterfly: `🦋`,
		snail: `🐌`,
		lady_beetle: `🐞`,
		ant: `🐜`,
		cricket: `🦗`,
		spider: `🕷️`,
		scorpion: `🦂`,
		snake: `🐍`,
		lizard: `🦎`,
		turtle: `🐢`,
		fish: `🐟`,
		tropical_fish: `🐠`,
		blowfish: `🐡`,
		dolphin: `🐬`,
		flipper: `🐬`,
		whale: `🐳`,
		whale2: `🐋`,
		shark: `🦈`,
		octopus: `🐙`,
		crab: `🦀`,
		shrimp: `🦐`,
		squid: `🦑`,
		crocodile: `🐊`,
		elephant: `🐘`,
		rhinoceros: `🦏`,
		hippopotamus: `🦛`,
		giraffe: `🦒`,
		zebra: `🦓`,
		deer: `🦌`,
		ram: `🐏`,
		sheep: `🐑`,
		goat: `🐐`,
		camel: `🐫`,
		dromedary_camel: `🐪`,
		llama: `🦙`,
		kangaroo: `🦘`,
		dragon: `🐉`,
		dragon_face: `🐲`,
		dinosaur: `🦕`,
		t_rex: `🦖`,
		paw_prints: `🐾`,
		feet: `🐾`,
		seedling: `🌱`,
		evergreen_tree: `🌲`,
		deciduous_tree: `🌳`,
		palm_tree: `🌴`,
		cactus: `🌵`,
		herb: `🌿`,
		shamrock: `☘️`,
		four_leaf_clover: `🍀`,
		maple_leaf: `🍁`,
		fallen_leaf: `🍂`,
		leaves: `🍃`,
		mushroom: `🍄`,
		bouquet: `💐`,
		tulip: `🌷`,
		rose: `🌹`,
		wilted_flower: `🥀`,
		sunflower: `🌻`,
		blossom: `🌼`,
		cherry_blossom: `🌸`,
		hibiscus: `🌺`,
		apple: `🍎`,
		green_apple: `🍏`,
		pear: `🍐`,
		tangerine: `🍊`,
		orange: `🍊`,
		lemon: `🍋`,
		banana: `🍌`,
		watermelon: `🍉`,
		grapes: `🍇`,
		strawberry: `🍓`,
		cherries: `🍒`,
		peach: `🍑`,
		mango: `🥭`,
		pineapple: `🍍`,
		coconut: `🥥`,
		kiwi_fruit: `🥝`,
		tomato: `🍅`,
		eggplant: `🍆`,
		avocado: `🥑`,
		broccoli: `🥦`,
		corn: `🌽`,
		hot_pepper: `🌶️`,
		cucumber: `🥒`,
		carrot: `🥕`,
		potato: `🥔`,
		bread: `🍞`,
		croissant: `🥐`,
		cheese: `🧀`,
		egg: `🥚`,
		bacon: `🥓`,
		pancakes: `🥞`,
		fried_shrimp: `🍤`,
		poultry_leg: `🍗`,
		meat_on_bone: `🍖`,
		pizza: `🍕`,
		hotdog: `🌭`,
		hamburger: `🍔`,
		fries: `🍟`,
		taco: `🌮`,
		burrito: `🌯`,
		popcorn: `🍿`,
		doughnut: `🍩`,
		cookie: `🍪`,
		birthday: `🎂`,
		cake: `🍰`,
		cupcake: `🧁`,
		pie: `🥧`,
		chocolate_bar: `🍫`,
		candy: `🍬`,
		lollipop: `🍭`,
		honey_pot: `🍯`,
		icecream: `🍦`,
		ice_cream: `🍨`,
		shaved_ice: `🍧`,
		coffee: `☕`,
		tea: `🍵`,
		sake: `🍶`,
		champagne: `🍾`,
		wine_glass: `🍷`,
		cocktail: `🍸`,
		tropical_drink: `🍹`,
		beer: `🍺`,
		beers: `🍻`,
		clinking_glasses: `🥂`,
		tumbler_glass: `🥃`,
		cup_with_straw: `🥤`,
		milk_glass: `🥛`,
		soccer: `⚽`,
		basketball: `🏀`,
		football: `🏈`,
		baseball: `⚾`,
		tennis: `🎾`,
		volleyball: `🏐`,
		rugby_football: `🏉`,
		"8ball": `🎱`,
		ping_pong: `🏓`,
		badminton: `🏸`,
		goal_net: `🥅`,
		dart: `🎯`,
		bowling: `🎳`,
		video_game: `🎮`,
		game_die: `🎲`,
		jigsaw: `🧩`,
		chess_pawn: `♟️`,
		trophy: `🏆`,
		medal_sports: `🏅`,
		first_place_medal: `🥇`,
		second_place_medal: `🥈`,
		third_place_medal: `🥉`,
		crown: `👑`,
		gem: `💎`,
		ring: `💍`,
		guitar: `🎸`,
		musical_keyboard: `🎹`,
		trumpet: `🎺`,
		violin: `🎻`,
		drum: `🥁`,
		saxophone: `🎷`,
		microphone: `🎤`,
		headphones: `🎧`,
		musical_note: `🎵`,
		notes: `🎶`,
		art: `🎨`,
		clapper: `🎬`,
		camera: `📷`,
		video_camera: `📹`,
		tv: `📺`,
		radio: `📻`,
		movie_camera: `🎥`,
		car: `🚗`,
		red_car: `🚗`,
		taxi: `🚕`,
		blue_car: `🚙`,
		bus: `🚌`,
		fire_engine: `🚒`,
		ambulance: `🚑`,
		police_car: `🚓`,
		truck: `🚚`,
		tractor: `🚜`,
		motorcycle: `🏍️`,
		bike: `🚲`,
		rocket: `🚀`,
		airplane: `✈️`,
		helicopter: `🚁`,
		ship: `🚢`,
		speedboat: `🚤`,
		anchor: `⚓`,
		rotating_light: `🚨`,
		traffic_light: `🚥`,
		construction: `🚧`,
		fuelpump: `⛽`,
		house: `🏠`,
		office: `🏢`,
		hospital: `🏥`,
		bank: `🏦`,
		hotel: `🏨`,
		school: `🏫`,
		factory: `🏭`,
		castle: `🏰`,
		statue_of_liberty: `🗽`,
		tokyo_tower: `🗼`,
		bridge_at_night: `🌉`,
		city_sunset: `🌇`,
		cityscape: `🏙️`,
		tent: `⛺`,
		fountain: `⛲`,
		sunny: `☀️`,
		partly_sunny: `⛅`,
		cloud: `☁️`,
		fire: `🔥`,
		snowflake: `❄️`,
		snowman: `⛄`,
		snowman_with_snow: `☃️`,
		comet: `☄️`,
		droplet: `💧`,
		ocean: `🌊`,
		rainbow: `🌈`,
		star: `⭐`,
		star2: `🌟`,
		stars: `🌠`,
		sparkles: `✨`,
		zap: `⚡`,
		cloud_with_lightning_and_rain: `⛈️`,
		tornado: `🌪️`,
		fog: `🌫️`,
		crescent_moon: `🌙`,
		sun_with_face: `🌞`,
		full_moon: `🌕`,
		new_moon: `🌑`,
		first_quarter_moon: `🌓`,
		last_quarter_moon: `🌗`,
		full_moon_with_face: `🌝`,
		earth_americas: `🌎`,
		earth_africa: `🌍`,
		earth_asia: `🌏`,
		globe_with_meridians: `🌐`,
		gift: `🎁`,
		balloon: `🎈`,
		tada: `🎉`,
		confetti_ball: `🎊`,
		sparkler: `🎇`,
		fireworks: `🎆`,
		bell: `🔔`,
		no_bell: `🔕`,
		bulb: `💡`,
		flashlight: `🔦`,
		candle: `🕯️`,
		lock: `🔒`,
		unlock: `🔓`,
		key: `🔑`,
		hammer: `🔨`,
		axe: `🪓`,
		pick: `⛏️`,
		wrench: `🔧`,
		screwdriver: `🪛`,
		nut_and_bolt: `🔩`,
		gear: `⚙️`,
		link: `🔗`,
		chains: `⛓️`,
		gun: `🔫`,
		knife: `🔪`,
		shield: `🛡️`,
		crossed_swords: `⚔️`,
		dagger: `🗡️`,
		hourglass: `⌛`,
		hourglass_flowing_sand: `⏳`,
		watch: `⌚`,
		alarm_clock: `⏰`,
		moneybag: `💰`,
		dollar: `💵`,
		credit_card: `💳`,
		money_with_wings: `💸`,
		calendar: `📅`,
		pushpin: `📌`,
		paperclip: `📎`,
		scissors: `✂️`,
		pencil2: `✏️`,
		pen: `🖊️`,
		memo: `📝`,
		book: `📖`,
		books: `📚`,
		newspaper: `📰`,
		email: `✉️`,
		envelope: `✉️`,
		inbox_tray: `📥`,
		outbox_tray: `📤`,
		package: `📦`,
		telephone: `☎️`,
		iphone: `📱`,
		computer: `💻`,
		desktop_computer: `🖥️`,
		keyboard: `⌨️`,
		printer: `🖨️`,
		battery: `🔋`,
		electric_plug: `🔌`,
		magnet: `🧲`,
		telescope: `🔭`,
		microscope: `🔬`,
		syringe: `💉`,
		pill: `💊`,
		toilet: `🚽`,
		shower: `🚿`,
		bathtub: `🛁`,
		door: `🚪`,
		bed: `🛏️`,
		couch_and_lamp: `🛋️`,
		mag: `🔍`,
		mag_right: `🔎`,
		crystal_ball: `🔮`,
		heavy_check_mark: `✔️`,
		white_check_mark: `✅`,
		ballot_box_with_check: `☑️`,
		x: `❌`,
		negative_squared_cross_mark: `❎`,
		heavy_multiplication_x: `✖️`,
		heavy_plus_sign: `➕`,
		heavy_minus_sign: `➖`,
		heavy_division_sign: `➗`,
		question: `❓`,
		grey_question: `❔`,
		exclamation: `❗`,
		heavy_exclamation_mark: `❗`,
		grey_exclamation: `❕`,
		bangbang: `‼️`,
		interrobang: `⁉️`,
		warning: `⚠️`,
		no_entry: `⛔`,
		no_entry_sign: `🚫`,
		recycle: `♻️`,
		white_flower: `💮`,
		check: `✔️`,
		arrow_up: `⬆️`,
		arrow_down: `⬇️`,
		arrow_left: `⬅️`,
		arrow_right: `➡️`,
		arrow_upper_left: `↖️`,
		arrow_upper_right: `↗️`,
		arrow_lower_left: `↙️`,
		arrow_lower_right: `↘️`,
		arrows_clockwise: `🔄`,
		repeat: `🔁`,
		repeat_one: `🔂`,
		arrow_forward: `▶️`,
		arrow_backward: `◀️`,
		fast_forward: `⏩`,
		rewind: `⏪`,
		red_circle: `🔴`,
		orange_circle: `🟠`,
		yellow_circle: `🟡`,
		green_circle: `🟢`,
		large_blue_circle: `🔵`,
		purple_circle: `🟣`,
		brown_circle: `🟤`,
		black_circle: `⚫`,
		white_circle: `⚪`,
		red_square: `🟥`,
		orange_square: `🟧`,
		yellow_square: `🟨`,
		green_square: `🟩`,
		blue_square: `🟦`,
		purple_square: `🟪`,
		brown_square: `🟫`,
		black_large_square: `⬛`,
		white_large_square: `⬜`,
		small_red_triangle: `🔺`,
		small_red_triangle_down: `🔻`,
		diamond_shape_with_a_dot_inside: `💠`,
		ok: `🆗`,
		new: `🆕`,
		cool: `🆒`,
		free: `🆓`,
		up: `🆙`,
		sos: `🆘`,
		vs: `🆚`,
		no_good: `🙅`,
		ok_woman: `🙆`,
		information_desk_person: `💁`,
		raising_hand: `🙋`,
		bow: `🙇`,
		facepalm: `🤦`,
		shrug: `🤷`,
		musical_score: `🎼`,
		heavy_dollar_sign: `💲`,
		copyright: `©️`,
		registered: `®️`,
		tm: `™️`,
		infinity: `♾️`,
		wavy_dash: `〰️`,
		white_check: `✅`,
		star_of_david: `✡️`,
		peace_symbol: `☮️`,
		yin_yang: `☯️`,
		wheel_of_dharma: `☸️`,
		atom_symbol: `⚛️`,
		radioactive: `☢️`,
		biohazard: `☣️`,
		zap_symbol: `⚡`,
	},
	mYe = Object.entries(C$)
		.map(([e, t]) => ({ name: e, char: t }))
		.sort((e, t) => e.name.localeCompare(t.name)),
	w$ = /[a-z0-9_+-]/i;
function hYe(e, t = 10) {
	let n = e.toLowerCase();
	if (n.length === 0) return [];
	let r = [],
		i = [];
	for (let e of mYe) {
		let t = e.name.indexOf(n);
		t === 0 ? r.push(e) : t > 0 && i.push(e);
	}
	return [...r, ...i].slice(0, t);
}
function gYe(e, t) {
	let n = t - 1;
	for (; n >= 0 && w$.test(e[n]); ) n--;
	if (n < 0 || e[n] !== `:`) return null;
	let r = n > 0 ? e[n - 1] : ``;
	if (r && w$.test(r)) return null;
	let i = e.slice(n + 1, t);
	return i.length < 1 ? null : { start: n, query: i };
}
function _Ye(e) {
	return e.replace(/:([a-z0-9_+-]+):/gi, (e, t) => C$[t.toLowerCase()] ?? e);
}
var vYe = 2e3,
	yYe = [`game`, `team`, `party`];
function T$(e) {
	return `dm:${e}`;
}
function E$(e) {
	return e.startsWith(`dm:`) ? e.slice(3) : null;
}
var bYe = class e {
		inputHistory = [];
		inputHistoryIndex = 0;
		log = [];
		autoComplete = { active: !1, index: 0, list: [] };
		pendingAutoCompletes = [];
		emojiAutoComplete = { active: !1, index: 0, matches: [], start: 0, end: 0 };
		inputValue = ``;
		showInput = !1;
		channel = `game`;
		teamAvailable = !1;
		isInputCommandMode = !1;
		isInputWorldEditMode = !1;
		interactingWithLog = !1;
		lastOpenedAt = 0;
		constructor() {
			hc(this), vt((e) => this.runCommand(e));
		}
		setAutoCompleteDefault() {
			(this.autoComplete.active = !1),
				(this.autoComplete.index = 0),
				(this.autoComplete.list = []);
		}
		resetAutoComplete() {
			(this.pendingAutoCompletes = []), this.setAutoCompleteDefault();
		}
		setEmojiAutoCompleteDefault() {
			(this.emojiAutoComplete.active = !1),
				(this.emojiAutoComplete.index = 0),
				(this.emojiAutoComplete.matches = []),
				(this.emojiAutoComplete.start = 0),
				(this.emojiAutoComplete.end = 0);
		}
		updateEmojiAutoComplete(e, t) {
			if (this.isInputCommandMode) return this.setEmojiAutoCompleteDefault();
			let n = gYe(e, t);
			if (!n) return this.setEmojiAutoCompleteDefault();
			let r = hYe(n.query);
			if (r.length === 0) return this.setEmojiAutoCompleteDefault();
			(this.emojiAutoComplete.active = !0),
				(this.emojiAutoComplete.matches = r),
				(this.emojiAutoComplete.start = n.start),
				(this.emojiAutoComplete.end = t),
				(this.emojiAutoComplete.index = 0);
		}
		moveEmojiSelection(e) {
			let t = this.emojiAutoComplete.matches.length;
			t !== 0 &&
				(this.emojiAutoComplete.index =
					(((this.emojiAutoComplete.index + e) % t) + t) % t);
		}
		confirmEmojiSelection(e = this.emojiAutoComplete.index) {
			let t = this.emojiAutoComplete;
			if (!t.active) return null;
			let n = t.matches[e];
			if (!n) return null;
			let r = n.char + ` `;
			this.inputValue =
				this.inputValue.slice(0, t.start) + r + this.inputValue.slice(t.end);
			let i = t.start + r.length;
			return this.setEmojiAutoCompleteDefault(), i;
		}
		runCommand(e) {
			let t = e.trim();
			if (!t) return;
			let n = t.startsWith(`/`) ? t : `/${t}`,
				r = n.slice(1);
			if ((Kr(), !$.inGame()))
				return (
					x$.tryExecute(r, $) || y$.tryExecute(r, $) || h$.tryExecute(r, $),
					void 0
				);
			S$.tryExecuteClientside(r, $) || X.sendPacket(new IH({ text: n }));
		}
		submit(e) {
			try {
				let t = this.inputValue;
				if (((t = t.trimEnd()), t === ``)) return;
				let n = t;
				if (
					OX() &&
					!this.isInputWorldEditMode &&
					MGe(n, this.isInputCommandMode)
				) {
					this.addChat({
						text: `\\red\\Chat is turned off in your CrazyGames settings.`,
					});
					return;
				}
				this.isInputWorldEditMode
					? (t = `//` + t)
					: this.isInputCommandMode && (t = `/` + t),
					this.inputHistory[0] != t && this.inputHistory.unshift(t);
				let r = this.isInputCommandMode ? n : _Ye(n),
					i = E$(this.channel);
				if (!e.inGame()) {
					if (n.startsWith(`/`)) {
						let t = n.slice(1);
						if (
							x$.tryExecute(t, e) ||
							y$.tryExecute(t, e) ||
							h$.tryExecute(t, e)
						)
							return;
					}
					i ? e.whispers.send(i, r) : e.party.sendChat(r);
					return;
				}
				if (
					this.isInputCommandMode &&
					!this.isInputWorldEditMode &&
					S$.tryExecuteClientside(n, e)
				)
					return;
				!this.isInputCommandMode && i
					? e.whispers.send(i, r)
					: !this.isInputCommandMode && this.channel === `party`
						? e.party.sendChat(r)
						: X.sendPacket(
								new IH({
									text: this.isInputCommandMode ? t : r,
									channel:
										!this.isInputCommandMode && this.channel === `team`
											? `team`
											: void 0,
								}),
							);
			} catch (e) {
				S.error(`Error sending chat`, e);
			} finally {
				this.closeInput();
			}
		}
		get channels() {
			let e = [];
			for (let t of $.whispers.conversations.keys()) e.push(T$(t));
			return [...yYe, ...e];
		}
		isChannelAvailable(e) {
			if (e === `game`) return $.inGame();
			if (e === `team`) return this.teamAvailable;
			if (e === `party`) return $.party.inParty;
			let t = E$(e);
			return t ? $.whispers.isReachable(t) : !0;
		}
		get dmTargetUuid() {
			return E$(this.channel);
		}
		get dmTargetName() {
			let e = this.dmTargetUuid;
			return e ? ($.whispers.conversations.get(e)?.username ?? null) : null;
		}
		get hasMultipleChannels() {
			return this.channels.filter((e) => this.isChannelAvailable(e)).length > 1;
		}
		setChannel(e) {
			this.channel = e;
			let t = E$(e);
			t
				? $.whispers.setActive(t)
				: $.info.menus.isOpen(`messages`) || $.whispers.setActive(null);
		}
		cycleChannel(e = !1) {
			let t = this.channels,
				n = t.length;
			if (n === 0) return;
			let r = Math.max(0, t.indexOf(this.channel));
			for (let i = 1; i <= n; i++) {
				let a = t[(((r + (e ? -i : i)) % n) + n) % n];
				if (this.isChannelAvailable(a)) {
					this.setChannel(a);
					return;
				}
			}
		}
		ensureChannelAvailable() {
			if (this.isChannelAvailable(this.channel)) return;
			let e = this.channels.find((e) => this.isChannelAvailable(e));
			this.setChannel(e ?? `game`);
		}
		setTeamAvailable(e) {
			(this.teamAvailable = e),
				!e && this.channel === `team` && this.ensureChannelAvailable();
		}
		getHistory(e) {
			if (
				(e === `up`
					? this.inputHistoryIndex++
					: e === `down` && this.inputHistoryIndex--,
				(this.inputHistoryIndex = (0, N.clamp)(
					this.inputHistoryIndex,
					0,
					this.inputHistory.length,
				)),
				this.inputHistoryIndex <= 0)
			)
				return (this.inputHistoryIndex = 0), this.setInputValue(``);
			this.setInputValue(this.inputHistory[this.inputHistoryIndex - 1]);
		}
		setInputValue(e) {
			e.startsWith(`//`)
				? ((this.inputValue = e.substring(2)),
					(this.isInputCommandMode = !0),
					(this.isInputWorldEditMode = !0))
				: e[0] === `/`
					? ((this.inputValue = e.substring(1)),
						(this.isInputCommandMode = !0),
						(this.isInputWorldEditMode = !1))
					: ((this.inputValue = e),
						(this.isInputCommandMode = !1),
						(this.isInputWorldEditMode = !1));
		}
		openInput(e = !1) {
			(this.isInputCommandMode = e),
				(this.isInputWorldEditMode = !1),
				(this.showInput = !0),
				(this.lastOpenedAt = Date.now()),
				Q.hasMenuOpen() || EB();
		}
		openWithText(e) {
			this.openInput(), this.setInputValue(e);
		}
		closeInput() {
			(this.inputHistoryIndex = 0),
				(this.showInput = !1),
				(this.isInputCommandMode = !1),
				(this.isInputWorldEditMode = !1),
				(this.inputValue = ``),
				this.setAutoCompleteDefault(),
				this.setEmojiAutoCompleteDefault(),
				Q.hasMenuOpen() || TB();
		}
		filterUsernames(e) {
			let t = e.text;
			if (!t) return e;
			for (let n of $.world.playersIterator()) {
				let r = n.profile.username;
				t.includes(n.profile.prevUsername) &&
					(e.text = t.replace(n.profile.prevUsername, r));
			}
			return e;
		}
		addChat(e) {
			if (
				!(e.from && AX.isBlocked(e.from)) &&
				!(e.from && OX() && e.from !== Z?.profile?.uuid)
			) {
				if ((Q.isPoki && (e = this.filterUsernames(e)), e.toast))
					return nn.show(e);
				this.buzzOnMention(e.text),
					this.log.push({ ...e, t: Date.now(), timer: 0 }),
					this.log.length > vYe && this.log.shift();
			}
		}
		buzzOnMention(e) {
			if (!e) return;
			let t = Z?.name;
			if (!t) return;
			let n = e.replace(/\\[^\\]*\\/g, ``).toLowerCase(),
				r = t.toLowerCase();
			n.includes(r) && (n.trimStart().startsWith(r + `:`) || Vt.notify());
		}
		clear() {
			this.log = [];
		}
		get autoCompleteRequested() {
			return this.pendingAutoCompletes.length > 0;
		}
		requestTabComplete(e = !1) {
			this.autoComplete.active
				? this.updateInputWithAutoComplete(e)
				: this.autoCompleteRequested || this.sendTabComplete(!1);
		}
		queueAutoComplete() {
			for (let e of this.pendingAutoCompletes) e.autoShow = !0;
			if (
				this.inputValue.length === 0 ||
				(!this.isInputCommandMode && !this.autoShowsUsernames())
			) {
				this.setAutoCompleteDefault();
				return;
			}
			this.sendTabComplete(!0);
		}
		autoShowsUsernames() {
			return !Q.isMobile || !$.inGame()
				? !1
				: this.currentCompletionWord().length >= e.MOBILE_USERNAME_MIN_CHARS;
		}
		static MOBILE_USERNAME_MIN_CHARS = 2;
		acceptSuggestionOnSpace(e) {
			if (
				!this.isInputCommandMode ||
				!this.autoComplete.active ||
				this.autoComplete.list.length === 0
			)
				return !1;
			let t = e.split(` `),
				n = t[t.length - 1].toLowerCase();
			if (n.length === 0) return !1;
			let r = this.autoComplete.list;
			if (r.some((e) => e.toLowerCase() === n)) return !1;
			let i = this.autoComplete.index >= 0 ? this.autoComplete.index : 0;
			return r[i]?.toLowerCase().startsWith(n)
				? ((this.inputValue = e), this.chooseAutoComplete(i), !0)
				: !1;
		}
		sendTabComplete(e) {
			let t = this.inputValue;
			this.isInputWorldEditMode
				? (t = `//` + t)
				: this.isInputCommandMode && (t = `/` + t),
				t.length !== 0 &&
					(X.sendPacket(new cYe({ message: t })),
					this.pendingAutoCompletes.push({
						autoShow: e,
						word: this.currentCompletionWord(),
					}));
		}
		currentCompletionWord() {
			let e = this.inputValue.split(` `);
			return e[e.length - 1];
		}
		autoCompleteReceived(e) {
			let t = this.pendingAutoCompletes.shift();
			if (!this.showInput || !t) return;
			let n = this.currentCompletionWord();
			if (!n.toLowerCase().startsWith(t.word.toLowerCase())) return;
			let r = this.isInputWorldEditMode ? /^\/\// : /^\//,
				i = n.toLowerCase(),
				a = e.matches
					.map((e) => e.replace(r, ``))
					.filter((e) => e.toLowerCase().startsWith(i));
			if (a.length === 0) {
				this.setAutoCompleteDefault();
				return;
			}
			(this.autoComplete.active = !0),
				(this.autoComplete.list = a),
				(this.autoComplete.index = -1),
				t.autoShow || this.updateInputWithAutoComplete(!1);
		}
		updateInputWithAutoComplete(t) {
			let n = this.autoComplete.list,
				r = this.autoComplete.index;
			if (n.length === 1) {
				this.setAutoCompleteDefault(),
					(this.inputValue = e.trimLastWord(this.inputValue) + n[0] + ` `);
				return;
			}
			let i =
					r < 0
						? t
							? n.length - 1
							: 0
						: (r + (t ? -1 : 1) + n.length) % n.length,
				a = n[i];
			(this.autoComplete.index = i),
				(this.inputValue = e.trimLastWord(this.inputValue) + a);
		}
		previewAutoComplete(t) {
			let n = this.autoComplete.list[t];
			n !== void 0 &&
				((this.autoComplete.index = t),
				(this.inputValue = e.trimLastWord(this.inputValue) + n));
		}
		chooseAutoComplete(t) {
			let n = this.autoComplete.list[t];
			n !== void 0 &&
				((this.inputValue = e.trimLastWord(this.inputValue) + n + ` `),
				this.setAutoCompleteDefault());
		}
		confirmTabComplete() {
			this.chooseAutoComplete(
				this.autoComplete.index >= 0 ? this.autoComplete.index : 0,
			);
		}
		static trimLastWord(e) {
			return e.replace(/^\S*$/, ``).replace(/ \S*?$/, ` `);
		}
	},
	D$ = 32,
	O$ = 16,
	k$ = 8,
	A$ = [`up`, `down`, `north`, `south`, `east`, `west`],
	j$ = -16,
	M$ = 32,
	xYe = -128,
	SYe = 128,
	CYe = -64,
	wYe = 64,
	N$ = { min: [0, 0, 0], max: [1, 1, 1] },
	P$ = 1 / 32;
function F$(e, t) {
	throw Error(`Dynamic block ${e}: ${t}`);
}
function I$(e) {
	if (e.crop != null) {
		e.facing != null && F$(e.name, `crop and facing are mutually exclusive`),
			e.variant != null &&
				e.variant !== `none` &&
				F$(e.name, `crop and variant are mutually exclusive`);
		let t = e.crop.maxAge;
		return (
			(!Number.isInteger(t) || t < 1 || t > 15) &&
				F$(e.name, `crop.maxAge must be an integer 1..15`),
			t + 1
		);
	}
	let t = W$(e);
	if (t === `stairs`) return kYe;
	if (t === `slab`) return AYe;
	if (e.facing == null) return 1;
	if (e.facing === `horizontal`) return 4;
	F$(e.name, `facing must be "horizontal" (got ${JSON.stringify(e.facing)})`);
}
function L$(e, t) {
	let n = e.stages;
	return n.length === e.maxAge + 1
		? n[Math.min(t, n.length - 1)]
		: n[Math.min(n.length - 1, Math.floor((t * n.length) / (e.maxAge + 1)))];
}
function R$(e) {
	return e.facing === `horizontal`;
}
function z$(e, t) {
	let n = ((t % 4) + 4) % 4;
	if (n === 0) return e;
	let r = e.min[0],
		i = e.min[2],
		a = e.max[0],
		o = e.max[2],
		s = e.min[1],
		c = e.max[1];
	for (let e = 0; e < n; e++) {
		let e = [i, o],
			t = [1 - r, 1 - a];
		(r = Math.min(...e)),
			(a = Math.max(...e)),
			(i = Math.min(...t)),
			(o = Math.max(...t));
	}
	return { min: [r, s, i], max: [a, c, o] };
}
function B$(e, t = !1) {
	let n = (e.horizontalIndex + 2) % 4;
	return t ? (n + 3) % 4 : n;
}
var TYe = new Set([`stairs`, `inner_stairs`, `outer_stairs`]);
function EYe(e) {
	let t = typeof e == `string` ? e : e?.parent;
	for (let e = 0; t != null && e < 16; e++) {
		if (TYe.has(t)) return !0;
		t = Vp(t);
	}
	return !1;
}
var DYe = [
		{
			name: `facing`,
			type: `enum`,
			num_values: 4,
			values: [`south`, `west`, `north`, `east`],
		},
		{ name: `half`, type: `enum`, num_values: 2, values: [`top`, `bottom`] },
		{
			name: `shape`,
			type: `enum`,
			num_values: 5,
			values: [
				`straight`,
				`inner_left`,
				`inner_right`,
				`outer_left`,
				`outer_right`,
			],
		},
		{ name: `waterlogged`, type: `bool`, num_values: 2 },
	],
	OYe = [
		{
			name: `type`,
			type: `enum`,
			num_values: 3,
			values: [`top`, `bottom`, `double`],
		},
		{ name: `waterlogged`, type: `bool`, num_values: 2 },
	],
	kYe = 80,
	AYe = 6;
function jYe() {
	return F.HORIZONTALS.indexOf(F.EAST) * 20 + 10 + 0 + 1;
}
var MYe = 3,
	V$ = { min: [0, 0, 0], max: [1, 0.5, 1] },
	H$ = { min: [0.5, 0.5, 0], max: [1, 1, 1] };
function U$(e, t) {
	let n = e;
	return (
		Array.isArray(n?.min) &&
		Array.isArray(n?.max) &&
		n.min.length === 3 &&
		n.max.length === 3 &&
		n.min.every((e, n) => e === t.min[n]) &&
		n.max.every((e, n) => e === t.max[n])
	);
}
function NYe(e, t) {
	if (e.collision == null) return !0;
	if (e.collision === `block` || e.collision === `empty`) return !1;
	let n = Array.isArray(e.collision) ? e.collision : [e.collision];
	return n.length === 1
		? U$(n[0], V$)
		: t === `stairs` && n.length === 2
			? (U$(n[0], V$) && U$(n[1], H$)) || (U$(n[0], H$) && U$(n[1], V$))
			: !1;
}
function W$(e) {
	if (e.crop != null) return null;
	if (e.variant != null)
		return e.variant === `none`
			? null
			: (e.variant !== `stairs` &&
					e.variant !== `slab` &&
					F$(
						e.name,
						`variant must be "stairs", "slab" or "none" (got ${JSON.stringify(e.variant)})`,
					),
				e.variant);
	let t = typeof e.model == `string` ? e.model : e.model?.parent;
	if (t == null) return null;
	let n =
		t === `stairs` ||
		(t.endsWith(`_stairs`) && t !== `inner_stairs` && t !== `outer_stairs`)
			? `stairs`
			: t === `slab` || t.endsWith(`_slab`)
				? `slab`
				: null;
	return n == null ? null : NYe(e, n) ? n : null;
}
var G$ = [`#inner`, `#outer`, `#top`, `#double`];
function PYe(e, t, n) {
	let r = typeof t == `string` ? t : t?.parent,
		i =
			typeof t == `object` &&
			t &&
			t.textures &&
			Object.keys(t.textures).length > 0
				? t.textures
				: void 0,
		a = [];
	return (
		n === `stairs`
			? r === `stairs`
				? i &&
					(a.push({
						key: `${e.name}#inner`,
						model: { parent: `inner_stairs`, textures: i },
					}),
					a.push({
						key: `${e.name}#outer`,
						model: { parent: `outer_stairs`, textures: i },
					}))
				: r != null &&
					r.endsWith(`_stairs`) &&
					(a.push({
						key: `${e.name}#inner`,
						model: { parent: `${r}_inner`, ...(i ? { textures: i } : {}) },
					}),
					a.push({
						key: `${e.name}#outer`,
						model: { parent: `${r}_outer`, ...(i ? { textures: i } : {}) },
					}))
			: r === `slab`
				? i &&
					(a.push({
						key: `${e.name}#top`,
						model: { parent: `slab_top`, textures: i },
					}),
					a.push({
						key: `${e.name}#double`,
						model: { parent: `cube_bottom_top`, textures: i },
					}))
				: r != null &&
					r.endsWith(`_slab`) &&
					(a.push({
						key: `${e.name}#top`,
						model: { parent: `${r}_top`, ...(i ? { textures: i } : {}) },
					}),
					i &&
						a.push({
							key: `${e.name}#double`,
							model: { parent: `cube_bottom_top`, textures: i },
						})),
		a
	);
}
function K$(e, t, n, r) {
	if (!Array.isArray(e) || e.length !== t) return null;
	for (let t of e)
		if (typeof t != `number` || !Number.isFinite(t) || t < n || t > r)
			return null;
	return e;
}
function FYe(e, t) {
	let n = K$(t?.from, 3, j$, M$),
		r = K$(t?.to, 3, j$, M$);
	(!n || !r) && F$(e, `model element needs numeric from/to within [-16, 32]`);
	let i = { from: [...n], to: [...r], faces: {} };
	if (t.rotation != null) {
		let n = K$(t.rotation.origin, 3, CYe, wYe),
			r = t.rotation.axis,
			a = t.rotation.angle;
		(!n || (r !== `x` && r !== `y` && r !== `z`)) &&
			F$(e, `bad element rotation origin/axis`),
			(typeof a != `number` || !Number.isFinite(a) || Math.abs(a) > 45) &&
				F$(e, `element rotation angle must be within ±45`),
			a !== 0 &&
				(i.rotation = {
					origin: [...n],
					axis: r,
					angle: a,
					...(t.rotation.rescale === !0 ? { rescale: !0 } : {}),
				});
	}
	let a = 0;
	for (let n of A$) {
		let r = t?.faces?.[n];
		if (r == null) continue;
		(typeof r.texture != `string` ||
			r.texture.length > 128 ||
			!r.texture.startsWith(`#`)) &&
			F$(
				e,
				`element face ${n} needs a "#var" texture ref bound via the model's textures map`,
			);
		let o = { texture: r.texture };
		if (r.uv != null) {
			let t = K$(r.uv, 4, xYe, SYe);
			t || F$(e, `element face ${n} has a bad uv`), (o.uv = [...t]);
		}
		r.cullface != null &&
			(A$.includes(r.cullface) || F$(e, `element face ${n} has a bad cullface`),
			(o.cullface = r.cullface)),
			r.rotation != null &&
				([0, 90, 180, 270].includes(r.rotation) ||
					F$(e, `element face ${n} rotation must be 0/90/180/270`),
				(o.rotation = r.rotation)),
			(i.faces[n] = o),
			a++;
	}
	return a === 0 && F$(e, `model element has no faces`), i;
}
function IYe(e) {
	return e.model == null
		? ((typeof e.texture != `string` ||
				e.texture.length === 0 ||
				e.texture.length > 128) &&
				F$(e.name, `needs a texture (full-cube shorthand) or a model`),
			null)
		: q$(e.name, e.model);
}
function q$(e, t) {
	let n = (t) => {
		(t.length === 0 || t.length > 64) && F$(e, `bad model parent name`),
			zp() && !Bp(t) && F$(e, `unknown model parent "${t}"`);
	};
	if (typeof t == `string`) return n(t), { parent: t };
	typeof t != `object` && F$(e, `model must be a model name or a model object`);
	let r = {};
	if (
		(t.parent != null &&
			(typeof t.parent != `string` && F$(e, `model parent must be a string`),
			n(t.parent),
			(r.parent = t.parent)),
		t.textures != null)
	) {
		typeof t.textures != `object` && F$(e, `model textures must be a map`);
		let n = Object.entries(t.textures);
		n.length > O$ && F$(e, `too many model textures (max ${O$})`),
			(r.textures = {});
		for (let [t, i] of n)
			(t.length === 0 || t.length > 32) && F$(e, `bad model texture key`),
				(typeof i != `string` || i.length === 0 || i.length > 128) &&
					F$(e, `bad model texture value for "${t}"`),
				(r.textures[t] = i);
	}
	return (
		t.elements != null &&
			(Array.isArray(t.elements) || F$(e, `model elements must be an array`),
			t.elements.length > D$ && F$(e, `too many model elements (max ${D$})`),
			(r.elements = t.elements.map((t) => FYe(e, t)))),
		r.parent == null &&
			(r.elements == null || r.elements.length === 0) &&
			F$(e, `model needs a parent and/or elements`),
		t.sway === !0 && (r.sway = !0),
		r
	);
}
function LYe(e, t) {
	let n = K$(t?.min, 3, 0, 1.5),
		r = K$(t?.max, 3, 0, 1.5);
	(!n || !r) && F$(e, `collision box needs numeric min/max within [0, 1.5]`);
	for (let t of [0, 2])
		(n[t] > 1 || r[t] > 1) &&
			F$(
				e,
				`collision boxes may only extend past the cell vertically (y up to 1.5)`,
			);
	for (let t = 0; t < 3; t++)
		r[t] <= n[t] && F$(e, `collision box needs max > min on every axis`);
	return { min: [n[0], n[1], n[2]], max: [r[0], r[1], r[2]] };
}
function J$(e, t) {
	let n = [...e.min],
		r = [...e.max],
		i = [1, t, 1];
	for (let e = 0; e < 3; e++) {
		if (r[e] - n[e] >= P$) continue;
		let t = (r[e] + n[e]) / 2;
		(n[e] = Math.max(0, t - P$ / 2)),
			(r[e] = Math.min(i[e], n[e] + P$)),
			(n[e] = Math.max(0, r[e] - P$));
	}
	return { min: n, max: r };
}
function RYe(e) {
	if (e == null || typeof e == `string` || !e.elements?.length) return null;
	let t = [1 / 0, 1 / 0, 1 / 0],
		n = [-1 / 0, -1 / 0, -1 / 0];
	for (let r of e.elements)
		for (let e = 0; e < 3; e++)
			(t[e] = Math.min(t[e], r.from[e] / 16, r.to[e] / 16)),
				(n[e] = Math.max(n[e], r.from[e] / 16, r.to[e] / 16));
	for (let e = 0; e < 3; e++)
		(t[e] = Math.min(Math.max(t[e], 0), 1)),
			(n[e] = Math.min(Math.max(n[e], 0), 1));
	return J$({ min: t, max: n }, 1);
}
function zYe(e, t) {
	let n = RYe(t),
		r;
	if (e.collision == null) r = [n ?? N$];
	else if (e.collision === `block`) r = [N$];
	else if (e.collision === `empty`) r = [];
	else {
		let t = Array.isArray(e.collision) ? e.collision : [e.collision];
		t.length > k$ && F$(e.name, `too many collision boxes (max ${k$})`),
			(r = t.map((t) => J$(LYe(e.name, t), 1.5)));
	}
	let i = n;
	if (i == null && r.length > 0) {
		let e = [1 / 0, 1 / 0, 1 / 0],
			t = [-1 / 0, -1 / 0, -1 / 0];
		for (let n of r)
			for (let r = 0; r < 3; r++)
				(e[r] = Math.min(e[r], n.min[r])), (t[r] = Math.max(t[r], n.max[r]));
		i = { min: e, max: [t[0], Math.min(t[1], 1), t[2]] };
	}
	(i ??= N$),
		e.opaque != null &&
			typeof e.opaque != `boolean` &&
			F$(e.name, `opaque must be a boolean`),
		e.translucent != null &&
			typeof e.translucent != `boolean` &&
			F$(e.name, `translucent must be a boolean`),
		e.translucent &&
			e.opaque === !0 &&
			F$(e.name, `translucent blocks cannot be opaque`);
	let a = e.translucent ? !1 : (e.opaque ?? t == null),
		o = r.length === 1 && r[0] === N$;
	return { bounds: i, collision: r, opaque: a, shaped: t != null || !a || !o };
}
function Y$(e, t) {
	if (e.drop?.item) {
		let t = W.getItemByName(e.drop.item);
		if (t) return t;
	}
	return W.getItemByBlock(t);
}
function X$(e) {
	let t = e.drop;
	if (!t) return 1;
	let n = t.min ?? 1,
		r = t.max ?? n;
	return r > n ? n + Math.floor(Math.random() * (r - n + 1)) : n;
}
function Z$(e) {
	if (!Bp(e)) return null;
	let t = Vp(e);
	return t != null && !Bp(t) ? null : new V(e);
}
function Q$(e) {
	if (typeof e != `string`) return null;
	let t = e.trim().replace(/^#/, ``);
	return /^[0-9a-fA-F]{6}$/.test(t)
		? {
				r: parseInt(t.slice(0, 2), 16),
				g: parseInt(t.slice(2, 4), 16),
				b: parseInt(t.slice(4, 6), 16),
			}
		: null;
}
var BYe = class extends Xp {
		constructor(e) {
			super(e.name, R.plants, z.grass),
				(this.def = e),
				(this.needsRandomTick = !0),
				(this.lightOpacity = 0),
				this.setBlockBounds(0.1, 0, 0.1, 0.9, 0.25, 0.9);
		}
		get crop() {
			return this.def.crop;
		}
		hasItemForm() {
			return !1;
		}
		showInCreativeMenu() {
			return !1;
		}
		getModel(e) {
			let t = e.getProp(`age`);
			return new V(`${this.name}#age${t}`);
		}
		canPlaceBlockOn(e) {
			let t = this.crop.soil ?? `farmland`,
				n = G.tryFromName(t);
			return n != null && e.equals(n);
		}
		canBlockStay(e, t) {
			return this.canPlaceBlockOn(e.getBlockState(t.down()).getBlock());
		}
		updateTick(e, t, n) {
			if ((super.updateTick(e, t, n), !this.canBlockStay(e, t))) {
				e.setAir(t);
				return;
			}
			let r = n.getProp(`age`);
			if (r < this.crop.maxAge) {
				let i = Ab.getGrowthChance(this, e, t);
				Math.floor(Math.random() * (25 / i + 1)) === 0 &&
					e.setBlockState(t, n.withState(`age`, r + 1), 2);
			}
		}
		canPlaceBlockAt(e, t) {
			return super.canPlaceBlockAt(e, t) && this.canBlockStay(e, t);
		}
		onNeighborBlockChange(e, t, n, r) {
			this.canBlockStay(e, t) || e.setAir(t);
		}
		getCollisionBoundingBox(e, t, n) {
			return null;
		}
		grow(e, t, n) {
			let r = n.getProp(`age`) + Math.floor(Math.random() * 4) + 2;
			r > this.crop.maxAge && (r = this.crop.maxAge),
				e.setBlockState(t, n.withState(`age`, r), 2);
		}
		canGrow(e, t, n, r) {
			return n.getProp(`age`) < this.crop.maxAge;
		}
		canUseBonemeal(e, t, n) {
			return !0;
		}
		getSeedItem() {
			return W.getItemByName(this.crop.seed);
		}
		getCropItem() {
			return W.getItemByName(this.crop.crop ?? this.crop.seed);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			if ((super.dropBlockAsItemWithChance(e, t, n, r, 0), !e.isServer)) return;
			let a = n.getProp(`age`);
			if (a >= this.crop.maxAge) {
				let n = this.getSeedItem();
				if (!n) return;
				let r = 3 + i;
				for (let i = 0; i < r; ++i)
					Math.floor(Math.random() * 15) <= a &&
						Xp.spawnAsEntity(e, t, new U(n, 1, 0));
			}
		}
		getItemDropped(e) {
			let t = e?.getProp(`age`);
			return (
				(t != null && t >= this.crop.maxAge
					? this.getCropItem()
					: this.getSeedItem()) ?? W.getItemByBlock(this)
			);
		}
		getQuantityDrop(e, t) {
			return 1;
		}
		getItem(e, t) {
			return this.getSeedItem() ?? W.getItemByBlock(this);
		}
		getStateFromMeta(e) {
			return this.defaultState.withState(`age`, Math.min(e, this.crop.maxAge));
		}
		getMetaFromState(e) {
			return e.getProp(`age`);
		}
	},
	$$ = class extends Xp {
		constructor(e) {
			super(e.name, R.rock, z.stone),
				(this.def = e),
				(this.stairsFrontCache = null),
				(this.tint = Q$(e.tint));
		}
		isStairsFront() {
			return this.stairsFrontCache == null
				? zp()
					? ((this.stairsFrontCache = EYe(this.def.model)),
						this.stairsFrontCache)
					: !1
				: this.stairsFrontCache;
		}
		getModel(e) {
			let t = new V(this.name);
			if (R$(this.def)) {
				let n = e.getProp(`facing`);
				t.rotate((B$(n, this.isStairsFront()) * -Math.PI) / 2, P.Y);
			}
			return t;
		}
		getStateForPlacement(e, t, n, r, i, a, o, s) {
			if (!R$(this.def)) return this.defaultState;
			let c = s.getHorizontalDirection();
			return this.defaultState.withState(
				`facing`,
				this.isStairsFront() ? c : c.getOpposite(),
			);
		}
		getInventoryModel() {
			let e = `${this.name}#inventory`;
			return new V(Bp(e) ? e : this.name);
		}
		showInCreativeMenu(e = !1) {
			return this.def.hidden ? !1 : super.showInCreativeMenu(e);
		}
		colorMultiplier(e, t, n = -1) {
			return this.tint ?? super.colorMultiplier(e, t, n);
		}
		isTranslucent() {
			return this.def.translucent === !0;
		}
		getItemDropped() {
			return Y$(this.def, this);
		}
		getQuantityDrop() {
			return X$(this.def);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i);
			let a = this.def.drop?.xp;
			a != null &&
				a > 0 &&
				this.getItemDropped() != W.getItemByBlock(this) &&
				this.dropXpOnBlockBreak(e, t, a);
		}
	},
	VYe = class extends $$ {
		constructor(e, t) {
			super(e),
				(this.baseBounds = t.bounds),
				this.setBlockBounds(
					t.bounds.min[0],
					t.bounds.min[1],
					t.bounds.min[2],
					t.bounds.max[0],
					t.bounds.max[1],
					t.bounds.max[2],
				),
				(this.collisionBoxes = t.collision),
				t.opaque || (this.lightOpacity = 0);
		}
		facingTurns(e) {
			return R$(this.def) ? B$(e.getProp(`facing`), this.isStairsFront()) : 0;
		}
		rotatedCollision(e) {
			let t = this.facingTurns(e);
			return t === 0
				? this.collisionBoxes
				: this.collisionBoxes.map((e) => z$(e, t));
		}
		getBoundingBox(e) {
			let t = z$(this.baseBounds, this.facingTurns(e));
			return new rr(
				new E(t.min[0], t.min[1], t.min[2]),
				new E(t.max[0], t.max[1], t.max[2]),
			);
		}
		setBlockBoundsBasedOnState(e, t) {
			let n = this.getBoundingBox(e.getBlockState(t));
			this.setBlockBounds(n.min.x, n.min.y, n.min.z, n.max.x, n.max.y, n.max.z);
		}
		addCollisionBoxesToList(e, t, n, r, i, a) {
			for (let e of this.rotatedCollision(n)) {
				let n = new rr(
					new E(t.x + e.min[0], t.y + e.min[1], t.z + e.min[2]),
					new E(t.x + e.max[0], t.y + e.max[1], t.z + e.max[2]),
				);
				r.intersectsBox(n) && i.push(n);
			}
		}
		getCollisionBoundingBox(e, t, n) {
			let r = this.rotatedCollision(n);
			if (r.length === 0) return null;
			let i = new rr(new E(1 / 0, 1 / 0, 1 / 0), new E(-1 / 0, -1 / 0, -1 / 0));
			for (let e of r)
				i.min.set(
					Math.min(i.min.x, t.x + e.min[0]),
					Math.min(i.min.y, t.y + e.min[1]),
					Math.min(i.min.z, t.z + e.min[2]),
				),
					i.max.set(
						Math.max(i.max.x, t.x + e.max[0]),
						Math.max(i.max.y, t.y + e.max[1]),
						Math.max(i.max.z, t.z + e.max[2]),
					);
			return i;
		}
	},
	HYe = class extends nm {
		constructor(e) {
			super(e.name, R.rock, z.stone, !0),
				(this.def = e),
				(this.tint = Q$(e.tint)),
				(this.lightOpacity = 0);
		}
		shapeModel(e) {
			let t =
				e === `inner_left` || e === `inner_right`
					? `#inner`
					: e === `outer_left` || e === `outer_right`
						? `#outer`
						: null;
			if (t != null) {
				let e = Z$(this.name + t);
				if (e != null) return e;
			}
			return new V(this.name);
		}
		getInventoryModel() {
			let e = `${this.name}#inventory`;
			return Bp(e) ? new V(e) : super.getInventoryModel();
		}
		showInCreativeMenu(e = !1) {
			return this.def.hidden ? !1 : super.showInCreativeMenu(e);
		}
		colorMultiplier(e, t, n = -1) {
			return this.tint ?? super.colorMultiplier(e, t, n);
		}
		isTranslucent() {
			return this.def.translucent === !0;
		}
		getItemDropped() {
			return Y$(this.def, this);
		}
		getQuantityDrop() {
			return X$(this.def);
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i);
			let a = this.def.drop?.xp;
			a != null &&
				a > 0 &&
				this.getItemDropped() != W.getItemByBlock(this) &&
				this.dropXpOnBlockBreak(e, t, a);
		}
	},
	UYe = class extends em {
		constructor(e, t) {
			super(e.name, R.rock, z.stone, void 0, !0),
				(this.def = e),
				(this.hasDoubleModel = t),
				(this.tint = Q$(e.tint)),
				(this.lightOpacity = 0);
		}
		supportsDouble() {
			return this.hasDoubleModel;
		}
		getModel(e) {
			let t = e.properties.type;
			return t === `top`
				? (Z$(`${this.name}#top`) ??
						new V(this.name).withUVLock().rotate(Math.PI, P.X))
				: t === `double`
					? (Z$(`${this.name}#double`) ?? new V(this.name))
					: new V(this.name);
		}
		getInventoryModel() {
			let e = `${this.name}#inventory`;
			return Bp(e) ? new V(e) : super.getInventoryModel();
		}
		showInCreativeMenu(e = !1) {
			return this.def.hidden ? !1 : super.showInCreativeMenu(e);
		}
		colorMultiplier(e, t, n = -1) {
			return this.tint ?? super.colorMultiplier(e, t, n);
		}
		isTranslucent() {
			return this.def.translucent === !0;
		}
		getItemDropped() {
			return Y$(this.def, this);
		}
		getQuantityDrop(e, t) {
			if (!this.def.drop) return super.getQuantityDrop(e, t);
			let n = X$(this.def);
			return e?.getProp(`type`) === `double` ? n * 2 : n;
		}
		dropBlockAsItemWithChance(e, t, n, r, i) {
			super.dropBlockAsItemWithChance(e, t, n, r, i);
			let a = this.def.drop?.xp;
			a != null &&
				a > 0 &&
				this.getItemDropped() != W.getItemByBlock(this) &&
				this.dropXpOnBlockBreak(e, t, a);
		}
	},
	e1 = 0;
function t1() {
	return e1;
}
var n1 = [],
	WYe = new Map(),
	r1 = G.DYNAMIC_BLOCK_ID_BASE,
	i1 = G.DYNAMIC_BLOCK_STATE_BASE,
	a1 = null;
function GYe(e) {
	if (!(e.length === 0 || a1 == null))
		try {
			a1(
				e.map((e) => ({
					name: e.name,
					minStateId: e.minStateId,
					maxStateId: e.maxStateId,
				})),
			);
		} catch (e) {
			console.error(`dynamic-block unregister listener failed`, e);
		}
}
function KYe(e, t, n, r) {
	if (typeof e?.name != `string` || !e.name.includes(`:`))
		throw Error(
			`Dynamic block name must be namespaced (pack:block): ${e?.name}`,
		);
	if (t < G.DYNAMIC_BLOCK_ID_BASE || n < G.DYNAMIC_BLOCK_STATE_BASE)
		throw Error(`Dynamic block ${e.name} has non-dynamic id/state ${t}/${n}`);
	qYe(e);
	let i = I$(e),
		a = e.crop != null,
		o = a ? null : W$(e),
		s = a ? null : IYe(e);
	o != null &&
		s == null &&
		(s = {
			parent: o,
			textures: { bottom: e.texture, top: e.texture, side: e.texture },
		});
	let c = o == null ? [] : PYe(e, s, o),
		l = a
			? {
					shaped: !0,
					opaque: !1,
					bounds: { min: [0.1, 0, 0.1], max: [0.9, 0.25, 0.9] },
					collision: [],
				}
			: o == null
				? zYe(e, s)
				: { shaped: !0, opaque: !1, bounds: N$, collision: [] },
		u = a ? (e.hardness ?? 0) : (e.hardness ?? 1.5),
		d = F.HORIZONTALS.indexOf(F.NORTH),
		f =
			o === `stairs`
				? n + jYe()
				: o === `slab`
					? n + MYe
					: R$(e) && !a
						? n + d
						: n,
		p = a
			? [{ name: `age`, type: `int`, num_values: i }]
			: o === `stairs`
				? DYe
				: o === `slab`
					? OYe
					: R$(e)
						? [
								{
									name: `facing`,
									type: `enum`,
									num_values: 4,
									values: [`south`, `west`, `north`, `east`],
								},
							]
						: [];
	if (
		(Jse({
			id: t,
			displayName: e.displayName,
			name: e.name,
			hardness: u,
			resistance: e.resistance ?? u * 5,
			minStateId: n,
			maxStateId: n + i - 1,
			states: p,
			defaultState: f,
			emitLight: e.light ?? 0,
			filterLight: l.opaque ? 15 : 0,
			opaqueCube: l.opaque,
			transparent: !l.opaque,
		}),
		a)
	) {
		let t = e.crop;
		for (let n = 0; n <= t.maxAge; n++)
			Rp(`${e.name}#age${n}`, {
				parent: `crop`,
				textures: { crop: L$(t, n), particle: L$(t, n) },
			});
		Rp(e.name, {
			parent: `crop`,
			textures: { crop: L$(t, 0), particle: L$(t, 0) },
		});
	} else {
		Rp(e.name, s ?? e.texture);
		for (let e of c) Rp(e.key, e.model);
	}
	e.inventoryModel != null &&
		Rp(`${e.name}#inventory`, q$(e.name, e.inventoryModel));
	let m;
	a ||
		((m = r == null ? Cle(e.name) : wle(e.name, r)),
		Hu({
			id: m,
			name: e.name,
			displayName: e.displayName,
			stackSize: 64,
			maxDurability: void 0,
		}));
	try {
		let t = G.addDynamic(
			a
				? new BYe(e)
				: o === `stairs`
					? new HYe(e)
					: o === `slab`
						? new UYe(
								e,
								c.some((t) => t.key === `${e.name}#double`),
							)
						: l.shaped
							? new VYe(e, l)
							: new $$(e),
		);
		return (
			a || W.addDynamic(o === `slab` ? new r_(t) : new im(t)),
			n1.push(t),
			e1++,
			Og(),
			t
		);
	} catch (t) {
		jp(e.name), Hp(e.name), Hp(`${e.name}#inventory`);
		for (let t of G$) Hp(`${e.name}${t}`);
		if (a && e.crop)
			for (let t = 0; t <= e.crop.maxAge; t++) Hp(`${e.name}#age${t}`);
		throw (m != null && Uu(e.name), t);
	}
}
function qYe(e) {
	if (e.crop == null) return;
	let t = e.crop;
	(!Number.isInteger(t.maxAge) || t.maxAge < 1 || t.maxAge > 15) &&
		F$(e.name, `crop.maxAge must be an integer 1..15`),
		(typeof t.seed != `string` || !t.seed) &&
			F$(e.name, `crop.seed is required`),
		t.crop != null &&
			typeof t.crop != `string` &&
			F$(e.name, `crop.crop must be an item name string`),
		t.soil != null &&
			typeof t.soil != `string` &&
			F$(e.name, `crop.soil must be a block name string`),
		(!Array.isArray(t.stages) ||
			t.stages.length < 1 ||
			t.stages.length > t.maxAge + 1) &&
			F$(e.name, `crop.stages must be 1..${t.maxAge + 1} sprite keys`);
	for (let n of t.stages)
		(typeof n != `string` || !n) &&
			F$(e.name, `crop.stages entries must be non-empty sprite keys`);
	(e.collision = `empty`), (e.opaque = !1), (e.hidden = !0);
}
function o1(e) {
	YYe();
	let t = [];
	for (let { id: n, stateId: r, def: i, itemId: a } of e) {
		let e = I$(i);
		WYe.set(i.name, { id: n, stateId: r, stateCount: e }),
			(r1 = Math.max(r1, n + 1)),
			(i1 = Math.max(i1, r + e));
		try {
			KYe(i, n, r, a), t.push(i);
		} catch {}
	}
	for (let e of t) Ih(e.name, e, () => {});
}
function JYe() {
	return n1.map((e) => ({
		id: e.id,
		stateId: e.minStateId,
		def: e.def,
		itemId: W.getItemByName(e.def.name)?.id,
	}));
}
function YYe() {
	GYe(n1);
	let e = new Set();
	for (let t of n1) {
		let n = W.getItemByBlock(t);
		n && (e.add(n.id), W.removeDynamic(n)),
			G.removeDynamic(t),
			jp(t.name),
			Hp(t.name),
			Hp(`${t.name}#inventory`);
		for (let e of G$) Hp(`${t.name}${e}`);
		if (t.def.crop)
			for (let e = 0; e <= t.def.crop.maxAge; e++) Hp(`${t.name}#age${e}`);
		Uu(t.name);
	}
	e.size > 0 && (Hce(e), Oh.removeDynamicSmeltingForIds(e)),
		(n1.length = 0),
		e1++,
		Og();
}
var s1 = null,
	c1 = -1,
	l1 = -1,
	u1 = !1;
function XYe() {
	return $.serverInfo?.serverCategory === `planets`;
}
function d1() {
	let e = XYe();
	return (
		(!s1 || c1 !== Ph() || l1 !== t1() || u1 !== e) &&
			((s1 = Array.from(W.creativeMenuItemsIterator(!1, e))),
			(c1 = Ph()),
			(l1 = t1()),
			(u1 = e)),
		s1
	);
}
var f1 = !1,
	ZYe = 24;
function QYe() {
	if (f1) return;
	f1 = !0;
	let e = d1(),
		t = 0,
		n = () => {
			let r = Math.min(t + ZYe, e.length);
			for (; t < r; t++)
				try {
					mR(e[t]);
				} catch {}
			t < e.length && p1(n);
		};
	p1(n);
}
function p1(e) {
	typeof window.requestIdleCallback == `function`
		? window.requestIdleCallback(e, { timeout: 1e3 })
		: setTimeout(e, 16);
}
var m1 = `recentPlayers`;
function h1(e) {
	return e.replace(/^(?:\\[^\\]*\\)*\[[DWL]?(?:#\d+|T\d+)\]\\reset\\\s*/, ``);
}
var g1 = new (class {
		players = [];
		constructor() {
			hc(this), this.load();
		}
		load() {
			try {
				let e = window.localStorage.getItem(m1);
				if (!e) return;
				let t = JSON.parse(e);
				if (!Array.isArray(t)) return;
				this.players = t
					.filter(
						(e) =>
							e && typeof e.uuid == `string` && typeof e.username == `string`,
					)
					.map((e) => ({ ...e, username: h1(e.username) }))
					.filter((e) => e.persistent || !va(e.username))
					.slice(0, 20);
			} catch (e) {
				S.error(`Failed to load recent players`, e);
			}
		}
		persist() {
			try {
				window.localStorage.setItem(m1, JSON.stringify(this.players));
			} catch (e) {
				S.error(`Failed to save recent players`, e);
			}
		}
		record(e) {
			let t = e.uuid;
			if (!t) return;
			let n = h1(e.name ?? ``);
			n !== `` &&
				(Us(() => {
					let r = {
							uuid: t,
							username: n,
							rank: e.rank,
							discordBoosting: e.discordBoosting,
							skin: e.skin,
							level: e.level,
							persistent: e.persistent,
							lastSeen: Date.now(),
						},
						i = this.players.filter((e) => e.uuid !== t);
					i.unshift(r), (this.players = i.slice(0, 20));
				}),
				this.persist());
		}
		remove(e) {
			Us(() => {
				this.players = this.players.filter((t) => t.uuid !== e);
			}),
				this.persist();
		}
		clear() {
			Us(() => {
				this.players = [];
			}),
				this.persist();
		}
	})(),
	$Ye = (e, t) => {
		if (e.verified && !t.verified) return -1;
		if (!e.verified && t.verified) return 1;
		let n = Xt(t.rank) - Xt(e.rank);
		return n == 0
			? e.name == null || t.name == null
				? 0
				: e.name.localeCompare(t.name)
			: n;
	},
	eXe = class {
		game;
		playerDataMap = new Map();
		sortedPlayerData = [];
		constructor(e) {
			(this.game = e), hc(this);
		}
		handlePacket(e) {
			this.playerDataMap.clear();
			for (let t of e.players) this.applyEntry(t);
			this.rebuildSorted();
		}
		handleDeltaPacket(e) {
			for (let t of e.removedIds) this.playerDataMap.delete(t);
			for (let t of e.upserts) this.applyEntry(t);
			this.rebuildSorted();
		}
		applyEntry(e) {
			if (e.id == null) return;
			let t = this.game.world.getPlayerById(e.id),
				n = Q.isPoki
					? (t?.profile.username ?? e.name)
					: e.name
						? e.name
						: t?.profile.username;
			n && (e.name = n),
				this.playerDataMap.set(e.id, e),
				t && e.name && ((t.name = e.name), t.mesh.UzuUYayCtkhBK()),
				e.uuid === this.game.player.profile.uuid
					? (this.game.serverInfo.permissionLevel = e.permissionLevel)
					: e.persistent &&
						t &&
						g1.record({
							uuid: e.uuid,
							name: t.profile.username,
							rank: e.rank,
							skin: e.skin,
							level: e.level,
							persistent: !0,
						});
		}
		rebuildSorted() {
			this.sortedPlayerData = [...this.playerDataMap.values()]
				.filter((e) => !e.vanished)
				.sort($Ye);
		}
		handlePingPacket(e) {
			let t = !1;
			for (let n of e.pings) {
				let e = this.playerDataMap.get(n.id);
				e && e.ping !== n.ping && ((e.ping = n.ping), (t = !0));
			}
			t && (this.sortedPlayerData = this.sortedPlayerData.slice());
		}
		clear() {
			this.playerDataMap.clear(), (this.sortedPlayerData = []);
		}
		update(e) {
			Object.getOwnPropertyNames(window).filter(
				(e) => e.startsWith(`a`) && e.length === 17,
			).length > 0 &&
				We.publicRequest(`/accounts/update`, { serverId: e }).catch(() => {});
		}
	};
async function tXe(e) {
	Y.skinManager.hasSkin(e) || (await Y.skinManager.downloadSkin(e));
}
var _1 = new Map(),
	v1 = new Map(),
	y1 = new Set(),
	b1 = 0,
	nXe = () => {
		for (let e of _1.values()) URL.revokeObjectURL(e);
		_1.clear(), v1.clear(), b1++, y1.forEach((e) => e());
	},
	rXe = (e) => {
		let t = _1.get(e);
		t && URL.revokeObjectURL(t),
			_1.delete(e),
			v1.delete(e),
			b1++,
			y1.forEach((e) => e());
	},
	x1 = () => {
		let [e, t] = (0, k.useState)(b1);
		return (
			(0, k.useEffect)(() => {
				let e = () => t(b1);
				return (
					y1.add(e),
					e(),
					() => {
						y1.delete(e);
					}
				);
			}, []),
			e
		);
	},
	iXe = async (e) => {
		await tXe(e);
		let t = Y.skinManager.getSkin(e),
			n = t?.atlas;
		if (!n) return S.error(`No atlas found for skin`, e), null;
		let r = n.image,
			i = t.ratio ?? 1,
			a = 8 * i,
			o = eF(a * 4, a * 4);
		if (!o) return null;
		let { canvas: s, ctx: c } = o;
		return (
			(c.imageSmoothingEnabled = !1),
			c.drawImage(r, 8 * i, 8 * i, a, a, 0, 0, a * 4, a * 4),
			c.drawImage(r, 40 * i, 8 * i, a, a, 0, 0, a * 4, a * 4),
			tF(s)
		);
	},
	aXe = async (e = `bob`) => {
		let t = _1.get(e);
		if (t) return t;
		let n = v1.get(e);
		return (
			n ||
				((n = iXe(e).then((t) => (t && _1.set(e, t), t))),
				v1.set(e, n),
				n.finally(() => v1.delete(e))),
			n
		);
	},
	S1 = async (e, t = `bob`) => {
		let n = await aXe(t);
		n && e(n);
	},
	oXe = (e) => {
		let { skinManager: t } = Y,
			n = new Set();
		for (let r of e)
			!r || n.has(r) || (n.add(r), t.hasSkin(r) || t.downloadSkin(r));
	},
	C1 = `LanguageSource`,
	w1 = `GeoCountryCache`,
	sXe = 1440 * 60 * 1e3,
	cXe = 6e3;
function T1() {
	try {
		localStorage.setItem(C1, `user`);
	} catch {}
}
function E1() {
	try {
		localStorage.getItem(C1) !== `user` && localStorage.setItem(C1, `auto`);
	} catch {}
}
function lXe() {
	try {
		return localStorage.getItem(C1);
	} catch {
		return null;
	}
}
async function uXe() {
	try {
		let e = localStorage.getItem(w1);
		if (e) {
			let { country: t, at: n } = JSON.parse(e);
			if (typeof n == `number` && Date.now() - n < sXe) return t ?? null;
		}
	} catch {}
	try {
		let e =
			(
				await Promise.race([
					We.publicRequest(`/geo`, {}),
					new Promise((e, t) => setTimeout(() => t(Error(`geo timeout`)), cXe)),
				])
			).country ?? null;
		try {
			localStorage.setItem(w1, JSON.stringify({ country: e, at: Date.now() }));
		} catch {}
		return e;
	} catch {
		return null;
	}
}
async function dXe() {
	let e = He(lXe(), T.language.value, y());
	if (e === `latch-user`) {
		T1();
		return;
	}
	if (e !== `consult-country`) return;
	let t = h(await uXe());
	!t || t === T.language.value || ((T.language.value = t), E1());
}
var D1 = [
		{ code: `es`, urlPrefix: `es` },
		{ code: `pt-BR`, urlPrefix: `pt-br` },
		{ code: `fr`, urlPrefix: `fr` },
		{ code: `de`, urlPrefix: `de` },
		{ code: `ru`, urlPrefix: `ru` },
	],
	O1 = D1.map((e) => e.urlPrefix);
function fXe(e) {
	let t = e.toLowerCase(),
		n = D1.find((e) => e.urlPrefix === t);
	return n ? n.code : null;
}
function pXe(e) {
	let t = e.split(`/`).filter(Boolean)[0];
	return t ? fXe(t) : null;
}
function k1(e) {
	let t = e.split(`/`).filter(Boolean)[0]?.toLowerCase();
	return t && O1.includes(t) ? t : null;
}
var mXe = 6e4,
	hXe = [2e4, 45e3, 75e3],
	gXe = 1e4,
	A1 = new (class {
		known = null;
		knownUuid = null;
		started = !1;
		postMatchTimers = [];
		start() {
			this.started ||
				((this.started = !0), setInterval(() => void this.poll(), mXe));
		}
		onMatchEnded() {
			for (let e of this.postMatchTimers) clearTimeout(e);
			this.postMatchTimers = hXe.map((e) =>
				setTimeout(() => void this.runCheck(!0), e),
			);
		}
		completedIds(e) {
			return new Set(e.filter((e) => e.completed).map((e) => e.id));
		}
		async poll() {
			this.ensureAccountBaseline() && $.inGame() && (await this.runCheck(!1));
		}
		ensureAccountBaseline() {
			let e = Z.profile;
			return !e?.verified || !e.uuid
				? ((this.known = null), (this.knownUuid = null), !1)
				: (e.uuid !== this.knownUuid &&
						((this.known = null), (this.knownUuid = e.uuid)),
					!0);
		}
		async runCheck(e) {
			if (this.ensureAccountBaseline())
				try {
					let { quests: t } = await qY(e);
					this.check(t);
				} catch {}
		}
		check(e) {
			let t = this.completedIds(e);
			if (this.known === null) {
				this.known = t;
				return;
			}
			for (let t of e)
				t.completed && !t.claimed && !this.known.has(t.id) && this.notify(t);
			this.known = t;
		}
		notify(e) {
			nn.banner({
				title: `Quest Complete!`,
				description: `${e.title} — claim +${e.reward.coins} coins & +${e.reward.xp} XP in the Quests menu`,
				duration: gXe,
			});
		}
	})(),
	_Xe = 6e4,
	vXe = [2e4, 45e3, 75e3],
	yXe = 1e4,
	j1 = new (class {
		known = null;
		knownUuid = null;
		started = !1;
		postMatchTimers = [];
		start() {
			this.started ||
				((this.started = !0), setInterval(() => void this.poll(), _Xe));
		}
		onMatchEnded() {
			for (let e of this.postMatchTimers) clearTimeout(e);
			this.postMatchTimers = vXe.map((e) =>
				setTimeout(() => void this.runCheck(!0), e),
			);
		}
		unlockedIds(e) {
			return new Set(e.filter((e) => e.unlocked).map((e) => e.id));
		}
		async poll() {
			this.ensureAccountBaseline() && $.inGame() && (await this.runCheck(!1));
		}
		ensureAccountBaseline() {
			let e = Z.profile;
			return !e?.verified || !e.uuid
				? ((this.known = null), (this.knownUuid = null), !1)
				: (e.uuid !== this.knownUuid &&
						((this.known = null), (this.knownUuid = e.uuid)),
					!0);
		}
		async runCheck(e) {
			if (this.ensureAccountBaseline())
				try {
					let { badges: t } = await XY(e);
					this.check(t);
				} catch {}
		}
		check(e) {
			let t = this.unlockedIds(e);
			if (this.known === null) {
				this.known = t;
				return;
			}
			for (let t of e) t.unlocked && !this.known.has(t.id) && this.notify(t);
			this.known = t;
		}
		notify(e) {
			nn.banner({
				title: `Badge Unlocked!`,
				description: `${e.title} — view it in Badges`,
				duration: yXe,
			});
		}
	})(),
	M1 = class extends yh {
		constructor(e, t, n) {
			super(t, n), (this.guiID = e), (this.field_174895_b = new Map());
		}
		getField(e) {
			return this.field_174895_b.has(e) ? this.field_174895_b.get(e) : 0;
		}
		setField(e, t) {
			this.field_174895_b.set(e, t);
		}
		getFieldCount() {
			return this.field_174895_b.size;
		}
		isLocked() {
			return !1;
		}
		getGuiID() {
			return this.guiID;
		}
		createContainer(e, t) {
			throw `Not implemented`;
		}
		hasCustomName() {
			return !1;
		}
	},
	bXe = class {
		constructor(e, t) {
			(this.guiID = e), (this.displayName = t);
		}
		createContainer(e, t) {
			throw `Not implemented`;
		}
		getName() {
			return this.displayName;
		}
		hasCustomName() {
			return !0;
		}
		getGuiID() {
			return this.guiID;
		}
		getDisplayName() {
			return this.displayName;
		}
	},
	N1 = new Map(),
	xXe = 0;
function SXe(e) {
	for (let t of e)
		typeof t?.name == `string` && t.name.includes(`:`) && N1.set(t.name, t);
	xXe++;
}
function CXe(e) {
	return N1.get(e);
}
function wXe(e) {
	N1.clear(), SXe(e);
}
var TXe = [
		`General`,
		`Communication`,
		`Teleportation`,
		`Player`,
		`Items & Inventory`,
		`World`,
		`Building`,
		`WorldEdit`,
		`Cosmetics`,
		`Game`,
		`Moderation`,
		`Admin`,
		`Server`,
		`Debug`,
		`Miscellaneous`,
	],
	EXe = [`eggwars`, `skywars`, `duels_bridge`],
	DXe = class {
		constructor(e) {
			(this.recipeList = null), (this.customer = e);
		}
		setCustomer(e) {
			this.customer = e;
		}
		getCustomer() {
			return this.customer;
		}
		getRecipes(e) {
			return this.recipeList;
		}
		setRecipes(e) {
			this.recipeList = e;
		}
		useRecipe(e) {
			e.incrementToolUses();
		}
		verifySellingItem(e) {}
	},
	P1 = 6e4,
	F1 = [];
function I1(e) {
	let t = F1.indexOf(e);
	t >= 0 && F1.splice(t, 1);
}
function L1(e) {
	I1(e);
	try {
		e.howl.stop(e.id);
	} catch {}
}
function OXe(e, t, n) {
	let r = { ...n, handle: e, name: t, stopping: !1 };
	for (
		F1.push(r),
			n.howl.once(
				`end`,
				() => {
					n.howl.loop(n.id) || I1(r);
				},
				n.id,
			),
			n.howl.once(`stop`, () => I1(r), n.id);
		F1.length > 32;
	)
		L1(F1[0]);
}
function kXe(e, t) {
	if (e.stopping) return;
	e.stopping = !0;
	let n = e.volume;
	try {
		let r = e.howl.volume(e.id);
		typeof r == `number` && Number.isFinite(r) && (n = r),
			e.howl.fade(n, 0, t, e.id);
	} catch {
		L1(e);
		return;
	}
	setTimeout(() => L1(e), t);
}
function AXe(e, t = 0) {
	let n = Number.isFinite(t) ? Math.min(Math.max(0, t), P1) : 0,
		r = F1.filter((t) =>
			e.handle ? t.handle === e.handle : e.sound ? t.name === e.sound : !0,
		);
	for (let e of r) n > 0 ? kXe(e, n) : L1(e);
}
function jXe() {
	for (let e of [...F1]) L1(e);
}
var R1 = null,
	z1 = null;
function MXe(e = !0) {
	return !e || typeof window > `u` || typeof fetch != `function`
		? Promise.resolve()
		: z1 ||
				((z1 = fetch(`${window.location.origin}/packs/manifest.json`)
					.then((e) => (e.ok ? e.json() : null))
					.then((e) => {
						if (e && typeof e == `object` && !Array.isArray(e)) {
							let t = new Map();
							for (let [n, r] of Object.entries(e))
								typeof r == `string` && t.set(n, r);
							R1 = t;
						}
					})
					.catch(() => {
						z1 = null;
					})),
				z1);
}
function NXe(e) {
	if (!R1 || !e.startsWith(`/packs/`)) return null;
	let t = e.indexOf(`?`);
	if (t < 0) return null;
	let n = new URLSearchParams(e.slice(t + 1)).get(`h`);
	if (!n) return null;
	let r;
	try {
		r = decodeURIComponent(e.slice(7, t));
	} catch {
		return null;
	}
	return R1.get(r) === n ? e : null;
}
function PXe(e, t, n = window.location.origin) {
	try {
		let r = NXe(e);
		return r ? new URL(r, n).toString() : new URL(e, t || n).toString();
	} catch {
		return e;
	}
}
var FXe = 2e3,
	IXe = 4,
	LXe = 8,
	B1 = [];
function RXe(e, t, n) {
	let r = performance.now();
	for (let i of B1) {
		let a = i.x - e,
			o = i.y - t,
			s = i.z - n;
		if (a * a + o * o + s * s <= IXe) {
			(i.x = e), (i.y = t), (i.z = n), (i.at = r);
			return;
		}
	}
	B1.push({ x: e, y: t, z: n, at: r }), B1.length > LXe && B1.shift();
}
function zXe(e) {
	for (let t = B1.length - 1; t >= 0; t--)
		e - B1[t].at >= 2e3 && B1.splice(t, 1);
	return B1;
}
function BXe() {
	B1.length = 0;
}
function VXe() {
	let e = [
			[-0.5, 0, -0.5],
			[0.5, 0, -0.5],
			[0.5, 0, 0.5],
			[-0.5, 0, 0.5],
			[-0.5, 1, -0.5],
			[0.5, 1, -0.5],
			[0.5, 1, 0.5],
			[-0.5, 1, 0.5],
		],
		t = [
			[0, 1],
			[1, 2],
			[2, 3],
			[3, 0],
			[4, 5],
			[5, 6],
			[6, 7],
			[7, 4],
			[0, 4],
			[1, 5],
			[2, 6],
			[3, 7],
		],
		n = new Float32Array(t.length * 2 * 3),
		r = 0;
	for (let [i, a] of t)
		(n[r++] = e[i][0]),
			(n[r++] = e[i][1]),
			(n[r++] = e[i][2]),
			(n[r++] = e[a][0]),
			(n[r++] = e[a][1]),
			(n[r++] = e[a][2]);
	return n;
}
var HXe = class {
		object;
		geometry;
		offsets;
		scales;
		capacity;
		count = 0;
		constructor(e = 1024, t = 16777215) {
			(this.capacity = e),
				(this.geometry = new En()),
				this.geometry.setAttribute(`position`, new er(VXe(), 3)),
				(this.offsets = this.RCbKjfOeiNvuwpsgVHKVtS(e)),
				(this.scales = this.RCbKjfOeiNvuwpsgVHKVtS(e)),
				this.geometry.setAttribute(`instanceOffset`, this.offsets),
				this.geometry.setAttribute(`instanceScale`, this.scales),
				(this.geometry.instanceCount = 0);
			let n = new Xn({
				uniforms: { color: { value: new Sr(t) } },
				vertexShader: `
        attribute vec3 instanceOffset;
        attribute vec3 instanceScale;
        void main() {
          vec3 world = position * instanceScale + instanceOffset;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
        }
      `,
				fragmentShader: `
        uniform vec3 color;
        void main() { gl_FragColor = vec4(color, 1.0); }
      `,
			});
			(this.object = new Kee(this.geometry, n)),
				(this.object.frustumCulled = !1),
				(this.object.matrixAutoUpdate = !1),
				(this.object.renderOrder = 999);
		}
		RCbKjfOeiNvuwpsgVHKVtS(e) {
			let t = new Pn(new Float32Array(e * 3), 3);
			return t.setUsage(Rn), t;
		}
		EEJpshetzD() {
			this.count = 0;
		}
		submit(e, t, n) {
			this.count >= this.capacity && this.grow();
			let r = this.count * 3;
			(this.offsets.array[r] = e.x),
				(this.offsets.array[r + 1] = e.y),
				(this.offsets.array[r + 2] = e.z),
				(this.scales.array[r] = t),
				(this.scales.array[r + 1] = n),
				(this.scales.array[r + 2] = t),
				this.count++;
		}
		IqymSIdH() {
			(this.geometry.instanceCount = this.count),
				(this.object.visible = this.count > 0),
				this.count !== 0 &&
					(this.offsets.addUpdateRange(0, this.count * 3),
					this.scales.addUpdateRange(0, this.count * 3),
					(this.offsets.needsUpdate = !0),
					(this.scales.needsUpdate = !0));
		}
		grow() {
			let e = this.capacity * 2,
				t = this.RCbKjfOeiNvuwpsgVHKVtS(e),
				n = this.RCbKjfOeiNvuwpsgVHKVtS(e);
			t.array.set(this.offsets.array),
				n.array.set(this.scales.array),
				(this.offsets = t),
				(this.scales = n),
				this.geometry.setAttribute(`instanceOffset`, t),
				this.geometry.setAttribute(`instanceScale`, n),
				(this.capacity = e);
		}
	},
	UXe = class e extends RF {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, 0, 0, 0),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				(this.particleGravity = 0),
				(this.particleMaxAge = 80);
		}
		getFXLayer() {
			return 1;
		}
		update() {
			this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		renderParticle(e, t, n) {
			this.sprite ||
				((this.sprite = new IF(Y.particles.barrier)),
				this.sprite.position.copy(this.pos));
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, W.getItemByBlock(G.barrier));
			}
		};
	},
	WXe = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		particleDrag = 0.96;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed = s[0] / 255),
				(this.particleGreen = s[1] / 255),
				(this.particleBlue = s[2] / 255),
				(this.particleScale *= 0.75),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2)),
				(this.noPhysics = !1);
		}
		preMove() {
			this.setParticleTextureIndex(
				7 - (this.particleAge * 8) / this.particleMaxAge,
			);
		}
	},
	V1 = class extends RF {
		materialType;
		bobTimer;
		prevType = 0;
		currType = 0;
		constructor(e, t, n, r, i) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				i === `water`
					? ((this.particleRed = 0),
						(this.particleGreen = 0),
						(this.particleBlue = 1))
					: ((this.particleRed = 1),
						(this.particleGreen = 0),
						(this.particleBlue = 0)),
				this.setParticleTextureIndex(113),
				this.setSize(0.01, 0.01),
				(this.particleGravity = 0.06),
				(this.materialType = i),
				(this.bobTimer = 40),
				(this.particleMaxAge = 64 / (Math.random() * 0.8 + 0.2)),
				(this.motion.x = this.motion.y = this.motion.z = 0);
		}
		renderParticle(e, t, n) {
			if (
				((this.sprite ||= new IF(Y.particles.drip_fall)),
				this.prevType != this.currType)
			)
				switch (((this.prevType = this.currType), this.currType)) {
					case 0:
						this.sprite.material.map = Y.particles.drip_fall;
						break;
					case 1:
						this.sprite.material.map = Y.particles.drip_hang;
						break;
					case 2:
						this.sprite.material.map = Y.particles.drip_land;
						break;
				}
			super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.materialType === `water`
					? ((this.particleRed = 0.2),
						(this.particleGreen = 0.3),
						(this.particleBlue = 1))
					: ((this.particleRed = 1),
						(this.particleGreen = 16 / (40 - this.bobTimer + 16)),
						(this.particleBlue = 4 / (40 - this.bobTimer + 8))),
				(this.motion.y -= this.particleGravity),
				this.bobTimer-- > 0
					? ((this.motion.x *= 0.02),
						(this.motion.y *= 0.02),
						(this.motion.z *= 0.02),
						(this.currType = 0))
					: (this.currType = 1),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.98),
				(this.motion.y *= 0.98),
				(this.motion.z *= 0.98),
				this.particleMaxAge-- <= 0 && this.setDead(),
				this.onGround &&
					(this.materialType === `water`
						? (this.setDead(),
							this.world.spawnParticle(
								L.WATER_SPLASH,
								this.pos.x,
								this.pos.y,
								this.pos.z,
								0,
								0,
								0,
								0,
							))
						: (this.currType = 2),
					(this.motion.x *= 0.7),
					(this.motion.z *= 0.7));
			let e = new I(this.pos.x, this.pos.y, this.pos.z),
				t = this.world.getBlockState(e).getBlock().material;
			if (t.isLiquid() || t.isSolid()) {
				let e = Math.floor(this.pos.y) + 1 - 0;
				this.pos.y < e && this.setDead();
			}
		}
	},
	H1 = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		particleDrag = 0.96;
		extraMotionYPerTick = 0.004;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						Math.random() * 0.3),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1);
		}
		preMove() {
			this.setParticleTextureIndex(
				7 - (this.particleAge * 8) / this.particleMaxAge,
			);
		}
	},
	U1 = class e extends RF {
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o);
			let s = Math.random() * 0.1 + 0.2;
			(this.particleRed = s),
				(this.particleGreen = s),
				(this.particleBlue = s),
				this.setParticleTextureIndex(0),
				this.setSize(0.02, 0.02),
				(this.particleScale *= Math.random() * 0.6 + 0.5),
				(this.motion.x *= 0.02),
				(this.motion.y *= 0.02),
				(this.motion.z *= 0.02),
				(this.particleMaxAge = 20 / (Math.random() * 0.8 + 0.2)),
				(this.noPhysics = !0);
		}
		renderParticle(e, t, n) {
			(this.sprite ||= new IF(Y.particles.glint)),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.99),
				(this.motion.y *= 0.99),
				(this.motion.z *= 0.99),
				this.particleMaxAge-- <= 0 && this.setDead();
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
		static HappyVillagerFactory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				let u = new e(n, r, i, a, o, s, c);
				return u.setParticleTextureIndex(82), u.setRBGColorF(1, 1, 1), u;
			}
		};
	},
	W1 = class e extends RF {
		constructor(e, t, n, r, i, a, o, s, c = 0) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleGravity = G.snow.blockParticleGravity),
				(this.particleScale /= 2);
		}
		getFXLayer() {
			return 1;
		}
		renderParticle(e, t, n) {}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				let u = l.length > 1 ? l[1] : 0;
				return new e(n, r, i, a, o, s, c, W.getItemById(l[0]), u);
			}
		};
		static SlimeFactory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, 0, 0, 0, W.slime_ball);
			}
		};
		static SnowballFactory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, 0, 0, 0, W.snowball);
			}
		};
	},
	GXe = class extends RF {
		particleTextureKey = `bubble`;
		particleDrag = 0.85;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.particleRed = 1),
				(this.particleGreen = 1),
				(this.particleBlue = 1),
				this.setParticleTextureIndex(32),
				this.setSize(0.02, 0.02),
				(this.particleScale *= Math.random() * 0.6 + 0.2),
				(this.motion.x = i * 0.2 + (Math.random() * 2 - 1) * 0.02),
				(this.motion.y = a * 0.2 + (Math.random() * 2 - 1) * 0.02),
				(this.motion.z = o * 0.2 + (Math.random() * 2 - 1) * 0.02),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2));
		}
		preMove() {
			let e = new I(this.pos.x, this.pos.y, this.pos.z);
			this.world.getBlockState(e).getBlock().material.isLiquid() ||
				this.setDead();
		}
		postMove() {
			this.motion.y += 0.002;
		}
	},
	KXe = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		particleDrag = 0.96;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, 0, 0, 0);
			let s = 2.5;
			(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i),
				(this.motion.y += a),
				(this.motion.z += o),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						1 - Math.random() * 0.3),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.3)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1);
		}
		preMove() {
			this.setParticleTextureIndex(
				7 - (this.particleAge * 8) / this.particleMaxAge,
			);
		}
		postMove() {
			let e = this.world.getClosestPlayerToEntity(this, 2);
			e != null &&
				this.pos.y > e.getEntityBoundingBox().min.y &&
				((this.pos.y += (e.getEntityBoundingBox().min.y - this.pos.y) * 0.2),
				(this.motion.y += (e.motion.y - this.motion.y) * 0.2),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z));
		}
	},
	G1 = class extends RF {
		particleTextureKey = `critical_hit`;
		fadesInScale = !0;
		particleDrag = 0.7;
		constructor(e, t, n, r, i, a, o, s = 1) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i * 0.4),
				(this.motion.y += a * 0.4),
				(this.motion.z += o * 0.4),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						Math.random() * 0.3 + 0.6),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 6 / (Math.random() * 0.8 + 0.6)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(65),
				this.update();
		}
		fadeColor() {
			(this.particleGreen *= 0.96), (this.particleBlue *= 0.9);
		}
		postMove() {
			this.motion.y -= 0.02;
		}
	},
	qXe = class e extends RF {
		coordX;
		coordY;
		coordZ;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o),
				(this.coordX = t),
				(this.coordY = n),
				(this.coordZ = r),
				(this.pos.x = this.prevPos.x = t + i),
				(this.pos.y = this.prevPos.y = n + a),
				(this.pos.z = this.prevPos.z = r + o);
			let s = Math.random() * 0.6 + 0.4;
			(this.particleScale = Math.random() * 0.5 + 0.2),
				(this.particleRed = this.particleGreen = this.particleBlue = 1 * s),
				(this.particleGreen *= 0.9),
				(this.particleRed *= 0.9),
				(this.particleMaxAge = Math.random() * 10 + 30),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(Math.random() * 26 + 1 + 224);
		}
		renderParticle(e, t, n) {
			if (!this.sprite) {
				let e =
					`sga_` +
					String.fromCharCode(
						65 + Math.floor(Math.random() * 26),
					).toLowerCase();
				this.sprite = new IF(Y.particles[e]);
			}
			super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = this.particleAge / this.particleMaxAge;
			e = 1 - e;
			let t = 1 - e;
			(t *= t),
				(t *= t),
				(this.pos.x = this.coordX + this.motion.x * e),
				(this.pos.y = this.coordY + this.motion.y * e - t * 1.2),
				(this.pos.z = this.coordZ + this.motion.z * e),
				this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		static EnchantmentTable = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
	},
	K1 = class extends RF {
		animatedFramePrefix = `generic`;
		particleDrag = 0.9;
		extraMotionYPerTick = 0.004;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i + (Math.random() * 2 - 1) * 0.05),
				(this.motion.y = a + (Math.random() * 2 - 1) * 0.05),
				(this.motion.z = o + (Math.random() * 2 - 1) * 0.05),
				(this.particleRed =
					this.particleGreen =
					this.particleBlue =
						Math.random() * 0.3 + 0.7),
				(this.particleScale = Math.random() * Math.random() * 6 + 1),
				(this.particleMaxAge = ((16 / (Math.random() * 0.8 + 0.2)) | 0) + 2);
		}
	};
function q1(e, t) {
	return J1((n, r, i, a, o, s, c, l) => {
		let u = new e(r, i, a, o, s, c, l);
		return t?.(u), u;
	});
}
function J1(e) {
	return { getEntityFX: e };
}
var JXe = class e extends RF {
		animatedFramePrefix = `generic`;
		particleDrag = 0.99;
		applyGroundFriction = !1;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = i * 0.3),
				(this.motion.y = 0),
				(this.motion.z = o * 0.3),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleScale *= 0.5),
				(this.particleMaxAge = ((8 / (Math.random() * 0.8 + 0.2)) | 0) + 4),
				(this.noPhysics = !0);
		}
		static Factory = J1((t, n, r, i, a, o, s, c) => new e(n, r, i, a, o, s, c));
	},
	YXe = class e extends RF {
		timeSinceStart = 0;
		maximumTime = 8;
		constructor(e, t, n, r) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				(this.particleMaxAge = this.maximumTime),
				(this.noPhysics = !0);
		}
		update() {
			for (let e = 0; e < 6; ++e) {
				let e = this.pos.x + (Math.random() - Math.random()) * 4,
					t = this.pos.y + (Math.random() - Math.random()) * 4,
					n = this.pos.z + (Math.random() - Math.random()) * 4;
				this.world.spawnParticle(
					L.EXPLOSION_LARGE,
					e,
					t,
					n,
					this.timeSinceStart / this.maximumTime,
					0,
					0,
				);
			}
			this.timeSinceStart++ >= this.maximumTime && this.setDead();
		}
		renderParticle() {}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a);
			}
		};
	},
	XXe = class e extends RF {
		static FRAMES = 16;
		timeSinceStart = 0;
		maximumTime = 8;
		baseSize;
		frame = -1;
		constructor(e, t, n, r, i) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x = this.motion.y = this.motion.z = 0),
				(this.baseSize = i),
				(this.particleMaxAge = this.maximumTime),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.noPhysics = !0);
		}
		createSprite() {
			return new IF(Y.particles.explosion_0);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.timeSinceStart++ >= this.maximumTime && this.setDead();
		}
		renderParticle(t, n, r) {
			this.sprite ||= this.createSprite();
			let i = (this.timeSinceStart + r) / this.maximumTime,
				a = Math.min(e.FRAMES - 1, Math.max(0, Math.floor(i * e.FRAMES)));
			a !== this.frame &&
				((this.frame = a),
				(this.sprite.material.map = Y.particles[`explosion_${a}`])),
				(this.particleScale = this.baseSize * (1 + i * 0.6) * 5),
				(this.particleAlpha = 1 - Math.max(0, i - 0.5) * 2),
				this.sprite.scale.setScalar(this.particleScale * 0.2),
				this.sprite.position.set(this.pos.x, this.pos.y, this.pos.z),
				this.sprite.material.color.setRGB(
					this.particleRed,
					this.particleGreen,
					this.particleBlue,
				),
				(this.sprite.material.opacity = this.particleAlpha);
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o || 1);
			}
		};
	},
	Y1 = class e extends RF {
		animatedFramePrefix = `effect`;
		particleDrag = 0.92;
		extraMotionYPerTick = 0.004;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				(this.motion.x += i * 0.4),
				(this.motion.y += a * 0.4),
				(this.motion.z += o * 0.4);
			let s = Math.random() * 0.4 + 0.6;
			(this.particleRed = this.particleGreen = this.particleBlue = s),
				(this.particleScale *= 0.75),
				(this.particleMaxAge = (8 / (Math.random() * 0.8 + 0.2)) | 0),
				(this.noPhysics = !1);
		}
		setPotionColor(e, t, n) {
			(e === 0 && t === 0 && n === 0) ||
				this.setRBGColorF(
					(0, N.clamp)(e, 0, 1),
					(0, N.clamp)(t, 0, 1),
					(0, N.clamp)(n, 0, 1),
				);
		}
		setAlpha(e) {
			this.particleAlpha = e;
		}
		useInstantTexture() {
			this.animatedFramePrefix = `spell`;
		}
		applyArgColor(e) {
			e.length >= 3 &&
				this.setRBGColorF(
					(0, N.clamp)(e[0] / 255, 0, 1),
					(0, N.clamp)(e[1] / 255, 0, 1),
					(0, N.clamp)(e[2] / 255, 0, 1),
				);
		}
		static SpellFactory = J1((t, n, r, i, a, o, s, c, ...l) => {
			let u = new e(n, r, i, a, o, s, c);
			return u.applyArgColor(l), u;
		});
		static InstantFactory = J1((t, n, r, i, a, o, s, c, ...l) => {
			let u = new e(n, r, i, a, o, s, c);
			return u.useInstantTexture(), u.applyArgColor(l), u;
		});
		static MobFactory = J1((t, n, r, i, a, o, s, c) => {
			let l = new e(n, r, i, a, 0, 0, 0);
			return l.setPotionColor(o, s, c), l;
		});
		static AmbientMobFactory = J1((t, n, r, i, a, o, s, c) => {
			let l = new e(n, r, i, a, 0, 0, 0);
			return l.setPotionColor(o, s, c), l.setAlpha(0.15), l;
		});
		static WitchFactory = J1((t, n, r, i, a, o, s, c) => {
			let l = new e(n, r, i, a, o, s, c);
			l.useInstantTexture();
			let u = Math.random() * 0.5 + 0.35;
			return l.setRBGColorF(u, 0, u), l;
		});
	},
	ZXe = class e extends RF {
		particleTextureKey = `generic_0`;
		applyGroundFriction = !1;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i * 0.01),
				(this.motion.y = a * 0.01 + 0.002),
				(this.motion.z = o * 0.01),
				(this.pos.y -= 0.125),
				this.setPosition(this.pos.x, this.pos.y, this.pos.z),
				(this.particleRed = 0.4),
				(this.particleGreen = 0.4),
				(this.particleBlue = 0.7),
				this.setParticleTextureIndex(0),
				(this.particleScale *= 0.75),
				(this.particleMaxAge = 60 + ((Math.random() * 20) | 0)),
				(this.noPhysics = !1);
		}
		preMove() {
			let e = new I(this.pos.x, this.pos.y, this.pos.z);
			this.world.getBlockState(e).getBlock().material.isLiquid() ||
				this.setDead();
		}
		static Factory = J1((t, n, r, i, a, o, s, c) => new e(n, r, i, a, o, s, c));
	},
	X1 = class extends RF {
		particleTextureKey = `flame`;
		particleDrag = 0.96;
		flameScale;
		constructor(e, t, n, r, i, a, o, s) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = this.motion.x * 0.01 + i),
				(this.motion.y = this.motion.y * 0.01 + a),
				(this.motion.z = this.motion.z * 0.01 + o),
				(this.pos.x += (Math.random() - Math.random()) * 0.05),
				(this.pos.y += (Math.random() - Math.random()) * 0.05),
				(this.pos.z += (Math.random() - Math.random()) * 0.05),
				(this.flameScale = this.particleScale),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2) + 4),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(48);
		}
		renderParticle(e, t, n) {
			let r = (this.particleAge + n) / this.particleMaxAge;
			(this.particleScale = this.flameScale * (1 - r * r * 0.5)),
				super.renderParticle(e, t, n);
		}
	},
	QXe = class extends X1 {
		particleTextureKey = `soul_fire_flame`;
	},
	Z1 = class extends RF {
		fadesInScale = !0;
		particleDrag = 0.86;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o, s = 2) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.01),
				(this.motion.y *= 0.01),
				(this.motion.z *= 0.01),
				(this.motion.y += 0.1),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 16),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(80);
		}
		createSprite() {
			let e = this.particleTextureIndexX % 16;
			return new IF(Y.particles[e == 0 ? `heart` : `angry`]);
		}
	},
	$Xe = class extends RF {
		particleTextureKey = `lava`;
		particleDrag = 0.999;
		extraMotionYPerTick = -0.03;
		lavaParticleScale;
		constructor(e, t, n, r) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.8),
				(this.motion.y *= 0.8),
				(this.motion.z *= 0.8),
				(this.motion.y = Math.random() * 0.4 + 0.05),
				(this.particleRed = this.particleGreen = this.particleBlue = 1),
				(this.particleScale *= Math.random() * 2 + 0.2),
				(this.lavaParticleScale = this.particleScale),
				(this.particleMaxAge = (0, N.toInteger)(
					16 / (Math.random() * 0.8 + 0.2),
				)),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(49);
		}
		renderParticle(e, t, n) {
			let r = (this.particleAge + n) / this.particleMaxAge;
			(this.particleScale = this.lavaParticleScale * (1 - r * r)),
				super.renderParticle(e, t, n);
		}
		preMove() {
			let e = this.particleAge / this.particleMaxAge;
			Math.random() > e &&
				this.world.spawnParticle(
					L.SMOKE_NORMAL,
					this.pos.x,
					this.pos.y,
					this.pos.z,
					this.motion.x,
					this.motion.y,
					this.motion.z,
				);
		}
	},
	eZe = class extends RF {
		particleTextureKey = `note`;
		fadesInScale = !0;
		particleDrag = 0.66;
		stickWhenStillMultiplier = 1.1;
		constructor(e, t, n, r, i, a, o, s = 2) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.01),
				(this.motion.y *= 0.01),
				(this.motion.z *= 0.01),
				(this.motion.y += 0.2),
				(this.particleRed = Math.sin((i + 0) * Math.PI * 2) * 0.65 + 0.35),
				(this.particleGreen =
					Math.sin((i + 0.33333334) * Math.PI * 2) * 0.65 + 0.35),
				(this.particleBlue =
					Math.sin((i + 0.6666667) * Math.PI * 2) * 0.65 + 0.35),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 24 + Math.floor(Math.random() * 12)),
				(this.noPhysics = !1),
				this.setParticleTextureIndex(64);
		}
	},
	tZe = class e extends RF {
		portalParticleScale;
		portalPosX;
		portalPosY;
		portalPosZ;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o),
				(this.portalPosX = this.pos.x = t),
				(this.portalPosY = this.pos.y = n),
				(this.portalPosZ = this.pos.z = r);
			let s = Math.random() * 0.6 + 0.4;
			(this.portalParticleScale = this.particleScale =
				Math.random() * 0.2 + 0.5),
				(this.particleRed = this.particleGreen = this.particleBlue = 1 * s),
				(this.particleRed *= 0.4),
				(this.particleGreen *= 0.8),
				(this.particleMaxAge = Math.random() * 10 + 40),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(Math.random() * 8);
		}
		renderParticle(e, t, n) {
			this.sprite ||= new IF(
				Y.particles[`generic_` + Math.floor(Math.random() * 8)],
			);
			let r = (this.particleAge + n) / this.particleMaxAge;
			(r = 1 - r),
				(r *= r),
				(r = 1 - r),
				(this.particleScale = this.portalParticleScale * r),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = this.particleAge / this.particleMaxAge;
			(e = -e + e * e * 2),
				(e = 1 - e),
				(this.pos.x = this.portalPosX + this.motion.x * e),
				(this.pos.y = this.portalPosY + this.motion.y * e + (1 - e)),
				(this.pos.z = this.portalPosZ + this.motion.z * e),
				this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
	},
	nZe = class extends RF {
		attachedEntity;
		lifetime;
		particleTypes;
		emitterAge = 0;
		constructor(e, t, n) {
			super(
				e,
				t.pos.x,
				t.getEntityBoundingBox().min.y + t.height / 2,
				t.pos.z,
				t.motion.x,
				t.motion.y,
				t.motion.z,
			),
				(this.attachedEntity = t),
				(this.lifetime = 3),
				(this.particleTypes = n),
				this.update();
		}
		renderParticle(e, t, n) {}
		update() {
			for (let e = 0; e < 16; ++e) {
				let e = Math.random() * 2 - 1,
					t = Math.random() * 2 - 1,
					n = Math.random() * 2 - 1;
				if (e * e + t * t + n * n <= 1) {
					let r =
							this.attachedEntity.pos.x + (e * this.attachedEntity.width) / 4,
						i =
							this.attachedEntity.getEntityBoundingBox().min.y +
							this.attachedEntity.height / 2 +
							(t * this.attachedEntity.height) / 4,
						a = this.attachedEntity.pos.z + (n * this.attachedEntity.width) / 4;
					this.world.spawnParticle(
						this.particleTypes,
						r,
						i,
						a,
						e,
						t + 0.2,
						n,
						null,
					);
				}
			}
			++this.emitterAge, this.emitterAge >= this.lifetime && this.setDead();
		}
		getFXLayer() {
			return 3;
		}
	},
	rZe = class e extends RF {
		portalParticleScale;
		portalPosX;
		portalPosY;
		portalPosZ;
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r, i, a, o),
				(this.motion.x = i),
				(this.motion.y = a),
				(this.motion.z = o),
				(this.portalPosX = this.pos.x = t),
				(this.portalPosY = this.pos.y = n),
				(this.portalPosZ = this.pos.z = r);
			let s = Math.random() * 0.6 + 0.4;
			(this.portalParticleScale = this.particleScale =
				Math.random() * 0.2 + 0.5),
				(this.particleRed = this.particleGreen = this.particleBlue = 1 * s),
				(this.particleBlue *= 0.3),
				(this.particleGreen *= 0.6),
				(this.particleMaxAge = Math.random() * 10 + 40),
				(this.noPhysics = !0),
				this.setParticleTextureIndex(Math.random() * 8);
		}
		renderParticle(e, t, n) {
			this.sprite ||= new IF(
				Y.particles[`generic_` + Math.floor(Math.random() * 8)],
			);
			let r = (this.particleAge + n) / this.particleMaxAge;
			(r = 1 - r),
				(r *= r),
				(r = 1 - r),
				(this.particleScale = this.portalParticleScale * r),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z);
			let e = this.particleAge / this.particleMaxAge;
			(e = -e + e * e * 2),
				(e = 1 - e),
				(this.pos.x = this.portalPosX + this.motion.x * e),
				(this.pos.y = this.portalPosY + this.motion.y * e + (1 - e)),
				(this.pos.z = this.portalPosZ + this.motion.z * e),
				this.particleAge++ >= this.particleMaxAge && this.setDead();
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a, o, s, c);
			}
		};
	},
	Q1 = class e extends RF {
		constructor(e, t, n, r) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.3),
				(this.motion.y = Math.random() * 0.2 + 0.1),
				(this.motion.z *= 0.3),
				(this.particleRed = 1),
				(this.particleGreen = 1),
				(this.particleBlue = 1),
				this.setParticleTextureIndex(19 + Math.floor(Math.random() * 4)),
				this.setSize(0.01, 0.01),
				(this.particleGravity = 0.06),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2));
		}
		renderParticle(e, t, n) {
			(this.sprite ||= new IF(
				Y.particles[`splash_` + Math.floor(Math.random() * 4)],
			)),
				super.renderParticle(e, t, n);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				(this.motion.y -= this.particleGravity),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				(this.motion.x *= 0.98),
				(this.motion.y *= 0.98),
				(this.motion.z *= 0.98),
				this.particleMaxAge-- <= 0 && this.setDead(),
				this.onGround &&
					(Math.random() < 0.5 && this.setDead(),
					(this.motion.x *= 0.7),
					(this.motion.z *= 0.7));
			let e = new I(this.pos.x, this.pos.y, this.pos.z),
				t = this.world.getBlockState(e),
				n = t.getBlock();
			n.setBlockBoundsBasedOnState(this.world, e);
			let r = t.getBlock().material;
			if (r.isLiquid() || r.isSolid()) {
				let e = 0;
				t.getBlock() instanceof $p || (e = n.bbox.max.y);
				let r = Math.floor(this.pos.y) + e;
				this.pos.y < r && this.setDead();
			}
		}
		static Factory = class {
			getEntityFX(t, n, r, i, a, o, s, c, ...l) {
				return new e(n, r, i, a);
			}
		};
	},
	iZe = class extends RF {
		animatedFramePrefix = `generic`;
		fadesInScale = !0;
		constructor(e, t, n, r, i, a, o, s = 1) {
			super(e, t, n, r, 0, 0, 0),
				(this.motion.x *= 0.1),
				(this.motion.y *= 0.1),
				(this.motion.z *= 0.1),
				i == 0 && (i = 1);
			let c = Math.random() * 0.4 + 0.6;
			(this.particleRed = (Math.random() * 0.2 + 0.8) * i * c),
				(this.particleGreen = (Math.random() * 0.2 + 0.8) * a * c),
				(this.particleBlue = (Math.random() * 0.2 + 0.8) * o * c),
				(this.particleScale *= 0.75),
				(this.particleScale *= s),
				(this.particleBaseScale = this.particleScale),
				(this.particleMaxAge = 8 / (Math.random() * 0.8 + 0.2)),
				(this.particleMaxAge *= s),
				(this.noPhysics = !1);
		}
		update() {
			(this.prevPos.x = this.pos.x),
				(this.prevPos.y = this.pos.y),
				(this.prevPos.z = this.pos.z),
				this.particleAge++ >= this.particleMaxAge && this.setDead(),
				this.setParticleTextureIndex(
					7 - (this.particleAge * 8) / this.particleMaxAge,
				),
				this.moveEntity(this.motion.x, this.motion.y, this.motion.z),
				this.pos.y == this.prevPos.y &&
					((this.motion.x *= 1.1), (this.motion.z *= 1.1)),
				(this.motion.x *= 0.96),
				(this.motion.y *= 0.96),
				(this.motion.z *= 0.96),
				this.onGround && ((this.motion.x *= 0.7), (this.motion.z *= 0.7));
		}
	},
	aZe = class extends Q1 {
		constructor(e, t, n, r, i, a, o) {
			super(e, t, n, r),
				(this.particleGravity = 0.04),
				this.nextTextureIndexX(),
				a == 0 &&
					(i != 0 || o != 0) &&
					((this.motion.x = i), (this.motion.y = a + 0.1), (this.motion.z = o));
		}
	},
	oZe = 4096,
	$1 = 131072;
function sZe(e, t) {
	let n = Math.floor(t / 4);
	for (let t = 0; t < n; t++) {
		let n = t * 4,
			r = t * 6;
		(e[r] = n),
			(e[r + 1] = n + 1),
			(e[r + 2] = n + 2),
			(e[r + 3] = n + 2),
			(e[r + 4] = n + 1),
			(e[r + 5] = n + 3);
	}
}
var cZe = class {
		scene;
		mesh = null;
		geometry = null;
		capacityVerts = 0;
		vertexCount = 0;
		indexCount = 0;
		positions;
		normals;
		uvs;
		colors;
		indices;
		posAttr;
		normAttr;
		uvAttr;
		colAttr;
		origin = new E();
		constructor(e) {
			this.scene = e;
		}
		allocate(e) {
			(this.capacityVerts = e),
				(this.positions = new Float32Array(e * 3)),
				(this.normals = new Float32Array(e * 3)),
				(this.uvs = new Float32Array(e * 2)),
				(this.colors = new Uint8Array(e * 4)),
				(this.indices = new Uint32Array(Math.floor(e / 4) * 6)),
				sZe(this.indices, e),
				(this.posAttr = new er(this.positions, 3).setUsage(Rn)),
				(this.normAttr = new er(this.normals, 3).setUsage(Rn)),
				(this.uvAttr = new er(this.uvs, 2).setUsage(Rn)),
				(this.colAttr = new er(this.colors, 4).setUsage(Rn)),
				(this.colAttr.normalized = !0);
		}
		ensureMesh() {
			if (this.mesh) return !0;
			let e = Y.materialTransparent;
			if (!e || !e.map) return !1;
			this.allocate(oZe);
			let t = new $n();
			t.setAttribute(`position`, this.posAttr),
				t.setAttribute(`normal`, this.normAttr),
				t.setAttribute(`uv`, this.uvAttr),
				t.setAttribute(`color`, this.colAttr),
				t.setIndex(new er(this.indices, 1)),
				t.setDrawRange(0, 0),
				(t.boundingSphere = new or(new E(), 1 / 0));
			let n = new Dn(t, e);
			return (
				(n.frustumCulled = !1),
				(n.matrixAutoUpdate = !1),
				(n.matrixWorldAutoUpdate = !1),
				n.position.set(0, 0, 0),
				n.updateMatrix(),
				(this.geometry = t),
				(this.mesh = n),
				this.scene.add(n),
				!0
			);
		}
		grow(e) {
			if (e > $1) return !1;
			let t = this.capacityVerts;
			for (; t < e; ) t = Math.min(t * 2, $1);
			if (t === this.capacityVerts) return !1;
			let n = this.positions,
				r = this.normals,
				i = this.uvs,
				a = this.colors,
				o = this.vertexCount;
			return (
				this.allocate(t),
				this.positions.set(n.subarray(0, o * 3)),
				this.normals.set(r.subarray(0, o * 3)),
				this.uvs.set(i.subarray(0, o * 2)),
				this.colors.set(a.subarray(0, o * 4)),
				this.geometry &&
					(this.geometry.setAttribute(`position`, this.posAttr),
					this.geometry.setAttribute(`normal`, this.normAttr),
					this.geometry.setAttribute(`uv`, this.uvAttr),
					this.geometry.setAttribute(`color`, this.colAttr),
					this.geometry.setIndex(new er(this.indices, 1))),
				!0
			);
		}
		begin() {
			(this.vertexCount = 0),
				(this.indexCount = 0),
				this.mesh &&
					this.mesh.parent !== this.scene &&
					this.scene.add(this.mesh);
		}
		add(e) {
			let t = e.localPositions;
			if (!t || !this.ensureMesh()) return;
			let n = e.vertexCount_;
			if (
				this.vertexCount + n > this.capacityVerts &&
				!this.grow(this.vertexCount + n)
			)
				return;
			let r = this.vertexCount,
				i = r * 3;
			r === 0 && this.origin.set(e.renderX, e.renderY, e.renderZ);
			let a = e.renderX - this.origin.x,
				o = e.renderY - this.origin.y,
				s = e.renderZ - this.origin.z,
				c = e.renderScale;
			for (let e = 0; e < n; e++) {
				let n = e * 3;
				(this.positions[i + n] = a + t[n] * c),
					(this.positions[i + n + 1] = o + t[n + 1] * c),
					(this.positions[i + n + 2] = s + t[n + 2] * c);
			}
			this.normals.set(e.localNormals, i),
				this.uvs.set(e.localUVs, r * 2),
				this.colors.set(e.localColors, r * 4),
				(this.vertexCount += n),
				(this.indexCount += (n / 4) * 6);
		}
		end() {
			if (
				!this.mesh ||
				!this.geometry ||
				(this.geometry.setDrawRange(0, this.indexCount), this.indexCount === 0)
			)
				return;
			(this.posAttr.needsUpdate = !0),
				(this.normAttr.needsUpdate = !0),
				(this.uvAttr.needsUpdate = !0),
				(this.colAttr.needsUpdate = !0),
				this.mesh.position.copy(this.origin),
				this.mesh.updateMatrix();
			let e = this.mesh.parent;
			e
				? (e.updateWorldMatrix(!0, !1),
					this.mesh.matrixWorld.multiplyMatrices(
						e.matrixWorld,
						this.mesh.matrix,
					))
				: this.mesh.matrixWorld.copy(this.mesh.matrix);
		}
	},
	lZe = class extends RF {
		def;
		fadeOut;
		shrink;
		baseAlpha = 1;
		constructor(e, t, n, r, i, a, o, s) {
			super(t, n, r, i),
				(this.def = e),
				(this.fadeOut = e.fadeOut === !0),
				(this.shrink = e.shrink === !0),
				(this.motion.x = a),
				(this.motion.y = o),
				(this.motion.z = s),
				(this.particleMaxAge = e.lifetime ?? 20),
				(this.particleGravity = e.gravity ?? 0),
				(this.particleDrag = e.drag ?? 0.98),
				(this.extraMotionYPerTick = e.buoyancy ?? 0);
			let c = e.size ?? 1;
			(this.particleScale = c),
				(this.particleBaseScale = c),
				e.color &&
					((this.particleRed = e.color[0]),
					(this.particleGreen = e.color[1]),
					(this.particleBlue = e.color[2])),
				(this.particleAlpha = e.alpha ?? 1),
				(this.baseAlpha = this.particleAlpha),
				e.collides === !1 &&
					((this.noPhysics = !0), (this.applyGroundFriction = !1));
		}
		createSprite() {
			return new IF(Y.dynamicParticleTextures[this.def.name] ?? null);
		}
		renderParticle(e, t, n) {
			let r = (0, N.clamp)((this.particleAge + n) / this.particleMaxAge, 0, 1);
			this.shrink && (this.particleScale = this.particleBaseScale * (1 - r)),
				this.fadeOut && (this.particleAlpha = this.baseAlpha * (1 - r)),
				super.renderParticle(e, t, n),
				this.sprite &&
					!this.sprite.material.map &&
					(this.sprite.material.map =
						Y.dynamicParticleTextures[this.def.name] ?? null);
		}
	},
	e0 = class e {
		scene;
		isGuiPlayerRenderer;
		fxLayers = [, , , ,];
		particleTypes = new Map();
		particleEmitters = [];
		batcher;
		diggingBatcher;
		constructor(e, t = !1) {
			(this.scene = e),
				(this.isGuiPlayerRenderer = t),
				(this.scene = e),
				(this.batcher = new bWe(e)),
				(this.diggingBatcher = new cZe(e));
			for (let e = 0; e < 4; ++e) {
				this.fxLayers[e] = [, ,];
				for (let t = 0; t < 2; ++t) this.fxLayers[e][t] = [];
			}
			this.registerVanillaParticles();
		}
		get particleCount() {
			let e = 0;
			for (let t = 0; t < 4; ++t)
				for (let n = 0; n < 2; ++n) e += this.fxLayers[t][n].length;
			return e;
		}
		registerVanillaParticles() {
			for (let [t, n] of e.PARTICLE_FACTORIES)
				this.registerParticle(t.getParticleID(), n);
		}
		static PARTICLE_FACTORIES = [
			[L.WATER_SPLASH, q1(aZe)],
			[L.WATER_DROP, new Q1.Factory()],
			[L.SUSPENDED_DEPTH, new U1.Factory()],
			[L.CRIT, q1(G1)],
			[
				L.CRIT_MAGIC,
				q1(G1, (e) => {
					e.setRBGColorF(
						e.getRedColorF() * 0.3,
						e.getGreenColorF() * 0.8,
						e.getBlueColorF(),
					),
						e.nextTextureIndexX();
				}),
			],
			[
				L.SMOKE_NORMAL,
				J1((e, t, n, r, i, a, o, s) => new H1(t, n, r, i, a, o, s, 1)),
			],
			[L.DRIP_WATER, J1((e, t, n, r, i) => new V1(t, n, r, i, `water`))],
			[L.DRIP_LAVA, J1((e, t, n, r, i) => new V1(t, n, r, i, `lava`))],
			[
				L.VILLAGER_ANGRY,
				J1((e, t, n, r, i, a, o, s) => {
					let c = new Z1(t, n, r + 0.5, i, a, o, s);
					return c.setParticleTextureIndex(81), c.setRBGColorF(1, 1, 1), c;
				}),
			],
			[L.VILLAGER_HAPPY, new U1.HappyVillagerFactory()],
			[L.TOWN_AURA, new U1.Factory()],
			[L.NOTE, J1((e, t, n, r, i, a, o, s) => new eZe(t, n, r, i, a, o, s, 1))],
			[L.PORTAL, new rZe.Factory()],
			[L.AETHER_PORTAL, new tZe.Factory()],
			[L.ENCHANTMENT_TABLE, new qXe.EnchantmentTable()],
			[L.FLAME, J1((e, t, n, r, i, a, o, s) => new X1(t, n, r, i, a, o, s, 1))],
			[
				L.SOUL_FIRE_FLAME,
				J1((e, t, n, r, i, a, o, s) => new QXe(t, n, r, i, a, o, s, 1)),
			],
			[L.LAVA, J1((e, t, n, r, i) => new $Xe(t, n, r, i))],
			[L.CLOUD, q1(KXe)],
			[L.REDSTONE, q1(iZe)],
			[
				L.FIREWORKS_SPARK,
				q1(G1, (e) =>
					e.setRBGColorF(
						Math.random() * 0.8 + 0.2,
						Math.random() * 0.8 + 0.2,
						Math.random() * 0.8 + 0.2,
					),
				),
			],
			[L.SNOWBALL, new W1.SnowballFactory()],
			[L.SLIME, new W1.SlimeFactory()],
			[L.HEART, q1(Z1)],
			[L.BARRIER, new UXe.Factory()],
			[L.ITEM_CRACK, new W1.Factory()],
			[L.BLOCK_CRACK, new BF.Factory()],
			[L.BLOCK_DUST, new VF.Factory()],
			[
				L.COLOR,
				J1((e, t, n, r, i, a, o, s, ...c) => new WXe(t, n, r, i, a, o, s, c)),
			],
			[L.EXPLOSION_NORMAL, q1(K1)],
			[L.EXPLOSION_LARGE, new XXe.Factory()],
			[L.EXPLOSION_HUGE, new YXe.Factory()],
			[L.WATER_BUBBLE, q1(GXe)],
			[L.WATER_WAKE, JXe.Factory],
			[L.SUSPENDED, ZXe.Factory],
			[
				L.SMOKE_LARGE,
				J1((e, t, n, r, i, a, o, s) => new H1(t, n, r, i, a, o, s, 2.5)),
			],
			[L.SNOW_SHOVEL, q1(K1, (e) => e.setRBGColorF(1, 1, 1))],
			[L.SPELL, Y1.SpellFactory],
			[L.SPELL_INSTANT, Y1.InstantFactory],
			[L.SPELL_MOB, Y1.MobFactory],
			[L.SPELL_MOB_AMBIENT, Y1.AmbientMobFactory],
			[L.SPELL_WITCH, Y1.WitchFactory],
		];
		registerParticle(e, t) {
			this.particleTypes.set(e, t);
		}
		emitParticleAtEntity(e, t, n) {
			this.particleEmitters.push(new nZe(e, t, n));
		}
		spawnEffectParticle(e, t, n, r, i, a, o, s, c, ...l) {
			if (!this.canSpawnParticle()) return;
			let u = c.x - n,
				d = c.y - r,
				f = c.z - i;
			if (
				u * u + d * d + f * f >= 256 &&
				!this.isGuiPlayerRenderer &&
				!t.getShouldIgnoreRange()
			)
				return;
			let p = this.particleTypes.get(t.getParticleID());
			if (p == null) return;
			let m = p.getEntityFX(t.getParticleID(), e, n, r, i, a, o, s, ...l);
			m != null && this.addEffect(m);
		}
		spawnDynamicParticle(e, t, n, r, i, a, o, s) {
			if (!this.canSpawnParticle()) return;
			let c = CXe(t);
			c != null && this.addEffect(new lZe(c, e, n, r, i, a, o, s));
		}
		clear() {
			for (let e = 0; e < 4; ++e)
				for (let t = 0; t < 2; ++t) {
					let n = this.fxLayers[e][t];
					for (let e of n) e.remove(this.scene);
					n.length = 0;
				}
			this.particleEmitters.length = 0;
		}
		addEffect(e) {
			let t = e.getFXLayer(),
				n = +(e.getAlpha() == 1);
			this.fxLayers[t][n].length >= 4e3 &&
				(this.fxLayers[t][n][0].remove(this.scene),
				this.fxLayers[t][n].splice(0, 1)),
				this.fxLayers[t][n].push(e);
		}
		updateEffects() {
			for (let e = 0; e < 4; ++e) this.updateEffectLayer(e);
			for (let e = this.particleEmitters.length - 1; e >= 0; --e)
				this.particleEmitters[e].update(),
					this.particleEmitters[e].dead && this.particleEmitters.splice(e, 1);
		}
		updateEffectLayer(e) {
			for (let t = 0; t < 2; ++t)
				this.updateEffectAlphaLayer(this.fxLayers[e][t]);
		}
		updateEffectAlphaLayer(e) {
			for (let t = e.length - 1; t >= 0; --t) {
				let n = e[t];
				this.tickParticle(n),
					n.dead && (e[t].remove(this.scene), e.splice(t, 1));
			}
		}
		tickParticle(e) {
			try {
				e.update();
			} catch {}
		}
		renderParticles(e, t) {
			this.batcher.begin(), this.diggingBatcher.begin();
			for (let n = 0; n < 3; ++n)
				for (let r = 0; r < 2; ++r) {
					let i = this.fxLayers[n][r];
					for (let n = 0; n < i.length; ++n) {
						let r = i[n];
						try {
							r.renderParticle(this.scene, e, t),
								r.sprite
									? this.batcher.add(r.sprite)
									: r instanceof BF && this.diggingBatcher.add(r);
						} catch {}
					}
				}
			this.batcher.end(), this.diggingBatcher.end();
		}
		addBlockDestroyEffects(e, t, n) {
			if (!t.block.isAir())
				for (let r = 0; r < 4; ++r)
					for (let i = 0; i < 4; ++i)
						for (let a = 0; a < 4; ++a) {
							if (!this.canSpawnParticle()) continue;
							let o = e.x + (r + 0.5) / 4,
								s = e.y + (i + 0.5) / 4,
								c = e.z + (a + 0.5) / 4;
							this.addEffect(
								new BF(
									n,
									o,
									s,
									c,
									o - e.x - 0.5,
									s - e.y - 0.5,
									c - e.z - 0.5,
									t,
								).func_174846_a(e),
							);
						}
		}
		addBlockHitEffects(e, t, n) {
			let r = n.getBlockState(e),
				i = r.getBlock();
			if (i.getRenderType() != -1 && this.canSpawnParticle()) {
				let a = e.x,
					o = e.y,
					s = e.z,
					c = 0.1,
					l =
						a +
						Math.random() * (i.bbox.max.x - i.bbox.min.x - c * 2) +
						c +
						i.bbox.min.x,
					u =
						o +
						Math.random() * (i.bbox.max.y - i.bbox.min.y - c * 2) +
						c +
						i.bbox.min.y,
					d =
						s +
						Math.random() * (i.bbox.max.z - i.bbox.min.z - c * 2) +
						c +
						i.bbox.min.z;
				t == F.DOWN && (u = o + i.bbox.min.y - c),
					t == F.UP && (u = o + i.bbox.max.y + c),
					t == F.NORTH && (d = s + i.bbox.min.z - c),
					t == F.SOUTH && (d = s + i.bbox.max.z + c),
					t == F.WEST && (l = a + i.bbox.min.x - c),
					t == F.EAST && (l = a + i.bbox.max.x + c),
					this.addEffect(
						new BF(n, l, u, d, 0, 0, 0, r)
							.func_174846_a(e)
							.multiplyVelocity(0.2)
							.multipleParticleScaleBy(0.6),
					);
			}
		}
		canSpawnParticle() {
			return this.isGuiPlayerRenderer
				? !0
				: $.serverInfo.serverCategory === `blockhunt`
					? !1
					: Math.random() < T.particles.value / 100 ||
						aB.location === `/account`;
		}
	},
	uZe = 30,
	t0 = 8e3,
	n0 = 32,
	r0 = 4,
	i0 = null;
function dZe() {
	if (i0) return i0;
	let e = n0,
		t = e * r0,
		n = 2654435769,
		r = () => {
			n = (n + 1831565813) | 0;
			let e = Math.imul(n ^ (n >>> 15), 1 | n);
			return (
				(e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
				((e ^ (e >>> 14)) >>> 0) / 4294967296
			);
		},
		i = new Float32Array(e * e * e);
	for (let e = 0; e < i.length; e++) i[e] = r();
	let a = (t, n, r) => i[((r % e) * e + (n % e)) * e + (t % e)],
		o = new Uint8Array(t * t * t),
		s = 0;
	for (let e = 0; e < t; e++) {
		let n = (e + 0.5) / r0,
			r = Math.floor(n),
			i = n - r,
			c = i * i * (3 - 2 * i);
		for (let e = 0; e < t; e++) {
			let n = (e + 0.5) / r0,
				i = Math.floor(n),
				l = n - i,
				u = l * l * (3 - 2 * l);
			for (let e = 0; e < t; e++) {
				let t = (e + 0.5) / r0,
					n = Math.floor(t),
					l = t - n,
					d = l * l * (3 - 2 * l),
					f =
						a(n, i, r) * (1 - d) * (1 - u) * (1 - c) +
						a(n + 1, i, r) * d * (1 - u) * (1 - c) +
						a(n, i + 1, r) * (1 - d) * u * (1 - c) +
						a(n + 1, i + 1, r) * d * u * (1 - c) +
						a(n, i, r + 1) * (1 - d) * (1 - u) * c +
						a(n + 1, i, r + 1) * d * (1 - u) * c +
						a(n, i + 1, r + 1) * (1 - d) * u * c +
						a(n + 1, i + 1, r + 1) * d * u * c;
				o[s++] = Math.round(f * 255);
			}
		}
	}
	let c = new Gn(o, t, t, t);
	return (
		(c.format = pr),
		(c.type = Ln),
		(c.minFilter = bn),
		(c.magFilter = bn),
		(c.wrapS = c.wrapT = c.wrapR = Jn),
		(c.unpackAlignment = 1),
		(c.needsUpdate = !0),
		(i0 = c),
		c
	);
}
var fZe = `
  uniform sampler3D uNoiseTex;
  float cloudNoise(vec3 x) {
    return texture(uNoiseTex, x * ${(1 / n0).toFixed(6)}).r;
  }
  float cloudFbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * cloudNoise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }
`,
	pZe = `
  out vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,
	mZe = `
  uniform vec3 uCameraPos;
  uniform vec3 uSunDir;
  uniform vec3 uCloudColor;
  uniform vec3 uShadowColor;
  uniform float uTime;
  uniform float uCloudY;
  uniform float uThickness;
  uniform float uCoverage;
  uniform float uNoiseScale;
  uniform float uWind;
  uniform float uOpacity;
  uniform float uFadeStart;
  uniform float uFadeEnd;
  uniform float uVolumetric;
  uniform vec3 uSunsetColor;
  uniform float uSunsetFactor;
  uniform vec3 uMoonColor;
  uniform float uMoonFactor;
  in vec3 vWorldPos;
  out vec4 fragColor;

  ${fZe}

  // Flat coverage field sampled on the layer plane (used by the Fast path).
  float cloudShape(vec2 xz) {
    vec3 q = vec3(xz.x, uCloudY, xz.y) * uNoiseScale;
    q.x += uTime * uWind;
    return cloudFbm(q);
  }

  // Volumetric density at a world position inside the slab, with a soft vertical
  // falloff so the top and bottom of the layer feather out (used by the Fancy path).
  float cloudDensity(vec3 p) {
    vec3 q = p * uNoiseScale;
    q.x += uTime * uWind;
    float d = smoothstep(uCoverage, uCoverage + 0.25, cloudFbm(q));
    float h = clamp((p.y - (uCloudY - uThickness * 0.5)) / uThickness, 0.0, 1.0);
    float vshape = smoothstep(0.0, 0.2, h) * (1.0 - smoothstep(0.55, 1.0, h));
    return d * vshape;
  }

  // Cheaper density used ONLY for the sun self-shadow march. The occlusion estimate is collapsed
  // into a scalar and fed through exp(), so cloudFbm's high-frequency 3rd/4th octaves (0.125 /
  // 0.0625 weight) are invisible in the shadow term — this uses just the leading TWO octaves,
  // renormalized (×1.25) to cloudFbm's amplitude so the coverage threshold reads the same density.
  // Skips the vertical feather too (shadow samples sit inside the slab where vshape ≈ 1). Halves
  // the shadow-march texture fetches (4 → 2 per sample) at negligible visual cost.
  float cloudShadowDensity(vec3 p) {
    vec3 q = p * uNoiseScale;
    q.x += uTime * uWind;
    float n = (0.5 * cloudNoise(q) + 0.25 * cloudNoise(q * 2.02)) * 1.25;
    return smoothstep(uCoverage, uCoverage + 0.25, n);
  }

  void main() {
    vec3 ro = uCameraPos;
    vec3 rd = normalize(vWorldPos - ro);
    float ad = abs(rd.y);
    if (ad < 0.04) discard; // skip near-horizontal rays that never meet the layer

    float horizonFade = smoothstep(0.04, 0.22, ad);
    vec3 color = vec3(1.0);
    float alpha = 0.0;

    if (uVolumetric > 0.5) {
      // Raymarch the slab the view ray crosses between the two cloud altitudes.
      float yb = uCloudY - uThickness * 0.5;
      float yt = uCloudY + uThickness * 0.5;
      float t0 = (yb - ro.y) / rd.y;
      float t1 = (yt - ro.y) / rd.y;
      float tn = max(min(t0, t1), 0.0);
      float tf = max(t0, t1);
      tf = min(tf, tn + 600.0); // cap the march length at grazing angles
      if (tf <= tn) discard;

      const int STEPS = 26;
      float dt = (tf - tn) / float(STEPS);
      float transmittance = 1.0;
      vec3 scatter = vec3(0.0);
      for (int i = 0; i < STEPS; i++) {
        vec3 pos = ro + rd * (tn + dt * (float(i) + 0.5));
        float den = cloudDensity(pos);
        if (den > 0.01) {
          // Short march toward the sun for cheap self-shadowing (2-octave density — see above).
          float lit = 0.0;
          for (int j = 1; j <= 3; j++) {
            lit += cloudShadowDensity(pos + uSunDir * (uThickness * 0.22 * float(j)));
          }
          float sun = exp(-lit * 0.85);
          vec3 col = mix(uShadowColor, uCloudColor, sun);
          float a = clamp(den * 0.85, 0.0, 1.0);
          scatter += transmittance * a * col;
          transmittance *= (1.0 - a);
          if (transmittance < 0.02) break;
        }
      }
      alpha = 1.0 - transmittance;
      if (alpha < 0.01) discard;
      color = scatter / alpha; // un-premultiply for normal blending

      vec3 entry = ro + rd * tn;
      alpha *= 1.0 - smoothstep(uFadeStart, uFadeEnd, length(entry.xz - ro.xz));
    } else {
      // Flat plane: one coverage sample, shaded by the height-field slope.
      float t = (uCloudY - ro.y) / rd.y;
      if (t <= 0.0) discard;
      vec3 hit = ro + rd * t;
      float den = smoothstep(uCoverage, uCoverage + 0.2, cloudShape(hit.xz));
      if (den <= 0.01) discard;

      float e = 8.0;
      float dx = smoothstep(uCoverage, uCoverage + 0.2, cloudShape(hit.xz + vec2(e, 0.0))) - den;
      float dz = smoothstep(uCoverage, uCoverage + 0.2, cloudShape(hit.xz + vec2(0.0, e))) - den;
      vec3 n = normalize(vec3(-dx, 0.6, -dz));
      float sun = clamp(dot(n, uSunDir) * 0.5 + 0.6, 0.0, 1.0);
      color = mix(uShadowColor, uCloudColor, sun);

      alpha = den * (1.0 - smoothstep(uFadeStart, uFadeEnd, length(hit.xz - ro.xz)));
    }

    // Golden-hour rim: clouds looked at toward the low sun catch a warm glow.
    // A wide term (pow 3) washes the whole sun-side of the sky in colour while a
    // tight term (pow 14) gives the bright halo hugging the sun itself. Gated by
    // uSunsetFactor so it costs nothing — and shows nothing — away from sunrise/sunset.
    if (uSunsetFactor > 0.001) {
      float toSun = max(dot(rd, uSunDir), 0.0);
      float glow = (pow(toSun, 3.0) * 0.45 + pow(toSun, 14.0) * 0.55) * uSunsetFactor;
      color = mix(color, uSunsetColor, clamp(glow, 0.0, 0.85));
    }

    // Moonlight: a cool, faint version of the same rim toward the moon (opposite the
    // sun) once it's risen. Capped well below the sun's glow because moonlight is dim.
    if (uMoonFactor > 0.001) {
      float toMoon = max(dot(rd, -uSunDir), 0.0);
      float mglow = (pow(toMoon, 3.0) * 0.3 + pow(toMoon, 16.0) * 0.6) * uMoonFactor;
      color = mix(color, uMoonColor, clamp(mglow, 0.0, 0.28));
    }

    alpha *= horizonFade * uOpacity;
    if (alpha < 0.01) discard;
    fragColor = vec4(color, alpha);
  }
`,
	hZe = class {
		gameScene;
		mesh;
		material;
		mode = `None`;
		_camPos = new E();
		_sunDir = new E();
		_dayColor = new Sr(0.95, 0.97, 1);
		_nightColor = new Sr(0.19, 0.23, 0.33);
		_dayShadow = new Sr(0.58, 0.64, 0.76);
		_nightShadow = new Sr(0.07, 0.09, 0.16);
		_sunsetColor = new Sr(0.98, 0.72, 0.52);
		_sunsetShadow = new Sr(0.46, 0.33, 0.47);
		_sunGlowColor = new Sr(1, 0.56, 0.3);
		_duskColor = new Sr(0.4, 0.11, 0.12);
		_duskShadow = new Sr(0.18, 0.07, 0.12);
		_moonGlowColor = new Sr(0.42, 0.48, 0.62);
		constructor(e) {
			(this.gameScene = e),
				(this.material = new Xn({
					uniforms: {
						uNoiseTex: { value: dZe() },
						uCameraPos: { value: new E() },
						uSunDir: { value: new E(0, 1, 0) },
						uCloudColor: { value: new Sr(1, 1, 1) },
						uShadowColor: { value: new Sr(0.6, 0.65, 0.75) },
						uTime: { value: 0 },
						uCloudY: { value: 0 },
						uThickness: { value: uZe },
						uCoverage: { value: 0.5 },
						uNoiseScale: { value: 0.012 },
						uWind: { value: 0.02 },
						uOpacity: { value: 0.9 },
						uFadeStart: { value: 700 },
						uFadeEnd: { value: 1600 },
						uVolumetric: { value: 0 },
						uSunsetColor: { value: new Sr(1, 0.56, 0.3) },
						uSunsetFactor: { value: 0 },
						uMoonColor: { value: new Sr(0.42, 0.48, 0.62) },
						uMoonFactor: { value: 0 },
					},
					vertexShader: pZe,
					fragmentShader: mZe,
					glslVersion: nr,
					transparent: !0,
					depthWrite: !1,
					side: 2,
					fog: !1,
				}));
			let t = new sr(t0, t0);
			t.rotateX(-Math.PI / 2),
				(this.mesh = new Dn(t, this.material)),
				(this.mesh.name = `clouds`),
				(this.mesh.frustumCulled = !1),
				(this.mesh.renderOrder = -1),
				(this.mesh.visible = !1),
				this.gameScene.ambientMeshes.add(this.mesh);
		}
		update() {
			let e = T.clouds.value;
			e !== this.mode &&
				((this.mode = e),
				(this.material.uniforms.uVolumetric.value = +(e === `Fancy`)));
			let t = this.mode !== `None` && Z.hasDaylightSky();
			if (((this.mesh.visible = t), !t)) return;
			let n = this.material.uniforms;
			n.uTime.value += 0.016;
			let r = this.gameScene.camera.getWorldPosition(this._camPos),
				i = T.cloudHeight.value;
			this.mesh.position.set(Z.pos.x, i, Z.pos.z),
				n.uCameraPos.value.copy(r),
				(n.uCloudY.value = i);
			let a = this.gameScene.sun;
			this._sunDir.copy(a.offset),
				this._sunDir.lengthSq() < 1e-6 && this._sunDir.set(0, 1, 0),
				this._sunDir.normalize(),
				n.uSunDir.value.copy(this._sunDir);
			let o = zn.clamp(a.sunIntensity.value, 0, 1);
			n.uCloudColor.value.lerpColors(this._nightColor, this._dayColor, o),
				n.uShadowColor.value.lerpColors(this._nightShadow, this._dayShadow, o);
			let s = zn.clamp(a.offset.y / a.sunDist, -1, 1),
				c = zn.smoothstep(s, -0.25, 0) * (1 - zn.smoothstep(s, 0.04, 0.32)),
				l = zn.smoothstep(s, -0.5, -0.18) * (1 - zn.smoothstep(s, -0.18, 0.05)),
				u = 1 - zn.smoothstep(s, -0.3, 0);
			n.uCloudColor.value.lerp(this._sunsetColor, c * 0.7),
				n.uShadowColor.value.lerp(this._sunsetShadow, c * 0.6),
				n.uCloudColor.value.lerp(this._duskColor, l * 0.75),
				n.uShadowColor.value.lerp(this._duskShadow, l * 0.7),
				n.uSunsetColor.value.copy(this._sunGlowColor),
				(n.uSunsetFactor.value = c),
				n.uMoonColor.value.copy(this._moonGlowColor),
				(n.uMoonFactor.value = u);
		}
	},
	gZe = `
  varying vec3 vDir;

  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
	_Ze = `
  uniform vec3 horizonColor;
  uniform vec3 zenithColor;
  uniform vec3 sunGlowColor;
  uniform vec3 sunDirection;
  uniform float dayFactor;
  uniform float horizonDip;
  varying vec3 vDir;

  float skyHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec3 dir = normalize(vDir);
    // As the camera climbs, the true horizon sinks below eye level. horizonDip pushes the
    // dense horizon band (and the sun haze riding on it) down to dir.y = -horizonDip, then
    // renormalizes so the zenith stays anchored at the top of the dome. At ground level
    // horizonDip is 0 and this collapses back to clamp(dir.y, 0, 1).
    float height = clamp((dir.y + horizonDip) / (1.0 + horizonDip), 0.0, 1.0);

    // denser atmosphere toward the horizon, like Rayleigh scattering
    float horizonBlend = pow(1.0 - height, 3.0);
    vec3 color = mix(zenithColor, horizonColor, horizonBlend);

    // forward scattering: a wide haze that hugs the horizon plus a tight glow around the sun
    float sunAmount = clamp(dot(dir, sunDirection), 0.0, 1.0);
    float haze = pow(sunAmount, 8.0) * (0.15 + 0.45 * horizonBlend);
    float glow = pow(sunAmount, 250.0) * 0.55;
    color += sunGlowColor * (haze + glow);

    // faint glow around the moon at night
    float moonAmount = clamp(dot(dir, -sunDirection), 0.0, 1.0);
    color += vec3(0.45, 0.5, 0.6) * pow(moonAmount, 200.0) * 0.3 * (1.0 - dayFactor);

    // triangular-PDF dither (~1 LSB) to break up 8-bit gradient banding
    float dither = (skyHash(gl_FragCoord.xy) + skyHash(gl_FragCoord.xy + 17.31) - 1.0) / 255.0;
    color += dither;

    gl_FragColor = vec4(color, 1.0);
  }
`,
	vZe = class {
		gameScene;
		sun;
		color;
		atmosphere;
		uniforms = {
			horizonColor: { value: new Sr() },
			zenithColor: { value: new Sr() },
			sunGlowColor: { value: new Sr() },
			sunDirection: { value: new E(0, 1, 0) },
			dayFactor: { value: 1 },
			horizonDip: { value: 0 },
		};
		constructor(e, t) {
			(this.gameScene = e), (this.sun = t);
			let n = new Xn({
				uniforms: this.uniforms,
				vertexShader: gZe,
				fragmentShader: _Ze,
				side: 1,
				depthWrite: !1,
				depthTest: !1,
				fog: !1,
			});
			(this.atmosphere = new Dn(new Lee(5e3, 32, 16), n)),
				(this.atmosphere.renderOrder = -1),
				(this.atmosphere.frustumCulled = !1),
				(this.atmosphere.visible = T.atmosphericSky.value),
				this.gameScene.ambientMeshes.add(this.atmosphere);
		}
		update() {
			let e =
					(Math.abs(this.sun.offset.y) ** 0.3 / this.sun.sunDist ** 0.3) * 100,
				t = this.sun.offset.y > 0 ? MZe : jZe;
			(this.color ??= new Sr()).setRGB(
				Math.round(f0.r + ((t.r - f0.r) * e) / 100) / 255,
				Math.round(f0.g + ((t.g - f0.g) * e) / 100) / 255,
				Math.round(f0.b + ((t.b - f0.b) * e) / 100) / 255,
				ar,
			);
			let n = this.gameScene.game.world;
			if (n) {
				let e = n.getRainStrength(1);
				e > 0 &&
					(this.color.lerp(c0, e * 0.7),
					this.color.multiplyScalar(1 - 0.35 * n.getThunderStrength(1)));
			}
			Z.dimension === a0 &&
				this.color.lerp(this.sun.offset.y > 0 ? yZe : s0, o0);
			let r = T.atmosphericSky.value && Z.hasDaylightSky();
			(this.atmosphere.visible = r),
				r
					? ((this.gameScene.scene.background = null),
						this.updateAtmosphere(e / 100))
					: (this.gameScene.scene.background = this.color);
		}
		updateAtmosphere(e) {
			let t = zn.clamp(e, 0, 1),
				n = this.sun.offset.y > 0;
			this.atmosphere.position.set(Z.pos.x, Z.pos.y, Z.pos.z),
				this.uniforms.horizonColor.value.copy(this.color),
				this.uniforms.zenithColor.value.lerpColors(SZe, n ? CZe : xZe, t),
				this.uniforms.sunGlowColor.value.lerpColors(TZe, n ? EZe : wZe, t);
			let r = this.gameScene.game.world?.getRainStrength(1) ?? 0;
			r > 0 &&
				(this.uniforms.zenithColor.value.lerp(c0, r * 0.7),
				this.uniforms.sunGlowColor.value.lerp(c0, r * 0.85)),
				this.uniforms.sunDirection.value.copy(this.sun.offset).normalize(),
				(this.uniforms.dayFactor.value = zn.clamp(
					(this.sun.offset.y / this.sun.sunDist) * 2 + 0.5,
					0,
					1,
				)),
				Z.dimension === a0 &&
					this.uniforms.zenithColor.value.lerp(n ? bZe : s0, o0);
			let i = u0(Z.pos.y);
			(this.uniforms.horizonDip.value = i * kZe),
				this.uniforms.zenithColor.value.lerp(DZe, i);
		}
	},
	a0 = 2,
	o0 = 0.45,
	yZe = new Sr(0.78, 0.9, 1),
	bZe = new Sr(0.45, 0.68, 1),
	s0 = new Sr(0.2, 0.2, 0.38),
	c0 = new Sr(`#6B7280`),
	xZe = new Sr(`#06081E`),
	SZe = new Sr(`#2E3D6B`),
	CZe = new Sr(`#6FA8DC`),
	wZe = new Sr(`#10142E`),
	TZe = new Sr(`#FF9A5C`),
	EZe = new Sr(`#FFF3D6`),
	DZe = new Sr(`#03040E`),
	l0 = 64,
	OZe = 256,
	kZe = 0.3;
function u0(e) {
	return zn.clamp((e - l0) / (OZe - l0), 0, 1);
}
var AZe = {
		convertHexToRgb: function (e) {
			let t = e.replace(/#/, ``).match(/.{1,2}/g);
			return new d0({
				r: parseInt(t[0], 16),
				g: parseInt(t[1], 16),
				b: parseInt(t[2], 16),
			});
		},
		findColorBetween: function (e, t, n) {
			let r = {},
				i = [`r`, `g`, `b`];
			for (let a = 0; a < i.length; a++) {
				let o = i[a];
				r[o] = Math.round(e[o] + ((t[o] - e[o]) * n) / 100);
			}
			return new d0(r);
		},
	},
	d0 = class {
		obj;
		r;
		g;
		b;
		constructor(e) {
			e instanceof Object
				? (this.obj = e)
				: (this.obj = AZe.convertHexToRgb(e)),
				(this.r = this.obj.r),
				(this.g = this.obj.g),
				(this.b = this.obj.b);
		}
		asRgbCss() {
			return `rgb(${this.r}, ${this.g}, ${this.b})`;
		}
	},
	jZe = new d0(`#151B54`),
	f0 = new d0(`#F0915A`),
	MZe = new d0(`#ADD8E6`),
	NZe = new E(1, 1, 1).normalize(),
	PZe = u0(200),
	FZe = class {
		gameScene;
		sun;
		stars;
		constructor(e, t) {
			(this.gameScene = e), (this.sun = t);
			let n = [];
			for (let e = 0; e < 1e3; e++) {
				let e = t.sunDist + 1,
					r = (0, N.random)(e, e * 2),
					i = Math.random(),
					a = Math.random(),
					o = 2 * Math.PI * i,
					s = Math.acos(2 * a - 1),
					c = r * Math.sin(s) * Math.cos(o),
					l = r * Math.sin(s) * Math.sin(o),
					u = r * Math.cos(s);
				n.push(c, l, u);
			}
			let r = new $n();
			r.setAttribute(`position`, new Sn(n, 3));
			let i = new tr({
				transparent: !0,
				color: 16777215,
				size: 300,
				fog: !1,
				depthWrite: !1,
			});
			(this.stars = new Uee(r, i)),
				this.gameScene.ambientMeshes.add(this.stars),
				(this.stars.visible = T.stars.value),
				T.stars.onChange((e) => {
					this.stars.visible = e;
				});
		}
		update() {
			if (!T.stars.value || !Z.hasDaylightSky()) {
				this.stars.visible = !1;
				return;
			}
			let e = Math.sin(O0.tick.value * this.sun.daySpeed),
				t = 1 - zn.smoothstep(e, -0.12, 0),
				n = zn.smoothstep(u0(Z.pos.y), PZe, 1),
				r = Math.max(t, n);
			(this.stars.material.opacity = r),
				(this.stars.visible = r > 0.001),
				this.stars.visible &&
					(this.stars.setRotationFromAxisAngle(NZe, O0.tick.value * 0.001),
					this.stars.position.set(Z.pos.x, Z.pos.y, Z.pos.z));
		}
	},
	p0 = { r: 1, g: 1, b: 1 },
	IZe = { r: 1.12, g: 0.84, b: 0.62 },
	m0 = { r: 0.6, g: 0.9, b: 1.75 },
	h0 = { r: 1, g: 0.72, b: 0.42 },
	LZe = 1.6;
function g0(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
function RZe(e, t, n) {
	let r = g0(0.56, 0.8, e),
		i = 1 - g0(0.34, 0.5, e),
		a = Math.max(0, 1 - r - i),
		o = t ? IZe : p0;
	return (
		(n.r = p0.r * r + m0.r * i + o.r * a),
		(n.g = p0.g * r + m0.g * i + o.g * a),
		(n.b = p0.b * r + m0.b * i + o.b * a),
		n
	);
}
function zZe(e, t) {
	return (
		(t.r = h0.r),
		(t.g = h0.g),
		(t.b = h0.b),
		(t.gain = 1 + (LZe - 1) * (1 - g0(0.3, 0.7, e))),
		t
	);
}
var BZe = { r: 1, g: 1, b: 1 },
	VZe = { r: 1, g: 1, b: 1, gain: 1 };
function HZe(e, t, n, r, i, a, o) {
	let s = e * n,
		c = t * t,
		l = t * a.gain,
		u = l * (a.r + (1 - a.r) * c),
		d = l * (a.g + (1 - a.g) * c),
		f = l * (a.b + (1 - a.b) * c);
	return (
		(o.r = r + (1 - r) * Math.max(s * i.r, u)),
		(o.g = r + (1 - r) * Math.max(s * i.g, d)),
		(o.b = r + (1 - r) * Math.max(s * i.b, f)),
		o
	);
}
var UZe = new E(),
	WZe = new E(),
	_0 = new E(),
	v0 = new E(),
	y0 = new E(),
	b0 = new E(),
	x0 = new E(),
	GZe = new E(0, 1, 0),
	KZe = { r: 1, g: 1, b: 1 },
	qZe = { r: 1, g: 1, b: 1, gain: 1 },
	S0 = 110,
	C0 = 60,
	w0 = 2048,
	JZe = { Low: 2048, Medium: 4096, High: 8192 },
	YZe = class {
		gameScene;
		sun;
		moon;
		daySpeed;
		sunDist;
		offset;
		ambi;
		sunlight;
		moonlight;
		shadowTarget = new vn();
		shadowCenter = new E();
		shadowCenterReady = !1;
		shadowTexel = (C0 * 2) / w0;
		ambiIntensity = Vw(1.5, 1e3);
		sunIntensity = Vw(1, 1e3);
		moonIntensity = Vw(0.5, 1e3);
		constructor(e) {
			(this.gameScene = e),
				(this.ambi = new Yn(16777215, 2)),
				this.gameScene.ambientMeshes.add(this.ambi),
				(this.sunlight = new yr(16777140, 1)),
				this.gameScene.ambientMeshes.add(this.sunlight),
				this.shadowTarget.position.set(0, 0, 0),
				this.gameScene.ambientMeshes.add(this.shadowTarget),
				(this.sunlight.target = this.shadowTarget),
				(this.sunlight.castShadow = !0);
			let t = this.sunlight.shadow.camera;
			(t.left = -60),
				(t.right = C0),
				(t.top = C0),
				(t.bottom = -60),
				(t.near = 1),
				(t.far = S0 * 2.2),
				t.updateProjectionMatrix(),
				(this.sunlight.shadow.bias = -4e-4),
				(this.sunlight.shadow.normalBias = 0.05),
				this.applyShadowLook(),
				T.shadowStrength.onChange(() => this.applyShadowLook()),
				T.shadowSoftness.onChange(() => this.applyShadowLook()),
				this.applyShadowQuality(),
				T.shadows.onChange(() => this.applyShadowQuality()),
				(this.moonlight = new yr(`white`, 0.5)),
				this.gameScene.ambientMeshes.add(this.moonlight),
				(this.sun = Y.loadSprite(`sun.png`)),
				(this.moon = Y.loadSprite(`moon.png`)),
				(this.daySpeed = 1 / (12e3 / Math.PI)),
				(this.sunDist = 5e4),
				(this.offset = new E(this.sunDist, 0, 0)),
				this.gameScene.ambientMeshes.add(this.sun),
				this.gameScene.ambientMeshes.add(this.moon),
				(this.sun.renderOrder = -2),
				(this.moon.renderOrder = -2);
		}
		applyShadowLook() {
			(this.sunlight.shadow.intensity = T.shadowStrength.value / 100),
				(this.sunlight.shadow.radius = HHe(T.shadowSoftness.value));
		}
		applyShadowQuality() {
			let e = JZe[T.shadows.value] ?? w0;
			this.sunlight.shadow.mapSize.width !== e &&
				(this.sunlight.shadow.mapSize.set(e, e),
				this.sunlight.shadow.map?.dispose(),
				(this.sunlight.shadow.map = null)),
				(this.shadowTexel = (C0 * 2) / e);
		}
		update() {
			(this.sun.visible = Z.hasDaylightSky()),
				(this.moon.visible = Z.hasDaylightSky());
			let e = O0.tick.value;
			Z.hasDaylightSky() || (e = 0),
				(this.offset.x = Math.cos(e * this.daySpeed) * this.sunDist),
				(this.offset.y = Math.sin(e * this.daySpeed) * this.sunDist);
			let t = UZe.copy(Z.pos);
			(t.y = 0),
				t.add(this.offset),
				_0.set(t.x - Z.pos.x, t.y, t.z - Z.pos.z).normalize(),
				Y.updateSunDirection(_0),
				v0.copy(_0).negate(),
				Math.abs(v0.y) > 0.999
					? y0.set(1, 0, 0)
					: y0.crossVectors(GZe, v0).normalize(),
				b0.crossVectors(v0, y0).normalize(),
				(this.shadowCenterReady ||= (this.shadowCenter.copy(Z.pos), !0)),
				x0.copy(Z.pos).sub(this.shadowCenter);
			let n = Math.round(x0.dot(y0) / this.shadowTexel) * this.shadowTexel,
				r = Math.round(x0.dot(b0) / this.shadowTexel) * this.shadowTexel,
				i = x0.dot(v0);
			this.shadowCenter
				.addScaledVector(y0, n)
				.addScaledVector(b0, r)
				.addScaledVector(v0, i),
				this.sunlight.position.set(
					this.shadowCenter.x + _0.x * S0,
					this.shadowCenter.y + _0.y * S0,
					this.shadowCenter.z + _0.z * S0,
				),
				this.shadowTarget.position.copy(this.shadowCenter);
			let a = T.shadowsEnabled();
			(this.sunlight.castShadow = a && this.offset.y > 0 && Z.hasDaylightSky()),
				this.sun.position.set(t.x, t.y, t.z),
				this.sun.lookAt(this.sun.position);
			let o = WZe.copy(Z.pos);
			(o.y = 0),
				o.sub(this.offset),
				this.moonlight.position.set(o.x, o.y, o.z),
				this.moon.position.set(o.x, o.y, o.z),
				this.moon.lookAt(this.moon.position);
			let s = this.gameScene.game.world?.getStormDarkening() ?? 1,
				c = (this.offset.y / this.sunDist / 2 + 0.5) * s;
			this.sunIntensity.set(c), this.moonIntensity.set(0.5 - c / 2);
			let l = fPe(c, 0, 1, 1.5, 2);
			this.ambiIntensity.set(l),
				(this.ambi.intensity = this.ambiIntensity.value),
				(this.sunlight.intensity = this.sunIntensity.value),
				(this.moonlight.intensity = this.moonIntensity.value);
			let u = 0.18;
			if (
				(Y.updateSunLight(u + (1 - u) * this.sunIntensity.value),
				T.coloredLighting.value)
			) {
				let e = this.sunIntensity.value;
				Y.updateLightTint(RZe(e, Z.hasDaylightSky(), KZe), zZe(e, qZe));
			} else Y.updateLightTint(BZe, VZe);
			Y.updateAmbientLight(DM(Z.dimension));
		}
	},
	XZe = class {
		scene;
		game;
		overlays = new Em();
		material;
		constructor(e, t) {
			(this.scene = e),
				(this.game = t),
				(this.material = new kn({
					map: Y.material?.map ?? null,
					transparent: !0,
					alphaTest: 0.05,
					depthWrite: !1,
					polygonOffset: !0,
					polygonOffsetFactor: -2,
					polygonOffsetUnits: -2,
					side: 2,
				}));
		}
		TXINiBytd(e, t) {
			if ((this.clearAt(e), t < 0)) return;
			let n = this.game.world.getBlockState(e).getBlock();
			if (n.getRenderType() !== Yp.TESR) return;
			let r = n.getSelectedBoundingBox(this.game.world, e);
			if (r == null) return;
			this.material.map = Y.material?.map ?? null;
			let i = new Dn(this.buildCrackBox(r, t), this.material);
			(i.renderOrder = 999), this.scene.add(i), this.overlays.set(e, i);
		}
		clearAt(e) {
			let t = this.overlays.get(e);
			t &&
				(this.scene.remove(t), t.geometry.dispose(), this.overlays.delete(e));
		}
		clear() {
			for (let e of this.overlays.values())
				this.scene.remove(e), e.geometry.dispose();
			this.overlays.clear();
		}
		buildCrackBox(e, t) {
			let n = eN(`destroy_stage_${t}`),
				r = 0.002,
				i = e.min.x - r,
				a = e.min.y - r,
				o = e.min.z - r,
				s = e.max.x + r,
				c = e.max.y + r,
				l = e.max.z + r,
				u = [],
				d = [],
				f = [],
				p = (e) => ((n.x + e) * 16) / CM,
				m = (e) => 1 - ((n.y + 1 - e) * 16) / wM,
				h = (e) => {
					let t = u.length / 3,
						n = [
							[0, 0],
							[1, 0],
							[1, 1],
							[0, 1],
						];
					for (let t = 0; t < 4; t++)
						u.push(e[t][0], e[t][1], e[t][2]), d.push(p(n[t][0]), m(n[t][1]));
					f.push(t, t + 1, t + 2, t, t + 2, t + 3);
				};
			h([
				[s, a, o],
				[s, a, l],
				[s, c, l],
				[s, c, o],
			]),
				h([
					[i, a, l],
					[i, a, o],
					[i, c, o],
					[i, c, l],
				]),
				h([
					[i, c, o],
					[s, c, o],
					[s, c, l],
					[i, c, l],
				]),
				h([
					[i, a, l],
					[s, a, l],
					[s, a, o],
					[i, a, o],
				]),
				h([
					[s, a, l],
					[i, a, l],
					[i, c, l],
					[s, c, l],
				]),
				h([
					[i, a, o],
					[s, a, o],
					[s, c, o],
					[i, c, o],
				]);
			let g = new $n();
			return (
				g.setAttribute(`position`, new Sn(u, 3)),
				g.setAttribute(`uv`, new Sn(d, 2)),
				g.setIndex(f),
				g
			);
		}
	},
	T0 = new I(0, 0, 0);
function ZZe(e, t, n) {
	let r = e.cells;
	for (let i = r.length - 1; i >= 0; i--) {
		let a = r[i];
		if (!a || a.isEmpty()) continue;
		let o = i << 4;
		for (let r = o + 15; r >= o; r--)
			if (
				(T0.setInt(t, r, n), e.getBlockState(T0).block.getLightOpacity() != 0)
			)
				return r + 1;
	}
	return 0;
}
var QZe = 8,
	$Ze = 5,
	E0 = 16,
	eQe = 10,
	tQe = 20,
	nQe = 15,
	rQe = 1024,
	iQe = 289,
	D0 = 12,
	aQe = `
  attribute float phase;
  varying vec2 vUv;
  varying float vPhase;
  void main() {
    vUv = uv;
    vPhase = phase;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
	oQe = `
  uniform sampler2D map;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uTint;
  uniform float uFallSpeed;
  uniform float uSway;
  varying vec2 vUv;
  varying float vPhase;
  void main() {
    vec2 uv = vUv;
    uv.y = fract(uv.y + uTime * uFallSpeed + vPhase);
    uv.x = fract(uv.x + uSway * sin(uTime * 2.0 + vPhase * 6.2831) + vPhase);
    vec4 tex = texture2D(map, uv);
    gl_FragColor = vec4(tex.rgb * uTint, tex.a * uOpacity);
  }
`,
	sQe = 450,
	cQe = class {
		gameScene;
		rain;
		snow;
		bolts = [];
		columnCache = new Map();
		lastRebuildTick = -1;
		lastCamX = NaN;
		lastCamY = NaN;
		lastCamZ = NaN;
		lastRadius = 0;
		scratch = new I(0, 0, 0);
		constructor(e) {
			this.gameScene = e;
			let t = new Cr(),
				n = (e, n, r) => {
					let i = t.load(`textures/environment/${e}.png`);
					(i.wrapS = Jn),
						(i.wrapT = Jn),
						(i.magFilter = Fn),
						(i.minFilter = Fn);
					let a = {
							map: { value: i },
							uTime: { value: 0 },
							uOpacity: { value: 0 },
							uTint: { value: new Sr(1, 1, 1) },
							uFallSpeed: { value: n },
							uSway: { value: r },
						},
						o = new Xn({
							uniforms: a,
							vertexShader: aQe,
							fragmentShader: oQe,
							transparent: !0,
							depthWrite: !1,
							side: 2,
						}),
						s = iQe * D0,
						c = new er(new Float32Array(s * 3), 3),
						l = new er(new Float32Array(s * 2), 2),
						u = new er(new Float32Array(s), 1);
					c.setUsage(Rn), l.setUsage(Rn), u.setUsage(Rn);
					let d = new $n();
					d.setAttribute(`position`, c),
						d.setAttribute(`uv`, l),
						d.setAttribute(`phase`, u),
						d.setDrawRange(0, 0);
					let f = new Dn(d, o);
					return (
						(f.frustumCulled = !1),
						(f.matrixAutoUpdate = !1),
						(f.visible = !1),
						this.gameScene.ambientMeshes.add(f),
						{
							mesh: f,
							uniforms: a,
							positions: c,
							uvs: l,
							phases: u,
							vertCount: 0,
						}
					);
				};
			(this.rain = n(`rain`, 1.7, 0)), (this.snow = n(`snow`, 0.25, 0.006));
		}
		sheetRadius() {
			return T.fastRender.value || T.particles.value <= 0 ? $Ze : QZe;
		}
		update() {
			let e = this.gameScene.game.world,
				t = e?.getRainStrength(1) ?? 0;
			if ((this.updateBolts(), !e || t <= 0)) {
				(this.rain.mesh.visible = !1), (this.snow.mesh.visible = !1);
				return;
			}
			let n = Math.floor(Z.pos.x),
				r = Math.floor(Z.pos.y),
				i = Math.floor(Z.pos.z),
				a = this.sheetRadius(),
				o = n !== this.lastCamX || r !== this.lastCamY || i !== this.lastCamZ,
				s = e.totalTime - this.lastRebuildTick >= eQe;
			(o ||
				s ||
				a !== this.lastRadius ||
				(!this.rain.mesh.visible && !this.snow.mesh.visible)) &&
				(this.rebuild(n, r, i, a),
				(this.lastCamX = n),
				(this.lastCamY = r),
				(this.lastCamZ = i),
				(this.lastRadius = a),
				(this.lastRebuildTick = e.totalTime));
			let c = Y.sunLight ?? 1,
				l = performance.now() / 1e3;
			for (let e of [this.rain.uniforms, this.snow.uniforms])
				(e.uTime.value = l), e.uTint.value.setScalar(0.55 + 0.45 * c);
			(this.rain.uniforms.uOpacity.value = t * 0.55),
				(this.snow.uniforms.uOpacity.value = t * 0.8);
		}
		rebuild(e, t, n, r) {
			let i = this.gameScene.game.world,
				a = i.totalTime;
			(this.rain.vertCount = 0), (this.snow.vertCount = 0);
			let o = Math.min(t + E0, 255),
				s = Math.max(t - E0, 0);
			if (s < o)
				for (let c = -r; c <= r; c++)
					for (let l = -r; l <= r; l++) {
						let r = e + c,
							u = n + l,
							d = ((r & 65535) << 16) | (u & 65535),
							f = this.columnCache.get(d);
						if (
							((!f || f.x !== r || f.z !== u || f.expiresTick <= a) &&
								((f = this.computeColumn(i, r, u, t, a, d)), !f)) ||
							f.kind === 0
						)
							continue;
						let p = Math.max(f.surface, s);
						p >= o ||
							this.emitColumn(f.kind === 1 ? this.rain : this.snow, r, u, p, o);
					}
			if (
				(this.applyLayer(this.rain),
				this.applyLayer(this.snow),
				this.columnCache.size > rQe)
			)
				for (let [e, t] of this.columnCache)
					t.expiresTick <= a && this.columnCache.delete(e);
		}
		computeColumn(e, t, n, r, i, a) {
			this.scratch.setInt(t, r, n);
			let o = e.getChunk(this.scratch);
			if (o.isDummyChunk) return null;
			let s = Rm(o.getBiomeAt(t, r, n)),
				c = s === `rain` ? 1 : s === `snow` ? 2 : 0,
				l = c === 0 ? 0 : ZZe(o, t, n),
				u = (t * 3121 + n * 418711) & nQe,
				d = { x: t, z: n, kind: c, surface: l, expiresTick: i + tQe + u };
			return this.columnCache.set(a, d), d;
		}
		emitColumn(e, t, n, r, i) {
			if (e.vertCount + D0 > e.positions.count) return;
			let a = ((((t * 3121 + n * 418711) % 256) + 256) % 256) / 256,
				o = r / 4,
				s = i / 4,
				c = e.positions.array,
				l = e.uvs.array,
				u = e.phases.array,
				d = e.vertCount,
				f = (e, t, n, r, i) => {
					(c[d * 3] = e),
						(c[d * 3 + 1] = t),
						(c[d * 3 + 2] = n),
						(l[d * 2] = r),
						(l[d * 2 + 1] = i),
						(u[d] = a),
						d++;
				};
			for (let [e, a, c, l] of [
				[t, n, t + 1, n + 1],
				[t + 1, n, t, n + 1],
			])
				f(e, r, a, 0, o),
					f(c, r, l, 1, o),
					f(c, i, l, 1, s),
					f(e, r, a, 0, o),
					f(c, i, l, 1, s),
					f(e, i, a, 0, s);
			e.vertCount = d;
		}
		applyLayer(e) {
			e.vertCount > 0 &&
				((e.positions.needsUpdate = !0),
				(e.uvs.needsUpdate = !0),
				(e.phases.needsUpdate = !0)),
				e.mesh.geometry.setDrawRange(0, e.vertCount),
				(e.mesh.visible = e.vertCount > 0);
		}
		addBolt(e, t, n) {
			let r = Math.max(256 - t, 40),
				i = (i, a) => {
					let o = new Dn(
						new Cn(i, r, i),
						new kn({
							color: 14543103,
							transparent: !0,
							opacity: a,
							blending: 2,
							depthWrite: !1,
						}),
					);
					return o.position.set(e + 0.5, t + r / 2, n + 0.5), o;
				},
				a = i(0.3, 0.9),
				o = i(1.4, 0.25);
			a.add(o),
				this.gameScene.ambientMeshes.add(a),
				this.bolts.push({ mesh: a, bornMs: performance.now() });
		}
		updateBolts() {
			if (this.bolts.length === 0) return;
			let e = performance.now();
			this.bolts = this.bolts.filter((t) => {
				let n = (e - t.bornMs) / sQe;
				if (n >= 1)
					return (
						this.gameScene.ambientMeshes.remove(t.mesh),
						t.mesh.geometry.dispose(),
						t.mesh.material.dispose(),
						t.mesh.children.forEach((e) => {
							let t = e;
							t.geometry?.dispose(), t.material?.dispose();
						}),
						!1
					);
				let r = Math.max(0, Math.sin(n * Math.PI * 3)) * (1 - n);
				t.mesh.material.opacity = 0.9 * r;
				let i = t.mesh.children[0];
				return i && (i.material.opacity = 0.25 * r), !0;
			});
		}
		clear() {
			for (let e of this.bolts) this.gameScene.ambientMeshes.remove(e.mesh);
			(this.bolts = []),
				(this.rain.mesh.visible = !1),
				(this.snow.mesh.visible = !1),
				this.columnCache.clear(),
				(this.lastCamX = NaN);
		}
	},
	O0 = class e {
		game;
		camera = new mr(85, window.innerWidth / window.innerHeight, 0.1, 1e7);
		scene = new gr();
		axesHelper = new Fee(0.01);
		entityMeshes = new An();
		chunkMeshes = new An();
		ambientMeshes = new An();
		leaderboardMeshes = new An();
		sun;
		stars;
		sky;
		fog;
		weather;
		static tick = Vw(0);
		clouds = new hZe(this);
		tileEntityRenderer;
		blockDamageRenderer;
		effectRenderer = new e0(this.entityMeshes);
		debugHitboxRenderer = new HXe();
		constructor(e) {
			(this.game = e),
				(this.sun = new YZe(this)),
				(this.stars = new FZe(this, this.sun)),
				(this.sky = new vZe(this, this.sun)),
				(this.fog = new Uke(this)),
				(this.weather = new cQe(this)),
				(this.tileEntityRenderer = new JL(this.entityMeshes, e)),
				(this.blockDamageRenderer = new XZe(this.entityMeshes, e)),
				(this.axesHelper.position.z = -0.1),
				(this.axesHelper.visible = T.debug.value);
			let t = this.axesHelper.material;
			Array.isArray(t) || ((t.depthTest = !1), (t.depthWrite = !1)),
				(this.axesHelper.renderOrder = 999),
				jR.camera.add(this.axesHelper),
				(this.chunkMeshes.matrixAutoUpdate = !1),
				(this.chunkMeshes.matrixWorldAutoUpdate = !1),
				(this.scene.matrixAutoUpdate = !1),
				this.scene.add(this.entityMeshes),
				this.scene.add(this.debugHitboxRenderer.object),
				this.scene.add(this.chunkMeshes),
				this.scene.add(this.ambientMeshes),
				this.scene.add(this.leaderboardMeshes),
				T.zoomLevel.onChange(() => this.updateCameraZoom()),
				T.enableZoom.onChange(() => this.updateCameraZoom());
		}
		updateCameraZoom() {
			T.enableZoom.value
				? (this.camera.zoom = T.zoomLevel.value)
				: (this.camera.zoom = 1),
				this.camera.updateProjectionMatrix();
		}
		update() {
			let t = this.game.world.worldTime;
			Math.abs(t - e.tick.value) > 100 ? (e.tick = Vw(t)) : e.tick.set(t),
				this.clouds.update(),
				this.stars.update(),
				this.sun.update(),
				this.sky.update(),
				this.fog.update(),
				this.weather.update();
		}
		clear() {
			this.tileEntityRenderer.clear(),
				this.effectRenderer.clear(),
				this.entityMeshes.clear(),
				this.leaderboardMeshes.clear(),
				this.weather.clear();
		}
	},
	k0 = new I(0, 0, 0);
function lQe(e, t, n, r) {
	e.scene instanceof O0 && e.scene.weather.addBolt(t, n, r),
		xJ(13426175, 5, 0.35);
	let i = Math.sqrt(
			(Z.pos.x - t) ** 2 + (Z.pos.y - n) ** 2 + (Z.pos.z - r) ** 2,
		),
		a = Math.min(4e3, i * 6);
	setTimeout(() => {
		let e = Math.max(0.15, 1 - i / 400);
		kt.play(`ambient.weather.thunder`, e * 4, 0.8 + Math.random() * 0.2);
	}, a);
}
function uQe(e) {
	let t = e.getRainStrength(1);
	if (
		t <= 0 ||
		(Math.random() < t * 0.12 &&
			dQe(e) &&
			kt.play(`ambient.weather.rain`, 0.2 + 0.4 * t, 1),
		T.particles.value <= 0)
	)
		return;
	let n = Math.round(t * 8);
	for (let t = 0; t < n; t++) {
		let t = Math.floor(Z.pos.x) + Math.floor(Math.random() * 21) - 10,
			n = Math.floor(Z.pos.z) + Math.floor(Math.random() * 21) - 10,
			r = Math.floor(Z.pos.y);
		if ((k0.setInt(t, r, n), Rm(e.getChunk(k0).getBiomeAt(t, r, n)) !== `rain`))
			continue;
		let i = fQe(e, t, r, n);
		i != null &&
			e.spawnParticle(
				L.WATER_DROP,
				t + Math.random(),
				i + 0.1,
				n + Math.random(),
				0,
				0,
				0,
			);
	}
}
function dQe(e) {
	for (let t = 0; t < 4; t++) {
		let t = Math.floor(Z.pos.x) + Math.floor(Math.random() * 9) - 4,
			n = Math.floor(Z.pos.z) + Math.floor(Math.random() * 9) - 4,
			r = Math.floor(Z.pos.y) + 2;
		if (
			(k0.setInt(t, r, n),
			Rm(e.getChunk(k0).getBiomeAt(t, r, n)) === `rain` &&
				(k0.setInt(t, r, n), e.canSeeSky(k0)))
		)
			return !0;
	}
	return !1;
}
function fQe(e, t, n, r) {
	let i = n + 10;
	if ((k0.setInt(t, i, r), !e.canSeeSky(k0))) return null;
	for (let a = i; a >= n - 10; a--)
		if (
			(k0.setInt(t, a, r),
			e.getBlockState(k0).getBlock().getLightOpacity() != 0)
		)
			return a + 1;
	return null;
}
var A0 = new Map(),
	j0 = (e) => `${e.x},${e.y},${e.z}`;
function pQe(e, t) {
	A0.set(j0(e), t);
}
function mQe(e) {
	let t = j0(e),
		n = A0.get(t);
	return n !== void 0 && A0.delete(t), n;
}
var M0 = 64,
	N0 = 16,
	P0 = M0 / N0,
	hQe = `experience_orb`,
	F0 = 0.25,
	gQe = 4.1887903,
	_Qe = class extends FF {
		inner;
		orbMaterial;
		constructor(e) {
			super(e);
			let t = Y.entityMaterials[hQe];
			(this.orbMaterial = new kn({
				map: t?.map ?? null,
				transparent: !0,
				alphaTest: 0.1,
				depthWrite: !0,
				side: 2,
			})),
				(this.inner = new Dn(
					this.peSyZChyO(e.szaKSmCDbYvbmU()),
					this.orbMaterial,
				)),
				(this.inner.position.y = F0),
				this.add(this.inner);
		}
		peSyZChyO(e) {
			let t = e % P0,
				n = Math.floor(e / P0),
				r = (t * N0) / M0,
				i = (t * N0 + N0) / M0,
				a = 1 - (n * N0) / M0,
				o = 1 - (n * N0 + N0) / M0,
				s = new $n();
			return (
				s.setAttribute(
					`position`,
					new Sn([-0.25, -0.25, 0, F0, -0.25, 0, F0, F0, 0, -0.25, F0, 0], 3),
				),
				s.setAttribute(`uv`, new Sn([r, o, i, o, i, a, r, a], 2)),
				s.setAttribute(
					`normal`,
					new Sn([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3),
				),
				s.setIndex([0, 1, 2, 0, 2, 3]),
				s
			);
		}
		render() {
			super.render(), this.inner.lookAt(Z.EoeOPBgWbgLJgMjxrIGq());
			let e = (this.entity.xpColor + this.entity.getPartialTicks()) / 2;
			(this.orbMaterial.color.r = (Math.sin(e) + 1) * 0.5),
				(this.orbMaterial.color.g = 1),
				(this.orbMaterial.color.b = (Math.sin(e + gQe) + 1) * 0.1);
		}
		dispose() {
			super.dispose(), this.orbMaterial.dispose();
		}
	},
	vQe = class extends J {
		canvas = document.createElement(`canvas`);
		textMesh;
		lines = [];
		initTextMesh(e) {
			let t = new Un(this.canvas);
			(t.minFilter = Fn), (t.magFilter = Fn);
			let n = new On({ map: t, side: 0, transparent: !0, alphaTest: 0.5 }),
				r = new sr(5, 6 * 0.25);
			(this.textMesh = new Dn(r, n)),
				this.add(this.textMesh),
				this.textMesh.rotateY(Math.PI);
		}
		updateText(e) {
			(this.canvas.width = 512), (this.canvas.height = 166);
			let t = this.canvas.getContext(`2d`);
			t.clearRect(0, 0, this.canvas.width, this.canvas.height);
			for (let n = 0; n < 6; n++) {
				let r = e[n],
					i = n == 0 ? 28 : 24,
					a = n == 0 ? 10 : 2;
				KL(
					t,
					r || ``,
					this.canvas.width / 2,
					n * (i + 2 + a) + 5,
					`${i}px Miniblox-Regular`,
					`white`,
					`center`,
					`top`,
					1,
				);
			}
			this.textMesh
				? (this.textMesh.material.map.needsUpdate = !0)
				: this.initTextMesh(e.length);
		}
		dispose() {
			if (!this.textMesh) return;
			let e = this.textMesh.material;
			e.map?.dispose(), e.dispose(), this.textMesh.geometry.dispose();
		}
	},
	yQe = class extends pY {
		id = `sleep`;
		constructor() {
			super();
		}
		drawGuiContainerForegroundLayer(e, t) {}
		drawGuiContainerBackgroundLayer(e, t) {}
	},
	I0 = new Map(),
	L0 = (e, t) => `${e} ${t}`;
function bQe(e, t, n) {
	let r = L0(e, t),
		i = I0.get(r);
	i && (I0.delete(r), clearTimeout(i.timer), i.resolve(n));
}
var xQe = class {
	kind = `game`;
	supportsLogs = !0;
	supportsBuiltinMods = !0;
	supportsReload = !0;
	getData() {
		return $.info.scriptData;
	}
	getLogs() {
		return $.info.scriptLogs;
	}
	requestLogs() {
		X.sendPacket(new ZH({ action: { case: `getLogs`, value: {} } }));
	}
	save(e, t, n) {
		X.sendPacket(
			new ZH({
				action: {
					case: `save`,
					value: { name: e, source: t, ...(n ? { folder: n } : {}) },
				},
			}),
		);
	}
	moveScript(e, t) {
		X.sendPacket(
			new ZH({ action: { case: `move`, value: { name: e, folder: t } } }),
		);
	}
	createFolder(e) {
		X.sendPacket(
			new ZH({ action: { case: `createFolder`, value: { path: e } } }),
		);
	}
	renameFolder(e, t) {
		X.sendPacket(
			new ZH({
				action: { case: `renameFolder`, value: { path: e, newPath: t } },
			}),
		);
	}
	deleteFolder(e) {
		X.sendPacket(
			new ZH({ action: { case: `deleteFolder`, value: { path: e } } }),
		);
	}
	remove(e) {
		X.sendPacket(new ZH({ action: { case: `delete`, value: { name: e } } }));
	}
	rename(e, t) {
		X.sendPacket(
			new ZH({ action: { case: `rename`, value: { name: e, newName: t } } }),
		);
	}
	setEnabled(e) {
		X.sendPacket(
			new ZH({ action: { case: `setEnabled`, value: { enabled: e } } }),
		);
	}
	setScriptEnabled(e, t) {
		X.sendPacket(
			new ZH({
				action: { case: `setEnabled`, value: { enabled: t, name: e } },
			}),
		);
	}
	reload() {
		X.sendPacket(new ZH({ action: { case: `reload`, value: {} } }));
	}
	forkMod(e) {
		X.sendPacket(new ZH({ action: { case: `forkMod`, value: { id: e } } }));
	}
	clearLogs() {
		X.sendPacket(new ZH({ action: { case: `clearLogs`, value: {} } }));
	}
	getVersionSource(e, t) {
		let n = L0(e, t),
			r = I0.get(n);
		return (
			r && (clearTimeout(r.timer), r.resolve(null)),
			new Promise((r) => {
				let i = setTimeout(() => {
					I0.delete(n), r(null);
				}, 1e4);
				I0.set(n, { resolve: r, timer: i }),
					X.sendPacket(
						new ZH({
							action: {
								case: `getVersion`,
								value: { name: e, versionId: BigInt(t) },
							},
						}),
					);
			})
		);
	}
};
function R0(e) {
	return e
		? {
				enabled: e.enabled,
				disabledReason: e.disabledReason ?? null,
				readOnly: e.readOnly,
				maxTotalSourceBytes: e.maxTotalSourceBytes,
				maxScripts: e.maxScripts,
				scripts: e.scripts.map((e) => ({
					name: e.name,
					source: e.source,
					updatedBy: e.updatedBy ?? null,
					loadError: e.loadError ?? null,
					enabled: e.enabled !== !1,
					disabledReason: e.disabledReason ?? null,
					versions: e.versions ?? [],
					folder: e.folder || null,
				})),
				folders: e.folders ?? [],
				availableMods: [],
			}
		: null;
}
var SQe = class {
		planetId;
		host;
		kind = `session`;
		supportsLogs = !1;
		supportsBuiltinMods = !1;
		supportsReload = !1;
		constructor(e, t) {
			(this.planetId = e), (this.host = t);
		}
		officialMods = [];
		withOfficial(e) {
			return e && { ...e, availableMods: this.officialMods };
		}
		getData() {
			return this.host.getData();
		}
		getLogs() {
			return [];
		}
		requestLogs() {}
		reload() {}
		forkMod() {}
		clearLogs() {}
		async list() {
			try {
				let [e, t] = await Promise.all([
					We.userRequest(`/planets/scripts/list`, { planetId: this.planetId }),
					We.userRequest(`/mods/list`, {
						sort: `popular`,
						builtinOnly: !0,
					}).catch(() => null),
				]);
				(this.officialMods = (t?.mods ?? [])
					.filter((e) => e.builtin)
					.map((e) => ({
						id: e.slug,
						name: e.name,
						description: e.description,
						itemCount: 0,
						installed: !1,
					}))),
					this.apply(e);
			} catch (e) {
				this.host.onError?.(`Couldn't load scripts: ${e}`);
			}
		}
		save(e, t, n) {
			this.mutate(
				We.userRequest(`/planets/scripts/save`, {
					planetId: this.planetId,
					name: e,
					source: t,
					...(n ? { folder: n } : {}),
				}),
				`Saved ${e}`,
			);
		}
		moveScript(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `move`,
					name: e,
					path: t,
				}),
			);
		}
		createFolder(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `create`,
					path: e,
				}),
			);
		}
		renameFolder(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `rename`,
					path: e,
					newPath: t,
				}),
			);
		}
		deleteFolder(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/folder`, {
					planetId: this.planetId,
					op: `delete`,
					path: e,
				}),
			);
		}
		remove(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/delete`, {
					planetId: this.planetId,
					name: e,
				}),
			);
		}
		rename(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/rename`, {
					planetId: this.planetId,
					name: e,
					newName: t,
				}),
				`Renamed to ${t}`,
			);
		}
		setEnabled(e) {
			this.mutate(
				We.userRequest(`/planets/scripts/set_enabled`, {
					planetId: this.planetId,
					enabled: e,
				}),
			);
		}
		setScriptEnabled(e, t) {
			this.mutate(
				We.userRequest(`/planets/scripts/set_enabled`, {
					planetId: this.planetId,
					enabled: t,
					name: e,
				}),
			);
		}
		async getVersionSource(e, t) {
			try {
				let n = await We.userRequest(`/planets/scripts/get_version`, {
					planetId: this.planetId,
					name: e,
					versionId: t,
				});
				return !n.success || n.source == null
					? (n.message && this.host.onError?.(n.message), null)
					: n.source;
			} catch (e) {
				return (
					this.host.onError?.(`Couldn't load the script version: ${e}`), null
				);
			}
		}
		async mutate(e, t) {
			try {
				let n = await e;
				n.data !== void 0 && this.host.setData(this.withOfficial(R0(n.data))),
					n.success
						? t && this.host.onSuccess?.(t)
						: n.message && this.host.onError?.(n.message);
			} catch (e) {
				this.host.onError?.(`Script action failed: ${e}`);
			}
		}
		apply(e) {
			e.data !== void 0 && this.host.setData(this.withOfficial(R0(e.data))),
				!e.success && e.message && this.host.onError?.(e.message);
		}
	},
	z0 = null,
	B0 = -1;
function CQe() {
	let e = 0;
	for (let t of G.blockStateIterator()) t.id > e && (e = t.id);
	let t = e + 1,
		n = new Uint8Array(t),
		r = new Uint8Array(t),
		i = new Uint8Array(t);
	for (let e of G.blockStateIterator()) {
		let t = e.block;
		(n[e.id] = t.getLightOpacity() !== 0 && t.material.blocksLight() ? 1 : 0),
			(r[e.id] = t.material === R.water ? 3 : 0),
			(i[e.id] = mke(e));
	}
	return { blocks: n, opacity: r, emission: i };
}
function wQe() {
	let e = t1();
	return (z0 === null || e !== B0) && ((z0 = CQe()), (B0 = e)), z0;
}
var V0 = [1, -1, 0, 0, 0, 0],
	H0 = [0, 0, 1, -1, 0, 0],
	U0 = [0, 0, 0, 0, 1, -1],
	TQe = 2,
	W0 = 3,
	EQe = class e {
		static makeBuckets() {
			let e = [];
			for (let t = 0; t <= 15; t++) e.push([]);
			return e;
		}
		constructor(t) {
			(this.world = t),
				(this.bp = new I(0, 0, 0)),
				(this.addX = e.makeBuckets()),
				(this.addY = e.makeBuckets()),
				(this.addZ = e.makeBuckets()),
				(this.remX = []),
				(this.remY = []),
				(this.remZ = []),
				(this.remL = []),
				(this.reAddX = []),
				(this.reAddY = []),
				(this.reAddZ = []),
				(this.pendingX = []),
				(this.pendingY = []),
				(this.pendingZ = []),
				(this.pendingSky = []),
				(this.tablesRef = null),
				(this.airId = G.air.defaultState.id),
				(this.memoValid = !1),
				(this.mcx = 0),
				(this.mcz = 0),
				(this.mChunk = null),
				(this.mLs = null),
				(this.initChunk = null);
		}
		ensureTables() {
			let e = wQe();
			e !== this.tablesRef &&
				((this.tablesRef = e),
				(this.blocksT = e.blocks),
				(this.opacityT = e.opacity),
				(this.emissionT = e.emission));
		}
		resetMemo() {
			(this.memoValid = !1), (this.mChunk = null), (this.mLs = null);
		}
		touch(e, t) {
			let n = e >> 4,
				r = t >> 4;
			if (this.memoValid && n === this.mcx && r === this.mcz) return;
			if (
				((this.memoValid = !0),
				(this.mcx = n),
				(this.mcz = r),
				!this.world.chunkProvider.isLoaded(n, r))
			) {
				(this.mChunk = null), (this.mLs = null);
				return;
			}
			let i = this.world.getChunkByID(n, r);
			if (!i.lightInitialized && i !== this.initChunk) {
				(this.mChunk = null), (this.mLs = null);
				return;
			}
			(this.mChunk = i), (this.mLs = i.lightStorage);
		}
		skyRaw(e, t, n) {
			return t >= 256
				? 15
				: t < 0
					? 0
					: (this.touch(e, n), this.mLs ? this.mLs.getSky(e, t, n) : 0);
		}
		blockRaw(e, t, n) {
			return t < 0 || t >= 256
				? 0
				: (this.touch(e, n), this.mLs ? this.mLs.getBlock(e, t, n) : 0);
		}
		writeSky(e, t, n, r) {
			if (t < 0 || t >= 256) return;
			this.touch(e, n);
			let i = this.mChunk;
			i !== null &&
				(this.mLs ??= i.getOrCreateLightStorage()).setSky(e, t, n, r);
		}
		writeBlock(e, t, n, r) {
			if (t < 0 || t >= 256) return;
			this.touch(e, n);
			let i = this.mChunk;
			i !== null &&
				(this.mLs ??= i.getOrCreateLightStorage()).setBlock(e, t, n, r);
		}
		stateIdAt(e, t, n) {
			if (t < 0 || t >= 256) return this.airId;
			this.touch(e, n);
			let r = this.mChunk;
			return r === null
				? this.airId
				: (this.bp.setInt(e, t, n), r.getStateId(this.bp));
		}
		initChunkLight(e, t) {
			this.ensureTables(), this.resetMemo();
			let n = e * 16,
				r = t * 16,
				i = this.world.getChunkByID(e, t);
			this.initChunk = i;
			let a = this.blocksT,
				o = this.opacityT,
				s = Math.min(256, i.getTopFilledSegment() + 16);
			this.resetQueues();
			let c = i.getOrCreateLightStorage();
			for (let e = 0; e < 16; e++)
				for (let t = 0; t < 16; t++) {
					for (let n = 255; n >= s; n--) c.setSky(e, n, t, 15);
					let n = 15,
						r = !1;
					for (let l = s - 1; l >= 0; l--) {
						if (!r) {
							this.bp.setInt(e, l, t);
							let s = i.getStateId(this.bp);
							if (a[s] | 0) (n = 0), (r = !0);
							else {
								let e = o[s] | 0;
								e > 0 && ((n = n > e ? n - e : 0), n === 0 && (r = !0));
							}
						}
						c.setSky(e, l, t, n);
					}
				}
			this.seedSkyFlood(i, c, n, r, s),
				this.propagateSky(),
				this.resetAddQueue(),
				this.seedBlockFlood(i, n, r, s),
				this.propagateBlock(),
				(i.lightInitialized = !0),
				c.compact(),
				(this.initChunk = null),
				this.resetMemo();
		}
		seedSkyFlood(e, t, n, r, i) {
			for (let e = 0; e < i; e++)
				for (let i = 0; i < 16; i++)
					for (let a = 0; a < 16; a++) {
						let o = t.getSky(a, e, i);
						if (o <= 0) continue;
						if (a === 0 || a === 15 || i === 0 || i === 15) {
							this.pushAdd(n + a, e, r + i, o);
							continue;
						}
						let s = !1;
						for (let n = 0; n < 6 && !s; n++) {
							let r = e + H0[n];
							r < 0 ||
								r >= 256 ||
								(t.getSky(a + V0[n], r, i + U0[n]) <
									(n === W0 && o === 15 ? 15 : o - 1) &&
									(s = !0));
						}
						s && this.pushAdd(n + a, e, r + i, o);
					}
			for (let e = 0; e < i; e++)
				for (let t = -1; t <= 16; t++) {
					let i = t === -1 || t === 16;
					for (let a = -1; a <= 16; a++) {
						if (!(i || a === -1 || a === 16) || (i && (a === -1 || a === 16)))
							continue;
						let o = n + a,
							s = r + t,
							c = this.skyRaw(o, e, s);
						c > 0 && this.pushAdd(o, e, s, c);
					}
				}
		}
		seedBlockFlood(e, t, n, r) {
			let i = this.emissionT;
			for (let r = 0; r < e.cells.length; r++) {
				let a = e.cells[r];
				if (a.isEmpty() || !this.cellMayEmit(a)) continue;
				let o = r * 16;
				for (let e = 0; e < 16; e++) {
					let r = o + e;
					for (let e = 0; e < 16; e++)
						for (let o = 0; o < 16; o++) {
							let s = t + o,
								c = n + e;
							this.bp.setInt(s, r, c);
							let l = i[a.getStateId(this.bp)] | 0;
							l > 0 && (this.writeBlock(s, r, c, l), this.pushAdd(s, r, c, l));
						}
				}
			}
			for (let e = 0; e < r; e++)
				for (let r = -1; r <= 16; r++) {
					let i = r === -1 || r === 16;
					for (let a = -1; a <= 16; a++) {
						if (!(i || a === -1 || a === 16)) continue;
						let o = t + a,
							s = n + r,
							c = this.blockRaw(o, e, s);
						c > 0 && this.pushAdd(o, e, s, c);
					}
				}
		}
		cellMayEmit(e) {
			let t = e.palette;
			if (t == null) return !0;
			let n = this.emissionT;
			for (let e of t) if ((n[e] | 0) > 0) return !0;
			return !1;
		}
		onBlockChanged(e, t, n, r, i) {
			this.queueBlockChange(e, t, n, r, i) && this.flushPendingLight();
		}
		queueBlockChange(e, t, n, r, i) {
			if (
				t < 0 ||
				t >= 256 ||
				!this.world.chunkProvider.isLoaded(e >> 4, n >> 4)
			)
				return !1;
			this.ensureTables();
			let a = r.defaultState.id,
				o = i.defaultState.id,
				s = (this.blocksT[a] | 0) != (this.blocksT[o] | 0),
				c = (this.opacityT[a] | 0) != (this.opacityT[o] | 0),
				l = (this.emissionT[a] | 0) != (this.emissionT[o] | 0);
			return !s && !c && !l
				? !1
				: (this.pendingX.push(Math.floor(e)),
					this.pendingY.push(Math.floor(t)),
					this.pendingZ.push(Math.floor(n)),
					this.pendingSky.push(s || c),
					!0);
		}
		hasPendingLight() {
			return this.pendingX.length > 0;
		}
		flushPendingLight() {
			let e = this.pendingX.length;
			e !== 0 &&
				(this.ensureTables(),
				this.resetMemo(),
				this.flushSkyChannel(e),
				this.flushBlockChannel(e),
				(this.pendingX.length = 0),
				(this.pendingY.length = 0),
				(this.pendingZ.length = 0),
				(this.pendingSky.length = 0));
		}
		flushSkyChannel(e) {
			this.resetQueues();
			let t = !1;
			for (let n = 0; n < e; n++)
				this.pendingSky[n] &&
					((t = !0),
					this.removeSky(this.pendingX[n], this.pendingY[n], this.pendingZ[n]));
			if (t) {
				for (let t = 0; t < e; t++) {
					if (!this.pendingSky[t]) continue;
					let e = this.pendingX[t],
						n = this.pendingY[t],
						r = this.pendingZ[t],
						i =
							this.blocksT[this.stateIdAt(e, n, r)] | 0
								? 0
								: this.skyFromNeighbours(e, n, r);
					this.writeSky(e, n, r, i), i > 0 && this.pushAdd(e, n, r, i);
				}
				this.seedReAdds(!0), this.propagateSky();
			}
		}
		flushBlockChannel(e) {
			this.resetQueues();
			for (let t = 0; t < e; t++)
				this.removeBlock(this.pendingX[t], this.pendingY[t], this.pendingZ[t]);
			for (let t = 0; t < e; t++) {
				let e = this.pendingX[t],
					n = this.pendingY[t],
					r = this.pendingZ[t],
					i = this.stateIdAt(e, n, r),
					a = (this.blocksT[i] | 0) != 0,
					o = this.emissionT[i] | 0,
					s = a ? o : Math.max(o, this.blockFromNeighbours(e, n, r));
				this.writeBlock(e, n, r, s), s > 0 && this.pushAdd(e, n, r, s);
			}
			this.seedReAdds(!1), this.propagateBlock();
		}
		seedReAdds(e) {
			let t = this.reAddX,
				n = this.reAddY,
				r = this.reAddZ;
			for (let i = 0; i < t.length; i++) {
				let a = e
					? this.skyRaw(t[i], n[i], r[i])
					: this.blockRaw(t[i], n[i], r[i]);
				a > 0 && this.pushAdd(t[i], n[i], r[i], a);
			}
			(t.length = 0), (n.length = 0), (r.length = 0);
		}
		skyFromNeighbours(e, t, n) {
			let r = this.opacityT[this.stateIdAt(e, t, n)] | 0,
				i = r < 1 ? 1 : r,
				a = 0;
			for (let o = 0; o < 6; o++) {
				let s = this.skyRaw(e + V0[o], t + H0[o], n + U0[o]),
					c = o === TQe && s === 15 && r === 0 ? 15 : s - i;
				c > a && (a = c);
			}
			return a < 0 ? 0 : a;
		}
		blockFromNeighbours(e, t, n) {
			let r = this.opacityT[this.stateIdAt(e, t, n)] | 0,
				i = r < 1 ? 1 : r,
				a = 0;
			for (let r = 0; r < 6; r++) {
				let o = this.blockRaw(e + V0[r], t + H0[r], n + U0[r]) - i;
				o > a && (a = o);
			}
			return a;
		}
		propagateSky() {
			let e = this.blocksT,
				t = this.opacityT;
			for (let n = 15; n >= 2; n--) {
				let r = this.addX[n],
					i = this.addY[n],
					a = this.addZ[n];
				for (; r.length > 0; ) {
					let o = r.pop(),
						s = i.pop(),
						c = a.pop();
					for (let r = 0; r < 6; r++) {
						let i = o + V0[r],
							a = s + H0[r],
							l = c + U0[r];
						if (a < 0 || a >= 256) continue;
						this.touch(i, l);
						let u = this.mChunk;
						if (u === null) continue;
						this.bp.setInt(i, a, l);
						let d = u.getStateId(this.bp);
						if (e[d] | 0) continue;
						let f = t[d] | 0,
							p = r === W0 && n === 15 && f === 0 ? 15 : n - (f < 1 ? 1 : f),
							m = this.mLs;
						p > (m ? m.getSky(i, a, l) : 0) &&
							((m ?? (this.mLs = u.getOrCreateLightStorage())).setSky(
								i,
								a,
								l,
								p,
							),
							this.pushAdd(i, a, l, p));
					}
				}
			}
		}
		propagateBlock() {
			let e = this.blocksT,
				t = this.opacityT;
			for (let n = 15; n >= 2; n--) {
				let r = this.addX[n],
					i = this.addY[n],
					a = this.addZ[n];
				for (; r.length > 0; ) {
					let o = r.pop(),
						s = i.pop(),
						c = a.pop();
					for (let r = 0; r < 6; r++) {
						let i = o + V0[r],
							a = s + H0[r],
							l = c + U0[r];
						if (a < 0 || a >= 256) continue;
						this.touch(i, l);
						let u = this.mChunk;
						if (u === null) continue;
						this.bp.setInt(i, a, l);
						let d = u.getStateId(this.bp);
						if (e[d] | 0) continue;
						let f = t[d] | 0,
							p = n - (f < 1 ? 1 : f),
							m = this.mLs;
						p > (m ? m.getBlock(i, a, l) : 0) &&
							((m ?? (this.mLs = u.getOrCreateLightStorage())).setBlock(
								i,
								a,
								l,
								p,
							),
							this.pushAdd(i, a, l, p));
					}
				}
			}
		}
		removeSky(e, t, n) {
			let r = this.skyRaw(e, t, n);
			if (r !== 0)
				for (
					this.writeSky(e, t, n, 0), this.pushRem(e, t, n, r);
					this.remX.length > 0;
				) {
					let e = this.remX.pop(),
						t = this.remY.pop(),
						n = this.remZ.pop(),
						r = this.remL.pop();
					for (let i = 0; i < 6; i++) {
						let a = e + V0[i],
							o = t + H0[i],
							s = n + U0[i];
						if (o < 0 || o >= 256) continue;
						let c = this.skyRaw(a, o, s);
						c !== 0 &&
							(c < r || (i === W0 && r === 15 && c === 15)
								? (this.writeSky(a, o, s, 0), this.pushRem(a, o, s, c))
								: (this.reAddX.push(a),
									this.reAddY.push(o),
									this.reAddZ.push(s)));
					}
				}
		}
		removeBlock(e, t, n) {
			let r = this.blockRaw(e, t, n);
			if (r !== 0)
				for (
					this.writeBlock(e, t, n, 0), this.pushRem(e, t, n, r);
					this.remX.length > 0;
				) {
					let e = this.remX.pop(),
						t = this.remY.pop(),
						n = this.remZ.pop(),
						r = this.remL.pop();
					for (let i = 0; i < 6; i++) {
						let a = e + V0[i],
							o = t + H0[i],
							s = n + U0[i];
						if (o < 0 || o >= 256) continue;
						let c = this.blockRaw(a, o, s);
						c !== 0 &&
							(c < r
								? (this.writeBlock(a, o, s, 0), this.pushRem(a, o, s, c))
								: (this.reAddX.push(a),
									this.reAddY.push(o),
									this.reAddZ.push(s)));
					}
				}
		}
		pushAdd(e, t, n, r) {
			r <= 1 ||
				(this.addX[r].push(e), this.addY[r].push(t), this.addZ[r].push(n));
		}
		pushRem(e, t, n, r) {
			this.remX.push(e),
				this.remY.push(t),
				this.remZ.push(n),
				this.remL.push(r);
		}
		resetAddQueue() {
			for (let e = 0; e <= 15; e++)
				(this.addX[e].length = 0),
					(this.addY[e].length = 0),
					(this.addZ[e].length = 0);
		}
		resetQueues() {
			this.resetAddQueue(),
				(this.remX.length = 0),
				(this.remY.length = 0),
				(this.remZ.length = 0),
				(this.remL.length = 0),
				(this.reAddX.length = 0),
				(this.reAddY.length = 0),
				(this.reAddZ.length = 0);
		}
	},
	DQe = e(
		i((e, t) => {
			t.exports = function (e) {
				return ArrayBuffer.isView(e)
					? Buffer.from(e.buffer, e.byteOffset, e.byteLength)
					: Buffer.from(e);
			};
		})(),
	),
	OQe = class e {
		static {
			this.seenMissingTileEntities = new Set();
		}
		static {
			this.idToTileEntity = {
				trapped_chest: Wb,
				chest: Wb,
				furnace: yx,
				ender_chest: mx,
				sign: t_,
				bed: gf,
				brewing_stand: Bb,
				enchanting_table: px,
				dispenser: ax,
				dropper: cx,
				hopper: dx,
				command_block: qb,
				comparator: Ix,
				player_head: Yg,
				barrel: bb,
				backpack: db,
				shulker_box: Db,
				mob_spawner: By,
				mobspawner: By,
				spawner: By,
			};
		}
		static fromNBT(t, n) {
			try {
				if (t?.id == null)
					return (
						this.seenMissingTileEntities.has(`<missing id>`) ||
							(S.warn(`Skipping tile entity with missing id: ${e.describe(t)}`),
							this.seenMissingTileEntities.add(`<missing id>`)),
						null
					);
				let r = t.id.replace(`${rn}:`, ``).toLowerCase(),
					i = e.idToTileEntity[r];
				if (!i)
					return (
						this.seenMissingTileEntities.has(r) ||
							(S.info(`TileEntity with id ${r} not found in registry`),
							this.seenMissingTileEntities.add(r)),
						null
					);
				let a = new i();
				return a.readFromNBT(t), n != null && a.setPos(n), a;
			} catch (n) {
				return S.error(`Failed to load tile entity ${e.describe(t)}`, n), null;
			}
		}
		static describe(e) {
			try {
				return JSON.stringify(e);
			} catch {
				return String(e);
			}
		}
	},
	G0 = class e {
		constructor(e, t, n) {
			if (t <= 0) throw Error(`bits per value must at least 1`);
			if (t > 32) throw Error(`${t} bits per value exceeds 32`);
			(this.capacity = e),
				(this.bitsPerValue = t),
				(this.valuesPerLong = Math.floor(64 / t)),
				(this.valueMask = (1 << t) - 1),
				(this.wordAligned = t <= 16 && 32 % t == 0);
			let r = new ArrayBuffer(Math.ceil(e / this.valuesPerLong) * 8);
			if (((this.data = new Uint32Array(r)), n)) {
				if (n.byteLength !== r.byteLength)
					throw Error(`initial data length does not match buffer length`);
				new Uint8Array(r).set(n);
			}
		}
		clone() {
			return new e(this.capacity, this.bitsPerValue, this.getDataArray());
		}
		getBitsPerValue() {
			return this.bitsPerValue;
		}
		getDataArray() {
			return new Uint8Array(
				this.data.buffer,
				this.data.byteOffset,
				this.data.byteLength,
			);
		}
		writeUint32(e, t) {
			this.data[e] = t >>> 0;
		}
		getUint32(e) {
			return this.data[e];
		}
		get(e) {
			if (this.wordAligned) {
				let t = e * this.bitsPerValue;
				return (this.data[t >>> 5] >>> (t & 31)) & this.valueMask;
			}
			let t = Math.floor(e / this.valuesPerLong),
				n = (e - t * this.valuesPerLong) * this.bitsPerValue,
				r = this.data[t * 2],
				i = n;
			if (i >= 32) {
				let e = i - 32;
				return (this.data[t * 2 + 1] >>> e) & this.valueMask;
			}
			let a = r >>> i;
			if (i + this.bitsPerValue > 32) {
				let e = this.data[t * 2 + 1];
				a |= e << (32 - i);
			}
			return a & this.valueMask;
		}
		set(e, t) {
			let n = Math.floor(e / this.valuesPerLong),
				r = (e % this.valuesPerLong) * this.bitsPerValue;
			if (r >= 32) {
				let e = r - 32;
				this.data[n * 2 + 1] =
					(this.data[n * 2 + 1] & ~(this.valueMask << e)) |
					((t & this.valueMask) << e);
				return;
			}
			this.data[n * 2] =
				(this.data[n * 2] & ~(this.valueMask << r)) |
				((t & this.valueMask) << r);
			let i = r + this.bitsPerValue;
			i > 32 &&
				(this.data[n * 2 + 1] =
					(this.data[n * 2 + 1] & ~((1 << (i - 32)) - 1)) | (t >>> (32 - r)));
		}
		resizeTo(t) {
			let n = new e(this.capacity, t);
			for (let e = 0; e < this.capacity; ++e) {
				let r = this.get(e);
				if (wt(r) > t)
					throw Error(
						`existing value in BitArray can't fit in new bits per value`,
					);
				n.set(e, r);
			}
			return n;
		}
		uInt32Length() {
			return this.data.length;
		}
	},
	K0 = 8,
	q0 = class e {
		constructor(e) {
			(this.blockRefCount = 0),
				(this.tickRefCount = 0),
				(this.palette = [0]),
				(this.unresolvedPalette = null),
				(this.bitArray = null),
				(this.paletteStates = null),
				(this.paletteStatesOf = null),
				(this.paletteStatesEpoch = -1),
				(this.yBase = e);
		}
		getBlockIndex(e) {
			return ((e.y & 15) << 8) | ((e.z & 15) << 4) | (e.x & 15);
		}
		clone() {
			let t = new e(this.yBase);
			return (
				(t.blockRefCount = this.blockRefCount),
				(t.tickRefCount = this.tickRefCount),
				(t.palette = this.palette ? this.palette.slice() : null),
				(t.bitArray = this.bitArray ? this.bitArray.clone() : null),
				(t.unresolvedPalette = this.unresolvedPalette
					? this.unresolvedPalette.map((e) =>
							e
								? {
										Name: e.Name,
										Properties: e.Properties ? { ...e.Properties } : void 0,
										prevId: e.prevId,
									}
								: null,
						)
					: null),
				t
			);
		}
		hasUnresolved() {
			return this.unresolvedPalette != null;
		}
		get(e) {
			let t = this.bitArray;
			if (t === null) return G.air.defaultState;
			let n = t.get(((e.y & 15) << 8) | ((e.z & 15) << 4) | (e.x & 15)),
				r = this.palette;
			if (r === null || r.length === 0) return G.fromBlockStateId(n);
			let i = this.paletteStates;
			return (
				(i === null ||
					this.paletteStatesOf !== r ||
					i.length !== r.length ||
					this.paletteStatesEpoch !== G.stateEpoch) &&
					(i = this.buildPaletteStates(r)),
				i[n] ?? G.air.defaultState
			);
		}
		buildPaletteStates(e) {
			let t = Array(e.length);
			for (let n = 0; n < e.length; n++) t[n] = G.fromBlockStateId(e[n]);
			return (
				(this.paletteStates = t),
				(this.paletteStatesOf = e),
				(this.paletteStatesEpoch = G.stateEpoch),
				t
			);
		}
		invalidatePaletteStates() {
			this.paletteStates = null;
		}
		indicesMatching(e) {
			let t = this.bitArray;
			if (t === null) return null;
			let n = this.palette,
				r = n != null && n.length > 0;
			if (r && !n.some(e)) return null;
			let i = null;
			for (let a = 0; a < Lt; a++) {
				let o = t.get(a);
				e(r ? n[o] : o) && (i ??= []).push(a);
			}
			return i;
		}
		getStateId(e) {
			let t = this.bitArray;
			if (t === null) return G.air.defaultState.id;
			let n = t.get(this.getBlockIndex(e));
			return (
				this.palette && this.palette.length > 0 && (n = this.palette[n]), n
			);
		}
		set(e, t) {
			if (this.bitArray === null) {
				if (t.block === G.air) return;
				(this.bitArray = new G0(Lt, 4)), (this.palette = [0]);
			}
			let n = t.block,
				r = this.get(e).block;
			if (
				(r.needsRandomTick && --this.tickRefCount,
				n.needsRandomTick && ++this.tickRefCount,
				this.tickRefCount < 0 && (this.tickRefCount = 0),
				r.isAir() || --this.blockRefCount,
				n.isAir() || ++this.blockRefCount,
				this.blockRefCount <= 0 &&
					((this.blockRefCount = 0), this.unresolvedPalette == null))
			) {
				(this.palette = [0]), (this.bitArray = null);
				return;
			}
			let i = t.id,
				a;
			if (this.palette != null) {
				let e = this.palette.indexOf(i);
				if (e >= 0) a = e;
				else {
					this.palette.push(i), (a = this.palette.length - 1);
					let e = wt(a);
					if (e > this.bitArray.getBitsPerValue())
						if (e <= K0 || this.unresolvedPalette != null)
							this.bitArray = this.bitArray.resizeTo(e);
						else {
							let e = new G0(Lt, 16);
							for (let t = 0; t < Lt; t++) {
								let n = this.palette[this.bitArray.get(t)];
								e.set(t, n);
							}
							(this.palette = null), (a = i), (this.bitArray = e);
						}
				}
			} else a = i;
			let o = this.getBlockIndex(e);
			this.bitArray.set(o, a);
		}
		paletteizeGlobalPalette() {
			if (this.palette != null || this.bitArray == null) return;
			let e = [],
				t = new Map(),
				n = Array(Lt);
			for (let r = 0; r < Lt; r++) {
				let i = this.bitArray.get(r);
				(n[r] = i), t.has(i) || (t.set(i, e.length), e.push(i));
			}
			let r = new G0(Lt, Math.max(4, wt(e.length - 1)));
			for (let e = 0; e < Lt; e++) r.set(e, t.get(n[e]));
			(this.palette = e), (this.bitArray = r);
		}
		normalizeOverflowPalette() {
			if (
				this.palette == null ||
				this.bitArray == null ||
				this.unresolvedPalette != null ||
				wt(this.palette.length - 1) <= K0
			)
				return;
			let e = new G0(Lt, 16);
			for (let t = 0; t < Lt; t++) e.set(t, this.palette[this.bitArray.get(t)]);
			(this.palette = null), (this.bitArray = e);
		}
		isEmpty() {
			return this.blockRefCount <= 0;
		}
		getNeedsRandomTick() {
			return this.tickRefCount > 0;
		}
		getYLocation() {
			return this.yBase;
		}
		setBitArray(e) {
			this.bitArray = e;
		}
		getBitArray() {
			return this.bitArray;
		}
		recomputeRefCounts() {
			(this.blockRefCount = 0), (this.tickRefCount = 0);
			let e = new I(0, 0, 0);
			for (let t = 0; t < 16; ++t)
				for (let n = 0; n < 16; ++n)
					for (let r = 0; r < 16; ++r) {
						e.set(t, n, r);
						let i = this.get(e).block;
						i.isAir() ||
							(i.needsRandomTick && ++this.tickRefCount, ++this.blockRefCount);
					}
		}
		toProto() {
			if (this.isEmpty()) return null;
			if (
				this.palette != null &&
				this.bitArray != null &&
				this.bitArray.getBitsPerValue() > K0
			) {
				let e = new G0(Lt, 16);
				for (let t = 0; t < Lt; t++) {
					let n = this.palette[this.bitArray.get(t)];
					e.set(t, n === G.UNRESOLVED_BLOCK_STATE_ID ? 0 : n);
				}
				return new pf({
					bitsPerEntry: 16,
					bitArray: e.getDataArray(),
					palette: [],
					blockRefCount: Math.max(0, this.blockRefCount),
					y: this.yBase,
				});
			}
			let e = this.palette ?? [];
			return (
				this.unresolvedPalette != null &&
					(e = e.map((e) => (e === G.UNRESOLVED_BLOCK_STATE_ID ? 0 : e))),
				new pf({
					bitsPerEntry: this.bitArray?.getBitsPerValue(),
					bitArray: this.bitArray?.getDataArray(),
					palette: e,
					blockRefCount: Math.max(0, this.blockRefCount),
					y: this.yBase,
				})
			);
		}
		static fromProto(t) {
			let n = new e(t.y);
			return t.bitsPerEntry == null ||
				t.bitsPerEntry === 0 ||
				t.bitArray === void 0
				? n
				: ((n.palette = t.palette.length > 0 ? t.palette : null),
					(n.bitArray = new G0(Lt, t.bitsPerEntry, t.bitArray)),
					(n.blockRefCount = t.blockRefCount),
					n);
		}
	},
	J0 = 2,
	Y0 = 4;
function X0(e) {
	return e.type == `item` || e.constructor.name == `item`;
}
var Z0 = class e {
		static {
			this.nextRestStamp = 1;
		}
		static {
			this.nextTileStamp = 1;
		}
		static {
			this.createLightStorage = () => new Nce();
		}
		getOrCreateLightStorage() {
			return (this.lightStorage ??= e.createLightStorage()), this.lightStorage;
		}
		constructor(t, n, r) {
			(this.world = t),
				(this.isChunkLoaded = !1),
				(this.isDummyChunk = !1),
				(this.cells = Array(16)),
				(this.chunkTileEntityMap = new Em()),
				(this.isModified = !1),
				(this.modCount = 0),
				(this.restStamp = e.nextRestStamp++),
				(this.tileStamp = e.nextTileStamp++),
				(this.itemCounts = new Int32Array(16)),
				(this.hasEntities = !1),
				(this.lastSaveTime = Date.now()),
				(this.culled = !1),
				(this.culledCells = []),
				(this.lightStorage = null),
				(this.lightInitialized = !1),
				(this.xPosition = n),
				(this.zPosition = r);
			for (let e = 0; e < 16; e++) this.cells[e] = new q0(e * 16);
			this.entityLists = Array(16);
			for (let e = 0; e < this.entityLists.length; ++e)
				this.entityLists[e] = [];
		}
		getHeight(e) {
			return this.getHeightValue(e.x & 15, e.z & 15);
		}
		getHeightValue(e, t) {
			return this.heightMap[(t << 4) | e];
		}
		getTopFilledSegment() {
			for (let e = this.cells.length - 1; e >= 0; --e)
				if (!this.cells[e].isEmpty()) return this.cells[e].getYLocation();
			return 0;
		}
		generateHeightMap() {
			this.heightMap ||= Array(256).fill(0);
			let e = this.getTopFilledSegment();
			this.heightMapMinimum = Number.MAX_VALUE;
			for (let t = 0; t < 16; ++t)
				for (let n = 0; n < 16; ++n)
					for (let r = e + 16; r > 0; --r)
						if (this.getBlock(t, r - 1, n).getLightOpacity() != 0) {
							(this.heightMap[(n << 4) | t] = r),
								r < this.heightMapMinimum && (this.heightMapMinimum = r);
							break;
						}
			this.isModified = !0;
		}
		getBlock(e, t, n) {
			try {
				return this.getBlockState(new I(e, t, n)).block;
			} catch {
				throw `Getting block`;
			}
		}
		getBlockState(e) {
			let t = e.y >> 4,
				n = this.cells;
			if (t < 0 || t >= n.length) return G.air.defaultState;
			let r = n[t];
			return r ? r.get(e) : G.air.defaultState;
		}
		getStateId(e) {
			let t = e.y >> 4,
				n = this.cells;
			if (t < 0 || t >= n.length) return G.air.defaultState.id;
			let r = n[t];
			return r ? r.getStateId(e) : G.air.defaultState.id;
		}
		setBlockState(e, t, n = !0) {
			let r = G.fromBlockStateId(t),
				i = r.block,
				a = this.getBlockState(e),
				o = a.block;
			if (a.equals(r)) return !1;
			if (
				(this.cells[e.y >> 4]?.set(e, r),
				this.culledCells[e.y >> 4]?.set(e, r),
				(this.isModified = !0),
				this.modCount++,
				this.bumpRestStamp(e.x & 15, e.z & 15),
				this.bumpTileStamp(e.x & 15, e.z & 15),
				o !== i &&
					(this.world.isServer &&
						n &&
						(o.breakBlock(this.world, e, a), i.onBlockAdded(this.world, e, r)),
					o.isTileEntity && this.world.removeTileEntity(e),
					i.isTileEntity))
			) {
				let t = this.createNewTileEntity(e);
				t != null && this.world.addTileEntity(t);
			}
			return !0;
		}
		bumpRestStamp(t, n) {
			this.restStamp = e.nextRestStamp++;
			let r = t < J0 ? -1 : +(t >= 16 - J0),
				i = n < J0 ? -1 : +(n >= 16 - J0);
			if ((r === 0 && i === 0) || !this.isChunkLoaded || !this.world.isServer)
				return;
			let a = this.world;
			r !== 0 &&
				(a.getChunkByID(this.xPosition + r, this.zPosition).restStamp =
					e.nextRestStamp++),
				i !== 0 &&
					(a.getChunkByID(this.xPosition, this.zPosition + i).restStamp =
						e.nextRestStamp++),
				r !== 0 &&
					i !== 0 &&
					(a.getChunkByID(this.xPosition + r, this.zPosition + i).restStamp =
						e.nextRestStamp++);
		}
		bumpTileStamp(t, n) {
			this.tileStamp = e.nextTileStamp++;
			let r = t < Y0 ? -1 : +(t >= 16 - Y0),
				i = n < Y0 ? -1 : +(n >= 16 - Y0);
			(r === 0 && i === 0) ||
				!this.isChunkLoaded ||
				!this.world.isServer ||
				(r !== 0 && this.bumpNeighbourTileStamp(r, 0),
				i !== 0 && this.bumpNeighbourTileStamp(0, i),
				r !== 0 && i !== 0 && this.bumpNeighbourTileStamp(r, i));
		}
		bumpTileStampAround() {
			if (((this.tileStamp = e.nextTileStamp++), this.world?.isServer))
				for (let e = -1; e <= 1; e++)
					for (let t = -1; t <= 1; t++)
						(e !== 0 || t !== 0) && this.bumpNeighbourTileStamp(e, t);
		}
		bumpNeighbourTileStamp(t, n) {
			let r = this.xPosition + t,
				i = this.zPosition + n,
				a = this.world.chunkProvider;
			typeof a?.isLoaded == `function` &&
				a.isLoaded(r, i) &&
				(this.world.getChunkByID(r, i).tileStamp = e.nextTileStamp++);
		}
		setChunkModified() {
			(this.isModified = !0), this.modCount++;
		}
		createNewTileEntity(e) {
			let t = this.world.getBlock(e);
			if (!t.isTileEntity) return null;
			let n = t.createNewTileEntity(this.world);
			return n == null
				? null
				: ((n.world = this.world), n.setPos(e), this.addTileEntity(n), n);
		}
		addTileEntity(e) {
			(e.world = this.world),
				this.chunkTileEntityMap.set(e.pos, e),
				this.modCount++;
		}
		removeTileEntity(e) {
			this.chunkTileEntityMap.delete(e), this.modCount++;
		}
		getTileEntity(e, t = !1) {
			let n = this.chunkTileEntityMap.get(e) ?? null;
			return n == null && t && (n = this.createNewTileEntity(e)), n;
		}
		qOzmpyFtyvd() {
			(this.isChunkLoaded = !0),
				this.bumpTileStampAround(),
				this.world.addTileEntities(
					Array.from(this.chunkTileEntityMap.values()),
				);
			for (let e = 0; e < this.entityLists.length; ++e) {
				for (let t of this.entityLists[e]) t.qOzmpyFtyvd();
				this.world.loadEntities(this.entityLists[e]);
			}
		}
		forEachLoadTick(e) {
			let t = this.xPosition << 4,
				n = this.zPosition << 4,
				r = new I(0, 0, 0);
			for (let i of this.cells) {
				if (i.isEmpty()) continue;
				let a = i.palette;
				if (a != null) {
					let e = !1;
					for (let t of a) {
						let n = G.fromBlockStateId(t);
						if (n.getBlock().getLoadTickDelay(this.world, n) >= 0) {
							e = !0;
							break;
						}
					}
					if (!e) continue;
				}
				let o = i.getYLocation();
				for (let a = 0; a < 16; a++)
					for (let s = 0; s < 16; s++)
						for (let c = 0; c < 16; c++) {
							r.set(t + c, o + a, n + s);
							let l = i.get(r),
								u = l.getBlock().getLoadTickDelay(this.world, l, r);
							u >= 0 && e(r, l, u);
						}
			}
		}
		onChunkUnload() {
			this.bumpTileStampAround(), (this.isChunkLoaded = !1);
			for (let e of this.chunkTileEntityMap.values())
				this.world.isClient
					? this.world.removeTileEntity(e.getPos())
					: this.world.markTileEntityForRemoval(e);
			for (let e = 0; e < this.entityLists.length; ++e)
				this.world.unloadEntities(this.entityLists[e]);
		}
		getEntitiesWithinAABBForEntity(e, t, n, r) {
			let i = Math.floor((t.min.y - 2) / 16),
				a = Math.floor((t.max.y + 2) / 16);
			(i = (0, N.clamp)(i, 0, this.entityLists.length - 1)),
				(a = (0, N.clamp)(a, 0, this.entityLists.length - 1));
			for (let o = i; o <= a; ++o)
				if (this.entityLists[o].length)
					for (let i of this.entityLists[o])
						i.getEntityBoundingBox().intersectsBox(t) &&
							i.id != e?.id &&
							(r ?? n.push(i));
		}
		getEntitiesOfTypeWithinAABB(e, t, n) {
			let r = Math.floor((t.min.y - 2) / 16),
				i = Math.floor((t.max.y + 2) / 16);
			(r = (0, N.clamp)(r, 0, this.entityLists.length - 1)),
				(i = (0, N.clamp)(i, 0, this.entityLists.length - 1));
			for (let a = r; a <= i; ++a)
				for (let r of this.entityLists[a])
					(e === null || r.type == e || r.constructor.name == e) &&
						r.getEntityBoundingBox().intersectsBox(t) &&
						n.push(r);
		}
		isEmpty() {
			for (let e of this.cells) if (!e.isEmpty()) return !1;
			return !0;
		}
		getHeightMap() {
			return this.heightMap;
		}
		setHeightMap(e) {
			this.heightMap = e;
		}
		getTileEntityMap() {
			return this.chunkTileEntityMap;
		}
		getEntityLists() {
			return this.entityLists;
		}
		setHasEntities(e) {
			this.hasEntities = e;
		}
		setLastSaveTime(e) {
			this.lastSaveTime = e;
		}
		addEntity(e) {
			if (e.dead) return;
			this.hasEntities = !0;
			let t = Math.floor(e.pos.x / 16),
				n = Math.floor(e.pos.z / 16);
			(t != this.xPosition || n != this.zPosition) &&
				console.warn(
					`addEntity: ${e} at chunk (${t}, ${n}) added to (${this.xPosition}, ${this.zPosition}); will re-home`,
				);
			let r = Math.floor(e.pos.y / 16);
			r < 0 && (r = 0),
				r >= this.entityLists.length && (r = this.entityLists.length - 1),
				(e.addedToChunk = !0),
				(e.chunkCoordX = this.xPosition),
				(e.chunkCoordY = r),
				(e.chunkCoordZ = this.zPosition),
				this.entityLists[r].push(e),
				X0(e) && this.itemCounts[r]++;
		}
		removeEntity(e) {
			this.removeEntityAtIndex(e, e.chunkCoordY);
		}
		removeEntityAtIndex(e, t) {
			t < 0 && (t = 0),
				t >= this.entityLists.length && (t = this.entityLists.length - 1);
			for (let n = 0; n < this.entityLists[t].length; n++)
				if (this.entityLists[t][n].id === e.id) {
					let [e] = this.entityLists[t].splice(n, 1);
					X0(e) && this.itemCounts[t]--;
					break;
				}
		}
		removeEntityAllSections(e) {
			for (let t = 0; t < this.entityLists.length; t++) {
				let n = this.entityLists[t];
				for (let r = n.length - 1; r >= 0; r--)
					if (n[r].id === e.id) {
						let [e] = n.splice(r, 1);
						X0(e) && this.itemCounts[t]--;
					}
			}
		}
		canSeeSky(e) {
			for (; e.y < 256; ) {
				if (this.getBlock(e.x, e.y, e.z).getLightOpacity() != 0) return !1;
				e.y++;
			}
			return !0;
		}
		updateCulledState(e) {
			let t = [
				new I(e.x + 1, e.y, e.z),
				new I(e.x - 1, e.y, e.z),
				new I(e.x, e.y + 1, e.z),
				new I(e.x, e.y - 1, e.z),
				new I(e.x, e.y, e.z + 1),
				new I(e.x, e.y, e.z - 1),
			];
			for (let e of t) {
				let t = e.y >> 4,
					n = this.culledCells[t],
					r = this.world.getBlockState(e);
				if (r.block.isFullBlock()) {
					let t = !1,
						i = [
							new I(e.x + 1, e.y, e.z),
							new I(e.x - 1, e.y, e.z),
							new I(e.x, e.y + 1, e.z),
							new I(e.x, e.y - 1, e.z),
							new I(e.x, e.y, e.z + 1),
							new I(e.x, e.y, e.z - 1),
						];
					for (let e of i)
						if (!this.world.getBlock(e).isFullBlock()) {
							t = !0;
							break;
						}
					t
						? (n.set(e, r), this.world.setBlockState(e, r))
						: (n.set(e, G.air.defaultState),
							this.world.setBlockState(e, G.air.defaultState));
				}
			}
		}
		async cullChunk() {
			this.culledCells = this.cells.map((e) => e.clone());
			let e = this.xPosition * 16,
				t = this.zPosition * 16,
				n = [
					{ dx: 1, dy: 0, dz: 0 },
					{ dx: -1, dy: 0, dz: 0 },
					{ dx: 0, dy: 1, dz: 0 },
					{ dx: 0, dy: -1, dz: 0 },
					{ dx: 0, dy: 0, dz: 1 },
					{ dx: 0, dy: 0, dz: -1 },
				];
			for (let r = 0; r < 16; r++) {
				let i = this.culledCells[r];
				if (!i.isEmpty())
					for (let a = 0; a < 16; a++)
						for (let o = 0; o < 16; o++)
							for (let s = 0; s < 16; s++) {
								let c = new I(a, r * 16 + s, o),
									l = this.getBlock(c.x, c.y, c.z);
								if (!l.isFullBlock()) continue;
								let u = !1;
								for (let { dx: r, dy: i, dz: a } of n) {
									let n = c.add(r, i, a);
									if (n.x < 0 || n.x >= 16 || n.z < 0 || n.z >= 16) {
										let r = n.clone().add(e, 0, t);
										this.world.chunkProvider.isLoaded(r.x >> 4, r.z >> 4) ||
											(await this.world.chunkProvider.loadChunk(
												r.x >> 4,
												r.z >> 4,
											)),
											(l = this.world.getBlock(r));
									} else l = this.getBlock(n.x, n.y, n.z);
									if (!l.isFullBlock()) {
										u = !0;
										break;
									}
								}
								u || i.set(c, G.air.defaultState);
							}
			}
		}
		getBiomeAt(e, t, n) {
			let r = this.blockBiomeArray;
			if (!r || r.length === 0) return 0;
			if (r.length === 1024) {
				let i = (e >> 2) & 3,
					a = (n >> 2) & 3;
				return (
					r[(Math.min(63, Math.max(0, t >> 2)) << 4) | (a << 2) | i] ?? r[0]
				);
			}
			return r.length === 256 ? (r[(n & 15) * 16 + (e & 15)] ?? r[0]) : r[0];
		}
		async toProto(e) {
			return new ff({
				x: this.xPosition,
				z: this.zPosition,
				cells: this.cells.map((e) => e.toProto()).filter((e) => e != null),
				tileEntities: Array.from(this.chunkTileEntityMap.values())
					.filter((e) => {
						let t = e.pos.y;
						return Number.isFinite(t) && t >= 0 && t < 256;
					})
					.map((e) => e.toProto())
					.sort((e, t) => e.x - t.x || e.z - t.z || e.y - t.y),
				dimension: e,
				biomes: this.blockBiomeArray,
			});
		}
		static fromProto(t, n) {
			let r = new e(t, n.x, n.z),
				i = n.cells.map((e) => q0.fromProto(e));
			for (let e of i) r.cells[e.getYLocation() >> 4] = e;
			return (
				n.tileEntities.forEach((e) => {
					let n = OQe.fromNBT(Wd(Vd((0, DQe.default)(e.nbt))));
					n &&
						((n.world = t), r.chunkTileEntityMap.set(new I(e.x, e.y, e.z), n));
				}),
				n.biomes && (r.blockBiomeArray = n.biomes),
				r
			);
		}
		getAreLevelsEmpty(e, t) {
			e < 0 && (e = 0), t >= 256 && (t = 255);
			for (let n = e; n <= t; n += 16) {
				let e = this.cells[n >> 4];
				if (e != null && !e.isEmpty()) return !1;
			}
			return !0;
		}
	},
	kQe = class extends Z0 {
		constructor(...e) {
			super(...e), (this.isDummyChunk = !0);
		}
		getHeightValue(e, t) {
			return 0;
		}
		setBlockState(e, t) {
			return !1;
		}
		getBlock(e, t, n) {
			return G.air;
		}
		addEntity(e) {}
		removeEntity(e) {}
		removeEntityAtIndex(e, t) {}
		canSeeSky(e) {
			return !1;
		}
		addTileEntity(e, t) {}
		removeTileEntity(e) {}
		qOzmpyFtyvd() {}
		onChunkUnload() {}
		getEntitiesWithinAABBForEntity(e, t, n, r) {}
		isEmpty() {
			return !0;
		}
	},
	AQe = class {
		world;
		posToChunk = new Pm();
		dummyChunk;
		constructor(e) {
			(this.world = e), (this.dummyChunk = new kQe(e, 0, 0));
		}
		isLoaded(e, t) {
			return this.posToChunk.has(Mm.hash(e, t));
		}
		getLoadedChunkCount() {
			return this.posToChunk.size;
		}
		getLoadedChunkSet() {
			let e = new Nm();
			for (let t of this.posToChunk.values())
				e.add(Mm.hash(t.xPosition, t.zPosition));
			return e;
		}
		loadedChunks() {
			return this.posToChunk.values();
		}
		async loadChunk(e, t, n) {
			let r = Z0.fromProto(this.world, n);
			r.isChunkLoaded = !0;
			let i = new Mm(e, t);
			return this.posToChunk.set(i, r), this.world.invalidateChunkCache(), r;
		}
		unloadChunk(e, t) {
			let n = new Mm(e, t),
				r = this.posToChunk.get(n);
			r && !r.isEmpty() && r.onChunkUnload(),
				this.posToChunk.delete(n),
				this.world.invalidateChunkCache();
		}
		unloadAllChunks() {
			for (let e of this.posToChunk.values()) e.onChunkUnload();
			this.posToChunk.clear(), this.world.invalidateChunkCache();
		}
		provideChunk(e, t) {
			let n = this.posToChunk.get(Mm.hash(e, t)) || null;
			return n === null ? this.dummyChunk : n;
		}
		async saveChunks() {
			throw Error(`Method not implemented.`);
		}
		getPossibleCreatures(e, t) {
			return null;
		}
	},
	Q0 = class e extends qm {
		game;
		scene;
		get isClient() {
			return !0;
		}
		get isServer() {
			return !1;
		}
		entityMesh = new Map();
		leaderboardToMesh = new Map();
		entitySpawnQueue = [];
		recentlyDestroyed = new Map();
		static TOMBSTONE_MS = 15e3;
		static TOMBSTONE_MAX = 4096;
		locallyDiscarded = new Map();
		static LOCAL_DISCARD_MS = 3e4;
		static LOCAL_DISCARD_MAX = 4096;
		static loggedEntityBuild = !1;
		static SPAWN_QUEUE_MAX_CHUNK_DIST = 5;
		chunkRenderBlockUpdateListener;
		lightEngine = new EQe(this);
		constructor(e, t, n) {
			super(n),
				(this.game = e),
				(this.scene = t),
				(this.chunkProvider = new AQe(this));
		}
		addPlayer(e) {
			this.players.set(e.id, e), this.spawnEntityInWorld(e);
		}
		playersIterator() {
			return super.playersIterator();
		}
		getPlayerById(e) {
			return super.getPlayerById(e);
		}
		addTileEntity(e) {
			if (e instanceof Yg) {
				let t = mQe(e.pos);
				t !== void 0 && (e.skinOwner = t);
			}
			super.addTileEntity(e), this.game.gameScene.tileEntityRenderer.add(e);
		}
		removeTileEntity(e) {
			let t = this.getTileEntity(e);
			t != null &&
				(this.game.gameScene.tileEntityRenderer.remove(t),
				super.removeTileEntity(e));
		}
		setBlockState(e, t, n = 3, r = !1) {
			let i = this.getBlockState(e).block,
				a = super.setBlockState(e, t, n);
			if (a) {
				if (
					(this.game.chunkRenderManager.blockUpdateReceived(
						{ x: e.x, y: e.y, z: e.z, id: t.id },
						(n & 4) == 0 && !r,
						this.blockUpdateLightRadius(e, i, t.block),
					),
					T.lighting.value !== `Classic`)
				) {
					let n = this.getChunk(e);
					n &&
						!n.isDummyChunk &&
						n.lightInitialized &&
						this.lightEngine.onBlockChanged(e.x, e.y, e.z, i, t.block);
				}
				if (i instanceof Gb || t.block instanceof Gb) {
					let t = this.game.gameScene.tileEntityRenderer;
					t.refreshChest(e);
					for (let n of Qd.getHorizontal()) t.refreshChest(e.offset(n));
				}
			}
			return a;
		}
		blockUpdateLightRadius(e, t, n) {
			if (T.lighting.value === `Classic`) return 0;
			let r = this.getChunk(e);
			if (!r || r.isDummyChunk || !r.lightInitialized) return 15;
			let { sky: i, block: a } = this.getNeighbouringSkyBlockLight(
				e.x,
				e.y,
				e.z,
			);
			return Math.max(i, a, KN(t), KN(n));
		}
		applyChunkLight(e, t, n) {
			let r = this.getChunkByID(e, t);
			r.isDummyChunk ||
				(r.getOrCreateLightStorage().data.set(n), (r.lightInitialized = !0));
		}
		getVoxelBrightness(e, t, n) {
			if (
				T.lighting.value === `Classic` ||
				((e = Math.floor(e)),
				(t = Math.floor(t)),
				(n = Math.floor(n)),
				t < 0 || t >= 256)
			)
				return 1;
			let r = this.getChunkByID(e >> 4, n >> 4);
			if (r.isDummyChunk || !r.lightInitialized) return 1;
			let i = Wm(this, e, t, n) / 15,
				a = Gm(this, e, t, n) / 15,
				o = Math.max(i * Y.sunLight, a),
				s = DM(this.dimensionId);
			return s + (1 - s) * o;
		}
		getVoxelLightColor(e, t, n, r) {
			if (
				((r.r = r.g = r.b = 1),
				T.lighting.value === `Classic` ||
					((e = Math.floor(e)),
					(t = Math.floor(t)),
					(n = Math.floor(n)),
					t < 0 || t >= 256))
			)
				return r;
			let i = this.getChunkByID(e >> 4, n >> 4);
			return i.isDummyChunk || !i.lightInitialized
				? r
				: HZe(
						Wm(this, e, t, n) / 15,
						Gm(this, e, t, n) / 15,
						Y.sunLight,
						DM(this.dimensionId),
						Y.skyTint,
						Y.blockTint,
						r,
					);
		}
		getNeighbouringSkyBlockLight(e, t, n) {
			if (T.lighting.value === `Classic`) return { sky: 15, block: 15 };
			(e = Math.floor(e)), (t = Math.floor(t)), (n = Math.floor(n));
			let r = [1, -1, 0, 0, 0, 0],
				i = [0, 0, 1, -1, 0, 0],
				a = [0, 0, 0, 0, 1, -1],
				o = 0,
				s = 0;
			for (let c = 0; c < 6; c++) {
				let l = e + r[c],
					u = t + i[c],
					d = n + a[c];
				if (u < 0 || u >= 256) continue;
				let f = this.getChunkByID(l >> 4, d >> 4);
				f.isDummyChunk ||
					!f.lightInitialized ||
					((o = Math.max(o, Wm(this, l, u, d))),
					(s = Math.max(s, Gm(this, l, u, d))));
			}
			return { sky: o, block: s };
		}
		playSoundAtEntity(e, t, n = 1, r = 1) {
			kt.play(t, n, r, e.pos);
		}
		playSoundAtPosition(e, t = 1, n = 1, r) {
			kt.play(e, t, n, r);
		}
		playSound(e, t = 1, n = 1) {
			kt.play(e, t, n);
		}
		displayBarrierParticles(e, t, n) {
			let r = Z.getActiveItemStack(),
				i = Z.abilities.creative && r != null && r.item.name === `barrier`,
				a = i ? 1e3 : Math.round((1e3 * T.particles.value) / 100);
			if (a <= 0) return;
			let o = new I(0, 0, 0);
			for (let r = 0; r < a; ++r) {
				let r =
						e + Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16),
					a =
						t + Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16),
					s =
						n + Math.floor(Math.random() * 16) - Math.floor(Math.random() * 16);
				o.set(r, a, s);
				let c = this.getBlockState(o);
				c.getBlock().randomDisplayTick(this, o, c),
					i &&
						c.getBlock().equals(G.barrier) &&
						this.spawnParticle(
							L.BARRIER,
							r + 0.5,
							a + 0.5,
							s + 0.5,
							0,
							0,
							0,
							null,
						);
			}
		}
		spawnParticle(e, t, n, r, i, a, o, ...s) {
			this.scene.effectRenderer.spawnEffectParticle(
				this,
				e,
				t,
				n,
				r,
				i,
				a,
				o,
				Z.pos,
				...s,
			);
		}
		spawnCustomParticle(e, t, n, r, i, a, o) {
			this.scene.effectRenderer.spawnDynamicParticle(this, e, t, n, r, i, a, o);
		}
		getEntitiesWithinAABB(e, t) {
			let n = super.getEntitiesWithinAABB(e, t);
			return (
				(Z.type === e || e === null) &&
					t.intersectsBox(Z.boundingBox) &&
					n.push(Z),
				n
			);
		}
		isAnyPlayerWithinRangeAt(e, t, n, r) {
			if (!Z.isSpectator()) {
				let i = Z.pos.x - e,
					a = Z.pos.y - t,
					o = Z.pos.z - n;
				if (r < 0 || i * i + a * a + o * o < r * r) return !0;
			}
			return super.isAnyPlayerWithinRangeAt(e, t, n, r);
		}
		update() {
			this.totalTime++,
				this.game.serverInfo.doDaylightCycle && this.worldTime++,
				this.updateWeatherStrengths(),
				uQe(this);
			for (let t = 0; t < 10 && this.entitySpawnQueue.length > 0; ++t) {
				let t = this.entitySpawnQueue.shift();
				if (!t || t.dead) continue;
				if (this.loadedEntityList.includes(t)) {
					t.mesh != null &&
						t.id != Z.id &&
						t.mesh.parent == null &&
						this.attachEntityMesh(t);
					continue;
				}
				t instanceof vp &&
					t.setPositionAndRotation(
						t.serverPos.x / 32,
						t.serverPos.y / 32,
						t.serverPos.z / 32,
						t.yaw,
						t.pitch,
					);
				let n = Math.floor(t.pos.x / 16),
					r = Math.floor(t.pos.z / 16);
				if (!this.chunkProvider.isLoaded(n, r)) {
					let i = Math.max(
						Math.abs(n - Math.floor(Z.pos.x / 16)),
						Math.abs(r - Math.floor(Z.pos.z / 16)),
					);
					if (i > e.SPAWN_QUEUE_MAX_CHUNK_DIST) {
						if (t instanceof vp) {
							this.entitySpawnQueue.push(t);
							continue;
						}
						t.mesh != null &&
							t.id != Z.id &&
							this.game.gameScene.entityMeshes.remove(t.mesh),
							this.rememberLocalDiscard(t.id),
							t instanceof kp && (`${t.id}`, `${n}${r}`, `${i}`);
						continue;
					}
				}
				this.spawnEntityInWorld(t);
			}
		}
		spawnEntityInWorld(e) {
			if (e === Z) return !1;
			if (this.consumeDestroyTombstone(e.id))
				return e instanceof kp && `${e.id}`, !1;
			let t = super.spawnEntityInWorld(e);
			return t ? this.attachEntityMesh(e) : this.entitySpawnQueue.push(e), t;
		}
		attachEntityMesh(e) {
			e.mesh &&
				(this.game.gameScene.entityMeshes.add(e.mesh),
				(e.mesh.debug = T.debug.value || T.showHitboxes.value),
				e.mesh.traverse((e) => {
					e.isMesh &&
						((e.castShadow = T.shadowsEnabled()), (e.receiveShadow = !0));
				}));
		}
		getEntityIncludingQueued(e) {
			return (
				this.entities.get(e) ?? this.entitySpawnQueue.find((t) => t.id === e)
			);
		}
		dropFromSpawnQueue(e) {
			let t = this.entitySpawnQueue.findIndex((t) => t.id === e);
			t !== -1 && this.entitySpawnQueue.splice(t, 1);
		}
		tombstoneDestroyedId(t) {
			let n = Date.now();
			if (this.recentlyDestroyed.size >= e.TOMBSTONE_MAX) {
				for (let [e, t] of this.recentlyDestroyed)
					t <= n && this.recentlyDestroyed.delete(e);
				if (this.recentlyDestroyed.size >= e.TOMBSTONE_MAX) {
					let e = this.recentlyDestroyed.keys().next().value;
					e !== void 0 && this.recentlyDestroyed.delete(e);
				}
			}
			this.recentlyDestroyed.set(t, n + e.TOMBSTONE_MS);
		}
		consumeDestroyTombstone(e) {
			let t = this.recentlyDestroyed.get(e);
			return t === void 0
				? !1
				: (this.recentlyDestroyed.delete(e), t > Date.now());
		}
		rememberLocalDiscard(t) {
			let n = Date.now();
			if (this.locallyDiscarded.size >= e.LOCAL_DISCARD_MAX) {
				for (let [e, t] of this.locallyDiscarded)
					t <= n && this.locallyDiscarded.delete(e);
				if (this.locallyDiscarded.size >= e.LOCAL_DISCARD_MAX) {
					let e = this.locallyDiscarded.keys().next().value;
					e !== void 0 && this.locallyDiscarded.delete(e);
				}
			}
			this.locallyDiscarded.set(t, n + e.LOCAL_DISCARD_MS);
		}
		consumeLocalDiscard(e) {
			let t = this.locallyDiscarded.get(e);
			return t === void 0
				? !1
				: (this.locallyDiscarded.delete(e), t > Date.now());
		}
		onEntityAdded(e) {
			super.onEntityAdded(e), this.dropFromSpawnQueue(e.id);
		}
		removeEntity(e) {
			super.removeEntity(e),
				this.dropFromSpawnQueue(e.id),
				e.id != Z.id &&
					(this.game.gameScene.entityMeshes.remove(e.mesh),
					this.game.gameScene.entityMeshes.remove(e.entity),
					e.mesh?.dispose(),
					e instanceof RZ && this.game.world.players.delete(e.id));
		}
		onEntityRemoved(e) {
			super.onEntityRemoved(e),
				e.dead &&
					(e.id < 0 || (e instanceof _v && e.doomed)) &&
					this.entities.delete(e.id),
				e.mesh != null &&
					e.id != Z.id &&
					(this.game.gameScene.entityMeshes.remove(e.mesh),
					e.isEntityAlive() ? this.entitySpawnQueue.push(e) : e.mesh.dispose());
		}
		removeEntityFromWorld(e) {
			let t = this.entitySpawnQueue.find((t) => t.id === e);
			this.dropFromSpawnQueue(e);
			let n = this.entities.get(e);
			if (!n) {
				t
					? (t.mesh != null &&
							t.id != Z.id &&
							(this.game.gameScene.entityMeshes.remove(t.mesh),
							t.mesh.dispose()),
						t instanceof kp && `${e}`)
					: this.consumeLocalDiscard(e)
						? `${e}`
						: this.tombstoneDestroyedId(e);
				return;
			}
			return n instanceof _v &&
				!n.dead &&
				!n.doomed &&
				n.mesh != null &&
				!pv(n.kind)?.fuseTicks
				? ((n.doomed = !0), n)
				: (this.entities.delete(e), this.removeEntity(n), n);
		}
		isBlockLoaded(e) {
			return (
				super.isBlockLoaded(e) &&
				this.game.chunkRenderManager.hasChunk(Mm.hash(e.x >> 4, e.z >> 4))
			);
		}
		isFallDamageEnabled() {
			return this.game.serverInfo.fallDamage;
		}
		handleBlockUpdate(e) {
			if (e.x == null || e.y == null || e.z == null || e.id == null) return;
			let t = I.fromJSON(e);
			if (!this.getChunk(t)) return;
			let n = G.fromBlockStateId(e.id);
			n.block.equals(G.moving_piston) ||
				this.setBlockState(new I(e.x, e.y, e.z), n, void 0, e.prerender);
		}
		getRenderDistanceChunks() {
			return T.renderDistance.value;
		}
		clear() {
			this.chunkProvider.unloadAllChunks();
			for (let e of this.entities.values()) e.id != Z.id && e.mesh?.dispose();
			for (let e of this.entitySpawnQueue) e.id != Z.id && e.mesh?.dispose();
			for (let e of this.leaderboardToMesh.values()) e.dispose();
			this.players.clear(),
				this.entities.clear(),
				this.unloadedEntityList.clear(),
				(this.loadedEntityList.length = 0),
				(this.entitySpawnQueue.length = 0),
				this.recentlyDestroyed.clear(),
				this.locallyDiscarded.clear(),
				this.entityMesh.clear(),
				this.resetWeather(),
				this.leaderboards.clear(),
				this.leaderboardToMesh.clear();
		}
	},
	jQe = 2;
function $0(e) {
	return e === Z.spectatingEntityId ? jQe : 3;
}
var e2 = null;
function MQe(e) {
	return e.startsWith(`{"playheadMs":`) && e.includes(`"durationMs":`);
}
function NQe(e) {
	X.socket.io.on(`reconnect_attempt`, (t) => {
		S.info(`Reconnection attempt ${t}`),
			(e.connectionAttempts = t),
			(e.state = _M.RECONNECTING),
			e.probeConnectingServerLiveness();
	}),
		X.socket.io.on(`reconnect_failed`, () => {
			iM(`fail`),
				(e.state = _M.TITLE_SCREEN),
				!e.tryPartyFollowFallback() &&
					(e.tryPlanetJoinFallback() ||
						e.showStatus(
							`Failed to connect to the server. Please try again in a few minutes.`,
							`Connection Failed`,
						));
		}),
		X.on(`disconnect`, async (t) => {
			S.info(`Socket disconnected due to: ${t}`),
				jXe(),
				fee(),
				t !== `io server disconnect` &&
					t !== `io client disconnect` &&
					(t === `transport error`
						? e.disconnect(`Connection to the server was lost
Reason: the server has crashed`)
						: e.disconnect(`Connection to the server was lost\nReason: ${t}`)),
				e.onSocketDisconnect(X.disconnectMessage);
		}),
		X.on(`CPacketTabComplete`, (t) => e.chat.autoCompleteReceived(t)),
		X.on(`CPacketPlayerReconciliation`, (t) => {
			e.player.QgILaZnnsNAXYcrqZxQuRbr(t);
		}),
		X.on(`CPacketRespawn`, async (t) => {
			if (t.client) await e.cubicBezier.playVideoAd(!0), Z.sendRespawnPacket();
			else {
				let n = t.dimension != null && Z.dimension != t.dimension;
				n &&
					(Z.stopSpectating(),
					e.world.clear(),
					e.gameScene.clear(),
					(e.world = new Q0(e, e.gameScene, t.dimension)),
					(e.chunkRenderManager.world = e.world),
					(Z.world = e.world),
					(Z.dimension = t.dimension),
					(e.world.dimensionId = t.dimension),
					e.chunkRenderManager.reload(),
					(e.state = _M.LOADING_CHUNKS)),
					Z.respawn(t),
					!n && !t.notDeath ? e.beginRespawnWait() : TB();
			}
		}),
		X.on(`CPacketChunkData`, (t) => {
			e.chunkManager.handlePacketChunkData(t);
		}),
		X.on(`CPacketChunkUnchanged`, (t) => {
			e.chunkManager.handlePacketChunkUnchanged(t);
		}),
		X.on(`CPacketSpawnPlayer`, (t) => {
			let n = e.world.getPlayerById(t.id);
			n ? (n.mesh.visible = !0) : HL.spawnPlayer(t),
				t.socketId === Z.socketId &&
					((Z.id = t.id), Z.toggleCameraPerspective());
		}),
		X.on(`CPacketEntityMetadata`, (t) => {
			let n = t.data.map((e) => ap.fromProto(e));
			if (Z.id === t.id)
				for (let e of n)
					e.IFlkJXoMEQbUtM() === 0 &&
						typeof e.getObject() == `number` &&
						e.csWUZMVqH((e.getObject() & -9) | (Z.isSprinting() ? 8 : 0));
			let r = e.world.entities.get(t.id);
			if (r != null && t.data != null)
				r.getDataWatcher().uFgRvrCETNYOfnbaXMxUvRCsMOlv(n);
			else
				for (let r of e.world.entitySpawnQueue)
					r.id == t.id && r.getDataWatcher().uFgRvrCETNYOfnbaXMxUvRCsMOlv(n);
			Z.id === t.id && Z.getDataWatcher().uFgRvrCETNYOfnbaXMxUvRCsMOlv(n);
		}),
		X.on(`CPacketSoundEffect`, (e) => {
			let t = kt.play(
				e.sound,
				e.volume || 1,
				e.pitch || 1,
				e.location
					? new E(e.location.x / 8, e.location.y / 8, e.location.z / 8)
					: void 0,
				void 0,
				e.handle
					? { loop: e.loop === !0, fadeInMs: Math.min(e.fadeIn ?? 0, P1) }
					: void 0,
			);
			t && e.handle && OXe(e.handle, e.sound, t);
		}),
		X.on(`CPacketStopSound`, (e) => {
			AXe(
				{ handle: e.handle || void 0, sound: e.sound || void 0 },
				e.fadeOut ?? 0,
			);
		}),
		X.on(`CPacketMessage`, (t) => {
			if (t.text) {
				if (t.id === `miniblox:help-menu`) {
					try {
						(e.info.helpCommands = JSON.parse(t.text)),
							e.info.menus.open(`helpMenu`),
							EB();
					} catch (e) {
						S.error(`Failed to parse help menu payload`, e);
					}
					return;
				}
				if (t.id === `miniblox:bot-list`) {
					try {
						e.info.botList = JSON.parse(t.text);
					} catch (e) {
						S.error(`Failed to parse bot list payload`, e);
					}
					return;
				}
				if (t.id === `miniblox:replay-state` || MQe(t.text)) {
					try {
						e.info.replayState = JSON.parse(t.text);
					} catch (e) {
						S.error(`Failed to parse legacy replay state chat payload`, e);
					}
					return;
				}
				if (t.id === `miniblox:game-summary`) {
					try {
						let n = JSON.parse(t.text);
						(e.info.lastGameSummary = n),
							rZ.noteMatchEnded(),
							n.silent ||
								(e.info.menus.open(`gameSummary`, n),
								EB(),
								A1.onMatchEnded(),
								j1.onMatchEnded());
					} catch (e) {
						S.error(`Failed to parse game summary payload`, e);
					}
					return;
				}
				e.chat.addChat({ ...t, publicChat: !0 });
			}
		}),
		X.on(`CPacketPong`, (t) => {
			e.resourceMonitor.handleRoundTripPong(t);
		}),
		X.on(`CPacketPlotsData`, (t) => {
			try {
				(e.info.plotsData = JSON.parse(t.json)), (e.info.inPlotsWorld = !0);
			} catch (e) {
				S.error(e);
			}
		}),
		X.on(`CPacketGuideData`, (t) => {
			try {
				let n = JSON.parse(t.json);
				n?.enabled === !1
					? ((e.info.guideData = null), e.info.menus.close(`guide`))
					: (e.info.guideData = n);
			} catch (e) {
				S.error(e);
			}
		}),
		X.on(`CPacketEntityEquipment`, (t) => {
			for (let n of t.equipment) {
				if (!n.item || t.id == null) continue;
				let r = U.fromProto(n.item),
					i = e.world.entities.get(t.id);
				if (!i) {
					for (let n of e.world.entitySpawnQueue)
						if (n.id == t.id) {
							i = n;
							break;
						}
				}
				if (i) {
					if (n.slot === zf.BACKPACK) {
						i instanceof pg &&
							Z.id !== t.id &&
							i.inventory.setExtraSlot(`curios:backpack`, r),
							i.mesh.renderBackpack(r);
						continue;
					}
					if (i instanceof pg)
						i.setCurrentItemOrArmor(n.slot - 2, r),
							Z.id == t.id && Z.setCurrentItemOrArmor(n.slot - 2, r);
					else {
						let e = n.slot === zf.MAIN_HAND ? 0 : 1;
						n.slot >= 3 && (e = n.slot - 2), i.setCurrentItemOrArmor(e, r);
					}
					n.slot === zf.MAIN_HAND
						? (i.mesh.renderHand(r), i.setCurrentItemOrArmor(n.slot - 1, r))
						: n.slot === zf.OFF_HAND
							? i.mesh.renderOffHand(r)
							: i.mesh.updateArmor();
				}
			}
		}),
		X.on(`CPacketWindowItems`, (t) => {
			let n = [];
			for (let e of t.items) n.push(U.fromProto(e));
			if (t.windowId === 0) {
				Z.inventory.ensureFlatCapacity(n.length),
					n.forEach((e, t) => {
						Z.inventory.setSlot(t, e);
					});
				let t = Z.inventory.getStackInSlot(0);
				Z.mode.isSpectator() &&
					!Z.isSpectatingOtherPlayer() &&
					Z.inventory.getCurrentItem() == null &&
					t != null &&
					t.item.equals(W.compass) &&
					((Z.inventory.currentItem = 0), (e.info.selectedSlot = 0));
			} else
				t.windowId == Z.openContainer.windowId &&
					Z.openContainer.putStacksInSlots(n);
			e.info.touchInventory();
		}),
		X.on(`CPacketOpenWindow`, (t) => {
			if (t.guiID === `container`) {
				let e = new yh(t.title, t.size);
				Z.displayGUIChest(e), (Z.openContainer.windowId = t.windowId);
			} else if (t.guiID === `invsee`) {
				let e = new yh(t.title ?? `Inventory`, t.size ?? 36);
				Z.nxEPTPKquKJrl(e), (Z.openContainer.windowId = t.windowId);
			} else if (t.guiID === `villager`)
				Z.displayVillagerTradeGui(new DXe(Z), t.title ?? `Villager`),
					(Z.openContainer.windowId = t.windowId);
			else if (t.guiID === `script_text`)
				e.info.menus.open(`textPrompt`, {
					promptId: t.windowId,
					title: t.title ?? ``,
					initial: t.initial ?? ``,
					maxLength: t.size ?? 96,
				});
			else if (t.guiID === `script_machine`) {
				let n = {};
				if (t.initial)
					try {
						n = JSON.parse(t.initial);
					} catch {}
				let r;
				n.regions != null && typeof n.regions == `object`
					? ((r = n),
						(r.windowSize ||= t.size ?? 9),
						(r.rows ||= Math.max(1, Math.ceil(r.windowSize / 9))),
						Array.isArray(r.bars) || (r.bars = []),
						(r.status = String(r.status ?? ``)),
						(r.progress = Math.min(1, Math.max(0, Number(r.progress) || 0))),
						(r.fuel = Math.min(1, Math.max(0, Number(r.fuel) || 0))),
						(r.showFuel =
							r.showFuel === !0 ||
							r.fuel > 0 ||
							r.bars.some((e) => e.kind === `fuel`)))
					: ((r = zWe(
							{
								inputs: n.inputs,
								extras: n.extras,
								outputs: n.outputs,
								status: n.status,
								progress: n.progress,
								fuel: n.fuel,
							},
							9,
						)),
						typeof n.windowSize == `number` && (r.windowSize = n.windowSize));
				let i = r.windowSize || t.size || 9;
				(r.windowSize = i),
					(e.info.machineGui = r),
					(e.info.machineProgress = r.progress),
					(e.info.machineFuel = r.fuel),
					(e.info.windowProperty[0] = Math.round(r.progress * 1e3)),
					(e.info.windowProperty[1] = Math.round(r.fuel * 1e3));
				let a = new M1(t.guiID, t.title ?? ``, i);
				Z.displayGUIChest(a), (Z.openContainer.windowId = t.windowId);
			} else if (!t.size)
				Z.displayGui(new bXe(t.guiID, t.title)),
					(Z.openContainer.windowId = t.windowId);
			else {
				let e = new M1(t.guiID, t.title, t.size);
				Z.displayGUIChest(e), (Z.openContainer.windowId = t.windowId);
			}
		}),
		X.on(`CPacketMachineGui`, (t) => {
			if (Z.openContainer == null || Z.openContainer.windowId !== t.windowId)
				return;
			let n = e.info.machineGui;
			if (!n) return;
			let r = { ...n };
			t.progress != null &&
				((r.progress = Math.min(1, Math.max(0, t.progress / 1e3))),
				(e.info.windowProperty[0] = t.progress),
				(e.info.machineProgress = r.progress)),
				t.fuel != null &&
					((r.fuel = Math.min(1, Math.max(0, t.fuel / 1e3))),
					(r.showFuel = !0),
					(e.info.windowProperty[1] = t.fuel),
					(e.info.machineFuel = r.fuel)),
				t.status != null && (r.status = t.status),
				(e.info.machineGui = r);
		}),
		X.on(`CPacketTradeList`, (t) => {
			if (Z.openContainer == null || Z.openContainer.windowId !== t.windowId)
				return;
			let n = dY.currentScreen;
			if (n instanceof TY) {
				let r = new xy();
				for (let e of t.trades) {
					let t = by.fromProto(e);
					t != null && r.push(t);
				}
				n.getMerchant().setRecipes(r), e.info.touchInventory();
			}
		}),
		X.on(`CPacketCloseWindow`, (t) => {
			(e.info.machineGui = null),
				(e.info.machineProgress = 0),
				(e.info.machineFuel = 0),
				Z.BZqFKOarjPzDmDsBkGJPwxA();
		}),
		X.on(`CPacketWindowProperty`, (t) => {
			t.varIndex == null ||
				t.varValue == null ||
				(Z.openContainer != null &&
					Z.openContainer.windowId == t.windowId &&
					(Z.openContainer.updateProgressBar(t.varIndex, t.varValue),
					(e.info.windowProperty[t.varIndex] = t.varValue),
					e.info.machineGui &&
						(t.varIndex === 0
							? (e.info.machineProgress = Math.min(
									1,
									Math.max(0, t.varValue / 1e3),
								))
							: t.varIndex === 1 &&
								(e.info.machineFuel = Math.min(
									1,
									Math.max(0, t.varValue / 1e3),
								)))));
		}),
		X.on(`CPacketSignEditorOpen`, (t) => {
			let n = I.fromProto(t.signPosition),
				r = e.world.getTileEntity(n);
			r instanceof t_ || ((r = new t_()), (r.world = e.world), r.setPos(n)),
				Z.openEditSign(r);
		}),
		X.on(`CPacketConfirmTransaction`, (t) => {
			let n = null;
			t.windowId == 0
				? ((n = Z.inventoryContainer), Z.nJJfEZvqqbiMYs())
				: t.windowId == Z.openContainer.windowId &&
					((n = Z.openContainer), e.info.touchInventory(), sz.markBought()),
				n != null &&
					!t.accepted &&
					X.sendPacket(
						new PH({ windowId: t.windowId, actionNumber: t.uid, accepted: !0 }),
					);
		}),
		X.on(`CPacketUpdateSign`, (t) => {
			let n = I.fromProto(t.pos);
			if (e.world.isBlockLoaded(n)) {
				let r = e.world.getTileEntity(n);
				if (r instanceof t_ && r.getIsEditable()) {
					(r.signText = t.lines), r.markDirty();
					let i = e.gameScene.tileEntityRenderer.tileEntityModels.get(n);
					i instanceof qL && i.updateText(t.lines, e.world.getBlockState(n));
				}
			}
		}),
		X.on(`CPacketUpdatePlayerHead`, (t) => {
			let n = I.fromProto(t.pos),
				r = e.world.isBlockLoaded(n) ? e.world.getTileEntity(n) : null;
			if (!(r instanceof Yg)) {
				pQe(n, t.owner);
				return;
			}
			r.skinOwner !== t.owner &&
				((r.skinOwner = t.owner),
				r.markDirty(),
				e.gameScene.tileEntityRenderer.add(r));
		}),
		X.on(`CPacketUpdateHealth`, (t) => {
			if (
				(Z.spectatingEntityId != null &&
					t.id === Z.spectatingEntityId &&
					(t.hp != null && (e.info.health = t.hp),
					t.food != null && (e.info.food = t.food),
					t.oxygen != null &&
						(e.info.oxygen = (0, N.clamp)(t.oxygen / 3, 0, 100))),
				Z.id == t.id &&
					(t.hp != null && Z.setHealth(t.hp),
					t.food != null &&
						(Z.getFoodStats().setFoodLevel(t.food), (e.info.food = t.food)),
					t.foodSaturation != null &&
						Z.getFoodStats().setFoodSaturationLevel(t.foodSaturation),
					t.oxygen != null))
			) {
				Z.oxygen = t.oxygen;
				let n = (0, N.clamp)(t.oxygen / 3, 0, 100);
				e.info.oxygen = n;
			}
			let n = e.world.getPlayerById(t.id);
			n != null &&
				t.hp != null &&
				(n.setHealth(t.hp),
				n.getHealth() <= 0
					? (t.id == Z.id && (n.mesh.visible = !0),
						HL.startDeathRagdoll(n),
						(n.mesh.entity.mesh.visible = !1))
					: Z.id != t.id &&
						Z.perspective != 0 &&
						(n.mesh.entity.mesh.visible = !0));
		}),
		X.on(`CPacketUpdateStatus`, (t) => {
			t.onTeam !== void 0 && t.id === Z.id && e.chat.setTeamAvailable(t.onTeam);
			let n = e.world.getPlayerById(t.id);
			if (n != null) {
				if (t.mode != null) {
					let e = Wh.fromId(t.mode);
					n.mesh.VKpfgNVevRzrPI(e), t.id == Z.id && Z.setGamemode(e);
				}
				t.rank != null && (n.profile.rank = t.rank),
					t.color !== void 0 && (n.profile.cosmetics.color = t.color),
					t.hidePlayers != null && (HL.hidePlayers = t.hidePlayers),
					n.mesh.UzuUYayCtkhBK();
			}
		}),
		X.on(`CPacketEntityPositionAndRotation`, (t) => {
			let n = e.world.getEntityIncludingQueued(t.id);
			if (!n) return;
			let r, i, a;
			if (
				(t.pos && (r = new E(t.pos.x, t.pos.y, t.pos.z)),
				t.yaw !== void 0 && (i = (t.yaw / 256) * Math.PI * 2),
				t.pitch !== void 0 && (a = (t.pitch / 256) * Math.PI * 2),
				r)
			) {
				n.serverPos.copy(r);
				let e = n.serverPos.clone().divideScalar(32);
				n.setPositionAndRotation2(
					e.x,
					e.y,
					e.z,
					i ?? n.yaw,
					a ?? n.pitch,
					$0(n.id),
				);
			}
			(n instanceof _m && n.isLocallySteered()) ||
				(i !== void 0 && (n.yaw = i),
				a !== void 0 && (n.pitch = a),
				t.onGround !== void 0 && (n.onGround = t.onGround)),
				n.id === Z.spectatingEntityId &&
					Z.pushSpectateSample(
						n.serverPos.x / 32,
						n.serverPos.y / 32,
						n.serverPos.z / 32,
						n.yaw,
						n.pitch,
					);
		}),
		X.on(`CPacketEntityRelativePositionAndRotation`, (t) => {
			let n = e.world.getEntityIncludingQueued(t.id);
			if (!n) return;
			let r, i, a;
			if (
				(t.pos && (r = new E(t.pos.x, t.pos.y, t.pos.z)),
				t.yaw !== void 0 && (i = (t.yaw / 256) * Math.PI * 2),
				t.pitch !== void 0 && (a = (t.pitch / 256) * Math.PI * 2),
				r)
			) {
				n.serverPos.add(r);
				let e = n.serverPos.clone().divideScalar(32);
				n.setPositionAndRotation2(
					e.x,
					e.y,
					e.z,
					i ?? n.yaw,
					a ?? n.pitch,
					$0(n.id),
				);
			}
			(n instanceof _m && n.isLocallySteered()) ||
				(i !== void 0 && (n.yaw = i),
				a !== void 0 && (n.pitch = a),
				t.onGround !== void 0 && (n.onGround = t.onGround)),
				n.id === Z.spectatingEntityId &&
					Z.pushSpectateSample(
						n.serverPos.x / 32,
						n.serverPos.y / 32,
						n.serverPos.z / 32,
						n.yaw,
						n.pitch,
					);
		}),
		X.on(`CPacketEntityVelocity`, (t) => {
			let n = e.world.getEntityIncludingQueued(t.id);
			n != null &&
				(n.zglSjsbYWwM(t.motion.x, t.motion.y, t.motion.z),
				(n.lastVelocityPacketAt = Date.now()),
				n.id == Z.id &&
					(Z.zglSjsbYWwM(t.motion.x, t.motion.y, t.motion.z),
					e.player.VAzREJTovTFwiVOLGLkuEu()));
		}),
		X.on(`CPacketEntityAction`, (t) => {
			let n = e.world.getPlayerById(t.id);
			n != null &&
				([`sneak`, `punching`, `fire`].forEach((e) => {
					t[e] !== void 0 && (n[e] = t[e]);
				}),
				t.id === Z.id && t.fire !== void 0 && (Z.fire = t.fire));
		}),
		X.on(`CPacketEntityStatus`, (t) => {
			let n = e.world.entities.get(t.entityId);
			n != null &&
				(t.entityStatus == 21 || n.handleStatusUpdate(t.entityStatus)),
				Z.id === t.entityId && Z.handleStatusUpdate(t.entityStatus);
		}),
		X.on(`CPacketSpawnEntity`, (t) => {
			HL.addEntity(t, e.world);
		}),
		X.on(`CPacketDamageIndicator`, (e) => {
			e.pos != null && RXe(e.pos.x, e.pos.y, e.pos.z);
		}),
		X.on(`CPacketDestroyEntities`, (t) => {
			t.ids.forEach((t) => {
				if (t == Z.id) return;
				let n = e.world.entities.get(t);
				if (
					n instanceof vp &&
					!(n instanceof d_) &&
					(n.hurtTime > 0 || n.getHealth() <= 0)
				)
					try {
						HL.startDeathRagdoll(n);
					} catch (e) {
						console.error(`death ragdoll failed`, e);
					}
				e.world.removeEntityFromWorld(t);
			});
		}),
		X.on(`CPacketCollectItem`, (e) => {
			HL.collectEntity(e.collectedId, e.collectorId);
		}),
		X.on(`CPacketSetSlot`, (t) => {
			let n = U.fromProto(t.slotData),
				r = t.windowId,
				i = t.slot;
			r === -1
				? Z.inventory.setItemStack(n)
				: r === 0
					? (Z.inventory.ensureFlatCapacity(i + 1),
						Z.inventory.setInventorySlotContents(i, n))
					: r == Z.openContainer.windowId &&
						Z.openContainer.putStackInSlot(i, n),
				e.info.touchInventory();
		}),
		X.on(`CPacketPlayerPosLook`, (e) => {
			if (
				isNaN(e.x) ||
				isNaN(e.y) ||
				isNaN(e.z) ||
				isNaN(e.yaw) ||
				isNaN(e.pitch)
			) {
				S.error(`Received invalid player position and look packet`);
				return;
			}
			Z.setPositionAndRotation(e.x, e.y, e.z, e.yaw, e.pitch),
				Z.motion.set(0, 0, 0),
				(OP.yaw = e.yaw),
				(OP.pitch = e.pitch),
				(OP.yawObject.rotation.y = e.yaw),
				(OP.pitchObject.rotation.x = e.pitch);
		}),
		X.on(`CPacketScreenFlash`, (e) => {
			xJ(e.color ?? 16777215, e.durationTicks ?? 20, e.maxAlpha ?? 1);
		}),
		X.on(`CPacketScriptCamera`, (e) => {
			let t = OP.WeAdpY,
				n = (e, t, n) =>
					e == null || t == null || n == null ? null : { x: e, y: t, z: n };
			Pie(
				{
					mode: e.mode,
					pos: n(e.x, e.y, e.z),
					yaw: e.yaw,
					pitch: e.pitch,
					lookAt: e.hasLookAt ? n(e.lookX, e.lookY, e.lookZ) : null,
					targetEntityId: e.targetEntityId ?? 0,
					distance: e.distance,
					height: e.height,
					keyframes: e.keyframes.map((e) => ({
						x: e.x,
						y: e.y,
						z: e.z,
						yaw: e.yaw,
						pitch: e.pitch,
						lookAt: e.hasLookAt ? n(e.lookX, e.lookY, e.lookZ) : null,
						timeMs: e.timeMs,
					})),
					loop: e.loop === !0,
					transitionMs: e.transitionMs ?? 0,
					fov: e.fov ?? 0,
					followFacing: e.followFacing,
				},
				performance.now(),
				{ x: t.x, y: t.y, z: t.z, yaw: OP.yaw, pitch: OP.pitch },
			);
		}),
		X.on(`CPacketScriptScreen`, (e) => {
			if (e.reset) {
				al(), ml.reset();
				return;
			}
			ml.applyScreen(e);
		}),
		X.on(`CPacketScriptDialogue`, (e) => {
			if (e.id === 0 || e.pages.length === 0) {
				ml.closeDialogue(e.id);
				return;
			}
			ml.openDialogue({
				id: e.id,
				speaker: e.speaker ?? ``,
				speakerColor: e.speakerColor ?? null,
				pages: e.pages.slice(0, 32),
				options: e.options.slice(0, 9),
				charsPerSecond: e.charsPerSecond ?? 40,
				voice: e.voice ?? `blip`,
				voicePitch: e.voicePitch ?? 1,
				dismissable: e.dismissable !== !1,
			});
		}),
		X.on(`CPacketApplyRecoil`, (e) => {
			let t = vJ.heldWeapon()?.followRecoil,
				n = t != null && t > 0 && t < 1 ? (1 - t) / t : 0;
			OP.applyRecoil(e.pitch ?? 0, e.yaw ?? 0, n);
		}),
		X.on(`CPacketWeather`, (t) => {
			let n = e.world;
			n &&
				((n.raining = t.raining ?? !1),
				(n.thundering = t.thundering ?? !1),
				t.rainStrength != null &&
					((n.rainingStrength = t.rainStrength),
					(n.prevRainingStrength = t.rainStrength)),
				t.thunderStrength != null &&
					((n.thunderingStrength = t.thunderStrength),
					(n.prevThunderingStrength = t.thunderStrength)));
		}),
		X.on(`CPacketLightningBolt`, (t) => {
			!e.world ||
				t.pos == null ||
				lQe(e.world, t.pos.x ?? 0, t.pos.y ?? 0, t.pos.z ?? 0);
		}),
		X.on(`CPacketPlayerPosition`, (e) => {
			Z.setPositionAndRotation(e.x, e.y, e.z, OP.yaw, OP.pitch),
				Z.motion.set(0, 0, 0);
		}),
		X.on(`CPacketPlayerList`, (t) => {
			e.playerList.handlePacket(t);
		}),
		X.on(`CPacketPlayerListPing`, (t) => {
			e.playerList.handlePingPacket(t);
		}),
		X.on(`CPacketPlayerListDelta`, (t) => {
			e.playerList.handleDeltaPacket(t);
		}),
		X.on(`CPacketLocalStorage`, (e) => {
			e.action === wV.REMOVE
				? localStorage.removeItem(e.key)
				: e.action === wV.SET &&
					e.value != null &&
					localStorage.setItem(e.key, e.value);
		}),
		X.on(`CPacketDisconnect`, (t) => {
			e.disconnect(t.reason);
		}),
		X.on(`CPacketBlockUpdate`, (t) => {
			e.world.handleBlockUpdate(t);
		}),
		X.on(`CPacketBlockAction`, (t) => {
			let n = I.fromProto(t.blockPos);
			e.world.getChunk(n) &&
				e.world.addBlockEvent(n, G.fromId(t.blockId), t.instrument, t.pitch);
		}),
		X.on(`CPacketBlockBreakAnim`, (t) => {
			let n = I.fromProto(t.location);
			e.world.getChunk(n) &&
				e.chunkRenderManager.chunkRenderWorkerManager.setDamagedBlock(
					n,
					t.stage,
				);
		}),
		X.on(`CPacketParticles`, (t) => {
			if (
				t.count == null ||
				t.speed == null ||
				t.xOffset == null ||
				t.yOffset == null ||
				t.zOffset == null ||
				t.x == null ||
				t.y == null ||
				t.z == null
			)
				return;
			let n = t.particleName;
			if (n != null && n !== ``) {
				if (t.count == 0) {
					let r = t.speed * t.xOffset,
						i = t.speed * t.yOffset,
						a = t.speed * t.zOffset;
					e.world.spawnCustomParticle(n, t.x, t.y, t.z, r, i, a);
				} else
					for (let r = 0; r < t.count; ++r) {
						let r = qt() * t.xOffset,
							i = qt() * t.yOffset,
							a = qt() * t.zOffset,
							o = qt() * t.speed,
							s = qt() * t.speed,
							c = qt() * t.speed;
						e.world.spawnCustomParticle(n, t.x + r, t.y + i, t.z + a, o, s, c);
					}
				return;
			}
			let r = L.getParticleFromId(t.particleId);
			if (t.count == 0) {
				let n = t.speed * t.xOffset,
					i = t.speed * t.yOffset,
					a = t.speed * t.zOffset;
				try {
					e.world.spawnParticle(
						r,
						t.x,
						t.y,
						t.z,
						n,
						i,
						a,
						...t.particleArguments,
					);
				} catch (e) {
					S.warn(`Could not spawn particle effect ` + r), S.error(e);
				}
			} else
				for (let n = 0; n < t.count; ++n) {
					let n = qt() * t.xOffset,
						i = qt() * t.yOffset,
						a = qt() * t.zOffset,
						o = qt() * t.speed,
						s = qt() * t.speed,
						c = qt() * t.speed;
					try {
						e.world.spawnParticle(
							r,
							t.x + n,
							t.y + i,
							t.z + a,
							o,
							s,
							c,
							...t.particleArguments,
						);
					} catch {
						S.warn(`Could not spawn particle effect ` + r);
						return;
					}
				}
		}),
		X.on(`CPacketAnimation`, (t) => {
			let n = e.world.entities.get(t.id);
			n != null &&
				(t.type == 0 || t.type == 3
					? n.mesh?.swingArm?.(+(t.type == 3))
					: t.type == 1 ||
						(t.type == 2
							? (Z.zmBHOGFZptub(!1, !1, !1), dY.displayGuiScreen(null))
							: t.type == 4
								? e.gameScene.effectRenderer.emitParticleAtEntity(
										e.world,
										n,
										L.CRIT,
									)
								: t.type == 5 &&
									e.gameScene.effectRenderer.emitParticleAtEntity(
										e.world,
										n,
										L.CRIT_MAGIC,
									)));
		}),
		X.on(`CPacketEmote`, (t) => {
			if (t.id === Z.id) {
				Z.applyServerEmote(t.emote);
				return;
			}
			let n = e.world.getEntityIncludingQueued(t.id);
			n instanceof pg && ((n.emote = t.emote), (n.emoteStartMs = Date.now()));
		}),
		X.on(`CPacketExplosion`, (t) => {
			t.playerPos != null &&
				((Z.motion.x += t.playerPos.x ?? 0),
				(Z.motion.y += t.playerPos.y ?? 0),
				(Z.motion.z += t.playerPos.z ?? 0),
				e.player.VAzREJTovTFwiVOLGLkuEu());
		}),
		X.on(`CPacketChangeServers`, (t) => {
			if (t.url != null) {
				if (
					((e.pendingTransferNotice = t.message ?? null),
					t.url === `lobby` || t.url === `title`)
				) {
					t.message && $t({ title: t.message, status: `info` }), e.disconnect();
					return;
				}
				aB.navigate(`/infoscreen/Loading...`),
					e.disconnect(),
					e.connect(t.url, !0, !0);
			}
		}),
		X.on(`CPacketScoreboard`, (t) => {
			(e.scoreboardLines = t.content.map((e) => e.columns)),
				(e.scoreboardTitle = t.title),
				(e.info.scoreboard = { title: t.title, content: e.scoreboardLines });
		}),
		X.on(`CPacketUpdateScoreboard`, (t) => {
			e.scoreboardLines[t.index] &&
				((e.scoreboardLines[t.index] = t.columns),
				(e.info.scoreboard = {
					title: e.scoreboardTitle,
					content: e.scoreboardLines,
				}));
		}),
		X.on(`CPacketTitle`, (t) => {
			e.info.title = { title: t.title, duration: t.duration, isOpen: !0 };
		}),
		X.on(`CPacketLeaderboard`, (t) => {
			if (e.world.leaderboards.has(t.id)) return;
			let n = new vQe();
			n.updateText([t.title].concat(t.content)),
				n.position.set(t.pos.x, t.pos.y, t.pos.z),
				n.textMesh.rotateY(t.yaw ?? 0),
				e.world.leaderboards.set(t.id, t),
				e.world.leaderboardToMesh.set(t.id, n),
				e.gameScene.leaderboardMeshes.add(n);
		}),
		X.on(`CPacketUpdateLeaderboard`, (t) => {
			if (!e.world.leaderboards.has(t.id)) return;
			let n = e.world.leaderboards.get(t.id),
				r = e.world.leaderboardToMesh.get(t.id);
			(n.content = t.content), r.updateText([n.title].concat(t.content));
		}),
		X.on(`CPacketSpectate`, (t) => {
			t.id != null && t.id !== Z.id
				? (Z.spectatingEntityId !== t.id && Z.startSpectating(t.id),
					t.heldSlot != null &&
						((Z.inventory.currentItem = t.heldSlot),
						(e.info.selectedSlot = t.heldSlot)))
				: Z.stopSpectating();
		}),
		X.on(`CPacketUseBed`, (e) => {
			if (!(e.id == null || e.bedPos == null) && e.id === Z.id) {
				let t = I.fromProto(e.bedPos);
				Z.usIEkGbY(t), dY.displayGuiScreen(new yQe());
			}
		}),
		X.on(`CPacketQueueNext`, (t) => {
			e.queue(t.minigameId, JSON.parse(t.minigameConfig), !0);
		}),
		X.on(`CPacketSpawnExperienceOrb`, (t) => {
			if (
				t.id == null ||
				t.x == null ||
				t.y == null ||
				t.z == null ||
				t.xpValue == null
			)
				return;
			let n = new dp(e.world, t.x / 32, t.y / 32, t.z / 32, t.xpValue);
			(n.serverPos.x = t.x),
				(n.serverPos.y = t.y),
				(n.serverPos.z = t.z),
				(n.yaw = 0),
				(n.pitch = 0),
				(n.id = t.id),
				(n.mesh = new _Qe(n)),
				e.world.spawnEntityInWorld(n);
		}),
		X.on(`CPacketSetExperience`, (t) => {
			t.experience == null ||
				t.experienceTotal == null ||
				t.level == null ||
				(Z.ymyiVZjJXq(t.experience, t.experienceTotal, t.level),
				(e.info.xp = {
					experience: t.experience,
					experienceTotal: t.experienceTotal,
					experienceLevel: t.level,
				}));
		}),
		X.on(`CPacketOpenShop`, (t) => {
			vJ.onStoppedUsingItem(Z),
				(pz.event = -1),
				(vJ.rightClick = !1),
				t.type
					? e.info.menus.open(`inventory`, t.type)
					: e.info.menus.close(`inventory`),
				EB();
		}),
		X.on(`CPacketShopProperties`, (t) => {
			let n = {};
			t.properties.forEach((e) => {
				e.name == null || e.value == null || (n[e.name] = e.value);
			}),
				(e.info.shopProperties = n);
		}),
		X.on(`CPacketEntityProperties`, (t) => {
			let n;
			if (
				((n = e.world.entities.get(t.id)),
				Z.id == t.id && (n = Z),
				!n || !(n instanceof vp))
			)
				return;
			let r = n.getAttributeMap(),
				i = Z.id == t.id,
				a = vp.sprintingSpeedBoostModifier.getName();
			for (let e of t.data) {
				let t = r.zcCIuUxDQMxEynnsxkKxnTrLHd(e.id);
				(t ??= r.registerAttribute(new kf(null, e.id, 0, 0, Number.MAX_VALUE))),
					t.setBaseValue(e.value),
					t.bUDHjArKXWWUkbDGdx();
				let n = i && e.id == `generic.movementSpeed`;
				for (let r of e.modifiers) {
					if (n && r.id == a) continue;
					let e = new Kd(
						r.id,
						`Unknown synced attribute modifier`,
						r.amount,
						r.operation,
					);
					t.applyModifier(e);
				}
				n && Z.isSprinting() && t.applyModifier(vp.sprintingSpeedBoostModifier);
			}
		});
	let t;
	X.on(`disconnect`, () => clearInterval(t)),
		X.on(`CPacketEntityEffect`, (n) => {
			let r;
			if (
				((r = e.world.entities.get(n.id)),
				Z.id == n.id && (r = Z),
				!r || !(r instanceof vp))
			)
				return;
			let i = new Jd(n.effectId, n.duration, n.amplifier, !1, n.hideParticles);
			i.setPotionDurationMax(n.duration === 32767),
				i.setColor(n.color),
				r.addPotionEffect(i),
				(e.info.effectsUpdate += 1),
				clearInterval(t),
				(t = setInterval(() => {
					e.info.effectsUpdate += 1;
				}, 1e3));
		}),
		X.on(`CPacketRemoveEntityEffect`, (n) => {
			let r;
			(r = e.world.entities.get(n.id)),
				Z.id == n.id && (r = Z),
				r &&
					r instanceof vp &&
					(r.avuCDzkhQjOjkDsVnjVdBrfu(n.effectId),
					r.activePotionsMap.size === 0 && clearInterval(t),
					(e.info.effectsUpdate += 1));
		}),
		X.on(`CPacketServerInfo`, (t) => {
			e.serverInfo.handlePacket(t), qX(e);
		}),
		X.on(`CPacketScriptData`, (t) => {
			e.info.scriptData = {
				enabled: t.enabled,
				disabledReason: t.disabledReason ?? null,
				readOnly: t.readOnly ?? !1,
				maxTotalSourceBytes: t.maxTotalSourceBytes ?? 0,
				maxScripts: t.maxScripts ?? 0,
				scripts: t.scripts.map((e) => ({
					name: e.name,
					source: e.source,
					updatedBy: e.updatedBy ?? null,
					loadError: e.loadError ?? null,
					enabled: e.enabled ?? !0,
					disabledReason: e.disabledReason ?? null,
					versions: e.versions.map((e) => ({
						id: Number(e.id),
						by: e.by,
						size: e.size,
					})),
					folder: e.folder || null,
				})),
				folders: t.folders,
				availableMods: t.availableMods.map((e) => ({
					id: e.id,
					name: e.name,
					description: e.description,
					itemCount: e.itemCount ?? 0,
					installed: e.installed ?? !1,
				})),
			};
			let n = e.info.pendingScriptUi;
			e.info.pendingScriptUi = null;
			let r = e.info.menus.isOpen(`scriptEditor`),
				i = e.info.menus.isOpen(`modsBrowser`);
			!r &&
				!i &&
				(e.info.menus.close(`escapeMenu`),
				e.info.menus.open(n === `mods` ? `modsBrowser` : `scriptEditor`),
				EB());
		}),
		X.on(`CPacketScriptVersion`, (e) => {
			bQe(e.name, Number(e.versionId), e.source);
		}),
		X.on(`CPacketScriptLog`, (t) => {
			t.clear && e.info.scriptLogs.splice(0);
			for (let n of t.entries)
				e.info.scriptLogs.push({
					level: n.level,
					message: n.message,
					stack: n.stack ?? null,
					tick: Number(n.tick ?? 0),
					timestamp: Number(n.timestamp ?? 0),
				});
			e.info.scriptLogs.length > 200 &&
				e.info.scriptLogs.splice(0, e.info.scriptLogs.length - 200);
		}),
		X.on(`CPacketUpdateCommandBlock`, (t) => {
			let n = I.fromProto(t.pos),
				r = e.world.getTileEntity(n);
			t.command
				? r instanceof qb &&
					(r.getCommandBlockLogic().setCommand(t.command, 0),
					r.getCommandBlockLogic().setRepeat(t.repeat))
				: t.commands &&
					r instanceof qb &&
					(r.getCommandBlockLogic().setCommands(t.commands),
					r.getCommandBlockLogic().setRepeat(t.repeat));
		}),
		X.on(`CPacketEntityAttach`, (t) => {
			let n = e.world.entities.get(t.entity),
				r = Number(t.vehicle),
				i = e.world.entities.get(r) ?? null;
			if (t.leash === 0) {
				if (
					(t.entity == Z.id
						? ((n = Z),
							i instanceof m_
								? (Z.ridingEntity !== i && e.info.boatExitHintNonce++,
									i.WrmiKljXqMYYqw(!1))
								: Z.ridingEntity instanceof m_ &&
									Z.ridingEntity.WrmiKljXqMYYqw(!0),
							Z.ridingEntity instanceof D_ &&
								Z.ridingEntity.VDgHEiyvtigQqPncC(!1),
							i instanceof D_ && i.VDgHEiyvtigQqPncC(!0),
							Z.ridingEntity instanceof _m &&
								Z.ridingEntity !== i &&
								(Z.ridingEntity.localDriven = !1),
							i instanceof _m && (i.localDriven = !0))
						: i instanceof m_ && i.WrmiKljXqMYYqw(!0),
					n == null)
				)
					return;
				n.mountEntity(i);
			}
		}),
		X.on(`CPacketServerMetadata`, (t) => {
			e.serverInfo.handleMetadataUpdate(t);
		}),
		X.on(`CPacketTimeUpdate`, (t) => {
			(e.world.totalTime = t.totalTime), (e.world.worldTime = t.worldTime);
		}),
		X.on(`CPacketModContent`, (t) => {
			let n = [];
			for (let e of t.items)
				try {
					n.push({ id: e.id, def: JSON.parse(e.defJson) });
				} catch (t) {
					S.error(
						`CPacketModContent: unparseable def for dynamic item id ${e.id}`,
						t,
					);
				}
			kle(n, (e) => S.error(`CPacketModContent: rejected dynamic item def`, e)),
				jle(
					t.controls.map((e) => ({
						key: e.key,
						channel: e.channel,
						label: e.label,
						initial: e.initial ?? !1,
					})),
				);
			try {
				Zce(
					t.slots.map((e) => ({ index: e.index, def: JSON.parse(e.defJson) })),
					(e) => S.error(`CPacketModContent: rejected dynamic slot def`, e),
				),
					e.player &&
						(e.player.inventory.resizeExtra(fh()),
						e.player.inventoryContainer.ensureExtraSlots());
			} catch (e) {
				S.error(`CPacketModContent: dynamic slot sync failed`, e);
			}
			let r = (e) => PXe(e, X.serverBaseUrl);
			VPe(Object.fromEntries(t.sprites.map((e) => [e.key, r(e.url)]))),
				Xse(
					Object.fromEntries(
						t.sprites
							.filter((e) => e.size != null && e.size > 16)
							.map((e) => [e.key, e.size]),
					),
				),
				see(Object.fromEntries(t.sounds.map((e) => [e.key, r(e.url)])));
			try {
				jde(t.projectiles.map((e) => JSON.parse(e.defJson)));
			} catch (e) {
				S.error(`CPacketModContent: dynamic projectile sync failed`, e);
			}
			try {
				let e = t.particles.map((e) => JSON.parse(e.defJson));
				wXe(e),
					Y.setDynamicParticleTextures(
						e
							.filter(
								(e) =>
									typeof e?.name == `string` && typeof e?.texture == `string`,
							)
							.map((e) => ({ name: e.name, url: r(e.texture) })),
					);
			} catch (e) {
				S.error(`CPacketModContent: dynamic particle sync failed`, e);
			}
			try {
				hde(
					t.entities.map((e) => JSON.parse(e.defJson)),
					(e) => S.error(`CPacketModContent: rejected dynamic entity def`, e),
				);
			} catch (e) {
				S.error(`CPacketModContent: dynamic entity sync failed`, e);
			}
			Promise.all(
				av().map((e) =>
					Y.skinManager.loadSkinFromUrl(
						PI(e.name),
						r(e.texture),
						e.textureSize ?? 64,
					),
				),
			).then(() => {
				let t = (e) => {
					e instanceof uv && e.mesh?.recreate();
				};
				e.world.entities.forEach(t), e.world.entitySpawnQueue.forEach(t);
			});
			let i = t.blocks
					.map((e) => `${e.id}:${e.stateId}:${e.itemId ?? ``}:${e.defJson}`)
					.join(`
`),
				a = i !== e2;
			(e2 = i), xR();
			let o = t.blocks.map((e) => ({
				id: e.id,
				stateId: e.stateId,
				def: JSON.parse(e.defJson),
				itemId: e.itemId,
			}));
			try {
				o1(o);
			} catch (e) {
				S.error(`CPacketModContent: dynamic block sync failed`, e);
			}
			t.blocks.length > 0 &&
				a &&
				(e.chunkRenderManager.chunkRenderWorkerManager.sendModBlocks(
					o.map((e) => ({ id: e.id, stateId: e.stateId, def: e.def })),
					vR(),
					Fp(),
				),
				e.inGame() && e.chunkRenderManager.reload());
			let s = HPe();
			s > 0 && e.info.beginModSpriteLoad(s);
			let c = setTimeout(() => e.info.endModSpriteLoad(), 8e3);
			Y.refreshDynamicSprites((t, n) => e.info.setModSpriteProgress(t, n))
				.then((n) => {
					if (n && o.length > 0) {
						let n = t.blocks.map((e) => ({
							id: e.id,
							stateId: e.stateId,
							def: JSON.parse(e.defJson),
							itemId: e.itemId,
						}));
						try {
							o1(n);
						} catch (e) {
							S.error(
								`CPacketModContent: dynamic block re-sync after sprite realloc failed`,
								e,
							);
						}
						e.chunkRenderManager.chunkRenderWorkerManager.sendModBlocks(
							n.map((e) => ({ id: e.id, stateId: e.stateId, def: e.def })),
							vR(),
							Fp(),
						),
							e.inGame() && e.chunkRenderManager.reload();
					}
					eQ(),
						tQ.bumpEpoch(),
						Rqe(),
						clearTimeout(c),
						e.info.endModSpriteLoad();
				})
				.catch(() => {
					clearTimeout(c), e.info.endModSpriteLoad();
				}),
				t.armor.length > 0 &&
					Promise.all(
						t.armor.map((e) =>
							Y.skinManager.ElbmJpqvC(
								e.key,
								r(e.layer1Url),
								e.layer2Url ? r(e.layer2Url) : void 0,
							),
						),
					).then(() => {
						Y.skinManager.armorVersion++, eQ();
					}),
				e.info.modContentUpdated();
		}),
		X.on(`CPacketDownloadSchematic`, (t) => {
			try {
				let n = new Blob([t.data], { type: `application/octet-stream` }),
					r = URL.createObjectURL(n),
					i = document.createElement(`a`);
				(i.href = r),
					(i.download = t.name),
					document.body.appendChild(i),
					i.click(),
					document.body.removeChild(i),
					URL.revokeObjectURL(r),
					e.chat.addChat({ text: `Saved ${t.name}`, color: `lime` });
			} catch (t) {
				console.error(`[schematic] failed to download export`, t),
					e.chat.addChat({
						text: `Failed to download the schematic export.`,
						color: `red`,
					});
			}
		}),
		X.on(`CPacketReplayState`, (t) => {
			e.info.replayState = {
				playheadMs: t.playheadMs ?? 0,
				durationMs: t.durationMs ?? 0,
				playing: t.playing ?? !1,
				speed: t.speed ?? 1,
				seeking: t.seeking ?? !1,
			};
		});
}
function t2(e, t, n, r) {
	return new (n ||= Promise)(function (i, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			var t;
			e.done
				? i(e.value)
				: ((t = e.value),
					t instanceof n
						? t
						: new n(function (e) {
								e(t);
							})).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}
var PQe =
	`geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.google swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543`.split(
		`.`,
	);
function n2(e) {
	return (e = e
		.toLowerCase()
		.replace(/^angle ?\((.+)\)*$/, `$1`)
		.replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g, ``)
		.replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/, `$1`));
}
var r2 = typeof window > `u`,
	i2 = (() => {
		if (r2) return;
		let { userAgent: e, platform: t, maxTouchPoints: n } = window.navigator,
			r = /(iphone|ipod|ipad)/i.test(e),
			i = t === `iPad` || (t === `MacIntel` && n > 0 && !window.MSStream);
		return {
			isIpad: i,
			isMobile: /android/i.test(e) || r || i,
			isSafari12: /Version\/12.+Safari/.test(e),
		};
	})();
function FQe(e, t, n) {
	if (!n) return [t];
	let r = (function (e) {
			let t = e.createShader(35633),
				n = e.createShader(35632),
				r = e.createProgram();
			if (!(n && t && r)) return;
			e.shaderSource(
				t,
				`
    precision highp float;
    attribute vec3 aPosition;
    varying float vvv;
    void main() {
      vvv = 0.31622776601683794;
      gl_Position = vec4(aPosition, 1.0);
    }
  `,
			),
				e.shaderSource(
					n,
					`
    precision highp float;
    varying float vvv;
    void main() {
      vec4 enc = vec4(1.0, 255.0, 65025.0, 16581375.0) * vvv;
      enc = fract(enc);
      enc -= enc.yzww * vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0, 0.0);
      gl_FragColor = enc;
    }
  `,
				),
				e.compileShader(t),
				e.compileShader(n),
				e.attachShader(r, t),
				e.attachShader(r, n),
				e.linkProgram(r),
				e.detachShader(r, t),
				e.detachShader(r, n),
				e.deleteShader(t),
				e.deleteShader(n),
				e.useProgram(r);
			let i = e.createBuffer();
			e.bindBuffer(34962, i),
				e.bufferData(
					34962,
					new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
					35044,
				);
			let a = e.getAttribLocation(r, `aPosition`);
			e.vertexAttribPointer(a, 3, 5126, !1, 0, 0),
				e.enableVertexAttribArray(a),
				e.clearColor(1, 1, 1, 1),
				e.clear(16384),
				e.viewport(0, 0, 1, 1),
				e.drawArrays(4, 0, 3);
			let o = new Uint8Array(4);
			return (
				e.readPixels(0, 0, 1, 1, 6408, 5121, o),
				e.deleteProgram(r),
				e.deleteBuffer(i),
				o.join(``)
			);
		})(e),
		i = `801621810`,
		a = `8016218135`,
		o = `80162181161`,
		s = i2?.isIpad
			? [
					[`a7`, o, 12],
					[`a8`, a, 15],
					[`a8x`, a, 15],
					[`a9`, a, 15],
					[`a9x`, a, 15],
					[`a10`, a, 15],
					[`a10x`, a, 15],
					[`a12`, i, 15],
					[`a12x`, i, 15],
					[`a12z`, i, 15],
					[`a14`, i, 15],
					[`m1`, i, 15],
				]
			: [
					[`a7`, o, 12],
					[`a8`, a, 12],
					[`a9`, a, 15],
					[`a10`, a, 15],
					[`a11`, i, 15],
					[`a12`, i, 15],
					[`a13`, i, 15],
					[`a14`, i, 15],
				],
		c;
	return (
		r === `80162181255`
			? (c = s.filter(([, , e]) => e >= 14))
			: ((c = s.filter(([, e]) => e === r)), c.length || (c = s)),
		c.map(([e]) => `apple ${e} gpu`)
	);
}
var a2 = [],
	o2 = [];
function IQe(e, t) {
	if (e === t) return 0;
	let n = e;
	e.length > t.length && ((e = t), (t = n));
	let r = e.length,
		i = t.length;
	for (; r > 0 && e.charCodeAt(~-r) === t.charCodeAt(~-i); ) r--, i--;
	let a,
		o = 0;
	for (; o < r && e.charCodeAt(o) === t.charCodeAt(o); ) o++;
	if (((r -= o), (i -= o), r === 0)) return i;
	let s,
		c,
		l = 0,
		u = 0,
		d = 0;
	for (; u < r; ) (o2[u] = e.charCodeAt(o + u)), (a2[u] = ++u);
	for (; d < i; )
		for (a = t.charCodeAt(o + d), s = d++, l = d, u = 0; u < r; u++)
			(c = a === o2[u] ? s : s + 1),
				(s = a2[u]),
				(l = a2[u] = s > l ? (c > l ? l + 1 : c) : c > s ? s + 1 : c);
	return l;
}
function LQe(e) {
	return e != null;
}
var s2 = class extends Error {
		constructor(e) {
			super(e), Object.setPrototypeOf(this, new.target.prototype);
		}
	},
	RQe = ({
		mobileTiers: e = [0, 15, 30, 60],
		desktopTiers: t = [0, 15, 30, 60],
		override: n = {},
		glContext: r,
		failIfMajorPerformanceCaveat: i = !1,
		benchmarksURL: a = `https://unpkg.com/detect-gpu@4.0.50/dist/benchmarks`,
	} = {}) =>
		t2(void 0, void 0, void 0, function* () {
			let o = {};
			if (r2) return { tier: 0, type: `SSR` };
			let {
					isIpad: s = !!i2?.isIpad,
					isMobile: c = !!i2?.isMobile,
					screenSize: l = window.screen,
					loadBenchmarks: u = (e) =>
						t2(void 0, void 0, void 0, function* () {
							let t = yield fetch(`${a}/${e}`).then((e) => e.json());
							if (parseInt(t.shift().split(`.`)[0], 10) < 4)
								throw new s2(
									`Detect GPU benchmark data is out of date. Please update to version 4x`,
								);
							return t;
						}),
				} = n,
				{ renderer: d } = n,
				f = (e, t, n, r, i) => ({
					device: i,
					fps: r,
					gpu: n,
					isMobile: c,
					tier: e,
					type: t,
				}),
				p,
				m = ``;
			if (d) (d = n2(d)), (p = [d]);
			else {
				let e =
					r ||
					(function (e, t = !1) {
						let n = {
							alpha: !1,
							antialias: !1,
							depth: !1,
							failIfMajorPerformanceCaveat: t,
							powerPreference: `high-performance`,
							stencil: !1,
						};
						e && delete n.powerPreference;
						let r = window.document.createElement(`canvas`);
						return (
							(r.getContext(`webgl`, n) ||
								r.getContext(`experimental-webgl`, n)) ??
							void 0
						);
					})(i2?.isSafari12, i);
				if (!e) return f(0, `WEBGL_UNSUPPORTED`);
				let t = e.getExtension(`WEBGL_debug_renderer_info`);
				if ((t && (d = e.getParameter(t.UNMASKED_RENDERER_WEBGL)), !d))
					return f(1, `FALLBACK`);
				(m = d),
					(d = n2(d)),
					(p = (function (e, t, n) {
						return t === `apple gpu` ? FQe(e, t, n) : [t];
					})(e, d, c));
			}
			let h = (yield Promise.all(
				p.map(function (e) {
					return t2(this, void 0, void 0, function* () {
						let t = ((e) => {
							let t = c
								? [`adreno`, `apple`, `mali-t`, `mali`, `nvidia`, `powervr`]
								: [`intel`, `apple`, `amd`, `radeon`, `nvidia`, `geforce`];
							for (let n of t) if (e.includes(n)) return n;
						})(e);
						if (!t) return;
						let n = `${c ? `m` : `d`}-${t}${s ? `-ipad` : ``}.json`,
							r = (o[n] = o[n] ?? u(n)),
							i;
						try {
							i = yield r;
						} catch (e) {
							if (e instanceof s2) throw e;
							return;
						}
						let a = (function (e) {
								return (
									(
										(e = e.replace(/\([^)]+\)/, ``)).match(/\d+/) ||
										e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g)
									)
										?.join(``)
										.replace(/\W|amd/g, ``) ?? ``
								);
							})(e),
							d = i.filter(([, e]) => e === a);
						d.length || (d = i.filter(([t]) => t.includes(e)));
						let f = d.length;
						if (f === 0) return;
						let p,
							[m, , , h] =
								f > 1
									? d
											.map((t) => [t, IQe(e, t[0])])
											.sort(([, e], [, t]) => e - t)[0][0]
									: d[0],
							g = Number.MAX_VALUE,
							{ devicePixelRatio: _ } = window,
							v = l.width * _ * l.height * _;
						for (let e of h) {
							let [t, n] = e,
								r = t * n,
								i = Math.abs(v - r);
							i < g && ((g = i), (p = e));
						}
						if (!p) return;
						let [, , y, b] = p;
						return [g, y, m, b];
					});
				}),
			))
				.filter(LQe)
				.sort(([e = Number.MAX_VALUE, t], [n = Number.MAX_VALUE, r]) =>
					e === n ? t - r : e - n,
				);
			if (!h.length) {
				let e = PQe.find((e) => d.includes(e));
				return e ? f(0, `BLOCKLISTED`, e) : f(1, `FALLBACK`, `${d} (${m})`);
			}
			let [, g, _, v] = h[0];
			if (g === -1) return f(0, `BLOCKLISTED`, _, g, v);
			let y = c ? e : t,
				b = 0;
			for (let e = 0; e < y.length; e++) g >= y[e] && (b = e);
			return f(b, `BENCHMARK`, _, g, v);
		}),
	c2 = null;
function l2() {
	return (
		(c2 ||= RQe().catch(
			(e) => (
				S.warn(`GPU tier detection failed; falling back to tier 1`, e),
				{ tier: 1, type: `FALLBACK` }
			),
		)),
		c2
	);
}
var u2 = [`low`, `medium`, `high`, `ultra`, `epic`],
	zQe = new Set([`survival`, `planets`]),
	d2 = {
		renderDistance: 3,
		particles: 0,
		entities: `Fastest`,
		lighting: `Fast`,
	},
	f2 = {
		resolution: T.resolution,
		renderDistance: T.renderDistance,
		particles: T.particles,
		inventoryParticles: T.inventoryParticles,
		lighting: T.lighting,
		coloredLighting: T.coloredLighting,
		dynamicLighting: T.dynamicLighting,
		globalIllumination: T.globalIllumination,
		clouds: T.clouds,
		stars: T.stars,
		atmosphericSky: T.atmosphericSky,
		grassWave: T.grassWave,
		fastRender: T.fastRender,
		entities: T.entities,
		godRays: T.godRays,
		bloom: T.bloom,
		eyeAdaptation: T.eyeAdaptation,
		waterShaders: T.waterShaders,
		shadows: T.shadows,
		volumetricFog: T.volumetricFog,
		emissiveFogGlow: T.emissiveFogGlow,
		motionBlur: T.motionBlur,
	},
	p2 = Object.keys(f2),
	m2 = p2.map((e) => f2[e]),
	h2 = {
		low: {
			resolution: 75,
			renderDistance: 3,
			particles: 0,
			inventoryParticles: !1,
			lighting: `Classic`,
			coloredLighting: !1,
			dynamicLighting: !1,
			globalIllumination: `Off`,
			clouds: `None`,
			stars: !1,
			atmosphericSky: !1,
			grassWave: !1,
			fastRender: !0,
			entities: `Fastest`,
			godRays: `Off`,
			bloom: 0,
			eyeAdaptation: 0,
			waterShaders: !1,
			shadows: `None`,
			volumetricFog: !1,
			emissiveFogGlow: !1,
			motionBlur: !1,
		},
		medium: {
			resolution: 100,
			renderDistance: 5,
			particles: 20,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !1,
			globalIllumination: `Off`,
			clouds: `Fast`,
			stars: !0,
			atmosphericSky: !1,
			grassWave: !0,
			fastRender: !1,
			entities: `Fast`,
			godRays: `Off`,
			bloom: 0,
			eyeAdaptation: 0,
			waterShaders: !1,
			shadows: `None`,
			volumetricFog: !1,
			emissiveFogGlow: !1,
			motionBlur: !1,
		},
		high: {
			resolution: 100,
			renderDistance: 5,
			particles: 60,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !0,
			globalIllumination: `Low`,
			clouds: `Fast`,
			stars: !0,
			atmosphericSky: !0,
			grassWave: !0,
			fastRender: !1,
			entities: `Normal`,
			godRays: `Medium`,
			bloom: 0,
			eyeAdaptation: 70,
			waterShaders: !0,
			shadows: `Low`,
			volumetricFog: !1,
			emissiveFogGlow: !1,
			motionBlur: !1,
		},
		ultra: {
			resolution: 100,
			renderDistance: 5,
			particles: 100,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !0,
			globalIllumination: `Medium`,
			clouds: `Fancy`,
			stars: !0,
			atmosphericSky: !0,
			grassWave: !0,
			fastRender: !1,
			entities: `Normal`,
			godRays: `High`,
			bloom: 100,
			eyeAdaptation: 70,
			waterShaders: !0,
			shadows: `High`,
			volumetricFog: !0,
			emissiveFogGlow: !0,
			motionBlur: !0,
		},
		epic: {
			resolution: 200,
			renderDistance: 5,
			particles: 100,
			inventoryParticles: !0,
			lighting: `Fancy`,
			coloredLighting: !0,
			dynamicLighting: !0,
			globalIllumination: `High`,
			clouds: `Fancy`,
			stars: !0,
			atmosphericSky: !0,
			grassWave: !0,
			fastRender: !1,
			entities: `Normal`,
			godRays: `High`,
			bloom: 100,
			eyeAdaptation: 100,
			waterShaders: !0,
			shadows: `High`,
			volumetricFog: !0,
			emissiveFogGlow: !0,
			motionBlur: !0,
		},
	};
function g2(e, t = s()) {
	let n = { ...h2[e] };
	return e === `medium` && t && Object.assign(n, d2), n;
}
function _2(e) {
	let t = g2(e);
	for (let e of p2) f2[e].value = t[e];
}
function BQe(e) {
	return !!e && zQe.has(e);
}
function VQe(e) {
	if (
		!BQe(e.category) ||
		(!e.isMobile && !e.isChromeOS) ||
		T.heavyWorldGraphicsClamped.value
	)
		return { changed: !1, changedRenderDistance: !1, changedKeys: [] };
	T.heavyWorldGraphicsClamped.value = !0;
	let t = [],
		n = !1;
	return (
		T.renderDistance.value > d2.renderDistance &&
			((T.renderDistance.value = d2.renderDistance),
			t.push(`renderDistance`),
			(n = !0)),
		T.particles.value > d2.particles &&
			((T.particles.value = d2.particles), t.push(`particles`)),
		T.entities.value !== d2.entities &&
			((T.entities.value = d2.entities), t.push(`entities`)),
		T.acrylicEffect.value &&
			((T.acrylicEffect.value = !1), t.push(`acrylicEffect`)),
		{ changed: t.length > 0, changedRenderDistance: n, changedKeys: t }
	);
}
var v2 = { high: 7, ultra: 8, epic: 8 };
function HQe() {
	for (let e of Object.keys(v2)) {
		if (T.renderDistance.value !== v2[e]) continue;
		let t = h2[e];
		if (p2.every((e) => e === `renderDistance` || f2[e].value === t[e])) {
			T.renderDistance.value = t.renderDistance;
			return;
		}
	}
}
function UQe() {
	if (!T.inventoryParticles.value) return;
	let e = h2.low;
	p2.every((t) => t === `inventoryParticles` || f2[t].value === e[t]) &&
		(T.inventoryParticles.value = !1);
}
function WQe(e = s()) {
	if (
		T.lightingPresetsMigrated.value ||
		((T.lightingPresetsMigrated.value = !0), T.coloredLighting.value)
	)
		return !1;
	for (let t of u2) {
		let n = g2(t, e),
			r = t === `medium` ? `Fast` : n.lighting;
		if (
			T.lighting.value !== r ||
			!p2.every(
				(e) =>
					e === `lighting` || e === `coloredLighting` || f2[e].value === n[e],
			)
		)
			continue;
		let i =
			n.coloredLighting !== T.coloredLighting.value ||
			n.lighting !== T.lighting.value;
		return (
			(T.coloredLighting.value = n.coloredLighting),
			(T.lighting.value = n.lighting),
			i
		);
	}
	return !1;
}
function GQe(e = s()) {
	return !e ||
		T.acrylicConstrainedDeviceMigrated.value ||
		((T.acrylicConstrainedDeviceMigrated.value = !0), !T.acrylicEffect.value)
		? !1
		: ((T.acrylicEffect.value = !1), !0);
}
function y2() {
	for (let e of u2) {
		let t = h2[e];
		if (p2.every((e) => f2[e].value === t[e])) return e;
	}
	return null;
}
function KQe() {
	return m2.every((e) => e.isDefault());
}
var qQe = [
	{
		label: `Disabled shadows and lighting effects`,
		keys: [
			`shadows`,
			`globalIllumination`,
			`volumetricFog`,
			`emissiveFogGlow`,
			`motionBlur`,
			`waterShaders`,
			`godRays`,
			`bloom`,
			`eyeAdaptation`,
		],
	},
	{ label: `Reduced render distance`, keys: [`renderDistance`] },
	{
		label: `Lowered resolution and particles`,
		keys: [`resolution`, `particles`, `inventoryParticles`],
	},
	{
		label: `Simplified sky and foliage`,
		keys: [`clouds`, `atmosphericSky`, `stars`, `grassWave`],
	},
	{
		label: `Lowered lighting and render quality`,
		keys: [
			`lighting`,
			`coloredLighting`,
			`dynamicLighting`,
			`fastRender`,
			`entities`,
		],
	},
];
function b2() {
	if (T.acrylicEffect.value)
		return (
			(T.acrylicEffect.value = !1),
			{ label: `Disabled UI blur`, changedKeys: [], changedRenderDistance: !1 }
		);
	let e = h2.low;
	for (let t of qQe) {
		let n = t.keys.filter((t) => f2[t].value !== e[t]);
		if (n.length !== 0) {
			for (let t of n) f2[t].value = e[t];
			return {
				label: t.label,
				changedKeys: n,
				changedRenderDistance: n.includes(`renderDistance`),
			};
		}
	}
	return null;
}
function x2() {
	if (T.acrylicEffect.value) return !0;
	let e = h2.low;
	return p2.some((t) => f2[t].value !== e[t]);
}
function JQe(e) {
	return (
		m2.forEach((t) => t.onChange(e)),
		() => m2.forEach((t) => t.removeOnChange(e))
	);
}
var YQe =
	/(rtx\s*(20[789]0|30[6789]0|40[6789]0|50[6789]0))|(gtx\s*(1070|1080))|titan|(rx\s*(6[789]00|7[6789]00|9070))|radeon\s*vii|(apple\s*m\d+\s*(pro|max|ultra))/;
function XQe(e, t = {}) {
	if (e.type === `WEBGL_UNSUPPORTED` || e.type === `BLOCKLISTED`) return `low`;
	let n = (e.gpu ?? ``).toLowerCase(),
		r = YQe.test(n);
	return e.isMobile || t.isChromeOS
		? e.tier >= 3 || r
			? `medium`
			: `low`
		: r || e.tier >= 3
			? `high`
			: e.tier === 2
				? `medium`
				: `low`;
}
async function S2() {
	return XQe(await l2(), { isChromeOS: Rt(navigator.userAgent) });
}
var C2 = /^[A-Za-z0-9_]{1,32}$/;
function ZQe(e) {
	return `${window.location.origin}/?friend=${encodeURIComponent(e)}`;
}
function QQe(e, t) {
	let n = e.match(/^\/friend\/([^/?#]+)\/?$/)?.[1] ?? t.get(`friend`);
	if (n == null) return null;
	try {
		n = decodeURIComponent(n);
	} catch {
		return null;
	}
	return C2.test(n) ? n : null;
}
var w2 = `friendLinkTarget`,
	T2 = new (class {
		username = null;
		constructor() {
			hc(this);
		}
		open(e) {
			this.username = e;
			try {
				sessionStorage.setItem(w2, e);
			} catch {}
		}
		close() {
			this.username = null;
			try {
				sessionStorage.removeItem(w2);
			} catch {}
		}
		restorePending() {
			try {
				let e = sessionStorage.getItem(w2);
				e && C2.test(e) && (this.username = e);
			} catch {}
		}
	})();
function $Qe(e = {}) {
	let { nonce: t, onScriptLoadSuccess: n, onScriptLoadError: r } = e,
		[i, a] = (0, k.useState)(!1),
		o = (0, k.useRef)(n);
	o.current = n;
	let s = (0, k.useRef)(r);
	return (
		(s.current = r),
		(0, k.useEffect)(() => {
			let e = document.createElement(`script`);
			return (
				(e.src = `https://accounts.google.com/gsi/client`),
				(e.async = !0),
				(e.defer = !0),
				(e.nonce = t),
				(e.onload = () => {
					var e;
					a(!0), (e = o.current) == null || e.call(o);
				}),
				(e.onerror = () => {
					var e;
					a(!1), (e = s.current) == null || e.call(s);
				}),
				document.body.appendChild(e),
				() => {
					document.body.removeChild(e);
				}
			);
		}, [t]),
		i
	);
}
var E2 = (0, k.createContext)(null);
function e$e({
	clientId: e,
	nonce: t,
	onScriptLoadSuccess: n,
	onScriptLoadError: r,
	children: i,
}) {
	let a = $Qe({ nonce: t, onScriptLoadSuccess: n, onScriptLoadError: r }),
		o = (0, k.useMemo)(
			() => ({ clientId: e, scriptLoadedSuccessfully: a }),
			[e, a],
		);
	return k.createElement(E2.Provider, { value: o }, i);
}
function D2() {
	let e = (0, k.useContext)(E2);
	if (!e)
		throw Error(
			`Google OAuth components must be used within GoogleOAuthProvider`,
		);
	return e;
}
function t$e(e) {
	return e?.clientId ?? e?.client_id;
}
function n$e({
	flow: e = `implicit`,
	scope: t = ``,
	onSuccess: n,
	onError: r,
	onNonOAuthError: i,
	overrideScope: a,
	state: o,
	...s
}) {
	let { clientId: c, scriptLoadedSuccessfully: l } = D2(),
		u = (0, k.useRef)(),
		d = (0, k.useRef)(n);
	d.current = n;
	let f = (0, k.useRef)(r);
	f.current = r;
	let p = (0, k.useRef)(i);
	(p.current = i),
		(0, k.useEffect)(() => {
			if (!l) return;
			let n = e === `implicit` ? `initTokenClient` : `initCodeClient`;
			u.current = (window == null ? void 0 : window.google)?.accounts.oauth2[n](
				{
					client_id: c,
					scope: a ? t : `openid profile email ${t}`,
					callback: (e) => {
						var t;
						if (e.error) return f.current?.call(f, e);
						(t = d.current) == null || t.call(d, e);
					},
					error_callback: (e) => {
						var t;
						(t = p.current) == null || t.call(p, e);
					},
					state: o,
					...s,
				},
			);
		}, [c, l, e, t, o]);
	let m = (0, k.useCallback)((e) => u.current?.requestAccessToken(e), []),
		h = (0, k.useCallback)(() => u.current?.requestCode(), []);
	return e === `implicit` ? m : h;
}
function r$e({
	onSuccess: e,
	onError: t,
	promptMomentNotification: n,
	cancel_on_tap_outside: r,
	prompt_parent_id: i,
	state_cookie_domain: a,
	hosted_domain: o,
	disabled: s,
}) {
	let { clientId: c, scriptLoadedSuccessfully: l } = D2(),
		u = (0, k.useRef)(e);
	u.current = e;
	let d = (0, k.useRef)(t);
	d.current = t;
	let f = (0, k.useRef)(n);
	(f.current = n),
		(0, k.useEffect)(() => {
			var e, t, n;
			if (l) {
				if (s) {
					(e = (window == null ? void 0 : window.google)?.accounts?.id) ==
						null || e.cancel();
					return;
				}
				return (
					(t = (window == null ? void 0 : window.google)?.accounts?.id) ==
						null ||
						t.initialize({
							client_id: c,
							callback: (e) => {
								if (!e?.credential) return d.current?.call(d);
								let { credential: t, select_by: n } = e;
								u.current({ credential: t, clientId: t$e(e), select_by: n });
							},
							hosted_domain: o,
							cancel_on_tap_outside: r,
							prompt_parent_id: i,
							state_cookie_domain: a,
						}),
					(n = (window == null ? void 0 : window.google)?.accounts?.id) ==
						null || n.prompt(f.current),
					() => {
						var e;
						(e = (window == null ? void 0 : window.google)?.accounts?.id) ==
							null || e.cancel();
					}
				);
			}
		}, [c, l, r, i, a, o, s]);
}
var O2 = i((e, t) => {
		(() => {
			var e = {
					n: (t) => {
						var n = t && t.__esModule ? () => t.default : () => t;
						return e.d(n, { a: n }), n;
					},
					d: (t, n) => {
						for (var r in n)
							e.o(n, r) &&
								!e.o(t, r) &&
								Object.defineProperty(t, r, { enumerable: !0, get: n[r] });
					},
					o: (e, t) => Object.prototype.hasOwnProperty.call(e, t),
					r: (e) => {
						typeof Symbol < `u` &&
							Symbol.toStringTag &&
							Object.defineProperty(e, Symbol.toStringTag, { value: `Module` }),
							Object.defineProperty(e, "__esModule", { value: !0 });
					},
				},
				n = {};
			e.r(n),
				e.d(n, {
					FlagContext: () => a,
					FlagProvider: () => s,
					InMemoryStorageProvider: () => r.InMemoryStorageProvider,
					LocalStorageProvider: () => r.LocalStorageProvider,
					UnleashClient: () => r.UnleashClient,
					default: () => m,
					useFlag: () => c,
					useFlags: () => l,
					useFlagsStatus: () => u,
					useUnleashClient: () => p,
					useUnleashContext: () => f,
					useVariant: () => d,
				});
			let r = t$(),
				i = ee(),
				a = e.n(i)().createContext(null);
			var o = {
				bootstrap: [],
				disableRefresh: !0,
				disableMetrics: !0,
				url: `http://localhost`,
				appName: `offline`,
				clientKey: `not-used`,
			};
			let s = function (e) {
					var t = e.config,
						n = e.children,
						s = e.unleashClient,
						c = e.startClient,
						l = c === void 0 || c,
						u = t || o,
						d = i.useRef(s || new r.UnleashClient(u)),
						f = i.useState(
							!!(s
								? t?.bootstrap && !1 !== t?.bootstrapOverride
								: u.bootstrap && !1 !== u.bootstrapOverride),
						),
						p = f[0],
						m = f[1],
						h = i.useState(null),
						g = h[0],
						_ = h[1],
						v = i.useRef(null);
					i.useEffect(function () {
						u ||
							s ||
							console.error(`You must provide either a config or an unleash client to the flag provider.
        If you are initializing the client in useEffect, you can avoid this warning
        by checking if the client exists before rendering.`);
						var e,
							t = function (e) {
								(v.current = e), v.current === null && _(e);
							},
							n = function () {
								e = setTimeout(function () {
									m(!0);
								}, 0);
							};
						return (
							d.current.on(`ready`, n),
							d.current.on(`error`, t),
							(l || !s) && (d.current.stop(), d.current.start()),
							function () {
								d.current &&
									(d.current.off(`error`, t),
									d.current.off(`ready`, n),
									d.current.stop()),
									e && clearTimeout(e);
							}
						);
					}, []);
					var y = function (e) {
							return (
								(t = void 0),
								(n = void 0),
								(i = function () {
									return (function (e, t) {
										var n,
											r,
											i,
											a,
											o = {
												label: 0,
												sent: function () {
													if (1 & i[0]) throw i[1];
													return i[1];
												},
												trys: [],
												ops: [],
											};
										return (
											(a = { next: s(0), throw: s(1), return: s(2) }),
											typeof Symbol == `function` &&
												(a[Symbol.iterator] = function () {
													return this;
												}),
											a
										);
										function s(a) {
											return function (s) {
												return (function (a) {
													if (n)
														throw TypeError(`Generator is already executing.`);
													for (; o; )
														try {
															if (
																((n = 1),
																r &&
																	(i =
																		2 & a[0]
																			? r.return
																			: a[0]
																				? r.throw ||
																					((i = r.return) && i.call(r), 0)
																				: r.next) &&
																	!(i = i.call(r, a[1])).done)
															)
																return i;
															switch (
																((r = 0), i && (a = [2 & a[0], i.value]), a[0])
															) {
																case 0:
																case 1:
																	i = a;
																	break;
																case 4:
																	return o.label++, { value: a[1], done: !1 };
																case 5:
																	o.label++, (r = a[1]), (a = [0]);
																	continue;
																case 7:
																	(a = o.ops.pop()), o.trys.pop();
																	continue;
																default:
																	if (
																		!(
																			(i =
																				(i = o.trys).length > 0 &&
																				i[i.length - 1]) ||
																			(a[0] !== 6 && a[0] !== 2)
																		)
																	) {
																		o = 0;
																		continue;
																	}
																	if (
																		a[0] === 3 &&
																		(!i || (a[1] > i[0] && a[1] < i[3]))
																	) {
																		o.label = a[1];
																		break;
																	}
																	if (a[0] === 6 && o.label < i[1]) {
																		(o.label = i[1]), (i = a);
																		break;
																	}
																	if (i && o.label < i[2]) {
																		(o.label = i[2]), o.ops.push(a);
																		break;
																	}
																	i[2] && o.ops.pop(), o.trys.pop();
																	continue;
															}
															a = t.call(e, o);
														} catch (e) {
															(a = [6, e]), (r = 0);
														} finally {
															n = i = 0;
														}
													if (5 & a[0]) throw a[1];
													return { value: a[0] ? a[1] : void 0, done: !0 };
												})([a, s]);
											};
										}
									})(this, function (t) {
										switch (t.label) {
											case 0:
												return [4, d.current.updateContext(e)];
											case 1:
												return t.sent(), [2];
										}
									});
								}),
								new ((r = void 0) || (r = Promise))(function (e, a) {
									function o(e) {
										try {
											c(i.next(e));
										} catch (e) {
											a(e);
										}
									}
									function s(e) {
										try {
											c(i.throw(e));
										} catch (e) {
											a(e);
										}
									}
									function c(t) {
										var n;
										t.done
											? e(t.value)
											: ((n = t.value),
												n instanceof r
													? n
													: new r(function (e) {
															e(n);
														})).then(o, s);
									}
									c((i = i.apply(t, n || [])).next());
								})
							);
							var t, n, r, i;
						},
						b = function (e) {
							return d.current.isEnabled(e);
						},
						ee = function (e) {
							return d.current.fjbDoLijCt(e);
						},
						te = function (e, t, n) {
							return d.current.on(e, t, n);
						},
						ne = i.useMemo(
							function () {
								return {
									on: te,
									updateContext: y,
									isEnabled: b,
									fjbDoLijCt: ee,
									client: d.current,
									flagsReady: p,
									flagsError: g,
									setFlagsReady: m,
									setFlagsError: _,
								};
							},
							[p, g],
						);
					return i.createElement(a.Provider, { value: ne }, n);
				},
				c = function (e) {
					var t = (0, i.useContext)(a),
						n = t.isEnabled,
						r = t.client,
						o = (0, i.useState)(!!n(e)),
						s = o[0],
						c = o[1],
						l = (0, i.useRef)();
					return (
						(l.current = s),
						(0, i.useEffect)(
							function () {
								if (r) {
									var t = function () {
											var t = n(e);
											t !== l.current && ((l.current = t), c(!!t));
										},
										i = function () {
											var t = n(e);
											(l.current = t), c(t);
										};
									return (
										r.on(`update`, t),
										r.on(`ready`, i),
										function () {
											r.off(`update`, t), r.off(`ready`, i);
										}
									);
								}
							},
							[r],
						),
						s
					);
				},
				l = function () {
					var e = (0, i.useContext)(a).client,
						t = (0, i.useState)(e.getAllToggles()),
						n = t[0],
						r = t[1];
					return (
						(0, i.useEffect)(function () {
							var t = function () {
								r(e.getAllToggles());
							};
							return (
								e.on(`update`, t),
								function () {
									e.off(`update`, t);
								}
							);
						}, []),
						n
					);
				},
				u = function () {
					var e = (0, i.useContext)(a);
					return { flagsReady: e.flagsReady, flagsError: e.flagsError };
				},
				d = function (e) {
					var t = (0, i.useContext)(a),
						n = t.fjbDoLijCt,
						r = t.client,
						o = (0, i.useState)(n(e)),
						s = o[0],
						c = o[1],
						l = (0, i.useRef)({ name: s.name, enabled: s.enabled });
					return (
						(l.current = s),
						(0, i.useEffect)(
							function () {
								if (r) {
									var t = function () {
											var t = n(e);
											(l.current.name === t?.name &&
												l.current.enabled === t?.enabled) ||
												(c(t), (l.current = t));
										},
										i = function () {
											var t = n(e);
											(l.current.name = t?.name),
												(l.current.enabled = t?.enabled),
												c(t);
										};
									return (
										r.on(`update`, t),
										r.on(`ready`, i),
										function () {
											r.off(`update`, t), r.off(`ready`, i);
										}
									);
								}
							},
							[r],
						),
						s || {}
					);
				},
				f = function () {
					return (0, i.useContext)(a).updateContext;
				},
				p = function () {
					return (0, i.useContext)(a).client;
				},
				m = s;
			t.exports = n;
		})();
	}),
	k2 = O2();
if (!k.useState)
	throw Error(`mobx-react-lite requires React with Hooks support`);
if (!pc)
	throw Error(
		`mobx-react-lite@3 requires mobx at least version 6 to be available`,
	);
function i$e(e) {
	e();
}
function a$e(e) {
	(e ||= i$e), Js({ reactionScheduler: e });
}
function o$e(e) {
	return rie(e);
}
var s$e = !1;
function A2() {
	return s$e;
}
var c$e = 1e4,
	l$e = 1e4,
	u$e = (function () {
		function e(e) {
			var t = this;
			Object.defineProperty(this, "finalize", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: e,
			}),
				Object.defineProperty(this, "registrations", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: new Map(),
				}),
				Object.defineProperty(this, "sweepTimeout", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: void 0,
				}),
				Object.defineProperty(this, "sweep", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: function (e) {
						e === void 0 && (e = c$e),
							clearTimeout(t.sweepTimeout),
							(t.sweepTimeout = void 0);
						var n = Date.now();
						t.registrations.forEach(function (r, i) {
							n - r.registeredAt >= e &&
								(t.finalize(r.value), t.registrations.delete(i));
						}),
							t.registrations.size > 0 && t.scheduleSweep();
					},
				}),
				Object.defineProperty(this, "finalizeAllImmediately", {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: function () {
						t.sweep(0);
					},
				});
		}
		return (
			Object.defineProperty(e.prototype, "register", {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: function (e, t, n) {
					this.registrations.set(n, { value: t, registeredAt: Date.now() }),
						this.scheduleSweep();
				},
			}),
			Object.defineProperty(e.prototype, "unregister", {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: function (e) {
					this.registrations.delete(e);
				},
			}),
			Object.defineProperty(e.prototype, "scheduleSweep", {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: function () {
					this.sweepTimeout === void 0 &&
						(this.sweepTimeout = setTimeout(this.sweep, l$e));
				},
			}),
			e
		);
	})(),
	j2 = new (typeof FinalizationRegistry < `u` ? FinalizationRegistry : u$e)(
		function (e) {
			var t;
			(t = e.reaction) == null || t.dispose(), (e.reaction = null);
		},
	),
	d$e = i((e) => {
		var t = ee();
		function n(e, t) {
			return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
		}
		var r = typeof Object.is == `function` ? Object.is : n,
			i = t.useState,
			a = t.useEffect,
			o = t.useLayoutEffect,
			s = t.useDebugValue;
		function c(e, t) {
			var n = t(),
				r = i({ inst: { value: n, getSnapshot: t } }),
				c = r[0].inst,
				u = r[1];
			return (
				o(
					function () {
						(c.value = n), (c.getSnapshot = t), l(c) && u({ inst: c });
					},
					[e, n, t],
				),
				a(
					function () {
						return (
							l(c) && u({ inst: c }),
							e(function () {
								l(c) && u({ inst: c });
							})
						);
					},
					[e],
				),
				s(n),
				n
			);
		}
		function l(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !r(e, n);
			} catch {
				return !0;
			}
		}
		function u(e, t) {
			return t();
		}
		var d =
			typeof window > `u` ||
			window.document === void 0 ||
			window.document.createElement === void 0
				? u
				: c;
		e.useSyncExternalStore =
			t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
	}),
	f$e = i((e, t) => {
		t.exports = d$e();
	})(),
	p$e = function () {};
function M2(e) {
	e.reaction = new As(`observer${e.name}`, function () {
		var t;
		(e.stateVersion = Symbol()), (t = e.onStoreChange) == null || t.call(e);
	});
}
function N2(e, t) {
	if ((t === void 0 && (t = `observed`), A2())) return e();
	var n = k.useRef(null);
	if (!n.current) {
		var r = {
			reaction: null,
			onStoreChange: null,
			stateVersion: Symbol(),
			name: t,
			subscribe: function (e) {
				return (
					j2.unregister(r),
					(r.onStoreChange = e),
					r.reaction || (M2(r), (r.stateVersion = Symbol())),
					function () {
						var e;
						(r.onStoreChange = null),
							(e = r.reaction) == null || e.dispose(),
							(r.reaction = null);
					}
				);
			},
			getSnapshot: function () {
				return r.stateVersion;
			},
		};
		n.current = r;
	}
	var i = n.current;
	i.reaction || (M2(i), j2.register(n, i, i)),
		k.useDebugValue(i.reaction, o$e),
		(0, f$e.useSyncExternalStore)(i.subscribe, i.getSnapshot, p$e);
	var a, o;
	if (
		(i.reaction.track(function () {
			try {
				a = e();
			} catch (e) {
				o = e;
			}
		}),
		o)
	)
		throw o;
	return a;
}
var P2 = typeof Symbol == `function` && Symbol.for,
	F2 = P2
		? Symbol.for(`react.forward_ref`)
		: typeof k.forwardRef == `function` &&
			(0, k.forwardRef)(function (e) {
				return null;
			}).$$typeof,
	I2 = P2
		? Symbol.for(`react.memo`)
		: typeof k.memo == `function` &&
			(0, k.memo)(function (e) {
				return null;
			}).$$typeof;
function L2(e, t) {
	if (I2 && e.$$typeof === I2)
		throw Error(
			"[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
		);
	if (A2()) return e;
	var n = t?.forwardRef ?? !1,
		r = e,
		i = e.displayName || e.name;
	if (
		F2 &&
		e.$$typeof === F2 &&
		((n = !0), (r = e.render), typeof r != `function`)
	)
		throw Error(
			"[mobx-react-lite] `render` property of ForwardRef was not a function",
		);
	var a = function (e, t) {
		return N2(function () {
			return r(e, t);
		}, i);
	};
	return (
		(a.displayName = e.displayName),
		Object.defineProperty(a, "name", {
			value: e.name,
			writable: !0,
			configurable: !0,
		}),
		e.contextTypes && (a.contextTypes = e.contextTypes),
		n && (a = (0, k.forwardRef)(a)),
		(a = (0, k.memo)(a)),
		h$e(e, a),
		a
	);
}
var m$e = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
function h$e(e, t) {
	Object.keys(e).forEach(function (n) {
		m$e[n] ||
			Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
	});
}
function g$e(e) {
	var t = e.children,
		n = e.render,
		r = t || n;
	return typeof r == `function` ? N2(r) : null;
}
(g$e.displayName = `Observer`),
	a$e(_z.unstable_batchedUpdates),
	j2.finalizeAllImmediately;
function _$e(e, t) {
	return { initialPath: t, droppedInGame: !1 };
}
var R2 = `Custom Title Screen`,
	z2 = `Custom Title Screen Depth`,
	v$e = 1920,
	y$e = 0.82,
	b$e = class {
		listeners = new Set();
		current = null;
		currentDepth = null;
		previous = null;
		previousDepth = null;
		constructor() {
			try {
				(this.current = window.localStorage.getItem(R2)),
					(this.currentDepth = this.current
						? window.localStorage.getItem(z2)
						: null);
			} catch {
				(this.current = null), (this.currentDepth = null);
			}
		}
		get value() {
			return this.current;
		}
		get depthValue() {
			return this.currentDepth;
		}
		get canUndo() {
			return this.previous !== null;
		}
		subscribe(e) {
			return (
				this.listeners.add(e),
				() => {
					this.listeners.delete(e);
				}
			);
		}
		emit() {
			this.listeners.forEach((e) => e(this.current));
		}
		async captureFromGame() {
			if (!$.inGame()) return { ok: !1, error: `no-game` };
			let e = jR.scene.visible,
				t,
				n;
			try {
				(jR.scene.visible = !1),
					(t = cY.captureDataURL(`image/png`)),
					(n = t ? cY.captureDepthDataURL() : ``);
			} finally {
				jR.scene.visible = e;
			}
			if (!t) return { ok: !1, error: `no-game` };
			let r;
			try {
				r = await x$e(t);
			} catch (e) {
				return (
					console.error(`[customTitleScreen] failed to re-encode capture`, e),
					{ ok: !1, error: `encode` }
				);
			}
			try {
				window.localStorage.setItem(R2, r);
			} catch (e) {
				return (
					console.error(
						`[customTitleScreen] failed to save to localStorage`,
						e,
					),
					{ ok: !1, error: `quota` }
				);
			}
			try {
				n
					? window.localStorage.setItem(z2, n)
					: window.localStorage.removeItem(z2);
			} catch (e) {
				console.error(`[customTitleScreen] failed to save depth map`, e),
					(n = ``);
				try {
					window.localStorage.removeItem(z2);
				} catch {}
			}
			return (
				(this.current = r),
				(this.currentDepth = n || null),
				(this.previous = null),
				(this.previousDepth = null),
				this.emit(),
				{ ok: !0 }
			);
		}
		reset() {
			this.current !== null &&
				((this.previous = this.current),
				(this.previousDepth = this.currentDepth));
			try {
				window.localStorage.removeItem(R2), window.localStorage.removeItem(z2);
			} catch {}
			(this.current = null), (this.currentDepth = null), this.emit();
		}
		undo() {
			if (this.previous === null) return;
			let e = this.previous,
				t = this.previousDepth;
			try {
				window.localStorage.setItem(R2, e);
			} catch (e) {
				console.error(`[customTitleScreen] failed to restore on undo`, e);
				return;
			}
			try {
				t && window.localStorage.setItem(z2, t);
			} catch (e) {
				console.error(`[customTitleScreen] failed to restore depth on undo`, e),
					(t = null);
			}
			(this.current = e),
				(this.currentDepth = t),
				(this.previous = null),
				(this.previousDepth = null),
				this.emit();
		}
	};
function x$e(e) {
	return new Promise((t, n) => {
		let r = new Image();
		(r.onload = () => {
			let e = Math.min(1, v$e / Math.max(r.width, r.height)),
				i = Math.max(1, Math.round(r.width * e)),
				a = Math.max(1, Math.round(r.height * e)),
				o = document.createElement(`canvas`);
			(o.width = i), (o.height = a);
			let s = o.getContext(`2d`);
			if (!s) {
				n(Error(`2D context unavailable`));
				return;
			}
			s.drawImage(r, 0, 0, i, a), t(o.toDataURL(`image/jpeg`, y$e));
		}),
			(r.onerror = () => n(Error(`failed to decode captured frame`))),
			(r.src = e);
	});
}
var B2 = new b$e();
function V2() {
	let [e, t] = (0, k.useState)(B2.value);
	return (0, k.useEffect)(() => B2.subscribe(t), []), e;
}
function S$e() {
	let [e, t] = (0, k.useState)(B2.depthValue);
	return (0, k.useEffect)(() => B2.subscribe(() => t(B2.depthValue)), []), e;
}
function C$e() {
	let [, e] = (0, k.useState)(0);
	return (
		(0, k.useEffect)(() => B2.subscribe(() => e((e) => e + 1)), []),
		{ image: B2.value, canUndo: B2.canUndo }
	);
}
var H2 = `/assets/default-BL83AjEK.webp`,
	w$e = `/assets/default-depth-y7bV6roX.webp`,
	U2 = [H2][Math.floor(Math.random() * 1)],
	T$e = new Map([[H2, w$e]]).get(U2),
	E$e = L2(function () {
		let { info: e } = (0, k.useContext)(Jj),
			t = e.connectionState >= 6,
			n = V2();
		return (0, K.jsxs)(K.Fragment, {
			children: [
				!t &&
					(0, K.jsx)(nw, {
						src: n || U2,
						pos: `fixed`,
						top: `0`,
						left: `0`,
						width: `100vw`,
						height: `100vh`,
						objectFit: `cover`,
						zIndex: -5,
					}),
				(0, K.jsx)(C, {
					style: {
						position: `fixed`,
						width: `100%`,
						height: `100%`,
						background: `rgba(0, 0, 0, 0.4)`,
						zIndex: -1,
					},
					layerStyle: `acrylic`,
				}),
				(0, K.jsx)(eB, {}),
			],
		});
	}),
	W2 = `/assets/miniblox-icon-CPQ00idG.png`,
	G2 = [
		`Finding server`,
		`Connecting`,
		`Authenticating`,
		`Loading world`,
		`Shaders`,
	],
	K2 = 3,
	q2 = 4;
function D$e(e, t) {
	if (e >= _M.IN_GAME) return G2.length;
	switch (e) {
		case _M.CONNECTING:
		case _M.RECONNECTING:
			return 1;
		case _M.AUTHENTICATING:
			return 2;
		case _M.LOADING_CHUNKS:
			return t ? q2 : K2;
		default:
			return 0;
	}
}
var O$e = L2(function () {
		let e = (0, k.useContext)(Jj),
			t = D$e(e.info.connectionState, e.info.shaderCompileActive),
			n = (0, k.useRef)(0),
			r = (0, k.useRef)(t),
			[, i] = (0, k.useState)(0);
		r.current !== t && ((r.current = t), (n.current = 0)),
			(0, k.useEffect)(() => {
				if (t >= G2.length) return;
				let r = t === K2,
					a = t === q2,
					o = setInterval(() => {
						let t = n.current + (0.92 - n.current) * 0.08;
						if (r) {
							let n = 0;
							try {
								n = e.chunkRenderManager.getProcessedChunkCount();
							} catch {}
							t = Math.max(t, Math.min(n / 8, 0.97));
						}
						a &&
							(t = Math.max(t, Math.min(e.info.shaderCompileProgress, 0.99))),
							(n.current = t),
							i((e) => e + 1);
					}, 100);
				return () => clearInterval(o);
			}, [t, e]);
		let a = (e) => (e < t ? `done` : e === t ? `active` : `pending`);
		return (0, K.jsxs)(`div`, {
			className: `cp-container`,
			children: [
				(0, K.jsx)(`div`, {
					className: `cp-segments`,
					children: G2.map((e, t) => {
						let r = a(t),
							i = r === `done` ? 1 : r === `active` ? n.current : 0;
						return (0, K.jsx)(
							`div`,
							{
								className: `cp-track ${r}`,
								children: (0, K.jsx)(`div`, {
									className: `cp-fill`,
									style: { width: `${i * 100}%` },
									children:
										r === `active` &&
										(0, K.jsx)(`div`, { className: `cp-shimmer` }),
								}),
							},
							e,
						);
					}),
				}),
				(0, K.jsx)(`div`, {
					className: `cp-labels`,
					children: G2.map((e, t) =>
						(0, K.jsx)(
							`span`,
							{ className: `cp-label ${a(t)}`, children: e },
							e,
						),
					),
				}),
			],
		});
	}),
	k$e = `/assets/globe-top-KU9v-GHW.png`,
	A$e = `/assets/globe-left-DOgPB6el.png`,
	j$e = `/assets/globe-right-BmzvUm5R.png`,
	J2 = {
		top: [
			[0, 2],
			[0, 3],
			[0, 4],
			[0, 5],
			[0, 6],
			[0, 7],
			[0, 8],
			[0, 9],
			[0, 10],
			[1, 2],
			[1, 3],
			[1, 4],
			[1, 5],
			[1, 6],
			[1, 7],
			[1, 8],
			[1, 9],
			[1, 10],
			[2, 2],
			[2, 3],
			[2, 4],
			[2, 5],
			[2, 6],
			[2, 7],
			[2, 8],
			[2, 9],
			[2, 10],
			[3, 2],
			[3, 3],
			[3, 4],
			[3, 5],
			[3, 6],
			[3, 7],
			[3, 8],
			[3, 9],
			[3, 10],
			[4, 2],
			[4, 3],
			[4, 4],
			[4, 5],
			[4, 6],
			[4, 7],
			[4, 8],
			[5, 2],
			[5, 3],
			[5, 4],
			[5, 5],
			[5, 6],
			[5, 7],
			[5, 8],
			[8, 0],
			[8, 1],
			[9, 0],
			[9, 1],
			[9, 7],
			[9, 8],
			[9, 9],
			[9, 10],
			[9, 11],
			[10, 0],
			[10, 1],
			[10, 2],
			[10, 7],
			[10, 8],
			[10, 9],
			[10, 10],
			[10, 11],
			[11, 0],
			[11, 1],
			[11, 2],
			[11, 3],
			[12, 0],
			[12, 1],
			[12, 2],
			[12, 3],
			[13, 0],
			[13, 1],
			[13, 2],
			[13, 3],
			[13, 4],
			[13, 5],
			[14, 0],
			[14, 1],
			[14, 2],
			[14, 3],
			[14, 4],
			[14, 5],
			[14, 6],
			[15, 0],
			[15, 1],
			[15, 2],
			[15, 3],
			[15, 4],
			[15, 5],
			[15, 6],
		],
		left: [
			[2, 0],
			[3, 0],
			[8, 8],
			[8, 9],
			[8, 10],
			[8, 11],
			[8, 12],
			[9, 8],
			[9, 9],
			[9, 10],
			[9, 11],
			[9, 12],
			[12, 2],
			[12, 3],
			[12, 4],
			[12, 5],
			[13, 2],
			[13, 3],
			[13, 4],
			[13, 5],
			[14, 4],
			[14, 5],
			[14, 6],
			[14, 7],
			[15, 4],
			[15, 5],
			[15, 6],
			[15, 7],
		],
		right: [
			[6, 14],
			[6, 15],
			[7, 4],
			[7, 5],
			[7, 6],
			[7, 14],
			[7, 15],
			[8, 5],
			[8, 6],
			[9, 5],
			[9, 6],
			[10, 5],
			[10, 6],
			[11, 7],
			[11, 8],
			[12, 7],
			[12, 8],
			[13, 14],
			[13, 15],
			[14, 14],
			[14, 15],
			[15, 14],
			[15, 15],
		],
	},
	Y2 = (30 * Math.PI) / 180,
	X2 = Math.PI / 4,
	Z2 = 3.6,
	M$e = 30,
	N$e = 2.2,
	P$e = 0.9,
	F$e = 450,
	Q2 = 0.055,
	I$e = 16777215,
	L$e = 13226714,
	$2 = Math.PI / 2;
function R$e(e, t = {}) {
	let n;
	try {
		n = new hr({ alpha: !0, antialias: !0 });
	} catch {
		return null;
	}
	n.setClearColor(0, 0),
		(n.domElement.style.width = `100%`),
		(n.domElement.style.height = `100%`),
		(n.domElement.style.display = `block`),
		e.appendChild(n.domElement);
	let r = new gr(),
		i = new mr(M$e, 1, 0.1, 20);
	i.position.set(
		Z2 * Math.cos(Y2) * Math.sin(X2),
		Z2 * Math.sin(Y2),
		Z2 * Math.cos(Y2) * Math.cos(X2),
	),
		i.lookAt(0, 0, 0);
	let a = new An();
	r.add(a);
	let o = [],
		s = !1,
		c = () => {
			s ||
				((s = !0),
				requestAnimationFrame(() => {
					(s = !1), n.render(r, i);
				}));
		},
		l = new Cr(),
		u = (e) => {
			let t = l.load(e, c);
			return (t.colorSpace = ar), o.push(t), t;
		},
		d = u(k$e),
		f = u(A$e),
		p = u(j$e),
		m = (e) => {
			let t = new kn({ map: e });
			return o.push(t), t;
		},
		h = new Cn(1, 1, 1);
	o.push(h), a.add(new Dn(h, [m(p), m(f), m(d), m(d), m(f), m(p)]));
	let g = 1 / 16,
		_ = 0.5275,
		v = [
			[
				J2.top,
				(e, t) => [-0.5 + (t + 0.5) * g, _, -0.5 + (e + 0.5) * g],
				[g, Q2, g],
			],
			[
				J2.left,
				(e, t) => [-0.5 + (t + 0.5) * g, 0.5 - (e + 0.5) * g, _],
				[g, g, Q2],
			],
			[
				J2.right,
				(e, t) => [_, 0.5 - (e + 0.5) * g, 0.5 - (t + 0.5) * g],
				[Q2, g, g],
			],
			[
				J2.right,
				(e, t) => [0.5 - (t + 0.5) * g, 0.5 - (e + 0.5) * g, -0.5275],
				[g, g, Q2],
			],
			[
				J2.left,
				(e, t) => [-0.5275, 0.5 - (e + 0.5) * g, -0.5 + (t + 0.5) * g],
				[Q2, g, g],
			],
		],
		y = new kn({ color: I$e }),
		b = new kn({ color: L$e });
	o.push(y, b);
	let ee = new Cn(1, 1, 1);
	o.push(ee);
	let te = v.reduce((e, [t]) => e + t.length, 0),
		ne = new Oee(ee, [b, b, y, b, b, b], te);
	o.push(ne);
	let re = new Vn(),
		x = 0;
	for (let [e, t, n] of v)
		for (let [r, i] of e) {
			let [e, a, o] = t(r, i);
			re.makeScale(...n).setPosition(e, a, o), ne.setMatrixAt(x++, re);
		}
	(ne.instanceMatrix.needsUpdate = !0), a.add(ne);
	let ie = () => {
		let t = Math.max(1, Math.round(e.clientWidth || e.clientHeight || 1));
		n.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)),
			n.setSize(t, t, !1),
			c();
	};
	ie();
	let ae = new ResizeObserver(ie);
	ae.observe(e);
	let oe =
			window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ?? !1,
		se = t.autoSpin === !0,
		ce = se ? P$e : N$e,
		le = 0,
		ue = 0,
		de = !1,
		fe = 0,
		pe = 0,
		me = 0,
		he = !1,
		ge = (e) => {
			le = 0;
			let t = Math.min(0.05, (e - ue) / 1e3);
			if (((ue = e), de)) a.rotation.y += ce * t;
			else if (he) {
				let t = Math.min(1, (e - me) / F$e),
					n = 1 - (1 - t) ** 3;
				(a.rotation.y = fe + (pe - fe) * n),
					t >= 1 && ((he = !1), (a.rotation.y = pe % (Math.PI * 2)));
			}
			n.render(r, i), (de || he) && (le = requestAnimationFrame(ge));
		},
		_e = () => {
			le ||= ((ue = performance.now()), requestAnimationFrame(ge));
		},
		ve = () => {
			oe || ((de = !0), (he = !1), _e());
		},
		ye = () => {
			de &&
				((de = !1),
				(fe = a.rotation.y),
				(pe = Math.round(fe / $2) * $2),
				(me = performance.now()),
				(he = !0),
				_e());
		};
	return (
		se
			? oe || ((de = !0), _e())
			: (e.addEventListener(`pointerenter`, ve),
				e.addEventListener(`pointerleave`, ye)),
		{
			dispose() {
				e.removeEventListener(`pointerenter`, ve),
					e.removeEventListener(`pointerleave`, ye),
					ae.disconnect(),
					le && cancelAnimationFrame(le);
				for (let e of o) e.dispose();
				n.dispose(), n.domElement.remove();
			},
		}
	);
}
var e4 = ({ fallbackSrc: e, alt: t, autoSpin: n = !1 }) => {
		let r = (0, k.useRef)(null),
			[i, a] = (0, k.useState)(!1);
		return (
			(0, k.useEffect)(() => {
				let e = r.current;
				if (!e || i) return;
				let t = R$e(e, { autoSpin: n });
				if (!t) {
					a(!0);
					return;
				}
				return () => t.dispose();
			}, [i, n]),
			i
				? (0, K.jsx)(`img`, {
						src: e,
						alt: t,
						style: { width: `100%`, height: `100%`, objectFit: `contain` },
					})
				: (0, K.jsx)(`div`, {
						ref: r,
						"aria-label": t,
						role: `img`,
						style: { width: `100%`, height: `100%` },
					})
		);
	},
	z$e = L2(function () {
		let e = Kz(),
			[t, n] = (0, k.useState)(!1),
			[r, i] = (0, k.useState)(!1),
			[a, o] = (0, k.useState)(0);
		(0, k.useEffect)(() => {
			let e = (e) => {
				e.key === `Escape` && (e.preventDefault(), $.cancelConnection());
			};
			window.addEventListener(`keydown`, e);
			let t = setTimeout(() => {
					i(!0);
				}, 1500),
				r = setTimeout(() => {
					n(!0);
				}, 5e3),
				a = setInterval(() => {
					o((e) => e + 1);
				}, 400);
			return () => {
				window.removeEventListener(`keydown`, e),
					clearTimeout(t),
					clearTimeout(r),
					clearInterval(a);
			};
		}, []);
		let s = e.message ?? `Loading`;
		if ($.info.connectionState === _M.LOADING_CHUNKS)
			if ($.info.shaderCompileActive)
				s = `Compiling shaders (${Math.round($.info.shaderCompileProgress * 100)}%)`;
			else {
				let e = 0;
				try {
					e = $.chunkRenderManager.getProcessedChunkCount();
				} catch {}
				s = `Loading chunks (${Math.max(1, 8 - e)} left)`;
			}
		return (0, K.jsx)(GC, {
			w: `full`,
			h: `100vh`,
			position: `fixed`,
			children: (0, K.jsxs)(O, {
				gap: 4,
				align: `center`,
				children: [
					(0, K.jsx)(C, {
						h: [`5rem`, `6rem`],
						css: {
							aspectRatio: `1 / 1`,
							filter: `drop-shadow(0 3px 10px rgba(0,0,0,0.8))`,
						},
						children: (0, K.jsx)(e4, {
							fallbackSrc: W2,
							alt: `Miniblox`,
							autoSpin: !0,
						}),
					}),
					$.info.transferNotice &&
						(0, K.jsx)(w, {
							fontSize: `lg`,
							color: `yellow.300`,
							textAlign: `center`,
							maxW: `90vw`,
							children: $.info.transferNotice,
						}),
					(0, K.jsxs)(w, { fontSize: `3xl`, children: [s, `.`.repeat(a % 4)] }),
					(0, K.jsx)(C, {
						w: [`80vw`, `26rem`, `32rem`],
						maxW: `90vw`,
						children: (0, K.jsx)(O$e, {}),
					}),
					(0, K.jsx)(C, {
						hidden: !r || t,
						h: 6,
						children: (0, K.jsx)(w, {
							fontSize: `sm`,
							color: `gray.400`,
							children: `Press Esc to cancel`,
						}),
					}),
					(0, K.jsx)(C, {
						hidden: !t,
						children: (0, K.jsx)(Wr, {
							maxW: `250px`,
							colorScheme: `red`,
							onClick: () => {
								$.cancelConnection();
							},
							children: `Cancel (Esc)`,
						}),
					}),
				],
			}),
		});
	}),
	B$e = r({ default: () => t4 }),
	t4 = (e) => {
		let t = Kz(),
			n = Gz();
		return (
			window.history.pushState(null, `Miniblox`, `/`),
			(0, K.jsx)(GC, {
				w: `full`,
				h: `full`,
				position: `fixed`,
				children: (0, K.jsxs)(O, {
					children: [
						e.render
							? e.render
							: (0, K.jsx)(lS, {
									size: `md`,
									whiteSpace: `pre`,
									textAlign: `center`,
									children: t.message || e.infoText,
								}),
						(0, K.jsx)(`br`, {}),
						(0, K.jsx)(`br`, {}),
						(0, K.jsx)(Wr, {
							maxW: `300px`,
							onClick: () => {
								e.callback ? e.callback() : n(`/`);
							},
							children: e.buttonText || `Continue`,
						}),
					],
				}),
			})
		);
	},
	V$e = () => {
		let e = Kz(),
			t = Gz(),
			n = x(e.rank),
			r = Pe(e.rank);
		return (
			k.useEffect(() => {
				try {
					let t = new BroadcastChannel(`miniblox-purchase`);
					t.postMessage({ type: `purchase_success`, rank: e.rank }), t.close();
				} catch {}
				let t = setTimeout(() => window.close(), 400);
				return () => clearTimeout(t);
			}, [e.rank]),
			(0, K.jsx)(t4, {
				render: (0, K.jsx)(K.Fragment, {
					children: (0, K.jsxs)(lS, {
						size: `md`,
						children: [
							`Thank you for purchasing the`,
							` `,
							(0, K.jsx)(w, {
								as: `span`,
								color: r ? `transparent` : n,
								css: r ? en(n) : void 0,
								children: e.rank.toUpperCase(),
							}),
							` `,
							`rank!`,
						],
					}),
				}),
				callback: () => {
					t(`/`);
				},
				buttonText: `Continue`,
			})
		);
	},
	H$e = () => {
		let e = Gz();
		return (0, K.jsx)(t4, {
			infoText: `Purchase cancelled.`,
			callback: () => {
				e(`/`);
			},
			buttonText: `Back to Title Screen`,
		});
	},
	n4 = (0, k.createContext)(null),
	r4 = () => (0, k.useContext)(n4),
	U$e = { signin: `signin`, signup: `signup-email`, reset: `reset-start` };
function W$e() {
	let [e, t] = (0, k.useState)(!1),
		[n, r] = (0, k.useState)(`signin`),
		[i, a] = (0, k.useState)(``),
		[o, s] = (0, k.useState)(``);
	return {
		isOpen: e,
		step: n,
		email: i,
		resetToken: o,
		openAuth: (e, n = {}) => {
			r(n.step ?? U$e[e]), a(n.email ?? ``), s(n.resetToken ?? ``), t(!0);
		},
		closeAuth: () => t(!1),
		goToStep: (e) => r(e),
		setEmail: a,
	};
}
var i4 = k.createContext({}),
	G$e = Vr(Br, (e) => `calc(${e * 0.25}rem + env(safe-area-inset-left))`),
	K$e = Vr(Br, (e) => `calc(${e * 0.25}rem + env(safe-area-inset-right))`),
	a4 = `max(env(safe-area-inset-top), env(safe-area-inset-bottom))`,
	q$e = {
		scale: `scale`,
		none: `none`,
		slideInBottom: `slide-in-bottom`,
		slideInRight: `slide-in-right`,
		slideInTop: `slide-in-top`,
		slideInLeft: `slide-in-left`,
	},
	o4 = ({
		isOpen: e,
		open: t,
		onClose: n,
		isCentered: r,
		scrollBehavior: i,
		size: a,
		motionPreset: o,
		closeOnOverlayClick: s,
		closeOnEsc: c,
		initialFocusRef: l,
		trapFocus: u,
		role: d,
		children: f,
		motionProps: p,
		autoFocus: m,
		blockScrollOnMount: h,
		returnFocusOnClose: g,
		preserveScrollBarGap: _,
		finalFocusRef: v,
		...y
	}) => {
		let b = t ?? e ?? !1;
		return (0, K.jsx)(i4.Provider, {
			value: { scrollBehavior: i, size: a },
			children: (0, K.jsx)(Ove, {
				open: b,
				onOpenChange: (e) => {
					e.open || n?.();
				},
				placement: r ? `center` : `top`,
				scrollBehavior: i,
				role: d,
				motionPreset: o ? q$e[o] : void 0,
				closeOnInteractOutside: s,
				closeOnEscape: c,
				initialFocusEl: l ? () => l.current : void 0,
				trapFocus: u,
				...y,
				children: (0, K.jsx)(fn, { children: f }),
			}),
		});
	},
	s4 = ({ motionProps: e, ...t }) =>
		(0, K.jsx)(Mve, { layerStyle: `acrylic`, ...t }),
	c4 = k.forwardRef((e, t) => {
		let { scrollBehavior: n, size: r } = k.useContext(i4),
			i = r === `full`,
			a = i ? `100%` : (r ?? `md`);
		return (0, K.jsx)(kve, {
			pl: G$e,
			pr: K$e,
			pt: a4,
			pb: a4,
			children: (0, K.jsx)(Ave, {
				ref: t,
				width: `100%`,
				maxW: a,
				color: `white`,
				fontSize: `md`,
				borderRadius: 0,
				border: `thick`,
				my: Zee,
				...(n === `inside` ? { maxH: Yee } : {}),
				...(i ? { minH: `auto` } : {}),
				layerStyle: `acrylicModal`,
				...e,
			}),
		});
	});
c4.displayName = `ModalContent`;
var l4 = k.forwardRef((e, t) =>
	(0, K.jsx)(Fve, { ref: t, px: Ir, pt: 6, pb: 4, ...e }),
);
l4.displayName = `ModalHeader`;
var u4 = k.forwardRef((e, t) =>
	(0, K.jsx)(Nve, { ref: t, px: Ir, pt: 2, pb: 6, ...e }),
);
u4.displayName = `ModalBody`;
var d4 = k.forwardRef((e, t) =>
	(0, K.jsx)(Pve, { ref: t, px: Ir, pt: 2, pb: 4, ...e }),
);
d4.displayName = `ModalFooter`;
var f4 = (e) =>
		(0, K.jsx)(jve, {
			asChild: !0,
			position: `absolute`,
			top: 2,
			insetEnd: 3,
			children: (0, K.jsx)(Tt, {
				size: `sm`,
				color: `white`,
				borderRadius: 0,
				border: `medium`,
				layerStyle: `acrylic`,
				bg: Ur.red.bg,
				bgBlendMode: `normal`,
				_hover: { bg: Ur.red.hoverBg, background: Ur.red.hoverBg },
				...e,
			}),
		}),
	J$e = ({ leastDestructiveRef: e, ...t }) =>
		(0, K.jsx)(o4, { initialFocusRef: e, role: `alertdialog`, ...t }),
	Y$e = s4,
	X$e = c4,
	Z$e = l4,
	Q$e = u4,
	$$e = d4,
	e1e = f4,
	p4 = ({ motionPreset: e, ...t }) => {
		let [n] = T.fastRender.useValue(),
			r = t.open ?? t.isOpen ?? !1,
			i = k.useRef(n);
		r || (i.current = n);
		let a = r ? i.current : n;
		return (0, K.jsx)(o4, { motionPreset: e ?? (a ? `none` : `scale`), ...t });
	},
	m4 = ({
		isOpen: e,
		onClose: t,
		icon: n,
		accent: r,
		title: i,
		subtitle: a,
		size: o = `md`,
		children: s,
	}) => {
		let [c] = T.fastRender.useValue(),
			l = c ? void 0 : `glow 2.8s ease-in-out infinite`,
			u = c ? `0 0 16px ${r}55` : void 0;
		return (0, K.jsxs)(p4, {
			isOpen: e,
			onClose: t,
			isCentered: !0,
			size: o,
			scrollBehavior: `inside`,
			children: [
				(0, K.jsx)(s4, {}),
				(0, K.jsxs)(c4, {
					children: [
						(0, K.jsx)(f4, { zIndex: 1 }),
						(0, K.jsx)(C, { h: `3px`, bg: r, flexShrink: 0 }),
						(0, K.jsx)(u4, {
							p: [5, 6, 7],
							children: (0, K.jsxs)(O, {
								gap: [3, 4],
								w: `full`,
								children: [
									(0, K.jsx)(GC, {
										w: [`3.4em`, `3.8em`],
										h: [`3.4em`, `3.8em`],
										flexShrink: 0,
										border: `thick`,
										bg: `${r}26`,
										color: r,
										fontSize: [`1.5em`, `1.7em`],
										animation: l,
										boxShadow: u,
										style: c ? void 0 : { "--shiny-glow": `${r}88` },
										children: n,
									}),
									(0, K.jsxs)(O, {
										gap: 1,
										w: `full`,
										children: [
											(0, K.jsx)(w, {
												fontSize: D.title,
												textAlign: `center`,
												lineHeight: 1.1,
												children: i,
											}),
											a &&
												(0, K.jsx)(w, {
													fontSize: D.small,
													color: `whiteAlpha.700`,
													textAlign: `center`,
													maxW: `24em`,
													lineHeight: 1.35,
													children: a,
												}),
										],
									}),
									(0, K.jsx)(C, { w: `full`, pt: 1, children: s }),
								],
							}),
						}),
					],
				}),
			],
		});
	};
function t1e(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n],
			i = 0;
		for (; i < r.length; ) {
			let e = r[i];
			if (e === `.` || e === ` `) {
				i++;
				continue;
			}
			let a = i;
			for (; i < r.length && r[i] !== `.` && r[i] !== ` `; ) i++;
			t.push({ x: a, y: n, w: i - a });
		}
	}
	return t;
}
function h4(e, t) {
	let n = t1e(e).map((e, t) =>
			(0, K.jsx)(`rect`, { x: e.x, y: e.y, width: e.w, height: 1 }, t),
		),
		r = e.reduce((e, t) => Math.max(e, t.length), 0),
		i = e.length,
		a = k.forwardRef(
			({ size: e = `1em`, color: t, title: a, style: o, ...s }, c) =>
				(0, K.jsxs)(`svg`, {
					ref: c,
					viewBox: `0 0 ${r} ${i}`,
					width: e,
					height: e,
					fill: `currentColor`,
					shapeRendering: `crispEdges`,
					xmlns: `http://www.w3.org/2000/svg`,
					style: t ? { color: t, ...o } : o,
					...s,
					children: [a ? (0, K.jsx)(`title`, { children: a }) : null, n],
				}),
		);
	return (a.displayName = t), a;
}
var g4 = {
		BiParty: [
			`........................`,
			`........................`,
			`........##.....##.......`,
			`........##.....##.......`,
			`..........##............`,
			`..........##........##..`,
			`...##...............##..`,
			`...##...........####....`,
			`........####....####....`,
			`........####............`,
			`......##....##..........`,
			`......##....##..........`,
			`......##......##..##....`,
			`......##......##..##....`,
			`....##..##....##....##..`,
			`....##..##....##....##..`,
			`....##....####..........`,
			`....##....####..........`,
			`..##..####..............`,
			`..##..####........##....`,
			`..####............##....`,
			`..####..................`,
			`........................`,
			`........................`,
		],
		FaAnglesRight: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....##......##..........`,
			`....##......##..........`,
			`......##......##........`,
			`......##......##........`,
			`........##......##......`,
			`........##......##......`,
			`..........##......##....`,
			`..........##......##....`,
			`........##......##......`,
			`........##......##......`,
			`......##......##........`,
			`......##......##........`,
			`....##......##..........`,
			`....##......##..........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaArchive: [
			`........................`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`.##..................##.`,
			`.##..................##.`,
			`.##..................##.`,
			`...##################...`,
			`...##################...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##....######....##...`,
			`...##....######....##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		FaArrowCircleUp: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.....######.....##..`,
			`..##.....######.....##..`,
			`..##...##########...##..`,
			`..##...##########...##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaArrowCircleDown: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##...##########...##..`,
			`..##...##########...##..`,
			`..##.....######.....##..`,
			`..##.....######.....##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaArrowRight: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`............##..........`,
			`............##..........`,
			`............####........`,
			`............####........`,
			`............######......`,
			`............######......`,
			`....################....`,
			`....################....`,
			`............######......`,
			`............######......`,
			`............####........`,
			`............####........`,
			`............##..........`,
			`............##..........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaBan: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`..##............##..##..`,
			`..##............##..##..`,
			`..##..........##....##..`,
			`..##..........##....##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##......##........##..`,
			`..##......##........##..`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaBars: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaBolt: [
			`........................`,
			`............##..........`,
			`............##..........`,
			`..........####..........`,
			`..........####..........`,
			`........##..##..........`,
			`........##..##..........`,
			`......##....##..........`,
			`......##....##..........`,
			`....##......##########..`,
			`....##......##########..`,
			`..##................##..`,
			`..##................##..`,
			`..##########......##....`,
			`..##########......##....`,
			`..........##....##......`,
			`..........##....##......`,
			`..........##..##........`,
			`..........##..##........`,
			`..........####..........`,
			`..........####..........`,
			`..........##............`,
			`..........##............`,
			`........................`,
		],
		FaBoxOpen: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`......####....####......`,
			`......####....####......`,
			`..####....####....####..`,
			`..####....####....####..`,
			`..##..####....####..##..`,
			`..##..####....####..##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..####......##....####..`,
			`..####......##....####..`,
			`......####..######......`,
			`......####..######......`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaCamera: [
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`....####........####....`,
			`....####........####....`,
			`..##................##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaChartBar: [
			`........................`,
			`........................`,
			`..##....##########......`,
			`..##....##########......`,
			`..##..##..........##....`,
			`..##..##..........##....`,
			`..##..##..........##....`,
			`..##....##########......`,
			`..##....##########......`,
			`..##....................`,
			`..##....................`,
			`..##....########........`,
			`..##....########........`,
			`..##..##........##......`,
			`..##..##........##......`,
			`..##..##........##......`,
			`..##....########........`,
			`..##....########........`,
			`..##....................`,
			`..##....................`,
			`....##################..`,
			`....##################..`,
			`........................`,
			`........................`,
		],
		FaCheck: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`..................##....`,
			`..................##....`,
			`................##......`,
			`................##......`,
			`..............##........`,
			`..............##........`,
			`....##......##..........`,
			`....##......##..........`,
			`......##..##............`,
			`......##..##............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaCog: [
			`.........######.........`,
			`.........######.........`,
			`..#####..##..##..#####..`,
			`..#####..##..##..#####..`,
			`..##...####..####...##..`,
			`..##...####..####...##..`,
			`..##................##..`,
			`....##............##....`,
			`....##....####....##....`,
			`######....####....######`,
			`######..##....##..######`,
			`##......##....##......##`,
			`##......##....##......##`,
			`######..##....##..######`,
			`######....####....######`,
			`....##....####....##....`,
			`....##............##....`,
			`..##................##..`,
			`..##...####..####...##..`,
			`..##...####..####...##..`,
			`..#####..##..##..#####..`,
			`..#####..##..##..#####..`,
			`.........######.........`,
			`.........######.........`,
		],
		FaCoins: [
			`........................`,
			`........................`,
			`......######............`,
			`......######............`,
			`....##......##..........`,
			`....##......##..........`,
			`..##...####...##........`,
			`..##...####...##........`,
			`..##.....##...####......`,
			`..##.....##...####......`,
			`..##.....##...##..##....`,
			`..##.....##...##..##....`,
			`....##......#####...##..`,
			`....##......#####...##..`,
			`......######...##...##..`,
			`......######...##...##..`,
			`........##.....##...##..`,
			`........##.....##...##..`,
			`..........##......##....`,
			`..........##......##....`,
			`............######......`,
			`............######......`,
			`........................`,
			`........................`,
		],
		FaCommentDots: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..############..##..`,
			`..##..############..##..`,
			`..##................##..`,
			`..##................##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##############..##..`,
			`....##############..##..`,
			`..................####..`,
			`..................####..`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		FaCompass: [
			`........................`,
			`........................`,
			`..##..##.......##.......`,
			`..##..##.......##.......`,
			`....##.......######.....`,
			`....##.......######.....`,
			`..##..##...##########...`,
			`..##..##...##########...`,
			`...............##.......`,
			`...............##.......`,
			`...............##.......`,
			`...............##.......`,
			`......#########.........`,
			`......#########.........`,
			`....##..................`,
			`....##...........###....`,
			`....##...........###....`,
			`....##.........##...##..`,
			`...............##...##..`,
			`...............##...##..`,
			`....##...........###....`,
			`....##...........###....`,
			`........................`,
			`........................`,
		],
		FaCopy: [
			`........................`,
			`........................`,
			`....############........`,
			`....############........`,
			`..##............##......`,
			`..##............##......`,
			`..##....############....`,
			`..##....############....`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`....####............##..`,
			`....####............##..`,
			`......##............##..`,
			`......##............##..`,
			`........############....`,
			`........############....`,
			`........................`,
			`........................`,
		],
		FaCrown: [
			`........................`,
			`........................`,
			`........................`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...####..##..##..####...`,
			`...####..##..##..####...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaCube: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`......####....####......`,
			`......####....####......`,
			`..####............####..`,
			`..####............####..`,
			`..##..####....####..##..`,
			`..##..####....####..##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`..####......##....####..`,
			`..####......##....####..`,
			`......####..######......`,
			`......####..######......`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaDesktop: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
		],
		FaDice: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`....##............##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##....###.....##....`,
			`....##....###.....##....`,
			`....##....###.....##....`,
			`....##............##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##.###....###.##....`,
			`....##............##....`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaDiscord: [
			`........................`,
			`......############......`,
			`....################....`,
			`...##################...`,
			`..####################..`,
			`..####################..`,
			`.######################.`,
			`.######################.`,
			`.######..######..######.`,
			`.#####...######...#####.`,
			`.#####...######...#####.`,
			`.#####...######...#####.`,
			`.#####...######...#####.`,
			`.######..######..######.`,
			`.######################.`,
			`.######################.`,
			`..####################..`,
			`..####################..`,
			`..#######......#######..`,
			`...####..........####...`,
			`...###............###...`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaEllipsisH: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...####...####...####...`,
			`...####...####...####...`,
			`...####...####...####...`,
			`...####...####...####...`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaExclamationTriangle: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`........##....##........`,
			`........##....##........`,
			`......##........##......`,
			`......##...##...##......`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`....##............##....`,
			`....##.....##.....##....`,
			`......##...##...##......`,
			`......##........##......`,
			`........##....##........`,
			`........##....##........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaExpand: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`.......##########.......`,
			`.......##########.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaEye: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`....####........####....`,
			`....####........####....`,
			`..##......####......##..`,
			`..##......####......##..`,
			`##......####..##......##`,
			`##......####..##......##`,
			`##......########......##`,
			`##......########......##`,
			`..##......####......##..`,
			`..##......####......##..`,
			`....####........####....`,
			`....####........####....`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaEyeSlash: [
			`........................`,
			`........................`,
			`..##....................`,
			`..##....................`,
			`....##....######........`,
			`....##....######........`,
			`....####........####....`,
			`....####........####....`,
			`..##....##..##......##..`,
			`..##....##..##......##..`,
			`##......####..##......##`,
			`##......####..##......##`,
			`##......######........##`,
			`##......######........##`,
			`..##......######....##..`,
			`..##......######....##..`,
			`....####........##......`,
			`....####........##......`,
			`........########..##....`,
			`........########..##....`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		FaFire: [
			`........................`,
			`........................`,
			`.........##.............`,
			`.........##.............`,
			`.........##.............`,
			`.........##.............`,
			`.......##..##...........`,
			`.......##..##...........`,
			`.....##....##..##.......`,
			`.....##....##..##.......`,
			`...##........##..##.....`,
			`...##........##..##.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##....######....##...`,
			`...##....######....##...`,
			`.....##..######..##.....`,
			`.....##..######..##.....`,
			`.......##########.......`,
			`.......##########.......`,
			`........................`,
			`........................`,
		],
		FaFlag: [
			`........................`,
			`........................`,
			`....##..................`,
			`....##..................`,
			`....################....`,
			`....################....`,
			`....##..........##......`,
			`....##..........##......`,
			`....##........##........`,
			`....##........##........`,
			`....##..........##......`,
			`....##..........##......`,
			`....################....`,
			`....################....`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`....##..................`,
			`........................`,
			`........................`,
		],
		FaGamepad: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##....##......##..##..`,
			`..##....##......##..##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaGift: [
			`........................`,
			`........................`,
			`........###..###........`,
			`........###..###........`,
			`......##...##...##......`,
			`......##...##...##......`,
			`....################....`,
			`....################....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`....################....`,
			`....################....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaGlobe: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##...##..##...##....`,
			`....##...##..##...##....`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..####################..`,
			`..####################..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`..##...##......##...##..`,
			`....##...##..##...##....`,
			`....##...##..##...##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaHardHat: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......#########........`,
			`......###########.......`,
			`.....#############......`,
			`.....#############......`,
			`....###############.....`,
			`...##################...`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaHatCowboy: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........#######.........`,
			`.......#########........`,
			`.......#########........`,
			`.......#########........`,
			`.......#########........`,
			`..##...#########....##..`,
			`..####################..`,
			`..####################..`,
			`..####################..`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaHome: [
			`........................`,
			`........................`,
			`...........##...........`,
			`..........####..........`,
			`.........######.........`,
			`........########........`,
			`.......##########.......`,
			`......############......`,
			`.....##############.....`,
			`....################....`,
			`...##################...`,
			`..####################..`,
			`....################....`,
			`....################....`,
			`....################....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`....######....######....`,
			`........................`,
			`........................`,
		],
		FaImage: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##..##..##........##..`,
			`..##..##..##........##..`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##............##..##..`,
			`..##............##..##..`,
			`..##......##..##..####..`,
			`..##......##..##..####..`,
			`..##....##..##......##..`,
			`..##....##..##......##..`,
			`..##..##......##....##..`,
			`..##..##......##....##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaInfoCircle: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaKeyboard: [
			`........................`,
			`........................`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`.##..................##.`,
			`.##..................##.`,
			`.##..######..##..##..##.`,
			`.##..######..##..##..##.`,
			`.##..................##.`,
			`.##..................##.`,
			`.######################.`,
			`.######################.`,
			`.##..##..##..##..##..##.`,
			`.##..##..##..##..##..##.`,
			`.##..##..##..##..##..##.`,
			`.##..##..##..##..##..##.`,
			`.##..................##.`,
			`.##..................##.`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaLightbulb: [
			`...........##...........`,
			`...........##...........`,
			`.##........##........##.`,
			`.##..................##.`,
			`...##....######....##...`,
			`...##....######....##...`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`###..##..........##..###`,
			`###..##..........##..###`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
		],
		FaLocationArrow: [
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.######..........######.`,
			`.######..........######.`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
		],
		FaLock: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##############.....`,
			`.....##############.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		FaMagic: [
			`........................`,
			`........................`,
			`....##..........####....`,
			`....##..........####....`,
			`..##..##......######....`,
			`..##..##......######....`,
			`....##......######......`,
			`....##......######......`,
			`..........##..##........`,
			`..........##..##........`,
			`........##..##......##..`,
			`........##..##......##..`,
			`......##..##....##......`,
			`......##..##....##......`,
			`....##..##....##..##....`,
			`....##..##....##..##....`,
			`..##..##....##......##..`,
			`..##..##....##......##..`,
			`..####........##..##....`,
			`..####........##..##....`,
			`........##......##......`,
			`........##......##......`,
			`........................`,
			`........................`,
		],
		FaNewspaper: [
			`........................`,
			`........................`,
			`........############....`,
			`........############....`,
			`......##............##..`,
			`......##............##..`,
			`......##..########..##..`,
			`......##..########..##..`,
			`......##..##....##..##..`,
			`....####..##....##..##..`,
			`....####..########..##..`,
			`..##..##..########..##..`,
			`..##..##............##..`,
			`..##..##..########..##..`,
			`..##..##..########..##..`,
			`..##..##............##..`,
			`..##..##..####......##..`,
			`..##..##..####......##..`,
			`..##..##............##..`,
			`..##..##............##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaPaintBrush: [
			`........................`,
			`........................`,
			`.......############.....`,
			`.......############.....`,
			`.....##..##..##..##.....`,
			`.....##..##..##..##.....`,
			`.....##......##..##.....`,
			`.....##......##..##.....`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##########.......`,
			`.......##########.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
		],
		FaPalette: [
			`........................`,
			`........................`,
			`..............######....`,
			`..............######....`,
			`............##......##..`,
			`............##......##..`,
			`......####..##......##..`,
			`......####..##......##..`,
			`....##....####......##..`,
			`....##....####......##..`,
			`....##......##......##..`,
			`....##......##......##..`,
			`......##....##......##..`,
			`......##....##......##..`,
			`....##########......##..`,
			`....##########......##..`,
			`..##........##..##..##..`,
			`..##........##..##..##..`,
			`..##........##......##..`,
			`..##........##......##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaPencil: [
			`..................####..`,
			`..................####..`,
			`................######..`,
			`................######..`,
			`..............######....`,
			`..............######....`,
			`............######......`,
			`............######......`,
			`..........######........`,
			`..........######........`,
			`........######..........`,
			`........######..........`,
			`......######............`,
			`......######............`,
			`....######..............`,
			`....######..............`,
			`..######................`,
			`..######................`,
			`..####..................`,
			`..####..................`,
			`..##....................`,
			`..##....................`,
			`........................`,
			`........................`,
		],
		FaPhone: [
			`........................`,
			`....#####...............`,
			`....#####...............`,
			`..##.....##.............`,
			`..##.....##.............`,
			`..##.....##.............`,
			`..##.....##.............`,
			`..##...##...............`,
			`..##...##...............`,
			`..##...##...............`,
			`..##...##...............`,
			`..##.....##.............`,
			`....##...##.............`,
			`....##.....##....####...`,
			`......##...##....####...`,
			`......##.....####....##.`,
			`........##...####....##.`,
			`........##...........##.`,
			`..........##.........##.`,
			`..........##.........##.`,
			`............#########...`,
			`............#########...`,
			`........................`,
			`........................`,
		],
		FaPlug: [
			`........................`,
			`........................`,
			`........................`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.......##########.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaPlus: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaPowerOff: [
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`......##...##...##......`,
			`......##...##...##......`,
			`....##.....##.....##....`,
			`....##.....##.....##....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaRegEnvelope: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaRightFromBracket: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##........##........`,
			`....##........##........`,
			`....##........####......`,
			`....##........####......`,
			`....##..############....`,
			`....##..############....`,
			`....##........####......`,
			`....##........####......`,
			`....##........##........`,
			`....##........##........`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaRotate: [
			`........................`,
			`........................`,
			`..............##........`,
			`..............##........`,
			`..............####......`,
			`..............####......`,
			`....################....`,
			`....################....`,
			`..##..........####......`,
			`..##..........####......`,
			`..##..........##........`,
			`..##..........##....##..`,
			`..##....##..........##..`,
			`........##..........##..`,
			`......####..........##..`,
			`......####..........##..`,
			`....################....`,
			`....################....`,
			`......####..............`,
			`......####..............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
		],
		FaScroll: [
			`........................`,
			`........................`,
			`........................`,
			`......##############....`,
			`......##############....`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............####..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`..############....##....`,
			`..############....##....`,
			`..##..........##..##....`,
			`..##..........##..##....`,
			`....##############......`,
			`....##############......`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaServer: [
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..####..........##..`,
			`..##..####..........##..`,
			`..##................##..`,
			`..##................##..`,
			`..####################..`,
			`..####################..`,
			`..##................##..`,
			`..##................##..`,
			`..##..####..........##..`,
			`..##..####..........##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaShoppingCart: [
			`........................`,
			`........................`,
			`..####..................`,
			`..####..................`,
			`....##..................`,
			`....##..................`,
			`....##################..`,
			`....##################..`,
			`....##..............##..`,
			`....##..............##..`,
			`....##..............##..`,
			`....##..............##..`,
			`......##..........##....`,
			`......##..........##....`,
			`......##..........##....`,
			`......##..........##....`,
			`........##########......`,
			`........##########......`,
			`........................`,
			`......###........###....`,
			`......###........###....`,
			`......###........###....`,
			`........................`,
			`........................`,
		],
		FaSignInAlt: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##....##......##....`,
			`....##....##......##....`,
			`..........####....##....`,
			`..........####....##....`,
			`..##############..##....`,
			`..##############..##....`,
			`..........####....##....`,
			`..........####....##....`,
			`....##....##......##....`,
			`....##....##......##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaSlidersH: [
			`........................`,
			`........................`,
			`..............####......`,
			`..............####......`,
			`............##....##....`,
			`............##....##....`,
			`..############....####..`,
			`..############....####..`,
			`............##....##....`,
			`............##....##....`,
			`..............####......`,
			`..............####......`,
			`......####..............`,
			`......####..............`,
			`....##....##............`,
			`....##....##............`,
			`..####....############..`,
			`..####....############..`,
			`....##....##............`,
			`....##....##............`,
			`......####..............`,
			`......####..............`,
			`........................`,
			`........................`,
		],
		FaSnowflake: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.....#..##.##.##..#.....`,
			`......#....##....#......`,
			`.......#...##...#.......`,
			`.....#..#..##..#..#.....`,
			`.....#...#.##.#.....#...`,
			`..........####..........`,
			`...##################...`,
			`...##################...`,
			`..........####..........`,
			`.....#...#.##.#.....#...`,
			`.....#..#..##..#..#.....`,
			`.......#...##...#.......`,
			`......#....##....#......`,
			`.....#..#..##..#..#.....`,
			`...........##...........`,
			`.........#.##.#.........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaStar: [
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.########......########.`,
			`.########......########.`,
			`.##..................##.`,
			`.##..................##.`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`...##.....####.....##...`,
			`...##.....####.....##...`,
			`...##...##....##...##...`,
			`...##...##....##...##...`,
			`...#####........#####...`,
			`...#####........#####...`,
			`........................`,
			`........................`,
		],
		FaStop: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTable: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..####################..`,
			`..####################..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..####################..`,
			`..####################..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		FaThumbtack: [
			`........................`,
			`......############......`,
			`......############......`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`......##........##......`,
			`......##........##......`,
			`....##............##....`,
			`....##............##....`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTag: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....###########........`,
			`.....############.......`,
			`.....#############......`,
			`.....##############.....`,
			`.....##...##########....`,
			`.....##...###########...`,
			`.....##...###########...`,
			`.....##...##########....`,
			`.....##############.....`,
			`.....#############......`,
			`.....############.......`,
			`.....###########........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTimes: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTrash: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FaTrophy: [
			`........................`,
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`..######........######..`,
			`..######........######..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`....####........####....`,
			`....####........####....`,
			`......##........##......`,
			`......##........##......`,
			`........########........`,
			`........########........`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaTshirt: [
			`........................`,
			`........................`,
			`........................`,
			`..########....########..`,
			`..########....########..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..######........######..`,
			`..######........######..`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`......##........##......`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaUpload: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaUser: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`...##################...`,
			`...##################...`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........######.........`,
			`.........######.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`........................`,
			`........................`,
		],
		FaUserCheck: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.........#..............`,
			`.......#####............`,
			`......#######...........`,
			`......#######...........`,
			`.....#########..........`,
			`......#######...........`,
			`......#######...........`,
			`.......#####............`,
			`.........#..............`,
			`.........#..............`,
			`......#######.........##`,
			`.....#########.......###`,
			`...###############..####`,
			`...################.####`,
			`...####################.`,
			`...############.#######.`,
			`...############..#####..`,
			`..................###...`,
			`........................`,
			`........................`,
		],
		FaUserPlus: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`......##..........##....`,
			`......##..........##....`,
			`....##..........######..`,
			`....##..........######..`,
			`....##............##....`,
			`....##............##....`,
			`........................`,
			`........................`,
		],
		FaUserShield: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##............##....`,
			`....##............##....`,
			`......##........##......`,
			`......##........##......`,
			`........##....##........`,
			`........##....##........`,
			`..........####..........`,
			`..........####..........`,
			`........................`,
			`........................`,
		],
		FaUserXmark: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........######.........`,
			`.........######.........`,
			`........................`,
			`........................`,
			`........######..........`,
			`........######..........`,
			`......##........##..##..`,
			`......##........##..##..`,
			`....##............##....`,
			`....##............##....`,
			`....##..........##..##..`,
			`....##..........##..##..`,
			`........................`,
			`........................`,
		],
		FaUsers: [
			`........................`,
			`........................`,
			`.....######....####.....`,
			`.....######....####.....`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`.....######....####.....`,
			`.....######....####.....`,
			`........................`,
			`........................`,
			`....########....####....`,
			`....########....####....`,
			`..##........##......##..`,
			`..##........##......##..`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`........................`,
			`........................`,
		],
		FaVideo: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....############........`,
			`....############........`,
			`..##............##..##..`,
			`..##............##..##..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............######..`,
			`..##............##..##..`,
			`..##............##..##..`,
			`....############........`,
			`....############........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FaVolumeUp: [
			`........................`,
			`........................`,
			`.........##..######.....`,
			`.........##..######.....`,
			`.......####........##...`,
			`.......####........##...`,
			`.....##..##..####....##.`,
			`.....##..##..####....##.`,
			`.####....##......##..##.`,
			`.####....##......##..##.`,
			`.##......##..##..##..##.`,
			`.##......##..##..##..##.`,
			`.##......##..##..##..##.`,
			`.##......##..##..##..##.`,
			`.####....##......##..##.`,
			`.####....##......##..##.`,
			`.....##..##..####....##.`,
			`.....##..##..####....##.`,
			`.......####........##...`,
			`.......####........##...`,
			`.........##..######.....`,
			`.........##..######.....`,
			`........................`,
			`........................`,
		],
		FaX: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		FiCamera: [
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`....####........####....`,
			`....####........####....`,
			`..##................##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FiClock: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##............##....`,
			`....##............##....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.........##.....##..`,
			`..##.........##.....##..`,
			`..##...........##...##..`,
			`..##...........##...##..`,
			`..##................##..`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FiLock: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##############.....`,
			`.....##############.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		FiRefreshCw: [
			`........................`,
			`........................`,
			`..............##........`,
			`..............##........`,
			`..............####......`,
			`..............####......`,
			`....################....`,
			`....################....`,
			`..##..........####......`,
			`..##..........####......`,
			`..##..........##........`,
			`..##..........##....##..`,
			`..##....##..........##..`,
			`........##..........##..`,
			`......####..........##..`,
			`......####..........##..`,
			`....################....`,
			`....################....`,
			`......####..............`,
			`......####..............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
		],
		FiSliders: [
			`........................`,
			`........................`,
			`..............####......`,
			`..............####......`,
			`............##....##....`,
			`............##....##....`,
			`..############....####..`,
			`..############....####..`,
			`............##....##....`,
			`............##....##....`,
			`..............####......`,
			`..............####......`,
			`......####..............`,
			`......####..............`,
			`....##....##............`,
			`....##....##............`,
			`..####....############..`,
			`..####....############..`,
			`....##....##............`,
			`....##....##............`,
			`......####..............`,
			`......####..............`,
			`........................`,
			`........................`,
		],
		FiTrash2: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		FiUpload: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##..............##...`,
			`...##..............##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
			`........................`,
		],
		FiUsers: [
			`........................`,
			`........................`,
			`.....######....####.....`,
			`.....######....####.....`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`...##......##......##...`,
			`.....######....####.....`,
			`.....######....####.....`,
			`........................`,
			`........................`,
			`....########....####....`,
			`....########....####....`,
			`..##........##......##..`,
			`..##........##......##..`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`##............##......##`,
			`........................`,
			`........................`,
		],
		FiX: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		IoChatboxEllipsesOutline: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....##############..##..`,
			`....##############..##..`,
			`..................####..`,
			`..................####..`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		LuCross: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		LuExternalLink: [
			`........................`,
			`........................`,
			`........................`,
			`.............########...`,
			`.............########...`,
			`.....######......####...`,
			`.....######......####...`,
			`...##..........##..##...`,
			`...##..........##..##...`,
			`...##........##....##...`,
			`...##........##....##...`,
			`...##......##...........`,
			`...##......##...........`,
			`...##....##......##.....`,
			`...##....##......##.....`,
			`...##............##.....`,
			`...##............##.....`,
			`...##............##.....`,
			`...##............##.....`,
			`.....############.......`,
			`.....############.......`,
			`........................`,
			`........................`,
			`........................`,
		],
		LuMail: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##................##..`,
			`..##................##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##....##....##....##..`,
			`..##....##....##....##..`,
			`..##......####......##..`,
			`..##......####......##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`..##................##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		LuSwords: [
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##########.......`,
			`.......##########.......`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
		],
		LuWind: [
			`........................`,
			`.......#####............`,
			`.......#####............`,
			`............##..........`,
			`............##..........`,
			`............##..####....`,
			`............##..####....`,
			`..##########........##..`,
			`..##########........##..`,
			`....................##..`,
			`....................##..`,
			`..##################....`,
			`..##################....`,
			`........................`,
			`........................`,
			`..############..........`,
			`..############..........`,
			`..............##........`,
			`..............##........`,
			`.........#####..........`,
			`.........#####..........`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdAdd: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`....################....`,
			`....################....`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdChevronLeft: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`..............##........`,
			`..............##........`,
			`............##..........`,
			`............##..........`,
			`..........##............`,
			`..........##............`,
			`........##..............`,
			`........##..............`,
			`..........##............`,
			`..........##............`,
			`............##..........`,
			`............##..........`,
			`..............##........`,
			`..............##........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdChevronRight: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........##..............`,
			`........##..............`,
			`..........##............`,
			`..........##............`,
			`............##..........`,
			`............##..........`,
			`..............##........`,
			`..............##........`,
			`............##..........`,
			`............##..........`,
			`..........##............`,
			`..........##............`,
			`........##..............`,
			`........##..............`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdClose: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.........##..##.........`,
			`.........##..##.........`,
			`...........##...........`,
			`...........##...........`,
			`.........##..##.........`,
			`.........##..##.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`.....##..........##.....`,
			`.....##..........##.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdDelete: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		MdDeleteOutline: [
			`........................`,
			`........................`,
			`.........######.........`,
			`.........######.........`,
			`.......##......##.......`,
			`.......##......##.......`,
			`..####################..`,
			`..####################..`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`....##............##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		MdFullscreen: [
			`........................`,
			`........................`,
			`........................`,
			`...........##...........`,
			`...........##...........`,
			`.........######.........`,
			`.........######.........`,
			`.......##########.......`,
			`.......##########.......`,
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
			`.......##########.......`,
			`.......##########.......`,
			`.........######.........`,
			`.........######.........`,
			`...........##...........`,
			`...........##...........`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdFullscreenExit: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........########........`,
			`........########........`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`........##....##........`,
			`........########........`,
			`........########........`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdLeaderboard: [
			`........................`,
			`..#####.................`,
			`..#####.................`,
			`.......##...............`,
			`.......##...............`,
			`.......#######..........`,
			`.......#######..........`,
			`.......##.....##........`,
			`.......##.....##........`,
			`..#####.......##........`,
			`..#####.......##........`,
			`..............########..`,
			`..............########..`,
			`..#####.......##........`,
			`..#####.......##........`,
			`.......##.....##........`,
			`.......##.....##........`,
			`.......#######..........`,
			`.......#######..........`,
			`.......##...............`,
			`.......##...............`,
			`..#####.................`,
			`..#####.................`,
			`........................`,
		],
		MdOutlineFastfood: [
			`........................`,
			`........................`,
			`...........#............`,
			`........#######.........`,
			`.......#########........`,
			`......#####.#####.......`,
			`.....###.#####.###......`,
			`.....#############......`,
			`.....#############......`,
			`....###############.....`,
			`....###############.....`,
			`..###################...`,
			`..###################...`,
			`....###############.....`,
			`....###############.....`,
			`..###################...`,
			`..###################...`,
			`....###############.....`,
			`....###############.....`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
		],
		MdSave: [
			`........................`,
			`........................`,
			`....##############......`,
			`....##############......`,
			`..##..............##....`,
			`..##..............##....`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##..######........##..`,
			`..##................##..`,
			`..##................##..`,
			`..##....########....##..`,
			`..##....########....##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`..##..##........##..##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		MdSearch: [
			`........................`,
			`........................`,
			`......########..........`,
			`......########..........`,
			`....##........##........`,
			`....##........##........`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`..##............##......`,
			`....##........##........`,
			`....##........##........`,
			`......########..##......`,
			`......########..##......`,
			`..................##....`,
			`..................##....`,
			`....................##..`,
			`....................##..`,
			`........................`,
			`........................`,
		],
		PiBackpack: [
			`........................`,
			`........................`,
			`..........####..........`,
			`..........####..........`,
			`........##....##........`,
			`........##....##........`,
			`.....##############.....`,
			`.....##############.....`,
			`...##..............##...`,
			`...##..............##...`,
			`...##..##########..##...`,
			`...##..##########..##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##....######....##...`,
			`...##....######....##...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`...##..##......##..##...`,
			`.....##############.....`,
			`.....##############.....`,
			`........................`,
			`........................`,
		],
		PiSneaker: [
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`........................`,
			`...............######...`,
			`...............######...`,
			`...............######...`,
			`...............######...`,
			`..###################...`,
			`...##################...`,
			`....#################...`,
			`.....################...`,
			`....#.###############...`,
			`...#...##############...`,
			`..####################..`,
			`..####################..`,
			`..####################..`,
			`........................`,
			`........................`,
			`........................`,
		],
		TbLayoutGrid: [
			`........................`,
			`........................`,
			`....################....`,
			`....################....`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..####################..`,
			`..####################..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`..##.......##.......##..`,
			`....################....`,
			`....################....`,
			`........................`,
			`........................`,
		],
		TbPlanet: [
			`........................`,
			`........................`,
			`......############......`,
			`......############......`,
			`....##..##........##....`,
			`....##..##........##....`,
			`..##....##..........##..`,
			`..##....##..........##..`,
			`..##......####....####..`,
			`..##......####....####..`,
			`..##..........####..##..`,
			`..##..........####..##..`,
			`..####..............##..`,
			`..####..............##..`,
			`..##..####......######..`,
			`..##..####......######..`,
			`..##......##..##....##..`,
			`..##......##..##....##..`,
			`....##....##..##..##....`,
			`....##....##..##..##....`,
			`......############......`,
			`......############......`,
			`........................`,
			`........................`,
		],
		TbShovel: [
			`........................`,
			`........................`,
			`........................`,
			`.................###....`,
			`................####....`,
			`...............#####....`,
			`..............#####.....`,
			`.............#####......`,
			`............#####.......`,
			`...........#####........`,
			`..........#####.........`,
			`.........#####..........`,
			`........#####...........`,
			`.......#####............`,
			`....#######.............`,
			`....#######.............`,
			`....#######.............`,
			`....#######.............`,
			`.....#####..............`,
			`.....#####..............`,
			`......###...............`,
			`.......#................`,
			`........................`,
			`........................`,
		],
		FaFileCode: [
			`........................`,
			`........................`,
			`...############.........`,
			`...############.........`,
			`...##........####.......`,
			`...##........##.##......`,
			`...##........##..##.....`,
			`...##........########...`,
			`...##........########...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##....#....#....##...`,
			`...##...##....##...##...`,
			`...##..##......##..##...`,
			`...##.##........##.##...`,
			`...##..##......##..##...`,
			`...##...##....##...##...`,
			`...##....#....#....##...`,
			`...##..............##...`,
			`...##..............##...`,
			`...##################...`,
			`...##################...`,
			`........................`,
			`........................`,
		],
		FaFolder: [
			`........................`,
			`........................`,
			`........................`,
			`.########...............`,
			`.########...............`,
			`.##....######...........`,
			`.##....##############...`,
			`.##.................##..`,
			`.##.................##..`,
			`.#####################..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.##.................##..`,
			`.#####################..`,
			`.#####################..`,
			`........................`,
			`........................`,
			`........................`,
		],
	},
	_4 = h4(g4.BiParty, `BiParty`),
	n1e = h4(g4.FaAnglesRight, `FaAnglesRight`),
	r1e = h4(g4.FaArchive, `FaArchive`),
	i1e = h4(g4.FaArrowCircleUp, `FaArrowCircleUp`),
	a1e = h4(g4.FaArrowCircleDown, `FaArrowCircleDown`),
	v4 = h4(g4.FaArrowRight, `FaArrowRight`),
	y4 = h4(g4.FaBan, `FaBan`),
	o1e = h4(g4.FaBars, `FaBars`),
	b4 = h4(g4.FaBolt, `FaBolt`),
	s1e = h4(g4.FaBoxOpen, `FaBoxOpen`),
	c1e = h4(g4.FaCamera, `FaCamera`),
	x4 = h4(g4.FaChartBar, `FaChartBar`),
	S4 = h4(g4.FaCheck, `FaCheck`),
	C4 = h4(g4.FaCog, `FaCog`),
	w4 = h4(g4.FaCoins, `FaCoins`),
	T4 = h4(g4.FaCommentDots, `FaCommentDots`),
	E4 = h4(g4.FaCompass, `FaCompass`),
	D4 = h4(g4.FaCopy, `FaCopy`),
	O4 = h4(g4.FaCrown, `FaCrown`),
	k4 = h4(g4.FaCube, `FaCube`),
	A4 = h4(g4.FaDesktop, `FaDesktop`),
	l1e = h4(g4.FaDice, `FaDice`),
	j4 = h4(g4.FaDiscord, `FaDiscord`),
	M4 = h4(g4.FaEllipsisH, `FaEllipsisH`),
	u1e = h4(g4.FaExclamationTriangle, `FaExclamationTriangle`),
	d1e = h4(g4.FaFileCode, `FaFileCode`),
	f1e = h4(g4.FaFolder, `FaFolder`),
	p1e = h4(g4.FaExpand, `FaExpand`),
	N4 = h4(g4.FaEye, `FaEye`),
	P4 = h4(g4.FaEyeSlash, `FaEyeSlash`),
	F4 = h4(g4.FaFire, `FaFire`),
	I4 = h4(g4.FaFlag, `FaFlag`),
	L4 = h4(g4.FaGamepad, `FaGamepad`),
	R4 = h4(g4.FaGift, `FaGift`),
	z4 = h4(g4.FaGlobe, `FaGlobe`),
	m1e = h4(g4.FaHardHat, `FaHardHat`),
	B4 = h4(g4.FaHatCowboy, `FaHatCowboy`),
	V4 = h4(g4.FaHome, `FaHome`),
	h1e = h4(g4.FaImage, `FaImage`),
	g1e = h4(g4.FaInfoCircle, `FaInfoCircle`),
	_1e = h4(g4.FaKeyboard, `FaKeyboard`),
	H4 = h4(g4.FaLightbulb, `FaLightbulb`),
	v1e = h4(g4.FaLocationArrow, `FaLocationArrow`),
	U4 = h4(g4.FaLock, `FaLock`),
	W4 = h4(g4.FaMagic, `FaMagic`),
	G4 = h4(g4.FaNewspaper, `FaNewspaper`),
	K4 = h4(g4.FaPaintBrush, `FaPaintBrush`),
	y1e = h4(g4.FaPalette, `FaPalette`),
	b1e = h4(g4.FaPencil, `FaPencil`),
	x1e = h4(g4.FaPhone, `FaPhone`),
	q4 = h4(g4.FaPlug, `FaPlug`),
	J4 = h4(g4.FaPlus, `FaPlus`),
	S1e = h4(g4.FaPowerOff, `FaPowerOff`),
	Y4 = h4(g4.FaRegEnvelope, `FaRegEnvelope`),
	X4 = h4(g4.FaRightFromBracket, `FaRightFromBracket`),
	Z4 = h4(g4.FaRotate, `FaRotate`),
	C1e = h4(g4.FaScroll, `FaScroll`),
	w1e = h4(g4.FaServer, `FaServer`),
	Q4 = h4(g4.FaShoppingCart, `FaShoppingCart`),
	$4 = h4(g4.FaSignInAlt, `FaSignInAlt`),
	T1e = h4(g4.FaSlidersH, `FaSlidersH`),
	e3 = h4(g4.FaSnowflake, `FaSnowflake`),
	t3 = h4(g4.FaStar, `FaStar`),
	E1e = h4(g4.FaStop, `FaStop`),
	D1e = h4(g4.FaTable, `FaTable`),
	n3 = h4(g4.FaThumbtack, `FaThumbtack`),
	O1e = h4(g4.FaTag, `FaTag`),
	r3 = h4(g4.FaTimes, `FaTimes`),
	i3 = h4(g4.FaTrash, `FaTrash`),
	a3 = h4(g4.FaTrophy, `FaTrophy`),
	o3 = h4(g4.FaTshirt, `FaTshirt`),
	k1e = h4(g4.FaUpload, `FaUpload`),
	A1e = h4(g4.FaUser, `FaUser`),
	s3 = h4(g4.FaUserCheck, `FaUserCheck`),
	c3 = h4(g4.FaUserPlus, `FaUserPlus`),
	j1e = h4(g4.FaUserShield, `FaUserShield`),
	l3 = h4(g4.FaUserXmark, `FaUserXmark`),
	u3 = h4(g4.FaUsers, `FaUsers`),
	d3 = h4(g4.FaVideo, `FaVideo`),
	M1e = h4(g4.FaVolumeUp, `FaVolumeUp`),
	f3 = h4(g4.FaX, `FaX`),
	N1e = h4(g4.FiCamera, `FiCamera`),
	p3 = h4(g4.FiClock, `FiClock`),
	P1e = h4(g4.FiLock, `FiLock`),
	m3 = h4(g4.FiRefreshCw, `FiRefreshCw`),
	h3 = h4(g4.FiSliders, `FiSliders`),
	F1e = h4(g4.FiTrash2, `FiTrash2`),
	I1e = h4(g4.FiUpload, `FiUpload`),
	g3 = h4(g4.FiUsers, `FiUsers`),
	_3 = h4(g4.FiX, `FiX`),
	v3 = h4(g4.IoChatboxEllipsesOutline, `IoChatboxEllipsesOutline`),
	y3 = h4(g4.LuCross, `LuCross`),
	L1e = h4(g4.LuExternalLink, `LuExternalLink`),
	b3 = h4(g4.LuMail, `LuMail`),
	x3 = h4(g4.LuSwords, `LuSwords`),
	R1e = h4(g4.LuWind, `LuWind`),
	z1e = h4(g4.MdAdd, `MdAdd`),
	B1e = h4(g4.MdChevronLeft, `MdChevronLeft`),
	S3 = h4(g4.MdChevronRight, `MdChevronRight`),
	V1e = h4(g4.MdClose, `MdClose`),
	H1e = h4(g4.MdDelete, `MdDelete`),
	U1e = h4(g4.MdDeleteOutline, `MdDeleteOutline`),
	W1e = h4(g4.MdFullscreen, `MdFullscreen`),
	G1e = h4(g4.MdFullscreenExit, `MdFullscreenExit`),
	C3 = h4(g4.MdLeaderboard, `MdLeaderboard`),
	K1e = h4(g4.MdOutlineFastfood, `MdOutlineFastfood`),
	w3 = h4(g4.MdSave, `MdSave`),
	T3 = h4(g4.MdSearch, `MdSearch`),
	q1e = h4(g4.PiBackpack, `PiBackpack`),
	J1e = h4(g4.PiSneaker, `PiSneaker`),
	Y1e = h4(g4.TbLayoutGrid, `TbLayoutGrid`),
	E3 = h4(g4.TbPlanet, `TbPlanet`),
	X1e = h4(g4.TbShovel, `TbShovel`);
function D3({ children: e, ...t }) {
	return e == null || e === ``
		? null
		: (0, K.jsx)(w, { color: `red`, w: `full`, ...t, children: e });
}
var O3 = {
		borderRadius: 0,
		backgroundColor: `black`,
		boxShadow: `inset 0 0 0 2px rgba(160, 160, 160, 1)`,
		_focus: { boxShadow: `inset 0 0 0 2px rgba(255, 255, 255, 1)` },
	},
	k3 = {
		...O3,
		color: `white`,
		_hover: { boxShadow: `inset 0 0 0 2px rgba(200, 200, 200, 1)` },
		css: { borderRadius: `0 !important` },
	},
	A3 = {
		"data-bwignore": !0,
		"data-1p-ignore": !0,
		"data-lpignore": `true`,
		"data-form-type": `other`,
	},
	j3 = ({
		autoFocus: e,
		width: t,
		type: n = `text`,
		doubleColumn: r,
		disabled: i,
		value: a,
		onChange: o,
		onKeyPress: s,
		error: c,
		errorText: l,
		placeholder: u,
		id: d,
		maxLength: f,
		ref: p,
		inputProps: m,
		style: h,
		styleDiv: g,
		hideRevealToggle: _,
	}) => {
		let v = t || (r ? `50%` : `100%`),
			{ type: y, ...b } = m || {},
			ee = y || n,
			te = ee === `password` && !_,
			[ne, re] = (0, k.useState)(!1),
			x = te && ne ? `text` : ee,
			ie = te
				? (0, K.jsx)(`button`, {
						type: `button`,
						tabIndex: -1,
						"aria-label": ne ? `Hide password` : `Show password`,
						onClick: () => re((e) => !e),
						style: {
							display: `flex`,
							alignItems: `center`,
							justifyContent: `center`,
							background: `transparent`,
							border: `none`,
							cursor: `pointer`,
							color: `rgba(160, 160, 160, 1)`,
							fontSize: `1.1em`,
						},
						onMouseEnter: (e) => (e.currentTarget.style.color = `white`),
						onMouseLeave: (e) =>
							(e.currentTarget.style.color = `rgba(160, 160, 160, 1)`),
						children: ne ? (0, K.jsx)(P4, {}) : (0, K.jsx)(N4, {}),
					})
				: void 0;
		return (0, K.jsxs)(Uve, {
			invalid: c,
			width: v,
			style: g,
			children: [
				(0, K.jsx)(ow, {
					endElement: ie,
					endElementProps: { h: `100%`, w: `2.5em` },
					children: (0, K.jsx)(rw, {
						id: d,
						ref: p,
						type: x,
						disabled: i,
						value: a,
						onChange: o,
						onKeyPress: s,
						placeholder: u,
						autoFocus: e,
						spellCheck: !1,
						autoComplete: `off`,
						...A3,
						...O3,
						fontSize: Lr(`1em`, `1.2em`, `1.5em`),
						p: `1em`,
						paddingLeft: `0.4em`,
						paddingRight: te ? `2.5em` : void 0,
						maxLength: f,
						color: i ? `rgba(255, 255, 255, 0.6)` : `inherit`,
						textDecoration: `none`,
						...b,
						css: h,
					}),
				}),
				(0, K.jsx)(Wve, { children: l || `Invalid input` }),
			],
		});
	},
	M3 = (e) =>
		(0, K.jsxs)(`label`, {
			style: { width: `100%` },
			...e,
			children: [
				(0, K.jsx)(Pr, {
					label: e.tooltip,
					placement: `left-start`,
					children: (0, K.jsx)(w, {
						fontSize: Lr(`0.8em`, `1em`, `1.2em`),
						children: e.text,
					}),
				}),
				e.children,
			],
		});
function N3(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t];
		for (var r in n) r !== `__proto__` && (e[r] = n[r]);
	}
	return e;
}
var Z1e = {
	read: function (e) {
		return (
			e[0] === `"` && (e = e.slice(1, -1)),
			e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent)
		);
	},
	write: function (e) {
		return encodeURIComponent(e).replace(
			/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
			decodeURIComponent,
		);
	},
};
function P3(e, t) {
	function n(n, r, i) {
		if (!(typeof document > `u`)) {
			(i = N3({}, t, i)),
				typeof i.expires == `number` &&
					(i.expires = new Date(Date.now() + i.expires * 864e5)),
				(i.expires &&= i.expires.toUTCString()),
				(n = encodeURIComponent(n)
					.replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
					.replace(/[()]/g, escape));
			var a = ``;
			for (var o in i)
				i[o] &&
					((a += `; ` + o), i[o] !== !0 && (a += `=` + i[o].split(`;`)[0]));
			return (document.cookie = n + `=` + e.write(r, n) + a);
		}
	}
	function r(t) {
		if (!(typeof document > `u` || (arguments.length && !t))) {
			for (
				var n = document.cookie ? document.cookie.split(`; `) : [],
					r = {},
					i = 0;
				i < n.length;
				i++
			) {
				var a = n[i].split(`=`),
					o = a.slice(1).join(`=`);
				try {
					var s = decodeURIComponent(a[0]);
					if ((s in r || (r[s] = e.read(o, s)), t === s)) break;
				} catch {}
			}
			return t ? r[t] : r;
		}
	}
	return Object.create(
		{
			set: n,
			get: r,
			remove: function (e, t) {
				n(e, ``, N3({}, t, { expires: -1 }));
			},
			withAttributes: function (e) {
				return P3(this.converter, N3({}, this.attributes, e));
			},
			withConverter: function (e) {
				return P3(N3({}, this.converter, e), this.attributes);
			},
		},
		{
			attributes: { value: Object.freeze(t) },
			converter: { value: Object.freeze(e) },
		},
	);
}
P3(Z1e, { path: `/` });
var Q1e = (e) =>
		(0, K.jsxs)(`svg`, {
			viewBox: `0 0 71 55`,
			fill: `none`,
			xmlns: `http://www.w3.org/2000/svg`,
			...e,
			children: [
				(0, K.jsx)(`g`, {
					clipPath: `url(#clip0)`,
					children: (0, K.jsx)(`path`, {
						d: `M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z`,
						fill: `#ffffff`,
					}),
				}),
				(0, K.jsx)(`defs`, {
					children: (0, K.jsx)(`clipPath`, {
						id: `clip0`,
						children: (0, K.jsx)(`rect`, {
							width: 71,
							height: 55,
							fill: `white`,
						}),
					}),
				}),
			],
		}),
	$1e = (e) =>
		(0, K.jsx)(`svg`, {
			viewBox: `0 0 24 24`,
			width: 24,
			height: 24,
			xmlns: `http://www.w3.org/2000/svg`,
			...e,
			children: (0, K.jsxs)(`g`, {
				transform: `matrix(1, 0, 0, 1, 27.009001, -39.238998)`,
				children: [
					(0, K.jsx)(`path`, {
						fill: `#4285F4`,
						d: `M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z`,
					}),
					(0, K.jsx)(`path`, {
						fill: `#34A853`,
						d: `M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z`,
					}),
					(0, K.jsx)(`path`, {
						fill: `#FBBC05`,
						d: `M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z`,
					}),
					(0, K.jsx)(`path`, {
						fill: `#EA4335`,
						d: `M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z`,
					}),
				],
			}),
		});
function F3() {
	return `https://miniblox.io`;
}
var e0e = new Set([
	`miniblox.io`,
	`www.miniblox.io`,
	`miniblox.online`,
	`miniblox.org`,
	`coolmathblox.ca`,
	`staging.miniblox.io`,
]);
function I3(e) {
	try {
		let { hostname: t } = new URL(e);
		return t === `localhost` || t === `127.0.0.1` || e0e.has(t);
	} catch {
		return !1;
	}
}
function L3() {
	if (typeof window > `u`) return !1;
	let e = window.location.origin;
	return e === F3() ? !1 : !I3(e);
}
var t0e = `miniblox-oauth-bridge`;
function n0e(e, t) {
	let n = F3(),
		r = `${n}/oauth-bridge.html#origin=${encodeURIComponent(window.location.origin)}`,
		i = window.open(
			r,
			`miniblox-oauth-bridge`,
			`width=500,height=650,menubar=no,toolbar=no,location=no`,
		);
	if (!i) {
		t(
			`Couldn't open the Google sign-in window. Please allow popups and try again.`,
		);
		return;
	}
	let a = !1,
		o = () => {
			(a = !0), window.removeEventListener(`message`, s), clearInterval(c);
		},
		s = (r) => {
			if (r.origin !== n) return;
			let s = r.data;
			if (!(!s || s.source !== t0e) && !a) {
				o();
				try {
					i.close();
				} catch {}
				typeof s.token == `string` && s.token
					? e(s.token)
					: t(
							typeof s.error == `string` && s.error
								? s.error
								: `Google sign-in failed. Please try again.`,
						);
			}
		};
	window.addEventListener(`message`, s);
	let c = setInterval(() => {
		!a && i.closed && (o(), t(`Google sign-in was cancelled.`));
	}, 500);
}
var R3 = `966152754886225980`,
	z3 = `discord-oauth-popup`,
	B3 = `discord-oauth-popup-result`,
	r0e = 300 * 1e3,
	i0e = 600 * 1e3;
function a0e(e) {
	return e === `connections` ? `/connections/discord` : `/oauth/${e}/discord`;
}
function V3(e) {
	if (typeof window < `u` && !I3(window.location.origin))
		return `${F3()}/discord-bridge.html#face=${encodeURIComponent(window.location.origin)}&flow=${e}`;
	let t = new URLSearchParams();
	return (
		t.set(`client_id`, R3),
		t.set(`redirect_uri`, `${window.location.origin}/?path=${a0e(e)}`),
		t.set(`response_type`, `token`),
		t.set(`scope`, `identify email`),
		`https://discord.com/api/oauth2/authorize?${t.toString()}`
	);
}
function H3(e) {
	try {
		localStorage.removeItem(e);
	} catch {}
}
function U3(e, t, n) {
	let r = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
	try {
		localStorage.setItem(z3, r);
	} catch {
		return !1;
	}
	H3(B3);
	let i = window.open(
		V3(e),
		`miniblox-discord-oauth`,
		`width=500,height=800,menubar=no,toolbar=no,location=no`,
	);
	if (!i) return H3(z3), !1;
	let a = !1,
		o = () => {
			(a = !0),
				window.removeEventListener(`storage`, c),
				clearInterval(l),
				clearTimeout(u),
				H3(z3),
				H3(B3);
			try {
				i.close();
			} catch {}
		},
		s = () => {
			if (a) return;
			let e = null;
			try {
				e = localStorage.getItem(B3);
			} catch {
				e = null;
			}
			if (!e) return;
			let i;
			try {
				i = JSON.parse(e);
			} catch {
				return;
			}
			if (!i || i.nonce !== r) return;
			let s = i.token;
			if ((o(), typeof s == `string` && s)) t(s);
			else {
				let e = i.error === `access_denied`;
				n(
					e
						? `Discord login cancelled`
						: `Discord sign-in failed. Please try again.`,
					e,
				);
			}
		},
		c = (e) => {
			e.key === B3 && s();
		};
	window.addEventListener(`storage`, c);
	let l = window.setInterval(s, 400),
		u = window.setTimeout(() => {
			a || o();
		}, r0e);
	return !0;
}
function W3(e, t = null) {
	let n = null;
	try {
		n = localStorage.getItem(z3);
	} catch {
		n = null;
	}
	if (!n) return !1;
	let r = parseInt(n.split(`-`)[0], 10);
	if (!Number.isFinite(r) || Date.now() - r > i0e) return H3(z3), !1;
	try {
		localStorage.setItem(
			B3,
			JSON.stringify({ nonce: n, token: e ?? null, error: t ?? null }),
		);
	} catch {
		return !1;
	}
	H3(z3);
	try {
		window.close();
	} catch {}
	return !0;
}
function o0e() {
	let e = new URLSearchParams(window.location.search).get(`path`) || ``;
	return /^\/(oauth\/(signin|signup)|connections)\/discord$/.test(e);
}
function s0e() {
	if (!o0e()) return !1;
	let e = new URLSearchParams(window.location.hash.replace(/^#/, ``)),
		t = new URLSearchParams(window.location.search);
	if (!W3(e.get(`access_token`), e.get(`error`) || t.get(`error`))) return !1;
	try {
		document.body.innerHTML = `<div style="font-family:system-ui,sans-serif;display:flex;height:100vh;align-items:center;justify-content:center;background:#1b1730;color:#efeaff">You can close this window.</div>`;
	} catch {}
	return !0;
}
var G3 = `io.miniblox.app://oauth`;
function K3() {
	return window.Capacitor?.Plugins ?? null;
}
var c0e = !1;
async function l0e(e, t) {
	let n = K3()?.SocialLogin;
	if (!n) {
		t(`Native Google sign-in is unavailable in this build.`, !1);
		return;
	}
	try {
		c0e ||= (await n.initialize({ google: { webClientId: ye } }), !0);
		let r = (await n.login({ provider: `google`, options: {} }))?.result
			?.idToken;
		r ? e(r) : t(`Google sign-in returned no token. Please try again.`, !1);
	} catch (e) {
		let n = String(e?.message ?? e ?? ``),
			r = /cancel|dismiss|no credential|closed/i.test(n);
		t(r ? `Google login cancelled` : `Google sign-in failed. ${n}`.trim(), r);
	}
}
function u0e(e) {
	try {
		let t = new URL(e),
			n = new URLSearchParams(t.search.replace(/^\?/, ``));
		for (let [e, r] of new URLSearchParams(t.hash.replace(/^#/, ``)))
			n.set(e, r);
		return n;
	} catch {
		return null;
	}
}
function d0e(e, t, n) {
	let r = K3()?.Browser,
		i = K3()?.App;
	if (!r || !i) {
		n(`Native Discord sign-in is unavailable in this build.`, !1);
		return;
	}
	let a = `${Date.now()}-${Math.random().toString(36).slice(2)}`,
		o = new URLSearchParams();
	o.set(`client_id`, R3),
		o.set(`redirect_uri`, G3),
		o.set(`response_type`, `token`),
		o.set(`scope`, `identify email`),
		o.set(`state`, a);
	let s = `https://discord.com/api/oauth2/authorize?${o.toString()}`,
		c = !1,
		l = null,
		u = () => {
			c = !0;
			try {
				l?.remove();
			} catch {}
			try {
				r.close();
			} catch {}
		},
		d = i.addListener(`appUrlOpen`, (e) => {
			if (c) return;
			let r = e?.url;
			if (!r || r.indexOf(G3) !== 0) return;
			let i = u0e(r);
			if (!i || i.get(`state`) !== a) return;
			let o = i.get(`access_token`) || i.get(`token`),
				s = i.get(`error`);
			if ((u(), o)) t(o);
			else {
				let e = s === `access_denied`;
				n(
					e
						? `Discord login cancelled`
						: `Discord sign-in failed. Please try again.`,
					e,
				);
			}
		});
	Promise.resolve(d).then((e) => {
		if (c)
			try {
				e.remove();
			} catch {}
		else l = e;
	}),
		r.open({ url: s }).catch(() => {
			c || (u(), n(`Couldn't open the sign-in window. Please try again.`, !1));
		});
}
var q3 = (e) => {
		let { signin: t } = (0, k.useContext)(yQ),
			{ goToStep: n, closeAuth: r } = r4(),
			i = (e) => {
				sessionStorage.setItem(`oauth`, JSON.stringify(e)),
					t(e, { onSuccess: r, onNeedsSignup: () => n(`signup-finish`) });
			},
			a = n$e({
				onSuccess: (e) => {
					i({ type: `google`, token: e.access_token });
				},
				onError: (e) => {
					console.error(e),
						$t({
							title: `Google OAuth Error`,
							description: `An error occurred while trying to sign in with Google. Please try again later.`,
							status: `error`,
						});
				},
			}),
			o = () => {
				Et()
					? l0e(
							(e) => i({ type: `google-onetap`, token: e }),
							(e, t) =>
								$t(
									t
										? { title: `Google login cancelled`, status: `warning` }
										: {
												title: `Google OAuth Error`,
												description: e,
												status: `error`,
											},
								),
						)
					: L3()
						? n0e(
								(e) => i({ type: `google`, token: e }),
								(e) =>
									$t({
										title: `Google OAuth Error`,
										description: e,
										status: `error`,
									}),
							)
						: a();
			},
			s = () => {
				let t = e.type === `signup` ? `signup` : `signin`;
				if (Et()) {
					d0e(
						t,
						(e) => i({ type: `discord`, token: e }),
						(e, t) =>
							$t(
								t
									? { title: `Discord login cancelled`, status: `warning` }
									: {
											title: `Discord OAuth Error`,
											description: e,
											status: `error`,
										},
							),
					);
					return;
				}
				U3(
					t,
					(e) => i({ type: `discord`, token: e }),
					(e, t) =>
						$t(
							t
								? { title: `Discord login cancelled`, status: `warning` }
								: {
										title: `Discord OAuth Error`,
										description: e,
										status: `error`,
									},
						),
				) || (location.href = V3(t));
			};
		return (
			r$e({
				disabled: L3() || Et(),
				onSuccess: (e) => {
					i({ type: `google-onetap`, token: e.credential });
				},
				onError: () => {
					console.error(`One tap login failed, falling back to normal login`),
						L3() || a();
				},
			}),
			Q.isCrazyGames || Q.isDiscordActivity
				? null
				: (0, K.jsxs)(q, {
						w: `full`,
						gap: `4`,
						children: [
							(0, K.jsxs)(Wr, {
								onClick: () => {
									o();
								},
								children: [
									(0, K.jsx)($1e, { style: { marginRight: `0.6em` } }),
									`Google`,
								],
							}),
							(0, K.jsxs)(Wr, {
								onClick: () => {
									s();
								},
								children: [
									(0, K.jsx)(`div`, {
										style: { marginRight: `0.6em`, height: `1.2em` },
										children: (0, K.jsx)(Q1e, {
											style: { height: `100%` },
											preserveAspectRatio: `xMaxYMax`,
										}),
									}),
									`Discord`,
								],
							}),
						],
					})
		);
	},
	J3 = () => {
		let { t: e } = Rw();
		return (0, K.jsxs)(q, {
			w: `full`,
			gap: 3,
			"aria-hidden": !0,
			children: [
				(0, K.jsx)(C, { flex: `1`, h: `2px`, bg: `whiteAlpha.200` }),
				(0, K.jsx)(w, {
					fontSize: D.small,
					color: `whiteAlpha.500`,
					children: e(`auth.orShort`),
				}),
				(0, K.jsx)(C, { flex: `1`, h: `2px`, bg: `whiteAlpha.200` }),
			],
		});
	},
	Y3 = ({ prompt: e, action: t, onClick: n }) =>
		(0, K.jsxs)(q, {
			gap: 2,
			justifyContent: `center`,
			w: `full`,
			fontSize: D.small,
			pt: 1,
			children: [
				(0, K.jsx)(w, { color: `whiteAlpha.600`, children: e }),
				(0, K.jsx)(w, {
					as: `span`,
					role: `button`,
					tabIndex: 0,
					color: `#7fb3ff`,
					fontWeight: 700,
					cursor: `pointer`,
					_hover: { textDecoration: `underline` },
					onClick: n,
					onKeyDown: (e) => {
						(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), n());
					},
					children: t,
				}),
			],
		}),
	X3 = () => {
		let { t: e } = Rw(),
			{ updateProfile: t } = (0, k.useContext)(yQ),
			{ closeAuth: n } = r4(),
			[r, i] = (0, k.useState)(!1);
		return (0, K.jsxs)(O, {
			gap: 2,
			w: `full`,
			children: [
				(0, K.jsx)(w, {
					fontSize: D.small,
					color: `whiteAlpha.800`,
					textAlign: `center`,
					children: e(`auth.crazygames.hint`),
				}),
				(0, K.jsx)(Wr, {
					w: `full`,
					colorScheme: `blue`,
					loading: r,
					onClick: async () => {
						i(!0);
						try {
							await NX.signInWithCrazyGames(), t(), n();
						} finally {
							i(!1);
						}
					},
					children: e(`auth.crazygames.action`),
				}),
			],
		});
	},
	f0e = () => {
		let { t: e } = Rw(),
			{
				signin: t,
				loading: n,
				signInError: r,
				setSignInError: i,
			} = (0, k.useContext)(yQ),
			{ closeAuth: a, goToStep: o } = r4(),
			[s, c] = (0, k.useState)(``),
			[l, u] = (0, k.useState)(``);
		return (0, K.jsxs)(O, {
			gap: 4,
			w: `full`,
			children: [
				!Q.isCrazyGames &&
					!Q.isDiscordActivity &&
					(0, K.jsxs)(K.Fragment, {
						children: [(0, K.jsx)(q3, { type: `signin` }), (0, K.jsx)(J3, {})],
					}),
				Q.isCrazyGames &&
					!Q.isDiscordActivity &&
					(0, K.jsxs)(K.Fragment, {
						children: [(0, K.jsx)(X3, {}), (0, K.jsx)(J3, {})],
					}),
				Q.isDiscordActivity &&
					(0, K.jsx)(w, {
						fontSize: D.small,
						color: `whiteAlpha.700`,
						textAlign: `center`,
						children: `Only username and password sign-in is supported inside Discord at this time.`,
					}),
				(0, K.jsx)(`form`, {
					style: { width: `100%` },
					onSubmit: (e) => {
						e.preventDefault(),
							t(
								{ type: `email`, id: s, password: l },
								{ onSuccess: a, onNeedsSignup: () => o(`signup-finish`) },
							);
					},
					children: (0, K.jsxs)(O, {
						gap: 3,
						w: `full`,
						children: [
							(0, K.jsx)(M3, {
								text: e(`auth.emailUsername`),
								children: (0, K.jsx)(j3, {
									value: s,
									onChange: (e) => c(e.target.value),
									inputProps: { autoFocus: !0 },
								}),
							}),
							(0, K.jsx)(M3, {
								text: e(`auth.password`),
								children: (0, K.jsx)(j3, {
									value: l,
									onChange: (e) => u(e.target.value),
									inputProps: { type: `password` },
								}),
							}),
							(!Q.isCrazyGames || s.includes(`@`)) &&
								(0, K.jsx)(C, {
									alignSelf: `end`,
									children: (0, K.jsx)(w, {
										as: `span`,
										role: `button`,
										tabIndex: 0,
										fontSize: D.small,
										color: `whiteAlpha.700`,
										cursor: `pointer`,
										_hover: { textDecoration: `underline`, color: `white` },
										onClick: () => o(`reset-start`),
										children: e(`auth.forgotPassword`),
									}),
								}),
							(0, K.jsx)(D3, { alignSelf: `start`, children: r }),
							(0, K.jsx)(Wr, {
								type: `submit`,
								colorScheme: `green`,
								w: `full`,
								disabled: !s || !l,
								loading: n,
								rightIcon: (0, K.jsx)(v4, {}),
								children: e(`auth.signin.action`),
							}),
						],
					}),
				}),
				!Q.isDiscordActivity &&
					(0, K.jsx)(Y3, {
						prompt: e(`auth.signin.noAccountPrompt`),
						action: e(`auth.signin.createOne`),
						onClick: () => {
							i(null), o(`signup-email`);
						},
					}),
			],
		});
	},
	Z3 = (e) => (typeof e == `string` ? e : void 0),
	Q3 = (e, t = `Something went wrong. Please try again.`) =>
		typeof e == `string` ? e : e instanceof Error && e.message ? e.message : t;
function $3(e, t) {
	return e.then(
		(e) => {
			if (t.successCheck && !t.successCheck(e)) {
				let n = t.messageOf?.(e) ?? t.error;
				n != null && $t({ title: n, status: `error`, position: `top-right` });
				return;
			}
			t.success != null &&
				$t({ title: t.success, status: `success`, position: `top-right` }),
				t.onSuccess?.(e);
		},
		(e) => {
			let n = t.errorOf?.(e) ?? t.error;
			n != null && $t({ title: n, status: `error`, position: `top-right` }),
				t.onError?.(e);
		},
	);
}
var p0e = [`interstitial`, `rewarded`],
	m0e = [`shown`, `completed`];
function h0e(e) {
	return e === vM.PUBLIC || e === vM.AUTHENTICATED;
}
var e6 = [
		`browse`,
		`top_rail`,
		`rising_rail`,
		`your_planets`,
		`recent_rail`,
		`friends_rail`,
		`creator_profile`,
		`friend_list`,
		`friend_dm`,
		`pinned_rail`,
		`genre_rail`,
		`my_world`,
	],
	g0e = [`instant_mp`, `deep_link`, `invite`, `menu`],
	_0e = [...e6, `popular_games`, `featured`],
	t6 = [
		{ tier: `rising`, minPlays: 1e3, label: `Rising Creator` },
		{ tier: `popular`, minPlays: 1e4, label: `Popular Creator` },
		{ tier: `star`, minPlays: 1e5, label: `Star Creator` },
		{ tier: `legendary`, minPlays: 1e6, label: `Legendary Creator` },
	];
function v0e(e) {
	let t = null;
	for (let n of t6) e >= n.minPlays && (t = n.tier);
	return t;
}
var y0e = { rising: 2, popular: 3, star: 4, legendary: 4 };
function n6(e) {
	return (e && y0e[e]) || 0;
}
function b0e(e) {
	return n6(e) >= 3;
}
var r6 = [
	{ minRecentPlayers: 10, level: 2, label: `Active` },
	{ minRecentPlayers: 100, level: 3, label: `Busy` },
	{ minRecentPlayers: 500, level: 4, label: `Thriving` },
];
function x0e(e) {
	return r6.find((t) => e < t.minRecentPlayers) ?? null;
}
var S0e = `creator`,
	C0e = 600 * 1e3;
function i6(e, t, n) {
	let r = t ? 16 : 24,
		i = t ? 32 : 40;
	return r + (0, N.clamp)(Math.max(Xt(e), n6(n)) * 8, 0, i);
}
function w0e(e) {
	let t = T0e(e);
	if (e == null || t.limit >= 5) return t;
	let n = e.squadFriends ?? 0,
		r = Math.max(t.limit, pt(n)),
		i = uee.find(
			(e) => (e.key === `planet2` || e.key === `planet3`) && pt(e.friends) > r,
		);
	if (i) {
		let e = i.friends - n,
			a = r === t.limit ? /at level (\d+)/.exec(t.message)?.[1] : void 0;
		return {
			limit: r,
			message: `Invite ${e} more ${e === 1 ? `friend` : `friends`} to unlock another planet${a ? `, or reach level ${a}` : ``}`,
		};
	}
	return {
		limit: r,
		message:
			r > t.limit
				? `You can create more planets at a higher level or rank`
				: t.message,
	};
}
function T0e(e) {
	return e == null
		? { limit: 0, message: `You must be logged in to create a planets` }
		: e.rank
			? {
					limit: (0, N.clamp)(5 * Xt(e.rank), 5, 20),
					message: `You can create more planets with a higher rank`,
				}
			: e.level < 5
				? { limit: 1, message: `You can create another planet at level 5` }
				: e.level < 10
					? { limit: 2, message: `You can create another planet at level 10` }
					: e.level < 20
						? { limit: 3, message: `You can create another planet at level 20` }
						: e.level < 30
							? {
									limit: 4,
									message: `You can create another planet at level 30`,
								}
							: { limit: 5, message: `You cannot create more than 5 planets` };
}
